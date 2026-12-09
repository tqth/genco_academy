# PRD – Website GENCO Academy

## 1. Mục tiêu
- Phụ huynh hiểu trong 5 giây: GENCO dạy lập trình & AI cho con lớp 1–12, học offline hoặc online, mỗi buổi 90 phút, mỗi khóa con làm 2–3 sản phẩm.
- Tìm đúng khóa theo lớp/mảng, xem từng buổi học gì, học phí, rồi **đăng ký học thử**.
- **Chuẩn SEO:** HTML pre-render, title/description riêng từng trang, Open Graph, dữ liệu có cấu trúc (JSON-LD `EducationalOrganization`, `Course`), sitemap.xml, robots.txt.
- **Ít chữ, cuốn hút:** ~30–40 chữ mỗi màn hình trên trang chủ; chi tiết dài nằm ở trang khóa học.
- Chi phí vận hành 0đ.

## 2. Người dùng
- **Phụ huynh (chính):** chủ yếu dùng điện thoại.
- **Học sinh cấp 3:** tự tìm khóa Web, AI, Vibe Coding.

## 3. Trang

| Trang | Đường dẫn | Nội dung |
|---|---|---|
| Trang chủ | `/` | Hero · tuyên ngôn (chắc căn bản → tự làm sản phẩm) · 3 cấp học + học phí từ · cách một khóa diễn ra (3 bước) · lộ trình đến Vibe Coding · học phí · câu hỏi thường gặp · form đăng ký học thử · chân trang |
| Khóa học | `/khoa-hoc` | Tất cả khóa, lọc theo cấp / lớp / mảng (lọc phía client, không tải lại) |
| Chi tiết khóa | `/khoa-hoc/:slug` | Lớp, loại, số buổi × 90 phút, cần học trước (link), mục tiêu, các project, kế hoạch từng buổi, học phí, nút đăng ký (điền sẵn khóa) |
| 404 | `*` | Link về trang chủ và danh sách khóa |

## 4. API (FastAPI)

| Method | Path | Mô tả |
|---|---|---|
| GET | `/api/health` | Kiểm tra sống (dùng để "đánh thức" server free) |
| GET | `/api/courses?level=&grade=&track=` | Danh sách khóa (tóm tắt) |
| GET | `/api/courses/{slug}` | Chi tiết khóa |
| POST | `/api/leads` | Đăng ký học thử: `parent_name`, `phone`, `grade`, `course_slug?`, `mode` (offline/online), `note?`, honeypot `website` |

**Lead validation:** tên 2–80 ký tự; SĐT Việt Nam (`0` hoặc `+84` + 9 số, đầu 3/5/7/8/9); lớp 1–12; kiểu lớp thuộc `nhom-5`/`1-2`/`1-1`; ghi chú ≤ 500; tối đa 5 lần/phút/IP; honeypot có giá trị → trả 201 nhưng không lưu.

## 5. Học phí
Giá mỗi học viên = đơn giá/buổi theo cấp × hệ số kiểu lớp × số buổi của khóa, làm tròn 10.000đ/buổi
(giá mẫu, sửa trong `backend/app/config.py` → export lại):
- Đơn giá lớp tiêu chuẩn (tối đa 5 bạn): cấp 1: 150.000đ · cấp 2: 180.000đ · cấp 3: 220.000đ.
- Lớp 1 kèm 2: × 1,6 · lớp 1 kèm 1: × 2,4.
- Trang chủ: bảng kiểu lớp × cấp. Trang khóa: tổng học phí cả 3 kiểu lớp. Thẻ khóa: "từ" giá lớp tiêu chuẩn.
- Form đăng ký có ô "Kiểu lớp" (`class_format`: `nhom-5` | `1-2` | `1-1`), chọn sẵn qua `?kieu=`.

## 6. Giai đoạn
1. **MVP (đang làm):** các trang trên + API khóa học + đăng ký lưu DB.
2. Trang quản trị: danh sách đăng ký + trạng thái, lịch khai giảng, sửa học phí/thông tin.
3. Trợ lý AI tư vấn khóa, bài test xếp lớp, góc sản phẩm học sinh (khi có nội dung thật).

## 7. Trường hợp biên
- "Cần học trước" khớp tên khóa khác → link; không khớp → chữ thường.
- Khóa không có project (Capstone chia giai đoạn) vẫn hiển thị đúng.
- Số buổi dạng "16 (12–20 tùy dự án)" → 16.
- Form: SĐT sai, mất mạng, server đang "ngủ" (hiện "Đang gửi…"), gửi trùng (khóa nút).
- Trang khóa không tồn tại → 404.
