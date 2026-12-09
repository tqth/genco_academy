// Sau build: 404.html cho Cloudflare Pages, robots.txt và sitemap.xml (sitemap cần VITE_SITE_URL).
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const out = "build/client";
copyFileSync(`${out}/404/index.html`, `${out}/404.html`);

const site = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");
const { courses } = JSON.parse(readFileSync("app/data/courses.json", "utf-8"));
const paths = ["/", "/khoa-hoc", ...courses.map((c) => `/khoa-hoc/${c.slug}`), "/chinh-sach-bao-mat"];

let robots = "User-agent: *\nAllow: /\n";
if (site) {
  const urls = paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join("\n");
  writeFileSync(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `Sitemap: ${site}/sitemap.xml\n`;
  console.log(`sitemap.xml: ${paths.length} trang`);
} else {
  console.log("Chưa có VITE_SITE_URL: bỏ qua sitemap.xml (đặt domain thật khi deploy).");
}
writeFileSync(`${out}/robots.txt`, robots);
