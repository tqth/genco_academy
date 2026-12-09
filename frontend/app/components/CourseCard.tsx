import type { Course } from "~/lib/courses";
import { formatVnd } from "~/lib/courses";

export function CourseCard({ course }: { course: Course }) {
  return (
    <a className="card course-card span-4" href={`/khoa-hoc/${course.slug}`}>
      <span className="course-card__tags">
        <span className="badge">{course.track_label}</span>
        <span className="t-small muted">Lớp {course.grade} · {course.kind_label}</span>
      </span>
      <h3 className="t-card">{course.name}</h3>
      {course.projects.length > 0 && (
        <ul className="course-card__projects t-small">
          {course.projects.map((p) => <li key={p.no}>{p.name}</li>)}
        </ul>
      )}
      <span className="course-card__foot t-small">
        <span>{course.sessions} buổi × 90 phút</span>
        <span>từ <span data-assumed>{formatVnd(course.price)}</span></span>
      </span>
    </a>
  );
}
