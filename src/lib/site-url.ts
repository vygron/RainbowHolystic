/** The public address of this site. On Vercel it follows your own domain once one is connected. */
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = domain ? `https://${domain}` : "https://rainbow-holystic.vercel.app";
