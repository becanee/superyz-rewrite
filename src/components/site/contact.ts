/**
 * Contact configuration.
 *
 * `whatsapp` is intentionally empty: the real business number was not supplied,
 * and inventing one would be a fabricated contact claim. Set it to a number in
 * international format without a plus (e.g. "6281234567890") and the enquiry
 * form switches from "copy message" to a real WhatsApp deep link.
 */
export const CONTACT = {
  whatsapp: "" as string,
  businessHours: "Senin–Sabtu, 09.00–18.00",
  location: "Indonesia",
  packages: [
    { value: "starter", label: "Starter, Rp200rb" },
    { value: "bisnis", label: "Bisnis, Rp249rb" },
    { value: "pro", label: "Pro, Rp329rb" },
  ],
} as const;
