# Progress – Nhật ký quyết định

## 2026-12-09
**Quyết định (phỏng vấn chủ trung tâm):**
- Hình thức học: cả offline và online.
- Học phí: hiển thị giá cụ thể (hiện là giá mẫu, chủ trung tâm sẽ sửa).
- Đăng ký: form trên web + nút Zalo.
- Thông tin liên hệ: chưa có → dùng chỗ trống trong `src/config/site.ts`.

**Quyết định kỹ thuật:**
- Astro + Tailwind thay vì HTML thuần: có ~55 trang chi tiết khóa học sinh tự động từ `chuong-trinh/`.
- Cloudflare Pages thay vì Vercel: gói miễn phí của Vercel (Hobby) chỉ cho mục đích phi thương mại.
- Web3Forms cho form: miễn phí, không cần server, chỉ cần một access key tạo bằng email.
- Học phí tính = đơn giá/buổi theo cấp × số buổi, để chỉ phải sửa 1 chỗ.

**Đổi công nghệ (theo yêu cầu chủ trung tâm, cùng ngày):** React (frontend) + FastAPI (backend) thay cho Astro.
- Frontend: React Router framework mode, `ssr:false` + `prerender` để mọi trang công khai là HTML tĩnh (SEO).
- Backend: FastAPI + SQLModel; SQLite khi chạy máy, Postgres (Neon) khi deploy; chưa dùng Alembic ở MVP (create_all), thêm khi có trang quản trị.
- Nội dung khóa học vẫn từ `chuong-trinh/`: backend phân tích, xuất `frontend/app/data/courses.json` cho build.
- Trang chủ gộp Lộ trình + Học phí + Đăng ký để ít trang, ít chữ; trang riêng chỉ cho danh sách & chi tiết khóa.

