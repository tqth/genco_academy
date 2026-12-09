"""Báo đăng ký mới cho trung tâm qua Telegram (bỏ qua nếu chưa cấu hình)."""

import logging

import httpx

from app.config import Settings
from app.models import Lead
from app.pricing import CLASS_FORMATS

FORMAT_NAMES = {f.id: f.name for f in CLASS_FORMATS}

log = logging.getLogger(__name__)


def lead_message(lead: Lead, course_name: str | None) -> str:
    lines = [
        "🆕 Đăng ký học thử",
        f"Phụ huynh: {lead.parent_name}",
        f"SĐT: {lead.phone}",
        f"Lớp: {lead.grade}",
        f"Hình thức: {'Online' if lead.mode == 'online' else 'Tại trung tâm'}",
        f"Kiểu lớp: {FORMAT_NAMES.get(lead.class_format, lead.class_format)}",
    ]
    if course_name:
        lines.append(f"Khóa: {course_name}")
    if lead.note:
        lines.append(f"Ghi chú: {lead.note}")
    return "\n".join(lines)


def notify_new_lead(lead: Lead, course_name: str | None, settings: Settings) -> None:
    if not (settings.telegram_bot_token and settings.telegram_chat_id):
        return
    try:
        httpx.post(
            f"https://api.telegram.org/bot{settings.telegram_bot_token}/sendMessage",
            json={"chat_id": settings.telegram_chat_id, "text": lead_message(lead, course_name)},
            timeout=10,
        )
    except httpx.HTTPError:
        log.exception("Không gửi được thông báo Telegram")
