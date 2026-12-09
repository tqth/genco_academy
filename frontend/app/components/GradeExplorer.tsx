import { useState } from "react";

import { Arrow } from "./Arrow";
import { Icon } from "./Icon";
import { courses, formatVnd } from "~/lib/courses";
import { INTERESTS } from "~/lib/interests";

const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);
const iconOf = (track: string) => INTERESTS.find((i) => i.track === track)?.icon ?? "code";

// Icon thật của công cụ con dùng trong khóa (đọc từ tên khóa); không có thì dùng icon theo mảng.
const TOOLS: [RegExp, string, string][] = [
  [/scratch/i, "scratch", "Scratch"],
  [/python/i, "python", "Python"],
  [/arduino/i, "arduino", "Arduino"],
  [/flutter|app di động/i, "flutter", "Flutter"],
  [/react|front-end|full-stack/i, "react", "React"],
  [/javascript/i, "javascript", "JavaScript"],
  [/godot/i, "godot", "Godot"],
  [/html|web/i, "html", "HTML"],
];
const toolOf = (name: string) => TOOLS.find(([re]) => re.test(name));

/** Phụ huynh bấm lớp của con → thấy các khóa và sản phẩm con sẽ tự làm. */
export function GradeExplorer() {
  const [grade, setGrade] = useState(3);
  const list = courses.filter((c) => c.grade === grade);
  const products = list.reduce((n, c) => n + c.projects.length, 0);
  const minSessions = Math.min(...list.map((c) => c.sessions));

  return (
    <div className="explorer">
      <div className="explorer__grades" role="group" aria-label="Chọn lớp của con">
        {GRADES.map((g) => (
          <button key={g} type="button" className="explorer__grade" aria-pressed={g === grade} onClick={() => setGrade(g)}>
            <span className="explorer__grade-label">Lớp</span>
            <span className="explorer__grade-no">{g}</span>
          </button>
        ))}
      </div>
      <div className="explorer__body">
      <ul className="explorer__list" aria-live="polite">
        {list.map((c) => (
          <li key={c.slug}>
            <a className="explorer__row" href={`/khoa-hoc/${c.slug}`}>
              {(() => {
                const tool = toolOf(c.name);
                return tool ? (
                  <span className="explorer__tool"><img className="ic" src={`/assets/icons/${tool[1]}.svg`} alt={tool[2]} width="32" height="32" loading="lazy" /></span>
                ) : (
                  <span className="interest__icon"><Icon name={iconOf(c.track)} /></span>
                );
              })()}
              <span className="explorer__main">
                <span className="explorer__name">{c.name}</span>
                <span className="explorer__projects">
                  {c.projects.map((p, i) => (
                    <span key={p.no}>
                      {i > 0 && <span className="explorer__arrow" aria-hidden="true">→</span>}
                      {p.name}
                    </span>
                  ))}
                </span>
              </span>
              <span className="explorer__meta">
                <span>{c.sessions} buổi</span>
                <span className="muted">từ <span data-assumed>{formatVnd(c.price)}</span></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <aside className="explorer__aside ground-inverse" aria-live="polite">
        <p className="t-label muted">Lớp {grade} tại GENCO</p>
        <dl className="explorer__stats">
          <div><dt>khóa để con chọn</dt><dd>{list.length}</dd></div>
          <div><dt>sản phẩm con tự làm, nếu học hết các khóa</dt><dd>{products}</dd></div>
          <div><dt>buổi là khóa ngắn nhất, mỗi buổi 90 phút</dt><dd>{minSessions}</dd></div>
        </dl>
        <a className="btn btn--primary" href={`/?lop=${grade}#dang-ky`} onClick={() => preselectGrade(grade)}>
          Đăng ký học thử cho con lớp {grade}<Arrow />
        </a>
      </aside>
      </div>
    </div>
  );
}

/** Cùng trang: điền sẵn lớp vào form đăng ký. */
function preselectGrade(grade: number) {
  const select = document.getElementById("f-grade") as HTMLSelectElement | null;
  if (select) select.value = String(grade);
}
