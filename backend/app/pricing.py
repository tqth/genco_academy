"""Tính học phí: đơn giá theo cấp × hệ số kiểu lớp × số buổi (giá cho mỗi học viên)."""

from pydantic import BaseModel

from app.config import Settings
from app.curriculum import Course


class ClassFormat(BaseModel):
    id: str
    name: str
    size: str
    line: str


CLASS_FORMATS: list[ClassFormat] = [
    ClassFormat(id="nhom-5", name="Lớp tiêu chuẩn", size="Tối đa 5 bạn",
                line="Học cùng bạn, làm dự án theo nhóm nhỏ. Học phí thấp nhất."),
    ClassFormat(id="1-2", name="Lớp 1 kèm 2", size="2 bạn, 1 giáo viên",
                line="Hai bạn học chung, ví dụ anh chị em hoặc bạn thân."),
    ClassFormat(id="1-1", name="Lớp 1 kèm 1", size="1 bạn, 1 giáo viên",
                line="Giáo viên kèm riêng, đi theo tốc độ của con."),
]
FORMAT_IDS = tuple(f.id for f in CLASS_FORMATS)


def multiplier(fmt: str, settings: Settings) -> float:
    return {"nhom-5": 1.0, "1-2": settings.multiplier_1_2, "1-1": settings.multiplier_1_1}[fmt]


def price_per_session(level: int, fmt: str, settings: Settings) -> int:
    """Làm tròn đến 10.000đ."""
    raw = settings.price_per_session(level) * multiplier(fmt, settings)
    return int(round(raw / 10_000) * 10_000)


def course_price(course: Course, settings: Settings, fmt: str = "nhom-5") -> int:
    return price_per_session(course.level, fmt, settings) * course.sessions


def course_prices(course: Course, settings: Settings) -> dict[str, int]:
    return {f: course_price(course, settings, f) for f in FORMAT_IDS}


def price_table(settings: Settings, fmt: str = "nhom-5") -> dict[int, int]:
    return {level: price_per_session(level, fmt, settings) for level in (1, 2, 3)}
