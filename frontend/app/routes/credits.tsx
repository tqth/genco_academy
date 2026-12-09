import type { Route } from "./+types/credits";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";
import credits from "../../public/assets/img/credits.json";

export const meta: Route.MetaFunction = () => [
  { title: "Nguồn ảnh minh họa | GENCO Academy" },
  { name: "robots", content: "noindex" },
];

type Photo = { id: string; alt: string; by: string; licence: string; licenceUrl: string; page: string; source: string };

export default function Credits() {
  const photos = credits.photos as Photo[];
  return (
    <>
      <SiteNav />
      <main id="top" className="page-flow">
        <section className="section" aria-labelledby="cr-h">
          <div className="wrap stack-4">
            <h1 id="cr-h">Nguồn ảnh minh họa</h1>
            <p className="t-lead muted">Ảnh trên website là ảnh minh họa có giấy phép mở, không phải ảnh lớp học của GENCO.</p>
            <ul className="rows">
              {photos.map((p) => (
                <li key={p.id}>
                  <span className="rows__name"><a href={p.page} rel="noopener">{p.alt}</a></span>
                  <p>{p.by}, {p.source}</p>
                  <span className="rows__value"><a href={p.licenceUrl} rel="noopener">{p.licence}</a></span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
