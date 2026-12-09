import { data } from "react-router";

import type { Route } from "./+types/course";
import { Arrow } from "~/components/Arrow";
import { JsonLd } from "~/components/JsonLd";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";
import { site } from "~/config/site";
import { findCourse, formatVnd, type Course, classFormats } from "~/lib/courses";
import { seo } from "~/lib/seo";

export function loader({ params }: Route.LoaderArgs) {
  const course = findCourse(params.slug);
  if (!course) throw data("Không tìm thấy khóa học", { status: 404 });
  return { course, prereqs: course.prerequisite_slugs.map((s) => findCourse(s)).filter((c): c is Course => !!c) };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [{ title: "Không tìm thấy khóa học | GENCO Academy" }];
  const c = loaderData.course;
  const projects = c.projects.map((p) => p.name).join(", ");
  return seo({
    title: `${c.name} – lớp ${c.grade} | GENCO Academy`,
    description: `${c.sessions} buổi × 90 phút cho học sinh lớp ${c.grade}. ${projects ? `Con tự làm: ${projects}. ` : ""}${c.objective}`.slice(0, 300),
    path: `/khoa-hoc/${c.slug}`,
  });
};

export default function CoursePage({ loaderData }: Route.ComponentProps) {
  const { course: c, prereqs } = loaderData;
  const signup = `/?khoa=${c.slug}#dang-ky`;
  return (
    <>
      <SiteNav current="khoa-hoc" />
      <main id="top" className="page-flow">
        <section className="section" aria-labelledby="kh-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-7 stack-4">
                <p className="t-label muted"><a href="/khoa-hoc">Khóa học</a> / Lớp {c.grade} / {c.kind_label}</p>
                <h1 id="kh-h">{c.name}</h1>
                <p className="t-lead">{c.objective}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={signup}>Đăng ký học thử<Arrow /></a>
                  <a className="btn btn--secondary" href="#ke-hoach">Xem từng buổi</a>
                </div>
              </div>
              <dl className="span-4 start-9 rows course-facts">
                <div><dt>Dành cho</dt><dd>Học sinh lớp {c.grade}</dd></div>
                <div><dt>Thời lượng</dt><dd>{c.sessions_note.includes("(") ? c.sessions_note.replace(/^\d+/, `${c.sessions} buổi`) : `${c.sessions} buổi`} × 90 phút</dd></div>
                <div>
                  <dt>Học phí cả khóa</dt>
                  <dd className="fee-list">
                    {classFormats.map((f) => (
                      <span key={f.id}>{f.name}: <span data-assumed>{formatVnd(c.prices[f.id])}</span></span>
                    ))}
                  </dd>
                </div>
                <div><dt>Hình thức</dt><dd>Tại trung tâm hoặc online</dd></div>
                <div>
                  <dt>Cần học trước</dt>
                  <dd>
                    {c.prerequisite}
                    {prereqs.length > 0 && (
                      <span className="course-links">
                        {prereqs.map((p) => <a key={p.slug} className="link" href={`/khoa-hoc/${p.slug}`}>{p.name} (lớp {p.grade})</a>)}
                      </span>
                    )}
                  </dd>
                </div>
                {c.recommended && <div><dt>Nên biết thêm</dt><dd>{c.recommended}</dd></div>}
              </dl>
            </div>
          </div>
        </section>

        {c.projects.length > 0 && (
          <section className="section" aria-labelledby="sp-h">
            <div className="wrap stack-4">
              <h2 id="sp-h">{c.projects.length} sản phẩm con tự làm</h2>
              <div className="grid">
                {c.projects.map((p) => (
                  <article key={p.no} className="card span-4 stack-4">
                    <span className="step-num">{p.no}</span>
                    <h3 className="t-card">{p.name}</h3>
                    <p className="t-small muted">{p.no === 1 ? "Dễ" : p.no === c.projects.length ? "Khó nhất, tổng hợp cả khóa" : "Vừa"}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section" id="ke-hoach" aria-labelledby="kh-plan">
          <div className="wrap stack-4">
            <h2 id="kh-plan">Kế hoạch {c.sessions} buổi</h2>
            <p className="muted">Dòng tô màu là buổi làm sản phẩm.</p>
            <table className="plan-table">
              <thead><tr><th scope="col">Buổi</th><th scope="col">Học gì</th><th scope="col">Thực hành</th></tr></thead>
              <tbody>
                {c.schedule.map((s) => (
                  <tr key={s.no} className={s.is_project ? "is-project" : undefined}>
                    <td>{s.no}</td><td>{s.content}</td><td>{s.practice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <SiteFooter signupHref={signup} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: c.name,
          description: c.objective,
          inLanguage: "vi",
          educationalLevel: `Lớp ${c.grade}`,
          provider: { "@type": "EducationalOrganization", name: site.name, ...(site.url ? { sameAs: site.url } : {}) },
          hasCourseInstance: [
            { "@type": "CourseInstance", courseMode: "Onsite", courseWorkload: `PT${c.sessions * 90}M` },
            { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${c.sessions * 90}M` },
          ],
          offers: { "@type": "Offer", price: c.price, priceCurrency: "VND", category: "Paid" },
        }}
      />
    </>
  );
}
