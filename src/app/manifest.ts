import type { MetadataRoute } from "next";

/** Makes the site installable on phones and desktops; browsers still use it as a normal website. */
const manifest = (): MetadataRoute.Manifest => ({
  id: "/",
  name: "One Apply",
  short_name: "One Apply",
  description: "CamDX Hackathon 2026 prototype. Apply once, with consent, using verified data.",
  lang: "km",
  start_url: "/sign-in",
  scope: "/",
  display: "standalone",
  background_color: "#FDEFE4",
  theme_color: "#FDEFE4",
  icons: [
    { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
});

export default manifest;
