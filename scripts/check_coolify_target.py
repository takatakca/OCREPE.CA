"""Read-only preflight for the optional O'Crêpe deployment. No secrets in output."""
import json
import os
import re
import sys
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener

API = "https://coolify.takatak.ca/api/v1"
DOMAINS = {"https://ocrepe.ca", "https://www.ocrepe.ca"}
SOURCE = re.compile(r"(?:(?:https://github\.com/|git@github\.com:))?takatakca/ocrepe\.ca(?:\.git)?", re.I)


class Refusal(Exception):
    """Only use fixed, non-sensitive messages."""


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def webhook_id(url):
    match = re.fullmatch(re.escape(API) + r"/deploy\?uuid=([A-Za-z0-9_-]{8,128})(?:&force=(?:true|false))?", url)
    if not match:
        raise Refusal("Expected one application UUID on the approved VPS2 HTTPS deployment endpoint.")
    return match[1]


def read_json(path, token):
    request = Request(API + path, headers={"Authorization": "Bearer " + token,
                                           "Accept": "application/json"})
    with build_opener(NoRedirect()).open(request, timeout=20) as res:
        if res.status != 200 or res.headers.get_content_type() != "application/json":
            raise Refusal("Coolify did not return JSON with HTTP 200.")
        return json.load(res)


def target(apps, expected_id=None):
    if not isinstance(apps, list) or not all(isinstance(a, dict) for a in apps):
        raise Refusal("Invalid application inventory.")
    matches = []
    for app in apps:
        raw = app.get("fqdn") or ""
        if not isinstance(raw, str):
            raise Refusal("Unexpected domain format in inventory.")
        urls = {value.strip().lower().rstrip("/") for value in raw.split(",") if value.strip()}
        # Count HTTP and path-specific routes as conflicts too, never as valid targets.
        if any(re.match(r"^(?:https?://)?(?:www\.)?ocrepe\.ca(?:[:/]|$)", url) for url in urls):
            matches.append((app, urls))
    if len(matches) != 1:
        raise Refusal("No unique application owns the O'Crêpe routes. Check split or overlapping routes.")
    app, urls = matches[0]
    if app.get("name") == "static-sites" or urls != DOMAINS:
        raise Refusal("Shared, incomplete or non-HTTPS routing. Do not deploy to this resource.")
    uid = app.get("uuid")
    if not isinstance(uid, str) or not re.fullmatch(r"[A-Za-z0-9_-]{8,128}", uid):
        raise Refusal("Invalid application identifier.")
    if expected_id is not None and expected_id != uid:
        raise Refusal("Webhook does not point to the domain owner.")
    if not SOURCE.fullmatch(str(app.get("git_repository"))) or app.get("git_branch") != "main":
        raise Refusal("Source must be takatakca/OCREPE.CA on main.")
    if app.get("git_commit_sha") not in (None, "", "HEAD"):
        raise Refusal("Coolify is pinned to a revision. Check the source configuration.")
    return uid


def history(data):
    if not isinstance(data, dict) or not isinstance(data.get("deployments"), list):
        raise Refusal("Invalid deployment history.")
    records = data["deployments"]
    if not records:
        print("No previous deployment reported. Verify the recovery plan separately.")
    for index, record in enumerate(records):
        if not isinstance(record, dict) or record.get("status") not in (
                "finished", "failed", "cancelled-by-user", "cancelled"):
            raise Refusal("Active or unknown deployment state in recent history. Inspect the queue.")
        if index == 0:
            commit = str(record.get("commit"))
            sha = commit if re.fullmatch("[a-f0-9]{40}", commit) else "unknown"
            print("First deployment in history:", record["status"], sha)


def main():
    try:
        token = os.environ.get("OCREPE_COOLIFY_API_TOKEN")
        if not token:
            raise Refusal("Missing OCREPE_COOLIFY_API_TOKEN.")
        if sys.argv[1:] not in ([], ["--require-webhook"]):
            raise Refusal("Expected no arguments or --require-webhook.")
        expected = webhook_id(os.environ.get("OCREPE_COOLIFY_DEPLOY_WEBHOOK", "")) if sys.argv[1:] else None
        uid = target(read_json("/applications", token), expected)
        print("Dedicated O'Crêpe routes, repository and main branch verified.")
        history(read_json("/deployments/applications/" + uid + "?take=20", token))
        return 0
    except Refusal as err:
        print(err, file=sys.stderr)
    except HTTPError as err:
        print("Coolify HTTP", err.code, file=sys.stderr)
    except (OSError, ValueError):
        print("Coolify unavailable or invalid response.", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())
