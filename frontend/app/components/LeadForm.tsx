import { useEffect, useRef } from "react";

import { site } from "~/config/site";
import { classFormats, courses, coursesByGrade } from "~/lib/courses";

// SĐT Việt Nam: 0 hoặc +84, đầu 3/5/7/8/9, 10 số; cho phép dấu cách và dấu chấm. Server kiểm tra lại.
const PHONE_PATTERN = "(\+84|0)[ .]*[35789]([ .]*[0-9]){8}";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Form đăng ký học thử. system.js của kit kiểm tra từng ô và gửi FormData tới data-endpoint.
 * Có VITE_WEB3FORMS_KEY → gửi qua Web3Forms (về email), không thì gửi tới backend /api/leads.
 */
export function LeadForm() {
  const web3forms = site.web3formsKey !== "";
  const endpoint = web3forms ? WEB3FORMS_ENDPOINT : `${site.apiUrl}/api/leads`;
  const courseRef = useRef<HTMLSelectElement>(null);
  const gradeRef = useRef<HTMLSelectElement>(null);
  const formatRef = useRef<HTMLSelectElement>(null);

  // /?khoa=<slug>#dang-ky (từ trang khóa học), /?lop=<n>, /?kieu=<1-1|1-2|nhom-5>: chọn sẵn khóa / lớp / kiểu lớp.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const slug = query.get("khoa");
    const lop = Number(query.get("lop"));
    const kieu = query.get("kieu");
    if (kieu && formatRef.current && classFormats.some((f) => f.id === kieu)) formatRef.current.value = kieu;
    if (lop >= 1 && lop <= 12 && gradeRef.current) gradeRef.current.value = String(lop);
    const course = courses.find((c) => c.slug === slug);
    if (course && courseRef.current && gradeRef.current) {
      courseRef.current.value = course.slug;
      gradeRef.current.value = String(course.grade);
    }
  }, []);

  return (
    <form
      className="form"
      action={endpoint}
      method="post"
      data-endpoint={endpoint}
      data-sent="Đã nhận đăng ký học thử. GENCO sẽ gọi lại cho anh chị để hẹn lịch."
      data-sending="Đang gửi…"
      data-failed="Chưa gửi được: mạng hoặc máy chủ đang bận. Thông tin vẫn còn trong form, anh chị bấm gửi lại nhé."
      data-fix="Còn {n} ô cần sửa."
      noValidate
    >
      {web3forms && (
        <>
          <input type="hidden" name="access_key" value={site.web3formsKey} />
          <input type="hidden" name="subject" value="Đăng ký học thử mới từ website GENCO Academy" />
          <input type="hidden" name="from_name" value={site.name} />
        </>
      )}
      <div className="field">
        <label htmlFor="f-name">Họ tên phụ huynh</label>
        <input id="f-name" name="parent_name" type="text" autoComplete="name" required minLength={2} maxLength={80} aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>Ghi họ tên phụ huynh, ít nhất 2 chữ.</p>
      </div>
      <div className="field">
        <label htmlFor="f-phone">Số điện thoại</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern={PHONE_PATTERN} maxLength={16} aria-describedby="f-phone-err" />
        <p className="field__error" id="f-phone-err" hidden>Ghi số di động 10 số, bắt đầu bằng 03, 05, 07, 08 hoặc 09.</p>
      </div>
      <div className="field">
        <label htmlFor="f-grade">Con đang học lớp</label>
        <select id="f-grade" name="grade" required defaultValue="" ref={gradeRef} aria-describedby="f-grade-err">
          <option value="" disabled>Chọn lớp</option>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
            <option key={g} value={g}>Lớp {g}</option>
          ))}
        </select>
        <p className="field__error" id="f-grade-err" hidden>Chọn lớp của con.</p>
      </div>
      <div className="field">
        <label htmlFor="f-mode">Hình thức học</label>
        <select id="f-mode" name="mode" defaultValue="offline">
          <option value="offline">Tại trung tâm</option>
          <option value="online">Online</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-format">Kiểu lớp</label>
        <select id="f-format" name="class_format" defaultValue="nhom-5" ref={formatRef}>
          {classFormats.map((f) => (
            <option key={f.id} value={f.id}>{f.name} ({f.size.toLowerCase()})</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-course">Khóa quan tâm (không bắt buộc)</label>
        <select id="f-course" name="course_slug" defaultValue="" ref={courseRef}>
          <option value="">Chưa biết, nhờ GENCO tư vấn</option>
          {coursesByGrade(courses).map(([grade, list]) => (
            <optgroup key={grade} label={`Lớp ${grade}`}>
              {list.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="f-note">Ghi chú (không bắt buộc)</label>
        <textarea id="f-note" name="note" maxLength={500} rows={3} aria-describedby="f-note-err" />
        <p className="field__error" id="f-note-err" hidden>Ghi chú tối đa 500 ký tự.</p>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        {/* Web3Forms từ chối bài gửi có ô "botcheck" được điền; backend dùng ô "website". */}
        <input id="f-website" name={web3forms ? "botcheck" : "website"} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="btn-row"><button className="btn btn--primary" type="submit">Đăng ký học thử</button></div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small">GENCO gọi lại trong giờ làm việc để hẹn buổi học thử.</p>
    </form>
  );
}
