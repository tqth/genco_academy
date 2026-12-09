# Project: GENCO Academy Website — Claude Context

Website giới thiệu trung tâm dạy Lập trình, AI, AI Agent, Vibe Coding cho học sinh lớp 1–12 (học offline và online).
Toàn bộ nội dung hiển thị viết bằng **tiếng Việt**, ngắn gọn, dành cho phụ huynh. Đọc `PRD.md` (yêu cầu) và `README.md` (tiến độ) trước khi làm.

## Architecture
```
chuong-trinh/*.md      nguồn DUY NHẤT của nội dung khóa học (chủ trung tâm sửa ở đây)
backend/   FastAPI     đọc chuong-trinh/ → API khóa học; nhận & lưu đăng ký học thử
frontend/  React       React Router (framework mode, ssr:false + prerender) → HTML tĩnh, tốt cho SEO
```
- **Luồng dữ liệu khóa học:** `backend/app/curriculum.py` phân tích `chuong-trinh/*.md` →
  `python -m scripts.export_courses` ghi `frontend/app/data/courses.json` → frontend pre-render ~55 trang khóa học lúc build.
  Không chép tay nội dung khóa học vào code frontend.
- **Đăng ký học thử:** form trên trang chủ `POST {API_URL}/api/leads` → lưu DB → (tuỳ chọn) báo Telegram.
- **Backend layers:** `routers/` (HTTP) → `services`/`curriculum.py`/`pricing.py` (logic thuần) → `models.py` + `db.py` (dữ liệu). Router không chứa logic nghiệp vụ.
- **Frontend layers:** `app/routes/` chỉ ghép trang + `meta` SEO; `app/components/` UI nhận props; `app/lib/` logic thuần; `app/config/site.ts` thông tin trung tâm.
- **Thiết kế:** skill `design-taste-frontend` (đã cài). Kit CSS/JS của skill nằm ở `frontend/public/assets/` — **không sửa file kit**; style riêng của trang đặt trong `frontend/app/app.css`.
- **Deploy (miễn phí):** frontend → Cloudflare Pages (`frontend/build/client`); backend → Render/Koyeb; DB → Neon Postgres (local dùng SQLite).

## Conventions
- Màu thương hiệu (từ logo): navy `#011027`, cam `#FE8A03`, trắng. Chỉ khai báo trong khối `:root` của `app.css` (do `start.mjs brand` sinh ra).
- Font: Source Serif 4 (tiêu đề) + Libre Franklin (chữ) — cả hai có bộ ký tự tiếng Việt.
- Không bịa: số liệu, đánh giá phụ huynh, thành tích, giáo viên, sản phẩm học sinh. Giá/giờ giả định gắn `data-assumed`.
- Thông tin chưa có (SĐT, địa chỉ, Zalo, Facebook) để trống trong `site.ts`; phần tử tương ứng tự ẩn.
- Copy: h1 nêu rõ "lớp học lập trình và AI" + đối tượng; nút = động từ + đối tượng; không câu hỏi làm tiêu đề, không dấu "!".
- Python: type hints, Pydantic cho mọi dữ liệu vào/ra. TypeScript strict.

## Naming Conventions
- React component: `PascalCase.tsx`; lib: `camelCase.ts` theo việc nó làm (`courses.ts`, `seo.ts`), không `utils.ts`.
- Python module: `snake_case.py`. Test: `backend/tests/test_<module>.py`.
- URL tiếng Việt không dấu: `/khoa-hoc`, `/khoa-hoc/lop-6-python-co-ban-1`.

## Libraries
- Backend: fastapi, uvicorn, sqlmodel, pydantic-settings, httpx (báo Telegram), python-multipart (nhận form), psycopg (Postgres), pytest.
- Frontend: react-router (framework), không thêm thư viện UI (layout dùng kit của skill, không Tailwind).
- Thêm thư viện khác phải ghi lý do vào `progress.md`.

## Testing
- Backend: `cd backend && python -m pytest` phải xanh (parser chương trình học, validate form, API).
- Frontend: `cd frontend && npm run typecheck && npm run build` không lỗi; build phải pre-render đủ mọi trang khóa học.
- Thiết kế: các script kiểm tra của skill (copy-lint, consistency, check.mjs, gate) trên `frontend/build/client/index.html`.
- Kiểm tra tay ở 1440, 768, 390px.

## Security
- Không commit `.env`, khóa Telegram, chuỗi kết nối DB. Cấu hình qua biến môi trường (`backend/.env.example` liệt kê).
- `/api/leads`: validate SĐT Việt Nam, giới hạn độ dài, honeypot chống spam, giới hạn tần suất theo IP, CORS chỉ cho domain frontend.
- Chỉ thu: tên phụ huynh, SĐT, lớp của con, khóa quan tâm, hình thức học, ghi chú.

## Definition of Done
- Đúng hành vi trong `PRD.md`, kể cả trường hợp biên.
- Test backend xanh; frontend typecheck + build không lỗi.
- Đúng ở desktop, tablet, mobile; meta SEO đầy đủ.
- Cập nhật **Implementation Status** trong `README.md` và quyết định mới trong `progress.md`.
