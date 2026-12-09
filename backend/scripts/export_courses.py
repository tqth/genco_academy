"""Xuất chương trình học ra JSON cho frontend pre-render.

    cd backend && python -m scripts.export_courses
"""

import json
import sys

from app.config import PROJECT_DIR, get_settings
from app.curriculum import TRACKS, load_curriculum
from app.pricing import CLASS_FORMATS, course_price, course_prices, price_table

OUT = PROJECT_DIR / "frontend" / "app" / "data" / "courses.json"


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")  # console Windows mặc định cp1252
    settings = get_settings()
    courses = load_curriculum(settings.curriculum_dir)
    payload = {
        "tracks": TRACKS,
        "pricePerSession": price_table(settings),
        "classFormats": [
            {**f.model_dump(), "pricePerSession": price_table(settings, f.id)} for f in CLASS_FORMATS
        ],
        "courses": [
            {**c.model_dump(), "price": course_price(c, settings), "prices": course_prices(c, settings)} for c in courses
        ],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Đã xuất {len(courses)} khóa học → {OUT}")


if __name__ == "__main__":
    main()
