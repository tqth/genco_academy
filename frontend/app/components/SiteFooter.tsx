import { Arrow } from "./Arrow";
import { site } from "~/config/site";

type Props = { onHome?: boolean; signupHref?: string };

export function SiteFooter({ onHome = false, signupHref }: Props) {
  const h = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const signup = signupHref ?? h("dang-ky");
  return (
    <>
      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--photo">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Cho con học thử một buổi</h2>
                <p className="t-lead">Mỗi buổi 90 phút, tại trung tâm hoặc online.</p>
              </div>
              <a className="btn btn--primary" href={signup}>Đăng ký học thử<Arrow /></a>
            </div>
            <div className="close__media">
              <img
                src="/assets/img/photo-f116295263.webp"
                srcSet="/assets/img/photo-f116295263-500.webp 500w, /assets/img/photo-f116295263-960.webp 960w, /assets/img/photo-f116295263.webp 1280w"
                sizes="(max-width: 1023px) 200vw, 1280px"
                width="1280" height="901"
                alt="Bo mạch micro:bit nằm cạnh hộp đựng, loại bo mạch học sinh lớp 4 dùng để làm xúc xắc điện tử"
                loading="lazy" decoding="async" data-source="library" data-subject="micro:bit"
              />
            </div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href={onHome ? "#top" : "/"} aria-label="GENCO Academy, trang chủ">
                  <img src="/brand/genco-logo-dark.png" alt="GENCO" width="1300" height="395" />
                </a>
                <p className="footer__lede">Lập trình và AI cho học sinh lớp 1–12.</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Khóa học</h3>
                <ul>
                  <li><a href="/khoa-hoc?cap=1">Cấp 1</a></li>
                  <li><a href="/khoa-hoc?cap=2">Cấp 2</a></li>
                  <li><a href="/khoa-hoc?cap=3">Cấp 3</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Lộ trình</h3>
                <ul>
                  <li><a href={h("cach-hoc")}>Cách học</a></li>
                  <li><a href={h("lo-trinh")}>Đến Vibe Coding</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Học phí</h3>
                <ul>
                  <li><a href={h("hoc-phi")}>Giá theo kiểu lớp</a></li>
                  <li><a href={h("hoi-dap")}>Hỏi đáp</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Liên hệ</h3>
                <ul>
                  <li><a href={signup}>Đăng ký học thử</a></li>
                  <li><a href="/chinh-sach-bao-mat">Bảo mật thông tin</a></li>
                  {site.zalo && <li><a href={site.zalo} rel="noopener">Zalo</a></li>}
                  {site.facebook && <li><a href={site.facebook} rel="noopener">Facebook</a></li>}
                  {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>}
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; {new Date().getFullYear()} GENCO Academy</span>
              <a className="credits" href="/nguon-anh">Ảnh minh họa từ Wikimedia Commons</a>
            </div>
          </div>
        </div>
      </footer>
      <nav className="actionbar" aria-label="Thao tác nhanh">
        <a className="btn btn--primary" href={signup}>Đăng ký học thử</a>
      </nav>
    </>
  );
}
