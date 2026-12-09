import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, select

from app.db import engine
from app.main import app
from app.models import Lead
from app.routers import leads as leads_router
from app.schemas import normalize_phone


@pytest.fixture
def client():
    leads_router._limiter._hits.clear()
    with TestClient(app) as c:
        yield c


def valid(**over):
    return {"parent_name": "Nguyễn Văn A", "phone": "0901 234 567", "grade": 4, "mode": "offline", **over}


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_list_and_filter_courses(client):
    all_ = client.get("/api/courses").json()
    level1 = client.get("/api/courses", params={"level": 1}).json()
    assert len(all_) > len(level1) > 0
    assert all(c["level"] == 1 for c in level1)
    assert client.get("/api/courses", params={"track": "xyz"}).status_code == 422


def test_course_detail_and_price(client):
    c = client.get("/api/courses/lop-6-python-co-ban-1").json()
    assert c["sessions"] == 12
    assert c["price"] == 12 * c["price_per_session"]
    assert client.get("/api/courses/khong-co").status_code == 404


@pytest.mark.parametrize(
    "raw,ok",
    [("0901234567", "0901234567"), ("+84 90 123 4567", "0901234567"), ("090.123.4567", "0901234567")],
)
def test_phone_normalize(raw, ok):
    assert normalize_phone(raw) == ok


@pytest.mark.parametrize("raw", ["0123456789", "090123", "abc", "0901234567890"])
def test_phone_invalid(raw):
    with pytest.raises(ValueError):
        normalize_phone(raw)


def test_create_lead_saved(client):
    r = client.post("/api/leads", json=valid(course_slug="lop-4-micro-bit"))
    assert r.status_code == 201
    with Session(engine) as s:
        lead = s.exec(select(Lead).order_by(Lead.id.desc())).first()
    assert lead.phone == "0901234567"
    assert lead.course_slug == "lop-4-micro-bit"


def test_create_lead_unknown_course_dropped(client):
    client.post("/api/leads", json=valid(course_slug="bia"))
    with Session(engine) as s:
        lead = s.exec(select(Lead).order_by(Lead.id.desc())).first()
    assert lead.course_slug is None


def test_create_lead_errors_per_field(client):
    r = client.post("/api/leads", json=valid(phone="123", grade=13, parent_name="A"))
    assert r.status_code == 422
    assert set(r.json()["errors"]) == {"phone", "grade", "parent_name"}


def test_honeypot_not_saved(client):
    with Session(engine) as s:
        before = len(s.exec(select(Lead)).all())
    assert client.post("/api/leads", json=valid(website="spam.example")).status_code == 201
    with Session(engine) as s:
        assert len(s.exec(select(Lead)).all()) == before


def test_rate_limit(client):
    codes = [client.post("/api/leads", json=valid()).status_code for _ in range(7)]
    assert codes[:5] == [201] * 5
    assert codes[-1] == 429


def test_form_data_accepted(client):
    # Form trên web gửi FormData (multipart).
    r = client.post("/api/leads", data={k: str(v) for k, v in valid(note="Con thích robot").items()})
    assert r.status_code == 201


def test_form_data_invalid_gives_field_errors(client):
    r = client.post("/api/leads", data={"parent_name": "x"})
    assert r.status_code == 422
    assert "phone" in r.json()["errors"]


def test_broken_json(client):
    r = client.post("/api/leads", content=b"{oops", headers={"content-type": "application/json"})
    assert r.status_code == 422


def test_prices_by_class_format(client):
    c = client.get("/api/courses/lop-6-python-co-ban-1").json()
    assert c["prices"]["nhom-5"] == c["price"]
    assert c["prices"]["nhom-5"] < c["prices"]["1-2"] < c["prices"]["1-1"]


def test_lead_class_format(client):
    r = client.post("/api/leads", json=valid(class_format="1-1"))
    assert r.status_code == 201
    with Session(engine) as s:
        assert s.exec(select(Lead).order_by(Lead.id.desc())).first().class_format == "1-1"
    bad = client.post("/api/leads", json=valid(class_format="1-9"))
    assert bad.status_code == 422 and "class_format" in bad.json()["errors"]
