import type { Config } from "@react-router/dev/config";
import { readFileSync } from "node:fs";

// Mọi trang công khai được pre-render thành HTML tĩnh (SEO); không cần server Node khi deploy.
const data = JSON.parse(readFileSync("app/data/courses.json", "utf-8")) as { courses: { slug: string }[] };

export default {
  ssr: false,
  async prerender() {
    return [
      "/",
      "/khoa-hoc",
      "/chinh-sach-bao-mat",
      "/nguon-anh",
      "/404",
      ...data.courses.map((c) => `/khoa-hoc/${c.slug}`),
    ];
  },
} satisfies Config;
