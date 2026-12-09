import re
from typing import Literal

from pydantic import BaseModel, Field, field_validator

_PHONE_RE = re.compile(r"^(?:\+84|84|0)([35789]\d{8})$")


def normalize_phone(raw: str) -> str:
    """'090 123 4567' / '+84901234567' → '0901234567'. Sai định dạng → ValueError."""
    digits = re.sub(r"[\s.\-()]", "", raw)
    match = _PHONE_RE.match(digits)
    if not match:
        raise ValueError("Số điện thoại Việt Nam gồm 10 số, bắt đầu bằng 03, 05, 07, 08 hoặc 09")
    return "0" + match.group(1)


class LeadCreate(BaseModel):
    parent_name: str = Field(min_length=2, max_length=80)
    phone: str
    grade: int = Field(ge=1, le=12)
    course_slug: str | None = Field(default=None, max_length=120)
    mode: Literal["offline", "online"] = "offline"
    class_format: Literal["nhom-5", "1-2", "1-1"] = "nhom-5"
    note: str = Field(default="", max_length=500)
    website: str = ""  # honeypot: người thật không thấy ô này

    @field_validator("parent_name", "note", mode="before")
    @classmethod
    def strip(cls, v: object) -> object:
        return v.strip() if isinstance(v, str) else v

    @field_validator("phone")
    @classmethod
    def phone_vn(cls, v: str) -> str:
        return normalize_phone(v)

    @field_validator("course_slug", mode="before")
    @classmethod
    def empty_to_none(cls, v: object) -> object:
        return v or None


class LeadCreated(BaseModel):
    ok: bool = True
    message: str = "Đã nhận đăng ký học thử. GENCO sẽ gọi lại để hẹn lịch."
