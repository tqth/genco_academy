from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel

from app.config import Settings, get_settings
from app.curriculum import TRACKS, Course, cached_curriculum
from app.pricing import course_price, course_prices

router = APIRouter(prefix="/api/courses", tags=["courses"])


class CourseOut(Course):
    price: int
    price_per_session: int
    prices: dict[str, int]  # tổng học phí theo kiểu lớp: nhom-5, 1-2, 1-1


class CourseSummary(BaseModel):
    slug: str
    name: str
    grade: int
    level: int
    kind: str
    kind_label: str
    track: str
    track_label: str
    sessions: int
    objective: str
    project_names: list[str]
    price: int


def all_courses(settings: Settings = Depends(get_settings)) -> list[CourseOut]:
    return [
        CourseOut(
            **c.model_dump(),
            price=course_price(c, settings),
            price_per_session=settings.price_per_session(c.level),
            prices=course_prices(c, settings),
        )
        for c in cached_curriculum(str(settings.curriculum_dir))
    ]


@router.get("", response_model=list[CourseSummary])
def list_courses(
    level: int | None = Query(default=None, ge=1, le=3),
    grade: int | None = Query(default=None, ge=1, le=12),
    track: str | None = Query(default=None),
    courses: list[CourseOut] = Depends(all_courses),
) -> list[CourseSummary]:
    if track is not None and track not in TRACKS:
        raise HTTPException(422, f"track phải là một trong {sorted(TRACKS)}")
    picked = [
        c
        for c in courses
        if (level is None or c.level == level)
        and (grade is None or c.grade == grade)
        and (track is None or c.track == track)
    ]
    return [
        CourseSummary(**c.model_dump(), project_names=[p.name for p in c.projects])
        for c in picked
    ]


@router.get("/{slug}", response_model=CourseOut)
def get_course(slug: str, courses: list[CourseOut] = Depends(all_courses)) -> CourseOut:
    for c in courses:
        if c.slug == slug:
            return c
    raise HTTPException(404, "Không tìm thấy khóa học")
