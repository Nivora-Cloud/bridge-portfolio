import type { MetadataRoute } from "next";
import { branding } from "@/lib/branding";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${branding.name} — ${branding.subtitle}`,
    short_name: branding.name,
    description:
      "Nivora, beş sektöre beş canlı SaaS ürünü geliştiren bir yazılım ürün stüdyosu.",
    start_url: "/",
    display: "standalone",
    background_color: "#1f1e1d",
    theme_color: "#2f6b4f",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
