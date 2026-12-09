# GENCO Academy – Website

Website trung tâm dạy Lập trình, AI, AI Agent, Vibe Coding cho học sinh lớp 1–12.

- **Frontend:** React Router (framework mode) pre-render ra HTML tĩnh → `frontend/build/client` (Cloudflare Pages).
- **Backend:** FastAPI + SQLModel → nhận đăng ký học thử (Render/Koyeb; DB Neon Postgres, máy local dùng SQLite).
- **Nội dung khóa học:** thư mục [`chuong-trinh/`](chuong-trinh/README.md) là nguồn duy nhất. Sửa ở đây rồi chạy lại bước "Xuất khóa học".
- **Thông tin liên hệ (SĐT, Zalo, Facebook, địa chỉ):** `frontend/app/config/site.ts` (đang để trống, phần tử tự ẩn).
- **Học phí mẫu / buổi:** `backend/app/config.py` (hoặc biến môi trường `PRICE_LEVEL_1..3`).

## Chạy trên máy

```bash
# Backend (cửa sổ 1)
cd backend
python -m venv .venv && .venv/Scripts/pip install -r requirements.txt   # macOS/Linux: .venv/bin/pip
.venv/Scripts/python -m pytest                    # test
.venv/Scripts/python -m scripts.export_courses    # xuất khóa học → frontend/app/data/courses.json
.venv/Scripts/uvicorn app.main:app --reload       # API tại http://localhost:8000/docs

# Frontend (cửa sổ 2)
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # HTML tĩnh ở build/client (mọi trang khóa học được pre-render)
```

Biến môi trường: xem `backend/.env.example` và `frontend/.env.example`.

## Deploy (Cloudflare Pages + Web3Forms)

Đang chạy tại https://genco-academy.pages.dev (dự án Cloudflare Pages `genco-academy`).

Cloudflare Pages → Create → Pages → Connect to Git → chọn repo, rồi đặt:
- Root directory: `frontend` · Build command: `npm run build` · Output: `build/client`
- Biến môi trường: `VITE_WEB3FORMS_KEY` (key từ web3forms.com, đăng ký đến email nhận lead), `VITE_SITE_URL` (domain thật, để có sitemap)

Mỗi lần push lên `main`, Cloudflare tự build lại. Sửa nội dung khóa học: sửa `chuong-trinh/`, chạy `python -m scripts.export_courses` trong `backend/`, commit `frontend/app/data/courses.json`.

## Implementation Status

### Completed
- [x] Chương trình học chi tiết lớp 1–12 (`chuong-trinh/`, 56 khóa; soạn lại theo CSTA, AI4K12, GDPT 2018)
- [x] Tài liệu dự án: CLAUDE.md, PRD.md, README.md, progress.md
- [x] Backend: đọc chương trình học, API khóa học, API đăng ký học thử (validate SĐT, honeypot, giới hạn tần suất, báo Telegram tuỳ chọn), 29 test
- [x] Xuất `courses.json` cho frontend
- [x] Frontend: trang chủ, danh sách khóa (lọc theo cấp/mảng), 56 trang chi tiết khóa, bảo mật thông tin, nguồn ảnh, 404
- [x] SEO: title/description riêng, Open Graph, JSON-LD (EducationalOrganization, Course), robots.txt, sitemap.xml (khi có domain)

- [x] Ba kiểu lớp (tiêu chuẩn tối đa 5 bạn, 1 kèm 2, 1 kèm 1) với giá riêng: bảng học phí, trang khóa, form đăng ký
- [x] Deploy: https://genco-academy.pages.dev (Cloudflare Pages, tự build khi push `main`); form đăng ký gửi qua Web3Forms về email
- [x] Kiểm tra thiết kế bằng gate của skill (3 lượt; còn 14 mục mở, xem progress.md)

### In Progress
- [ ] (chưa có)

### Remaining
- [ ] Thông tin thật: SĐT, Zalo, địa chỉ, học phí thật, ảnh thật của lớp học
- [ ] (Tuỳ chọn) Deploy backend Render/Koyeb + Neon khi cần lưu DB / trang quản trị; bỏ `VITE_WEB3FORMS_KEY`, đặt `VITE_API_URL`, `CORS_ORIGINS`
- [ ] Giai đoạn 2: trang quản trị đăng ký, lịch khai giảng
