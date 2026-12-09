import { Arrow } from "./Arrow";
import { Icon } from "./Icon";
import { LEVELS } from "~/lib/courses";
import { INTERESTS, gradeRange } from "~/lib/interests";

const LEVEL_LINES: Record<number, string> = {
  1: "Học qua trò chơi, robot",
  2: "Python, web, game",
  3: "App, AI, Vibe Coding",
};

type Props = { onHome?: boolean; current?: "khoa-hoc" };

const chev = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function SiteNav({ onHome = false, current }: Props) {
  const h = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Đến nội dung chính</a>
        <a className="nav__logo" href={onHome ? "#top" : "/"} aria-label="GENCO Academy, trang chủ">
          <img src="/brand/genco-logo-light.png" alt="GENCO" width="1300" height="395" />
        </a>
        <nav className="nav__links" aria-label="Menu chính">
          <div className="nav__item">
            <a className="nav__link" href="/khoa-hoc" aria-current={current === "khoa-hoc" ? "page" : undefined}>
              Khóa học {chev}
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Theo lớp của con</p>
                  {LEVELS.map((l) => (
                    <a key={l.level} href={`/khoa-hoc?cap=${l.level}`}>
                      {l.name} · {l.grades}<span>{LEVEL_LINES[l.level]}</span>
                    </a>
                  ))}
                </div>
                <div className="menu-col menu-interests span-6">
                  <p className="t-label">Con thích làm gì</p>
                  <div className="interest-grid">
                    {INTERESTS.map((i) => (
                      <a key={i.track} className="interest" href={`/khoa-hoc?mang=${i.track}`}>
                        <span className="interest__icon"><Icon name={i.icon} /></span>
                        <span className="interest__text">
                          <span className="interest__title">{i.title}<span className="interest__grade">{gradeRange(i.track)}</span></span>
                          <span className="interest__line">{i.line}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
                <a className="menu-card span-3 start-10" href="/khoa-hoc/lop-12-vibe-coding-build-ship">
                  <div className="panel">
                    <img className="frame__img" src="/assets/img/photo-f194219253-500.webp" alt="Bàn tay một bạn nhỏ đang gõ phím laptop, nhìn từ trên xuống" />
                  </div>
                  <span className="t-card">Vibe Coding lớp 12</span>
                  <span className="t-small muted">Dùng AI làm sản phẩm thật</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={h("lo-trinh")}>Lộ trình</a></div>
          <div className="nav__item"><a className="nav__link" href={h("hoc-phi")}>Học phí</a></div>
          <div className="nav__item"><a className="nav__link" href={h("hoi-dap")}>Hỏi đáp</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={h("dang-ky")}>Đăng ký học thử<Arrow /></a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Mở menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
