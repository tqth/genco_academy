"""Cấu hình đọc từ biến môi trường (xem .env.example)."""

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_DIR = BACKEND_DIR.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BACKEND_DIR / ".env", extra="ignore")

    database_url: str = f"sqlite:///{BACKEND_DIR / 'genco.db'}"
    curriculum_dir: Path = PROJECT_DIR / "chuong-trinh"
    # Domain frontend được phép gọi API, cách nhau bởi dấu phẩy.
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173"

    # Học phí mẫu (đồng / buổi 90 phút) theo cấp. TODO: thay bằng giá thật.
    price_level_1: int = 150_000
    price_level_2: int = 180_000
    price_level_3: int = 220_000
    # Hệ số giá theo kiểu lớp (giá mỗi học viên). Lớp tiêu chuẩn 5 bạn = 1.0. TODO: giá thật.
    multiplier_1_2: float = 1.6
    multiplier_1_1: float = 2.4

    # Báo đăng ký mới qua Telegram (để trống thì bỏ qua).
    telegram_bot_token: str = ""
    telegram_chat_id: str = ""

    # Giới hạn chống spam cho form đăng ký.
    leads_per_minute_per_ip: int = 5

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    def price_per_session(self, level: int) -> int:
        return {1: self.price_level_1, 2: self.price_level_2, 3: self.price_level_3}[level]


@lru_cache
def get_settings() -> Settings:
    return Settings()
