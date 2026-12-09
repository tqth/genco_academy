import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import type { Route } from "./+types/root";
import appCss from "./app.css?url";

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
];
const KIT_JS = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400..700&family=Libre+Franklin:wght@400..600&display=swap",
  },
  ...KIT_CSS.map((href) => ({ rel: "stylesheet", href })),
  { rel: "stylesheet", href: appCss },
  { rel: "icon", href: "/brand/favicon.png", type: "image/png" },
  { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
];

// Chạy trước khi vẽ: chữ của hero chờ motion.js (tối đa 700ms), moment chờ script (tối đa 2.5s).
const HEAD_SCRIPT =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-type="service" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script src="/assets/backgrounds/backgrounds.js" />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** Nạp script của kit sau khi React hydrate xong, để kit không sửa DOM trước React. */
function useKitScripts() {
  useEffect(() => {
    for (const src of KIT_JS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.append(s);
    }
  }, []);
}

export default function App() {
  useKitScripts();
  return <Outlet />;
}

export function ErrorBoundary() {
  return (
    <main id="top" className="section">
      <div className="wrap stack-4">
        <h1>Trang đang gặp lỗi</h1>
        <p className="t-lead">Vui lòng tải lại trang hoặc quay về trang chủ.</p>
        <a className="btn btn--primary" href="/">Về trang chủ</a>
      </div>
    </main>
  );
}
