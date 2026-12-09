import type { Route } from "./+types/privacy";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  seo({ title: "Bảo mật thông tin | GENCO Academy", description: "GENCO Academy thu những thông tin gì khi phụ huynh đăng ký học thử và dùng chúng ra sao.", path: "/chinh-sach-bao-mat" });

export default function Privacy() {
  return (
    <>
      <SiteNav />
      <main id="top" className="page-flow">
        <section className="section" aria-labelledby="pv-h">
          <div className="wrap stack-4 prose">
            <h1 id="pv-h">Bảo mật thông tin</h1>
            <p className="t-lead">Khi đăng ký học thử, anh chị gửi cho GENCO: họ tên phụ huynh, số điện thoại, lớp của con, khóa quan tâm, hình thức học và ghi chú.</p>
            <p>GENCO chỉ dùng các thông tin này để gọi lại, tư vấn khóa học và hẹn buổi học thử. GENCO không bán hay chia sẻ thông tin cho bên khác.</p>
            <p>Website không dùng cookie quảng cáo. Muốn xóa thông tin đã gửi, anh chị báo GENCO qua số điện thoại hoặc Zalo của trung tâm.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
