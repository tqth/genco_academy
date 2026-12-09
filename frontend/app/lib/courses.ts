import data from "~/data/courses.json";

export type Project = { no: number; name: string };
export type Session = { no: string; content: string; practice: string; is_project: boolean };
export type Course = {
  code: string;
  slug: string;
  name: string;
  grade: number;
  level: number;
  kind: string;
  kind_label: string;
  track: string;
  track_label: string;
  sessions: number;
  sessions_note: string;
  prerequisite: string;
  prerequisite_slugs: string[];
  recommended: string;
  objective: string;
  projects: Project[];
  schedule: Session[];
  price: number;
  prices: Record<FormatId, number>;
};

export type FormatId = "nhom-5" | "1-2" | "1-1";
export type ClassFormat = { id: FormatId; name: string; size: string; line: string; pricePerSession: Record<string, number> };

export const courses = data.courses as Course[];
export const tracks = data.tracks as Record<string, string>;
export const pricePerSession = data.pricePerSession as Record<string, number>;
/** Lớp tiêu chuẩn (tối đa 5 bạn), 1 kèm 2, 1 kèm 1: giá mỗi học viên. */
export const classFormats = data.classFormats as ClassFormat[];

export const LEVELS = [
  { level: 1, name: "Cấp 1", grades: "Lớp 1–5" },
  { level: 2, name: "Cấp 2", grades: "Lớp 6–9" },
  { level: 3, name: "Cấp 3", grades: "Lớp 10–12" },
] as const;

export function findCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function coursesByGrade(list: Course[]): [number, Course[]][] {
  const map = new Map<number, Course[]>();
  for (const c of list) map.set(c.grade, [...(map.get(c.grade) ?? []), c]);
  return [...map.entries()].sort((a, b) => a[0] - b[0]);
}

export function minSessions(level: number): number {
  return Math.min(...courses.filter((c) => c.level === level).map((c) => c.sessions));
}

export function formatVnd(n: number): string {
  return n.toLocaleString("vi-VN") + "đ";
}
