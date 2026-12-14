"""Offline tests for both sides of the release check. Never contact Coolify."""
import importlib.util
import io
import json
import os
import unittest
from contextlib import redirect_stdout, redirect_stderr
from email.message import Message
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request

import check_coolify_target as target

spec = importlib.util.spec_from_file_location("probe", Path(__file__).with_name("verify-public-release.py"))
probe = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe)

UID = "example_1234"
URL = target.API + "/deploy?uuid=" + UID
SHA = "a" * 40
APP = dict(uuid=UID, fqdn="https://www.ocrepe.ca,https://ocrepe.ca", git_branch="main",
           git_repository="takatakca/OCREPE.CA", git_commit_sha="HEAD")


class TargetTest(unittest.TestCase):
    def test_dedicated_app(self):
        self.assertEqual(target.webhook_id(URL + "&force=false"), UID)
        for repo in ["takatakca/OCREPE.CA", "https://github.com/takatakca/ocrepe.ca.git",
                     "git@github.com:takatakca/OCREPE.CA.git"]:
            self.assertEqual(target.target([dict(fqdn=None), dict(APP, git_repository=repo)], UID), UID)

    def test_untrusted_or_multiple_targets(self):
        for bad in [URL.replace("https:", "http:"), URL.replace(".ca/", ".ca.example.org/"),
                    URL.replace(".ca/", ".ca@example.org/"), URL + "&uuid=extra",
                    URL + ",second", URL + "&tag=group", URL + "&pr=1", URL + "#fragment", ""]:
            with self.subTest(url=bad), self.assertRaises(target.Refusal):
                target.webhook_id(bad)

    def test_missing_shared_wrong_or_incomplete_mapping(self):
        for data in ([], [APP, APP], [APP, dict(fqdn="http://ocrepe.ca/path")],
                     [dict(APP, name="static-sites")], [dict(APP, fqdn=APP["fqdn"] + ",https://elsewhere.ca")],
                     [dict(APP, fqdn="https://ocrepe.ca")], [dict(APP, fqdn="https://ocrepe.ca.example.org")],
                     [dict(APP, git_branch="preview")], [dict(APP, git_repository="takatakca/other")],
                     [dict(APP, uuid="another-target")], [dict(APP, git_commit_sha=SHA)], {}):
            with self.subTest(data=data), self.assertRaises(target.Refusal):
                target.target(data, UID)

    def test_pending_unknown_and_invalid_histories_block(self):
        for data in [None, {}, {"deployments": None}, {"deployments": [{"status": "in_progress"}]},
                     {"deployments": [{"status": "finished"}, {"status": "queued"}]},
                     {"deployments": [{"status": "new-state"}]}]:
            with self.assertRaises(target.Refusal):
                target.history(data)

    def test_diagnostics_are_read_only_and_redacted(self):
        history = {"deployments": [{"status": "finished", "commit": SHA, "logs": "hidden-log"}]}
        out = io.StringIO()
        with patch.dict(os.environ, {"OCREPE_COOLIFY_API_TOKEN": "test-token",
                                    "OCREPE_COOLIFY_DEPLOY_WEBHOOK": URL}), \
             patch("sys.argv", ["check", "--require-webhook"]), \
             patch.object(target, "build_opener") as opener, redirect_stdout(out):
            opener.return_value.open.side_effect = [reply([APP]), reply(history)]
            self.assertEqual(target.main(), 0)
            requests = [c.args[0] for c in opener.return_value.open.call_args_list]
            self.assertEqual([r.get_method() for r in requests], ["GET", "GET"])
            self.assertEqual([r.full_url for r in requests],
                             [target.API + "/applications", target.API + "/deployments/applications/" + UID + "?take=20"])
        self.assertIn(SHA, out.getvalue())
        for value in ["test-token", UID, "hidden-log"]:
            self.assertNotIn(value, out.getvalue())

    def test_no_secret_redirect_or_401_leak(self):
        self.assertIsNone(target.NoRedirect().redirect_request(None, None, 302, "", {}, "https://example.org"))
        out = io.StringIO()
        with patch.dict(os.environ, {"OCREPE_COOLIFY_API_TOKEN": "test-token"}), \
             patch("sys.argv", ["check"]), patch.object(target, "read_json") as read, redirect_stderr(out):
            read.side_effect = HTTPError("https://example.org", 401, "secret", {}, None)
            self.assertEqual(target.main(), 1)
        self.assertEqual(out.getvalue().strip(), "Coolify HTTP 401")


