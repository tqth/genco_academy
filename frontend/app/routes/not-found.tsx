import type { Route } from "./+types/not-found";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";

export const meta: Route.MetaFunction = () => [
  { title: "Không tìm thấy trang | GENCO Academy" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <section className="section" aria-labelledby="nf-h">
          <div className="wrap">
            <div className="grid grid--top grid--grow">
              <div className="span-5 col-head">
                <h1 id="nf-h">Không tìm thấy trang này</h1>
                <p className="t-lead">Đường dẫn có thể đã đổi. Anh chị xem danh sách khóa học hoặc về trang chủ.</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/khoa-hoc">Xem các khóa học</a>
                  <a className="btn btn--secondary" href="/">Về trang chủ</a>
                </div>
              </div>
              <div className="frame frame--photo frame--stretch span-6 start-7">
                <img className="frame__img" src="/assets/img/photo-f194219253.webp"
                  srcSet="/assets/img/photo-f194219253-500.webp 500w, /assets/img/photo-f194219253-960.webp 960w, /assets/img/photo-f194219253.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 1100px" width="1280" height="853"
                  alt="Bàn tay một bạn nhỏ trên bàn phím laptop, nhìn từ trên xuống" decoding="async" data-source="library" data-subject="trẻ em dùng laptop" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
