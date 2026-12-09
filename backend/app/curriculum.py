"""Phân tích các file chuong-trinh/lop-XX.md thành dữ liệu khóa học.

Định dạng mỗi khóa (xem chuong-trinh/lop-01.md):

    ## 1.1 🟦 Tên khóa
    **Số buổi:** 8 · **Cần học trước:** Không · **Mục tiêu:** ...
    | Buổi | Kiến thức | Thực hành |
    |---|---|---|
    | 1 | ... | ... |
"""

from __future__ import annotations

import re
import unicodedata
from functools import lru_cache
from pathlib import Path

from pydantic import BaseModel

KIND_BY_EMOJI = {
    "🟦": ("can-ban", "Căn bản"),
    "🟩": ("van-dung", "Vận dụng"),
    "🟥": ("nang-cao", "Nâng cao"),
    "🏆": ("luyen-thi", "Luyện thi"),
}

TRACKS: dict[str, str] = {
    "tu-duy": "Tư duy qua trò chơi",
    "game": "Làm game",
    "robotics": "Robot",
    "web-app": "Web và app",
    "lap-trinh": "Viết code",
    "ai": "AI",
    "luyen-thi": "Luyện thi",
    "du-an": "Dự án cuối cấp",
}

# Thứ tự ưu tiên khi xếp mảng: từ khóa đầu tiên khớp thì dừng.
_TRACK_RULES: list[tuple[str, re.Pattern[str]]] = [
    ("ai", re.compile(r"\bAI\b|Machine Learning|Agent|Vibe|LLM|dữ liệu", re.I)),
    ("du-an", re.compile(r"Capstone|Portfolio", re.I)),
    ("robotics", re.compile(r"Robot|LEGO|Bee-Bot|mBot|micro:bit|Arduino", re.I)),
    ("game", re.compile(r"\bgame\b|Roblox|Pygame|Godot", re.I)),
    ("web-app", re.compile(r"\bWeb\b|HTML|\bApp\b|di động|Flutter", re.I)),
    ("tu-duy", re.compile(r"Scratch|Code\.org|không cần máy|Âm nhạc|Toán|Truyện tranh|Minecraft", re.I)),
]

_HEADER_RE = re.compile(r"^##\s+(\d+\.\d+)\s+(🟦|🟩|🟥|🏆)\s+(.+?)\s*$")
_FIELD_RE = re.compile(r"\*\*(.+?):\*\*\s*(.*?)(?=\s*·\s*\*\*|$)")
_PROJECT_RE = re.compile(
    r"🛠️\s*(?:Project|Giai đoạn)\s*([①②③])(?:\s*\(tiếp\))?(?::\s*([^*]+?))?\s*\*\*"
)
_PROJECT_ORDER = "①②③"
_EMPHASIS_RE = re.compile(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])")


class Session(BaseModel):
    no: str
    content: str
    practice: str
    is_project: bool


class Project(BaseModel):
    no: int
    name: str


class Course(BaseModel):
    code: str
    slug: str
    name: str
    grade: int
    level: int
    kind: str
    kind_label: str
    track: str
    track_label: str
    sessions: int
    sessions_note: str
    prerequisite: str
    prerequisite_slugs: list[str]
    recommended: str
    objective: str
    projects: list[Project]
    schedule: list[Session]


class CurriculumError(ValueError):
    """File chương trình học sai định dạng."""


def slugify(text: str) -> str:
    text = text.replace("đ", "d").replace("Đ", "D")
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = re.sub(r"[^a-zA-Z0-9]+", "-", text.lower())
    return text.strip("-")


def level_of(grade: int) -> int:
    return 1 if grade <= 5 else 2 if grade <= 9 else 3


def _strip_md(text: str) -> str:
    text = text.replace("**", "").replace("`", "")
    text = _EMPHASIS_RE.sub(lambda m: m.group(1), text)  # *nghiêng* → nghiêng
    return text.strip()


def _classify(name: str, kind: str) -> str:
    if kind == "luyen-thi":
        return "luyen-thi"
    for track, pattern in _TRACK_RULES:
        if pattern.search(name):
            return track
    return "lap-trinh"


def _parse_fields(lines: list[str]) -> dict[str, str]:
    fields: dict[str, str] = {}
    for line in lines:
        for key, value in _FIELD_RE.findall(line):
            fields[key.strip()] = _strip_md(value)
    return fields


