import { useEffect } from "react";

const SITE_NAME = "Pesticore";
const DEFAULT_IMAGE = "https://www.pesticore.com/og-image.jpg";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(path) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", `https://www.pesticore.com${path}`);
}

/**
 * Sets the document title, meta description, canonical URL and Open Graph /
 * Twitter card tags for the current route. Pages unmount in a SPA without a
 * full reload, so this keeps <head> in sync with client-side navigation.
 */
export default function usePageMeta({ title, description, path, image = DEFAULT_IMAGE, noIndex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Pest Control Services in Hyderabad & Telangana`;
    document.title = fullTitle;

    setMeta("name", "robots", noIndex ? "noindex, follow" : "index, follow");
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", `https://www.pesticore.com${path || ""}`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    if (path) setCanonical(path);
  }, [title, description, path, image, noIndex]);
}
