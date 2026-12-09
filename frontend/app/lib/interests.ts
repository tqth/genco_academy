import { courses } from "./courses";

/** Mỗi mảng học viết theo cách phụ huynh hiểu: con sẽ làm ra cái gì. */
export type Interest = { track: string; title: string; line: string; icon: IconName };
export type IconName = "puzzle" | "gamepad" | "bot" | "smartphone" | "code" | "sparkles" | "trophy" | "rocket" | "listChecks";

export const INTERESTS: Interest[] = [
  { track: "tu-duy", title: "Tư duy qua trò chơi", line: "Kéo thả khối lệnh, làm truyện và tranh động", icon: "puzzle" },
  { track: "game", title: "Tự làm game", line: "Từ game hứng trái cây đến Flappy Bird", icon: "gamepad" },
  { track: "robotics", title: "Lắp và lập trình robot", line: "Robot LEGO, xe dò đường, nhà thông minh mini", icon: "bot" },
  { track: "web-app", title: "Làm website và app", line: "Trang web của con, app học từ vựng", icon: "smartphone" },
  { track: "lap-trinh", title: "Viết code thật", line: "Python: máy tính, game đoán số", icon: "code" },
  { track: "ai", title: "Trí tuệ nhân tạo (AI)", line: "Tạo ảnh, nhạc bằng AI, dạy máy học, tự làm chatbot", icon: "sparkles" },
  { track: "luyen-thi", title: "Luyện thi tin học", line: "Tin học trẻ, học sinh giỏi, thi THPT", icon: "trophy" },
  { track: "du-an", title: "Dự án cuối cấp", line: "Sản phẩm hoàn chỉnh và hồ sơ năng lực", icon: "rocket" },
];

/** "Lớp 3–9" tính từ chương trình học thật. */
export function gradeRange(track: string): string {
  const grades = courses.filter((c) => c.track === track).map((c) => c.grade);
  const lo = Math.min(...grades), hi = Math.max(...grades);
  return lo === hi ? `Lớp ${lo}` : `Lớp ${lo}–${hi}`;
}