def _parse_table(lines: list[str]) -> list[list[str]]:
    rows = []
    for line in lines:
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if all(set(c) <= set("-: ") for c in cells):
            continue  # dòng kẻ |---|
        rows.append(cells)
    return rows[1:]  # bỏ dòng tiêu đề


def _parse_projects(rows: list[list[str]]) -> list[Project]:
    found: dict[int, str] = {}
    for row in rows:
        for match in _PROJECT_RE.finditer(" | ".join(row)):
            no = _PROJECT_ORDER.index(match.group(1)) + 1
            name = (match.group(2) or "").split(" – ")[0].strip()
            name = re.sub(r"\s+\d+$", "", name)  # "Thi thử 1" → "Thi thử"
            if no not in found and name:
                found[no] = name
    return [Project(no=n, name=found[n]) for n in sorted(found)]


def _sessions_count(raw: str) -> int:
    match = re.match(r"\s*(\d+)", raw)
    if not match:
        raise CurriculumError(f"Không đọc được số buổi: {raw!r}")
    return int(match.group(1))


def parse_grade_file(path: Path) -> list[Course]:
    match = re.search(r"lop-(\d+)\.md$", path.name)
    if not match:
        raise CurriculumError(f"Tên file phải là lop-XX.md: {path.name}")
    grade = int(match.group(1))
    lines = path.read_text(encoding="utf-8").splitlines()

    blocks: list[tuple[re.Match[str], list[str]]] = []
    for line in lines:
        header = _HEADER_RE.match(line)
        if header:
            blocks.append((header, []))
        elif blocks:
            blocks[-1][1].append(line)

    courses = []
    for header, body in blocks:
        code, emoji, name = header.group(1), header.group(2), _strip_md(header.group(3))
        kind, kind_label = KIND_BY_EMOJI[emoji]
        table_start = next((i for i, l in enumerate(body) if l.startswith("|")), None)
        if table_start is None:
            raise CurriculumError(f"{path.name} {code}: thiếu bảng buổi học")
        fields = _parse_fields(body[:table_start])
        rows = _parse_table(body[table_start:])
        if "Số buổi" not in fields:
            raise CurriculumError(f"{path.name} {code}: thiếu **Số buổi:**")

        prereq_key = next((k for k in fields if k.startswith("Cần học trước")), None)
        track = _classify(name, kind)
        courses.append(
            Course(
                code=code,
                slug=f"lop-{grade}-{slugify(name)}",
                name=name,
                grade=grade,
                level=level_of(grade),
                kind=kind,
                kind_label=kind_label,
                track=track,
                track_label=TRACKS[track],
                sessions=_sessions_count(fields["Số buổi"]),
                sessions_note=fields["Số buổi"],
                prerequisite=fields.get(prereq_key, "Không") if prereq_key else "Không",
                prerequisite_slugs=[],
                recommended=fields.get("Khuyến khích", ""),
                objective=fields.get("Mục tiêu", ""),
                projects=_parse_projects(rows),
                schedule=[
                    Session(
                        no=r[0],
                        content=_strip_md(r[1]) if len(r) > 1 else "",
                        practice=_strip_md(r[2]) if len(r) > 2 else "",
                        is_project="🛠️" in " ".join(r),
                    )
                    for r in rows
                ],
            )
        )
    return courses


def _link_prerequisites(courses: list[Course]) -> None:
    """Gắn slug cho các khóa được nhắc tên trong "Cần học trước"."""
    by_name = sorted(courses, key=lambda c: len(c.name), reverse=True)
    for course in courses:
        text = course.prerequisite + " " + course.recommended
        for other in by_name:
            if other.slug != course.slug and other.grade <= course.grade and other.name in text:
                course.prerequisite_slugs.append(other.slug)
                text = text.replace(other.name, "")


def load_curriculum(directory: Path) -> list[Course]:
    files = sorted(directory.glob("lop-*.md"), key=lambda p: int(re.findall(r"\d+", p.name)[0]))
    if not files:
        raise CurriculumError(f"Không tìm thấy file lop-*.md trong {directory}")
    courses = [c for f in files for c in parse_grade_file(f)]
    slugs = [c.slug for c in courses]
    duplicates = {s for s in slugs if slugs.count(s) > 1}
    if duplicates:
        raise CurriculumError(f"Trùng slug: {sorted(duplicates)}")
    _link_prerequisites(courses)
    return courses


@lru_cache
def cached_curriculum(directory: str) -> tuple[Course, ...]:
    return tuple(load_curriculum(Path(directory)))
