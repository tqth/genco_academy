from app.config import get_settings
from app.curriculum import load_curriculum, slugify


def courses():
    return load_curriculum(get_settings().curriculum_dir)


def by_name(name):
    return next(c for c in courses() if c.name == name)


def test_all_grades_parsed():
    cs = courses()
    assert {c.grade for c in cs} == set(range(1, 13))
    assert len(cs) >= 50
    assert len({c.slug for c in cs}) == len(cs)


def test_every_course_has_schedule_matching_sessions():
    for c in courses():
        assert c.schedule, c.name
        assert c.objective, c.name
        # Bảng có thể gộp buổi (vd. "7–11"), nên số dòng ≤ số buổi.
        assert len(c.schedule) <= c.sessions, c.name


def test_slugify_vietnamese():
    assert slugify("Lập trình Web Front-end") == "lap-trinh-web-front-end"
    assert slugify("Đường đi & C++ / thuật toán") == "duong-di-c-thuat-toan"


def test_projects_extracted_in_order():
    c = by_name("Python Cơ bản 1")
    assert [p.name for p in c.projects] == ["Máy tính đơn giản", "Game đoán số", "Oẳn tù tì với máy"]


def test_session_note_with_range():
    c = by_name("Dự án Capstone / Startup mini")
    assert c.sessions == 16
    assert "12–20" in c.sessions_note


def test_prerequisite_links():
    c = by_name("Python Cơ bản 2")
    assert "lop-6-python-co-ban-1" in c.prerequisite_slugs


def test_tracks_and_levels():
    assert by_name("Kể chuyện với ScratchJr").track == "tu-duy"
    assert by_name("Robotics thi đấu mBot").track == "robotics"
    assert by_name("Vibe Coding: Build & Ship").track == "ai"
    assert by_name("C++ Lập trình thi đấu").track == "luyen-thi"
    assert by_name("Lập trình Web Front-end").level == 3


def test_markdown_emphasis_removed():
    for c in courses():
        for text in [c.objective, c.prerequisite, *(s.content for s in c.schedule)]:
            assert "*" not in text.replace("a*b", ""), (c.slug, text)


def test_emphasis_text_kept():
    c = by_name("Python Cơ bản 1")
    assert "100% căn bản" in c.objective