def reply(body, kind="application/json"):
    data = json.dumps(body).encode() if kind == "application/json" else body.encode()
    response = io.BytesIO(data)
    response.status = 200
    response.headers = Message()
    response.headers["Content-Type"] = kind
    return response


class PublicTest(unittest.TestCase):
    def verify(self, override=None):
        def open_url(req, **kwargs):
            url = req.full_url
            if override and url == override[0]:
                return override[1]
            if url.endswith("/healthz"):
                return reply(dict(service="ocrepe", status="ok", commit=SHA))
            return reply("<h1>O'Crêpe</h1>", "text/html")

        with patch.object(probe, "build_opener") as mock, redirect_stdout(io.StringIO()):
            mock.return_value.open.side_effect = open_url
            result = probe.main(SHA)
            return result, mock.return_value.open.call_count

    def test_both_hosts_and_all_five_pages(self):
        self.assertEqual(self.verify(), (0, 12))

    def test_stale_alias_blocks_release(self):
        for bad in [dict(commit="b" * 40), dict(service="other"), dict(status="error"), dict(commit=None)]:
            body = dict(service="ocrepe", status="ok", commit=SHA)
            body.update(bad)
            self.assertEqual(self.verify(("https://www.ocrepe.ca/healthz", reply(body)))[0], 1)

    def test_static_page_with_200_is_not_ready(self):
        for html in ["<h1>OCRÊPE</h1>Notre nouveau site arrive bientôt.", "<title>Not ready</title>"]:
            self.assertEqual(self.verify(("https://ocrepe.ca/menu", reply(html, "text/html")))[0], 1)

    def test_redirect_limited_to_same_path_and_hosts(self):
        req = Request("https://www.ocrepe.ca/menu")
        redirect = probe.CanonicalRedirect().redirect_request
        self.assertTrue(redirect(req, None, 301, "", {}, "https://ocrepe.ca/menu"))
        for url in ["https://ocrepe.ca/", "https://other.ca/menu", "http://ocrepe.ca/menu",
                    "https://ocrepe.ca/menu?next=1"]:
            self.assertIsNone(redirect(req, None, 301, "", {}, url))

    def test_observed_brand_contamination_blocks_release(self):
        for fragment in [
            "<p>6280&nbsp;Av. <span>Somerled</span></p>",
            "<a>Appeler <strong>BMBD</strong></a>",
            "<p>Call BMBD</p>",
            "<h2>Poutine classique</h2>",
            "<p>Sous-marin Steak</p>",
            "<p>Assiette Mixte — Shish Taouk &amp; Shawarma</p>",
        ]:
            with self.subTest(fragment=fragment):
                page = "<h1>O’Crêpe</h1>" + fragment
                self.assertEqual(self.verify(("https://ocrepe.ca/menu", reply(page, "text/html")))[0], 1)

    def test_brand_guard_ignores_inert_serialized_data(self):
        for fragment in [
            "<p>6284 avenue Somerled</p>",
            '<script>"Poutine classique"</script>',
            "<template>Appeler BMBD</template>",
            "<style>.x{content:'6280 Somerled'}</style>",
        ]:
            with self.subTest(fragment=fragment):
                page = "<h1>O’Crêpe</h1>" + fragment
                self.assertEqual(self.verify(("https://ocrepe.ca/menu", reply(page, "text/html"))), (0, 12))
