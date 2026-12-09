import { site } from "~/config/site";

type SeoInput = { title: string; description: string; path: string; image?: string };

/** Thẻ meta cho từng trang: title, description, Open Graph, canonical (khi đã có domain). */
export function seo({ title, description, path, image = "/brand/share.jpg" }: SeoInput) {
  const abs = (p: string) => (site.url ? site.url.replace(/\/$/, "") + p : p);
  const tags: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "vi_VN" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: abs(image) },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (site.url) {
    tags.push({ property: "og:url", content: abs(path) });
    tags.push({ tagName: "link", rel: "canonical", href: abs(path) });
  }
  return tags;
}
