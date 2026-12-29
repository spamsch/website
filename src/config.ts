// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Simon Pamies";
export const SITE_DESCRIPTION =
  "I connect AI to the systems your business runs on. Cloud architect with 20+ years in software, from SAP and connected devices to machine learning.";
export const TWITTER_HANDLE = "@spamsch";
export const MY_NAME = "Simon Pamies";
export const OG_IMAGE_PATH = "/images/og.png";
export const OG_IMAGE_ALT =
  "Simon Pamies: I connect AI to the systems your business runs on.";

// setup in astro.config.mjs
const BASE_URL = new URL(import.meta.env.SITE);
export const SITE_URL = BASE_URL.origin;

// Netlify serves pages with a trailing slash, so canonical URLs carry one too
export function getCanonicalUrl(pathname: string) {
  return new URL(pathname.replace(/\/*$/, "/"), SITE_URL).toString();
}
