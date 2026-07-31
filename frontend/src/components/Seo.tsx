import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement | HTMLLinkElement | HTMLScriptElement>(selector);
  if (!element) {
    element = document.createElement(attributes.rel ? "link" : attributes.type ? "script" : "meta") as HTMLMetaElement | HTMLLinkElement | HTMLScriptElement;
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    if (key === "content") {
      (element as HTMLMetaElement).content = value;
      return;
    }
    if (key === "href") {
      (element as HTMLLinkElement).href = value;
      return;
    }
    if (key === "rel") {
      (element as HTMLLinkElement).rel = value;
      return;
    }
    if (key === "type") {
      (element as HTMLScriptElement).type = value;
      return;
    }
    if (key === "name") {
      (element as HTMLMetaElement).name = value;
      return;
    }
    if (key === "property") {
      (element as HTMLMetaElement).setAttribute("property", value);
    }
  });
}

export function Seo({ title, description, canonical, noIndex = false, structuredData }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const robotsContent = noIndex ? "noindex,nofollow" : "index,follow";
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: robotsContent });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });

    if (canonical) {
      upsertMeta('link[rel="canonical"]', { rel: "canonical", href: canonical });
    }

    const existingScript = document.getElementById("structured-data-jsonld");
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement("script");
      script.id = "structured-data-jsonld";
      script.type = "application/ld+json";
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [canonical, description, noIndex, structuredData, title]);

  return null;
}
