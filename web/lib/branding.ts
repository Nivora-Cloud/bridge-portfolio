// Nivora bridge — parent-studio branding single source. Values come from the web
// container's runtime env (docker-compose `environment`), bridged from the repo
// root config; falls back to defaults so local dev works with no env.
export const branding = {
  name: process.env.APP_NAME || "Nivora",
  subtitle: process.env.APP_SUBTITLE || "Yazılım Ürün Stüdyosu",
  version: process.env.APP_VERSION || "0.1.0",
};
