const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl =
  process.env.SITE_URL ||
  (productionHost ? `https://${productionHost}` : "http://localhost:3000");

const parsedUrl = new URL(configuredUrl);
if (!["http:", "https:"].includes(parsedUrl.protocol)) {
  throw new Error("SITE_URL must be an absolute HTTP or HTTPS URL.");
}

export const site = {
  name: "Muhammad Said",
  title: "Muhammad Said — Web Developer",
  description:
    "Independent web developer building thoughtful interfaces and useful digital experiences. Explore Muhammad Said’s projects and credentials.",
  url: new URL(parsedUrl.origin),
  indexable:
    process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"),
};
