import type { Route } from "./+types/home";
import { Arrow } from "~/components/Arrow";
import { GradeExplorer } from "~/components/GradeExplorer";
import { Icon } from "~/components/Icon";
import { JsonLd } from "~/components/JsonLd";
import { LeadForm } from "~/components/LeadForm";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteNav } from "~/components/SiteNav";
import { site } from "~/config/site";
import { LEVELS, courses, findCourse, formatVnd, pricePerSession, classFormats } from "~/lib/courses";
import type { IconName } from "~/lib/interests";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "GENCO Academy: lớp học lập trình và AI cho học sinh lớp 1–12",
    description:
      "Scratch, robot, Python, web, app, AI và Vibe Coding. Mỗi buổi 90 phút, học tại trung tâm hoặc online; mỗi khóa con tự làm 2–3 sản phẩm.",
    path: "/",
  });

export const links: Route.LinksFunction = () => [
  { rel: "modulepreload", href: "/assets/moments/moments.js" },
  { rel: "modulepreload", href: "/assets/moments/lib.js" },
  { rel: "modulepreload", href: "/assets/moments/word-highlight/moment.js" },
  { rel: "preload", as: "image", href: "/assets/img/photo-f119216398-960.webp", imageSrcSet: HERO_SRCSET, imageSizes: HERO_SIZES },
];

const HERO_SRCSET =
  "/assets/img/photo-f119216398-500.webp 500w, /assets/img/photo-f119216398-960.webp 960w, /assets/img/photo-f119216398-1280.webp 1280w, /assets/img/photo-f119216398.webp 1920w";
const HERO_SIZES = "(max-width: 1023px) 100vw, 1100px";


const PATH = [
  { when: "Lớp 1–5", what: "Tư duy lập trình", line: "Kéo thả khối lệnh, điều khiển robot.", made: ["Game bắt táo", "Robot dò line"], icons: [["scratch", "Scratch", 29]] },
  { when: "Lớp 6–9", what: "Python và web", line: "Python và web HTML, CSS, JavaScript.", made: ["Game đoán số", "Website lớp học"], icons: [["python", "Python", 40], ["html", "HTML", 40], ["javascript", "JavaScript", 40]] },
  { when: "Lớp 10–11", what: "React, Flutter và AI", line: "Front-end, full-stack, Flutter, máy học.", made: ["To-do app", "Chatbot hỏi đáp theo tài liệu"], icons: [["react", "React", 40], ["flutter", "Flutter", 33]] },
  { when: "Lớp 12", what: "Vibe Coding", line: "Cần học trước: web full-stack, app di động, một ngôn ngữ.", made: ["App di động có backend và AI"], icons: [["python", "Python", 40], ["react", "React", 40], ["flutter", "Flutter", 33]] },
] as const;

const FAQ = [
  ["Con chưa biết gì về máy tính thì học được không", "Được. Lớp 1–2 bắt đầu bằng trò chơi không cần máy, robot Bee-Bot và ScratchJr kéo thả bằng hình."],
  ["Học online có khác học tại trung tâm", "Cùng chương trình, cùng số buổi 90 phút. Online học trực tiếp với giáo viên qua video."],
  ["Con học AI từ lớp mấy", "Từ lớp 7. Lớp 1–6 tập trung tư duy và code căn bản. Lớp 7 dùng AI tạo ảnh, video, nhạc có giáo viên hướng dẫn; từ lớp 10 học AI và máy học bài bản."],
  ["Một khóa học kéo dài bao lâu", "Từ 6 đến 24 buổi tùy khóa, mỗi buổi 90 phút. Số buổi và bài học từng buổi ghi ở trang của khóa."],
  ["Nên chọn lớp 5 bạn hay học kèm riêng", "Lớp tối đa 5 bạn hợp với đa số các con: có bạn cùng làm dự án, học phí thấp nhất. Lớp 1 kèm 1 hoặc 1 kèm 2 hợp khi con cần đi theo tốc độ riêng hoặc ôn thi."],
] as const;

const VALUES: { icon: IconName; title: string; line: string }[] = [
  { icon: "puzzle", title: "Học chắc căn bản", line: "Khóa căn bản dạy 100% kiến thức nền. Không nhảy cóc, không học vẹt." },
  { icon: "trophy", title: "Học xong là có sản phẩm", line: "Mỗi khóa 2–3 sản phẩm từ dễ đến khó; phần lớn khóa kết thúc bằng buổi con trình diễn." },
  { icon: "sparkles", title: "Môn AI học đúng lúc", line: "Lớp 1–6 chưa học AI. Sản phẩm AI chỉ đưa lên mạng khi con đã học làm web, app." },
  { icon: "listChecks", title: "Kế hoạch công khai từng buổi", line: "Phụ huynh xem trước buổi nào học gì, làm gì, ngay trên trang của mỗi khóa." },
];

