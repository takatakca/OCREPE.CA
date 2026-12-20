/** Published O'Crêpe contact facts; store IDs and ordering configuration are separate. */
export const ocrepeContact = {
  email: "ocrepe.ca@gmail.com",
  phone: { display: "450-999-4999", e164: "+14509994999" },
  city: "Montréal",
  province: "QC",
  dailyHours: { opens: "11:00", closes: "23:00" },
  hours: [
    "Every day, 11:00 AM to 11:00 PM",
    "Tous les jours, de 11 h à 23 h",
    "Todos los días, de 11:00 a 23:00",
  ],
  kitchens: [
    {
      slug: "ndg",
      neighborhood: "Notre-Dame-de-Grâce",
      street: "6284 Av. Somerled",
      postalCode: "H3X 2B6",
    },
    {
      slug: "saint-leonard",
      neighborhood: "Saint-Léonard",
      street: "5839 Rue Jean-Talon E",
      postalCode: "H1S 1M4",
    },
  ],
} as const;

export type OcrepeKitchen = (typeof ocrepeContact.kitchens)[number];

export function ocrepeDirections(kitchen: OcrepeKitchen) {
  const destination = `O'Crêpe, ${kitchen.street}, ${ocrepeContact.city}, ${ocrepeContact.province} ${kitchen.postalCode}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
