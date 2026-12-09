from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from sqlmodel import Session

from app.config import Settings, get_settings
from app.curriculum import cached_curriculum
from app.db import get_session
from app.models import Lead
from app.notify import notify_new_lead
from app.ratelimit import RateLimiter
from app.schemas import LeadCreate, LeadCreated

router = APIRouter(prefix="/api/leads", tags=["leads"])
_limiter = RateLimiter(get_settings().leads_per_minute_per_ip)


def client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    return forwarded.split(",")[0].strip() or (request.client.host if request.client else "?")


async def read_lead(request: Request) -> LeadCreate:
    """Nhận cả JSON lẫn form (form trên web gửi FormData)."""
    content_type = request.headers.get("content-type", "")
    try:
        if content_type.startswith("application/json"):
            raw = await request.json()
        else:
            raw = dict(await request.form())
        return LeadCreate.model_validate(raw)
    except ValidationError as exc:
        raise RequestValidationError(exc.errors()) from exc
    except ValueError as exc:  # JSON hỏng
        raise RequestValidationError([{"loc": ("body",), "msg": str(exc), "type": "value_error"}]) from exc


@router.post("", status_code=status.HTTP_201_CREATED, response_model=LeadCreated)
async def create_lead(
    request: Request,
    background: BackgroundTasks,
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> LeadCreated:
    if not _limiter.allow(client_ip(request)):
        raise HTTPException(429, "Bạn gửi quá nhanh. Vui lòng thử lại sau một phút.")
    data = await read_lead(request)
    if data.website:  # bot điền honeypot: trả như thành công nhưng không lưu
        return LeadCreated()

    courses = {c.slug: c.name for c in cached_curriculum(str(settings.curriculum_dir))}
    course_slug = data.course_slug if data.course_slug in courses else None
    lead = Lead(**data.model_dump(exclude={"website", "course_slug"}), course_slug=course_slug)
    session.add(lead)
    session.commit()
    session.refresh(lead)
    background.add_task(notify_new_lead, lead, courses.get(course_slug or ""), settings)
    return LeadCreated()
