import { useEffect, useMemo, useState } from "react";

import type { Route } from "./+types/courses";
import { CourseCard } from "~/components/CourseCard";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";
import { LEVELS, courses, tracks } from "~/lib/courses";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  seo({
    title: `${courses.length} khóa học lập trình và AI cho lớp 1–12 | GENCO Academy`,
    description:
      "Danh sách khóa Scratch, robotics, Python, web, app, AI, AI Agent và Vibe Coding theo từng lớp, kèm số buổi, sản phẩm con làm và học phí.",
    path: "/khoa-hoc",
  });

type Filter = { level: number | null; track: string | null };

function readFilter(): Filter {
  const q = new URLSearchParams(window.location.search);
  const level = Number(q.get("cap"));
  const track = q.get("mang");
  return { level: level >= 1 && level <= 3 ? level : null, track: track && track in tracks ? track : null };
}

function writeFilter(f: Filter) {
  const q = new URLSearchParams();
  if (f.level) q.set("cap", String(f.level));
  if (f.track) q.set("mang", f.track);
  const s = q.toString();
  window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
}

export default function Courses() {
  const [filter, setFilter] = useState<Filter>({ level: null, track: null });
  useEffect(() => setFilter(readFilter()), []);

  const update = (next: Filter) => {
    setFilter(next);
    writeFilter(next);
  };

  const shown = useMemo(
    () => courses.filter((c) => (!filter.level || c.level === filter.level) && (!filter.track || c.track === filter.track)),
    [filter],
  );
  const availableTracks = Object.entries(tracks).filter(([key]) =>
    courses.some((c) => c.track === key && (!filter.level || c.level === filter.level)),
  );

  return (
    <>
      <SiteNav current="khoa-hoc" />
      <main id="top" className="page-flow">
        <section className="section page-head" aria-labelledby="ds-h">
          <div className="wrap stack-4">
            <h1 id="ds-h">Khóa học lập trình và AI cho lớp 1–12</h1>
            <p className="t-lead muted">Mỗi buổi 90 phút. Bấm vào khóa để xem từng buổi học gì và con làm sản phẩm nào.</p>
            <div className="chips" role="group" aria-label="Lọc theo cấp">
              <button type="button" className="chip" aria-pressed={!filter.level} onClick={() => update({ ...filter, level: null })}>Tất cả cấp</button>
              {LEVELS.map((l) => (
                <button key={l.level} type="button" className="chip" aria-pressed={filter.level === l.level}
                  onClick={() => update({ level: l.level, track: null })}>
                  {l.name} ({l.grades})
                </button>
              ))}
            </div>
            <div className="chips" role="group" aria-label="Lọc theo mảng">
              <button type="button" className="chip" aria-pressed={!filter.track} onClick={() => update({ ...filter, track: null })}>Mọi mảng</button>
              {availableTracks.map(([key, label]) => (
                <button key={key} type="button" className="chip" aria-pressed={filter.track === key}
                  onClick={() => update({ ...filter, track: key })}>
                  {label}
                </button>
              ))}
            </div>
            <p className="t-small muted" role="status">{shown.length} khóa</p>
          </div>
        </section>
        <section className="section" aria-label="Danh sách khóa học">
          <div className="wrap">
            {LEVELS.map((l) => [l, shown.filter((c) => c.level === l.level)] as const)
              .filter(([, list]) => list.length > 0)
              .map(([l, list]) => (
                <div key={l.level} className="grade-group" aria-labelledby={`cap-${l.level}`}>
                  <h2 id={`cap-${l.level}`} className="grade-group__h">
                    {l.name} · {l.grades} <span className="muted">{list.length} khóa</span>
                  </h2>
                  <div className="grid">
                    {list.map((c) => <CourseCard key={c.slug} course={c} />)}
                  </div>
                </div>
              ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
