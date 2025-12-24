import { Link } from "react-router-dom";
import { getBadgeClasses } from "../global/_shard";
import type { Course } from "../global/fake-data/courses/index";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="flex flex-col rounded-lg bg-white dark:bg-[#202020] border border-[#e0e0e0] dark:border-[#333] overflow-hidden group hover:shadow-lg transition-shadow"
    >
      <div className="h-48 w-full bg-gray-200 relative overflow-hidden">
        <img
          alt={course.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-alt={course.imageAlt}
          src={course.image}
        />
      </div>
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap gap-2">
          {course.badges.map((badge, index) => (
            <span
              key={index}
              className={`px-2 py-1 ${getBadgeClasses(
                badge.color
              )} text-xs font-bold rounded`}
            >
              {badge.text}
            </span>
          ))}
        </div>
        <h3 className="text-lg font-bold text-primary dark:text-white leading-tight">
          {course.title}
        </h3>
        <p className="text-sm text-[#757575] dark:text-[#a0a0a0]">
          {course.institution}
        </p>
        <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#f2f2f2] dark:border-[#333]">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-yellow-500 text-sm fill-current">
              star
            </span>
            <span className="text-sm font-bold">{course.rating}</span>
            <span className="text-sm text-[#757575] dark:text-[#a0a0a0]">
              ({course.reviews})
            </span>
          </div>
          <span className="text-sm font-medium">{course.duration}</span>
        </div>
      </div>
    </Link>
  );
}