// Dải ảnh dưới đoạn "Cách GENCO dạy": học căn bản → làm sản phẩm → dự án lớn hơn.
const STRIP: [string, number, number, string, string, string][] = [
  ["f47738076", 960, 807, "Bo mạch micro:bit nhìn cận cảnh, có nút bấm và các chân cắm", "bo mạch micro:bit",
    "/assets/img/photo-f47738076-500.webp 500w, /assets/img/photo-f47738076-960.webp 960w"],
  ["f96809921", 1280, 853, "Một robot lắp từ khung nhôm, bánh xe và động cơ, đặt trên sàn thi đấu", "robot tự lắp",
    "/assets/img/photo-f96809921-500.webp 500w, /assets/img/photo-f96809921-960.webp 960w, /assets/img/photo-f96809921.webp 1280w"],
  ["f56893511", 1280, 848, "Một bạn học sinh cúi sát quan sát máy in 3D đang in mô hình", "học sinh và máy in 3D",
    "/assets/img/photo-f56893511-500.webp 500w, /assets/img/photo-f56893511-960.webp 960w, /assets/img/photo-f56893511.webp 1280w"],
];

const floatCourse = findCourse("lop-6-python-co-ban-1");

export default function Home() {
  const minPrice = formatVnd(pricePerSession["1"]);
  return (
    <>
      <SiteNav onHome />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />Học tại trung tâm hoặc online</p>
                <h1 id="hero-h">Lớp học lập trình và AI cho học sinh lớp 1–12</h1>
                <p className="hero__lead">
                  Con học chắc căn bản rồi tự làm 2–3 sản phẩm mỗi khóa: game, robot, website, app. Mỗi buổi 90 phút, từ{" "}
                  <span data-assumed>{minPrice}</span>.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#dang-ky">Đăng ký học thử<Arrow /></a>
                  <a className="btn btn--secondary" href="/khoa-hoc">Xem {courses.length} khóa học</a>
                </div>
                <dl className="hero-stats">
                  <div><dt>Khóa học</dt><dd>{courses.length}</dd></div>
                  <div><dt>Từ lớp</dt><dd>1 đến 12</dd></div>
                  <div><dt>Sản phẩm mỗi khóa</dt><dd>2–3</dd></div>
                </dl>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src="/assets/img/photo-f119216398.webp"
                  srcSet={HERO_SRCSET}
                  sizes={HERO_SIZES}
                  width="1920" height="1280"
                  alt="Một bạn học sinh tiểu học đang gõ bàn phím, mắt nhìn màn hình máy tính"
                  style={{ ["--ly-pos" as string]: "50% 40%" }}
                  fetchPriority="high" decoding="async" data-source="library" data-subject="học sinh học máy tính"
                />
                {floatCourse && (
                  <div className="ly-float">
                    <div className="ly-float__row"><span>Lớp {floatCourse.grade} · Python</span><span>Buổi 7–8</span></div>
                    <div className="ly-float__title">Project 2: tự viết game đoán số</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section statement" id="cach-hoc" data-moment="word-highlight" aria-label="Cách GENCO dạy">
          <div className="wrap">
            <p className="t-label">Cách GENCO dạy</p>
            <p className="mo-wh__text">
              Khóa căn bản chỉ dạy căn bản, dạy cho thật chắc. Học xong một kiến thức, con dùng ngay để làm một sản phẩm nhỏ, nên cuối khóa con có 2–3 dự án <strong>tự tay làm</strong> từ dễ đến khó.
            </p>
            <div className="grid fill statement-strip">
              {STRIP.map(([id, w, h, alt, subject, srcs]) => (
                <div key={id} className="frame frame--photo span-4">
                  <img
                    className="frame__img"
                    src={`/assets/img/photo-${id}-960.webp`}
                    srcSet={srcs}
                    sizes="(max-width: 767px) 100vw, 640px"
                    width={w} height={h} alt={alt}
                    loading="lazy" decoding="async" data-source="library" data-subject={subject}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="con-lam-duoc-gi" style={{ ["--hm" as string]: 2 }} aria-labelledby="explorer-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="explorer-h">Con sẽ tự làm được gì ở lớp của mình</h2>
              <p>Bấm vào lớp của con để xem các khóa và sản phẩm con làm ra, từ dễ đến khó.</p>
            </div>
            <GradeExplorer />
          </div>
        </section>

        <section className="section ground-surface" id="vi-sao" style={{ ["--hm" as string]: 2 }} aria-labelledby="vi-sao-h">
          <div className="wrap">
            <div className="grid grid--top grid--grow">
              <div className="span-5 col-head">
                <h2 id="vi-sao-h">Bốn điều GENCO giữ ở mọi khóa</h2>
                <p className="t-lead">Để mỗi buổi 90 phút con ngồi học đều ra kết quả anh chị nhìn thấy được.</p>
              </div>
              <div className="span-6 start-7 frame frame--photo frame--stretch">
                <img
                  className="frame__img"
                  src="/assets/img/photo-f90755022-960.webp"
                  srcSet="/assets/img/photo-f90755022-500.webp 500w, /assets/img/photo-f90755022-960.webp 960w"
                  sizes="(max-width: 1023px) 100vw, 1100px" width="960" height="640"
                  alt="Mô hình xe robot do trẻ em lắp và lập trình" loading="lazy" decoding="async" data-source="library" data-subject="robot trẻ em"
                />
              </div>
            </div>
            <div className="grid values">
              {VALUES.map((v) => (
                <article key={v.title} className="span-3 value">
                  <span className="interest__icon value__icon"><Icon name={v.icon} size={22} /></span>
                  <h3 className="t-card">{v.title}</h3>
                  <p>{v.line}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="hoc-phi" aria-labelledby="hoc-phi-h">
          <div className="wrap">
            <div className="grid grid--top grid--grow">
              <div className="span-5 col-head">
                <h2 id="hoc-phi-h">Học phí theo cấp và kiểu lớp</h2>
                <p className="t-lead">Giá mỗi buổi 90 phút cho một học viên. Lớp càng ít bạn, giáo viên kèm càng sát.</p>
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th scope="col">Kiểu lớp</th>
                      {LEVELS.map((l) => <th key={l.level} scope="col">{l.name}<span>{l.grades}</span></th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {classFormats.map((f) => (
                      <tr key={f.id}>
                        <th scope="row">{f.name}<span>{f.size}</span></th>
                        {LEVELS.map((l) => (
                          <td key={l.level}><span data-assumed>{formatVnd(f.pricePerSession[String(l.level)])}</span></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <a className="link" href="/khoa-hoc">Xem từng khóa và kế hoạch từng buổi</a>
              </div>
              <div className="frame frame--photo frame--stretch span-6 start-7">
                <img
                  className="frame__img"
                  src="/assets/img/photo-f62850188.webp"
                  srcSet="/assets/img/photo-f62850188-500.webp 500w, /assets/img/photo-f62850188-960.webp 960w, /assets/img/photo-f62850188.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 1100px"
                  width="1280" height="853"
                  alt="Hai bạn nhỏ cùng lập trình trên laptop để điều khiển một robot lắp ghép"
                  loading="lazy" decoding="async" data-source="library" data-subject="trẻ em học robotics"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="mot-khoa-hoc" style={{ ["--hm" as string]: 2 }} aria-labelledby="steps-h">
          <div className="wrap">
            <div className="section-head"><h2 id="steps-h">Một khóa học qua 3 bước</h2></div>
            <div className="grid fill steps-grid">
              {[
                ["1", "Học thử một buổi", "Giáo viên xem con đang ở mức nào để gợi ý đúng khóa.", "f194219253", "Bàn tay một bạn nhỏ trên bàn phím laptop, nhìn từ trên xuống", 853],
                ["2", "Học chắc từng buổi", "Mỗi buổi một ý mới, học xong làm ngay trên máy.", "f15917113", "Bo mạch Arduino cắm dây, loại học sinh lớp 8 dùng làm đèn giao thông", 719],
                ["3", "Làm 2–3 sản phẩm", "Project từ dễ đến khó; buổi cuối con trình bày sản phẩm.", "f90755022", "Mô hình xe robot do trẻ em lắp và lập trình", 853],
              ].map(([n, title, line, id, alt, h]) => (
                <article key={n} className="card card--row card--open span-4">
                  <span className="step-num">{n}</span>
                  <h3>{title}</h3>
                  <p>{line}</p>
                  <div className="panel">
                    <img
                      className="frame__img"
                      src={`/assets/img/photo-${id}-960.webp`}
                      srcSet={`/assets/img/photo-${id}-500.webp 500w, /assets/img/photo-${id}-960.webp 960w, /assets/img/photo-${id}.webp 1280w`}
                      sizes="(max-width: 1023px) 200vw, 1000px"
                      width="960" height={Math.round(Number(h) * 0.75)}
                      alt={String(alt)} loading="lazy" decoding="async" data-source="library" data-subject={String(title)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-inverse" id="lo-trinh" style={{ ["--hm" as string]: 2 }} aria-labelledby="lo-trinh-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="lo-trinh-h">Lộ trình từ Scratch đến Vibe Coding</h2>
              <p>Vibe Coding chỉ mở khi con đã vững web, app di động và một ngôn ngữ lập trình.</p>
            </div>
            <ol className="grid path-line">
              {PATH.map((p) => (
                <li key={p.when} className="path-step span-3">
                  <p className="t-label path-step__when">{p.when}</p>
                  <h3 className="t-card">{p.what}</h3>
                  <p>{p.line}</p>
                  <div className="path-step__made">
                    <p className="t-small">Con làm ra</p>
                    <ul>{p.made.map((m) => <li key={m}>{m}</li>)}</ul>
                  </div>
                  <div className="path-tools">
                    {p.icons.map(([file, name, w]) => (
                      <img key={file} className="ic ic-40" src={`/assets/icons/${file}.svg`} alt={name} width={w} height="40" loading="lazy" />
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <div className="frame frame--photo fill path-photo">
              <img
                className="frame__img"
                src="/assets/img/photo-f11246513.webp"
                srcSet="/assets/img/photo-f11246513-500.webp 500w, /assets/img/photo-f11246513-960.webp 960w, /assets/img/photo-f11246513.webp 1280w"
                sizes="(max-width: 1023px) 100vw, 1280px" width="1280" height="663"
                alt="Một đội học sinh cấp 2 đứng cạnh các robot thi đấu tự lắp, đeo huy chương"
                style={{ ["--ly-pos" as string]: "50% 35%" }}
                loading="lazy" decoding="async" data-source="library" data-subject="học sinh thi robot"
              />
            </div>
          </div>
        </section>

        <section className="section" id="hoi-dap" style={{ ["--hm" as string]: 2 }} aria-labelledby="hoi-dap-h">
          <div className="wrap">
            <div className="grid grid--top grid--grow">
              <div className="span-5 col-head">
                <h2 id="hoi-dap-h">Câu hỏi thường gặp về khóa học</h2>
                <p>Chưa thấy điều anh chị cần biết, hãy để lại số điện thoại để GENCO gọi lại.</p>
                <a className="link" href="#dang-ky">Để lại số điện thoại</a>
              </div>
              <div className="faq span-6 start-7">
                {FAQ.map(([q, a]) => (
                  <div className="faq__item" key={q}>
                    <h3>{q}?</h3>
                    <p>{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="dang-ky" aria-labelledby="dang-ky-h">
          <div className="wrap">
            <div className="grid grid--top grid--grow">
              <div className="span-5 col-head">
                <h2 id="dang-ky-h">Đăng ký học thử</h2>
                <p className="t-lead">Để lại số điện thoại, GENCO gọi lại để xếp buổi học thử hợp với con.</p>
                {site.zalo && (
                  <a className="btn btn--secondary" href={site.zalo} rel="noopener">Nhắn Zalo cho GENCO</a>
                )}
                <div className="frame frame--photo col-photo">
                  <img
                    className="frame__img"
                    src="/assets/img/photo-f80616934-960.webp"
                    srcSet="/assets/img/photo-f80616934-500.webp 500w, /assets/img/photo-f80616934-960.webp 960w, /assets/img/photo-f80616934.webp 1280w"
                    sizes="(max-width: 1023px) 100vw, 520px" width="1280" height="960"
                    alt="Một phòng máy tính, học sinh ngồi theo dãy bàn, giáo viên đi kèm từng bạn"
                    loading="lazy" decoding="async" data-source="library" data-subject="phòng máy học sinh"
                  />
                </div>
              </div>
              <div className="span-6 start-7 form-panel">
                <LeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onHome />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: site.name,
          description: "Trung tâm dạy lập trình, AI, AI Agent và Vibe Coding cho học sinh lớp 1–12, học tại trung tâm hoặc online.",
          logo: (site.url || "") + "/brand/favicon-512.png",
          ...(site.url ? { url: site.url } : {}),
          ...(site.phone ? { telephone: site.phone } : {}),
          areaServed: "VN",
        }}
      />
    </>
  );
}
