import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("khoa-hoc", "routes/courses.tsx"),
  route("khoa-hoc/:slug", "routes/course.tsx"),
  route("chinh-sach-bao-mat", "routes/privacy.tsx"),
  route("nguon-anh", "routes/credits.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
