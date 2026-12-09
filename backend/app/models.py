from datetime import datetime, timezone

from sqlmodel import Field, SQLModel


class Lead(SQLModel, table=True):
    """Một lượt đăng ký học thử."""

    id: int | None = Field(default=None, primary_key=True)
    parent_name: str = Field(max_length=80)
    phone: str = Field(max_length=15, index=True)
    grade: int
    course_slug: str | None = Field(default=None, max_length=120)
    mode: str = Field(max_length=10)  # offline | online
    class_format: str = Field(default="nhom-5", max_length=10)  # nhom-5 | 1-2 | 1-1
    note: str = Field(default="", max_length=500)
    status: str = Field(default="moi", max_length=20)  # moi → da-goi → da-hoc-thu → nhap-hoc | khong-hoc
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
