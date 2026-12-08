import "./courses.css";
import Image from "next/image";
import Link from "next/link";

export interface Course {
  slug: string;
  track: string;
  title: string;
  certification: string;
  duration: string;
  figure: { n: string; unit: string };
  image: string;
  href: string;
}

/** One programme: photo, diploma, name, the length set large, and an arrow. The whole card is the link. */
export function CourseCard({ course: c, eager = false }: { course: Course; eager?: boolean }) {
  return (
    <Link href={c.href} className="course-link">
      <span className="course-img">
        <Image src={c.image} alt="" fill sizes="(max-width: 720px) 80vw, 340px" loading={eager ? "eager" : "lazy"} />
      </span>
      <span className="course-body">
        <span className="course-cert">{c.certification}</span>
        <span className="course-title">{c.title}</span>
        <span className="course-foot">
          <span className="course-dur" aria-label={c.duration}>
            <span className="dur-n" dir="ltr" aria-hidden="true">
              {c.figure.n}
            </span>
            <span className="dur-u" aria-hidden="true">
              {c.figure.unit}
            </span>
          </span>
          <span className="course-go" aria-hidden="true">
            <svg>
              <use href="#arrow" />
            </svg>
          </span>
        </span>
      </span>
    </Link>
  );
}

/** The cards in one row: swiped on a phone, laid out four across on a wide screen. */
export function CourseRow({ courses, eager = 0 }: { courses: Course[]; eager?: number }) {
  return (
    <ul className="rail">
      {courses.map((c, i) => (
        <li key={c.slug} className="course">
          <CourseCard course={c} eager={i < eager} />
        </li>
      ))}
    </ul>
  );
}
