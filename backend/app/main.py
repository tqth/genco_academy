from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import get_settings
from app.db import init_db
from app.routers import courses, leads

FIELD_ERRORS = {
    "parent_name": "Ghi họ tên phụ huynh (ít nhất 2 ký tự).",
    "phone": "Ghi số điện thoại 10 số, ví dụ 09xx xxx xxx.",
    "grade": "Chọn lớp của con, từ lớp 1 đến lớp 12.",
    "mode": "Chọn học tại trung tâm hoặc online.",
    "class_format": "Chọn lớp tiêu chuẩn, 1 kèm 2 hoặc 1 kèm 1.",
    "note": "Ghi chú tối đa 500 ký tự.",
}


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(title="GENCO Academy API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=get_settings().cors_origin_list,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Accept"],
)


@app.exception_handler(RequestValidationError)
async def validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
    """Trả lỗi theo từng ô, bằng tiếng Việt, để form hiện dưới đúng ô."""
    fields: dict[str, str] = {}
    for err in exc.errors():
        name = str(err["loc"][-1])
        fields.setdefault(name, FIELD_ERRORS.get(name, "Giá trị chưa hợp lệ."))
    return JSONResponse(status_code=422, content={"ok": False, "errors": fields})


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(courses.router)
app.include_router(leads.router)