**Thiết kế (skill design-taste-frontend, kết quả chia ngẫu nhiên của skill):**
- Loại trang: service. Hero `split`, nav `nav-mega`, close `close-photo`, footer `footer-dark`, nhịp `dark-band`, nút `arrow`, logo thật của GENCO thay mark.
- Màu: dùng màu riêng của logo qua `start.mjs brand` (nền trắng, chữ navy #011027, nút cam #FE8A03 chữ navy).
- Font: bộ thứ 3 được chia (Source Serif 4 + Libre Franklin) vì 2 bộ đầu (Gabarito/Figtree, Host Grotesk) **không có tiếng Việt**.
- Moment: `word-highlight` (một câu tuyên ngôn sáng dần theo cuộn).
- Ảnh: ảnh Wikimedia Commons có giấy phép mở, **chỉ là ảnh tạm**, cần thay bằng ảnh thật của trung tâm.

**Phương pháp làm việc (theo Claude Code Handbook – freeCodeCamp):**
- Lên kế hoạch trước, làm từng tính năng (F1 → F10), kiểm tra xong mới sang tính năng tiếp.
- Cập nhật README “Implementation Status” sau mỗi tính năng.

**Câu hỏi còn mở:**
- Thông tin liên hệ thật, đơn giá thật, ảnh thật của trung tâm.
- Tên miền riêng (tạm dùng `*.pages.dev`).

**Xây dựng MVP (React + FastAPI):**
- Bỏ Tailwind khỏi frontend: lớp reset (preflight) của Tailwind ghi đè CSS của kit thiết kế; toàn bộ layout dùng class của kit, style riêng trong `app/app.css`.
- Thêm `python-multipart` (backend): form trên web gửi FormData; API nhận cả JSON lẫn form.
- Thêm `psycopg[binary]`: kết nối Postgres (Neon) khi deploy.
- Script của kit (system.js, motion.js, layout.js) được nạp sau khi React hydrate; link giữa các trang là link thường (tải lại trang) để kit khởi tạo lại mỗi trang.
- Giới hạn tần suất đăng ký lưu trong bộ nhớ (đủ cho 1 instance gói free); khi chạy nhiều instance cần chuyển sang Redis/DB.
- Logo: tách từ ảnh logo gốc thành bản nền trong suốt (chữ navy cho nền trắng, chữ trắng cho chân trang tối) + favicon.
- sitemap.xml chỉ sinh khi có `VITE_SITE_URL` (domain thật), để không ghi domain bịa.
- Menu "Khóa học": cột "Theo mảng" đổi thành "Con thích làm gì" (icon + con làm ra gì + khoảng lớp tính từ dữ liệu), tên mảng đổi sang lời phụ huynh hiểu (Robot, Làm game, Web và app...). Icon: Lucide (ISC).
- Trang chủ thêm "Con sẽ tự làm được gì ở lớp của mình" (chọn lớp → các khóa, sản phẩm, học phí, nút đăng ký điền sẵn lớp qua `/?lop=N#dang-ky`) và "Bốn điều GENCO giữ ở mọi khóa". Chỉ dùng dữ kiện có trong chương trình học: 40/57 khóa kết thúc bằng buổi trình diễn nên viết "phần lớn khóa". Hero thêm 3 con số (57 khóa, lớp 1–12, 2–3 sản phẩm/khóa); học phí quy ra theo giờ.
- Kiểu lớp: lớp tiêu chuẩn (tối đa 5 bạn), 1 kèm 2, 1 kèm 1. Giá tính theo hệ số trên đơn giá cấp (1,0 / 1,6 / 2,4, làm tròn 10.000đ/buổi), là giá mẫu gắn `data-assumed`; hệ số nằm trong `config.py` (`MULTIPLIER_1_2`, `MULTIPLIER_1_1`). Lead lưu thêm cột `class_format`; DB local đã tạo lại (DB đã deploy cần thêm cột này).
- Gate thiết kế (3 lượt) kết thúc OPEN 14: còn no-visual ở phần chọn lớp và phần hỏi đáp/đăng ký trên điện thoại, khoảng cách giữa vài phần, 3 lần "đăng ký học thử" trên màn đầu (nav + hero), ảnh lặp kiểu khung ở 3 phần. Không gây lỗi hiển thị; xử lý khi có ảnh thật.
- Consistency (1440 + 390): 14 → 12 FAIL. Đã sửa: lề danh sách "con làm ra", tiêu đề chặng lộ trình gọi tên công cụ, icon thật (Scratch, Python, Arduino...) cho từng khóa ở phần chọn lớp, ảnh 3 bước tải bản đủ lớn, khối ảnh không bị co về 0 trên điện thoại. Bỏ ảnh ở phần hỏi đáp để khung ảnh chỉ lặp ở 2 phần. Còn lại: no-visual (phần chọn lớp là widget tương tác, phần hỏi đáp chỉ chữ), khoảng cách giữa phần theo dữ liệu từng lớp, độ tương phản link chân trang trên điện thoại khi thanh nút cố định đè lên, và action-repeat (đếm cả thanh nút điện thoại đang ẩn ở 1440).

- Màn hình thấp (cao ≤ 860px, từ 1024px trở lên): kit cố định mỗi phần đúng 1 màn hình nên chữ hero tràn đè phần sau (lỗi phụ huynh thấy ở cửa sổ 1920 thấp). Thêm rule trong app.css cho các phần cao tối thiểu 1 màn hình và giãn theo nội dung. Đã rà trang chủ, /khoa-hoc, trang khóa ở 1920x1080, 1920x680, 1366x768, 1024x768, 768x1024, 390x844, 320x640: không cuộn ngang, không phần nào tràn.
- Phần "Cách GENCO dạy" trống nửa dưới: thêm dải 3 ảnh (micro:bit → robot tự lắp → học sinh với máy in 3D) lấp phần còn lại của màn hình, giữ hiệu ứng chữ sáng dần khi cuộn và ảnh phóng nhẹ khi rê chuột của kit. Điện thoại chỉ hiện 1 ảnh để phần không quá dài. 2 ảnh mới từ Wikimedia (f47738076, f56893511) đã vào credits.json.
- Soạn lại chương trình (56 khóa): lớp 1–9 ≥ 8 buổi, lớp 10–12 ≥ 10 buổi; lớp 1–5 mỗi buổi một nội dung. AI bắt đầu lớp 7 (công cụ tạo ảnh, video, nhạc, âm thanh; dưới 13 tuổi dùng Canva for Education hoặc giáo viên thao tác), lớp 8 dạy máy học bằng Teachable Machine, lớp 9 chatbot học tập có kiểm chứng. Bỏ khóa 'AI quanh em' (lớp 6), chuyển 'Làm quen Python với rùa' từ lớp 5 lên lớp 6, bỏ 'Game & đồ họa với Python Turtle' (lớp 7), Portfolio lên 10 buổi. Khóa AI có deploy yêu cầu đã học khóa web/app. Căn cứ: CSTA K-12, AI4K12, GDPT 2018 Tin học, giới hạn tuổi của Canva/Suno.
- Deploy giai đoạn đầu: chỉ frontend (Cloudflare Pages), form gửi qua Web3Forms (miễn phí 250 lượt/tháng, về email) thay cho backend. Có `VITE_WEB3FORMS_KEY` → form gửi Web3Forms, ô bẫy đổi tên thành `botcheck`; không có key → gửi backend `/api/leads` như cũ. Mất: lưu DB, giới hạn tần suất theo IP, báo Telegram. `.claude/skills/` không đưa lên git (skill cài sẵn, 38MB).
