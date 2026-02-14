import { useEffect } from "react";

function setMetaTag(property: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let meta = document.querySelector(`meta[${attr}="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attr, property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    setMetaTag("og:title", title, true);
    setMetaTag("og:type", "website", true);
    if (description) {
      setMetaTag("description", description);
      setMetaTag("og:description", description, true);
    }
  }, [title, description]);
}
