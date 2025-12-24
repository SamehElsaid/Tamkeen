import {
  coursesData as courses,
  type Course,
} from "../global/fake-data/courses/index";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  return (
    <div className="flex flex-col flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-10 py-5 gap-12">
      {/* Page Header & Search */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black leading-tight tracking-[-0.033em]">
            Browse Catalog
          </h1>
          <p className="text-[#757575] dark:text-[#a0a0a0] text-lg font-normal">
            Explore enterprise-level courses designed with accessibility in
            mind.
          </p>
        </div>
        {/* High Contrast Search Bar */}
        <div className="w-full">
          <label className="flex flex-col h-14 w-full relative group">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full border-2 border-transparent focus-within:border-primary dark:focus-within:border-white transition-colors box-border">
              <div className="text-[#757575] dark:text-[#a0a0a0] flex bg-white dark:bg-[#252525] items-center justify-center pl-4 rounded-l-lg border border-[#e0e0e0] dark:border-[#333] border-r-0 group-focus-within:border-primary dark:group-focus-within:border-white group-focus-within:border-r-0">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-primary dark:text-white bg-white dark:bg-[#252525] h-full placeholder:text-[#757575] dark:placeholder:text-[#a0a0a0] px-4 pl-2 text-lg font-normal leading-normal border border-[#e0e0e0] dark:border-[#333] border-l-0 focus:outline-none group-focus-within:border-primary dark:group-focus-within:border-white group-focus-within:border-l-0"
                placeholder="Search for accessible courses, skills, or instructors..."
              />
            </div>
          </label>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="bg-white dark:bg-[#202020] rounded-lg border border-[#e0e0e0] dark:border-[#333] p-4 flex flex-col gap-6 sticky top-4">
            <div className="flex items-center justify-between border-b border-[#f2f2f2] dark:border-[#333] pb-4">
              <div>
                <h2 className="text-base font-bold leading-normal">Filters</h2>
                <p className="text-[#757575] dark:text-[#a0a0a0] text-sm">
                  Refine your search
                </p>
              </div>
              <button className="text-sm font-medium text-primary dark:text-white underline decoration-1 underline-offset-2 hover:no-underline">
                Clear All
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {/* Disability Accommodation Filter */}
              <details
                className="group rounded-lg border border-[#e0e0e0] dark:border-[#333] px-3 open:bg-background-light dark:open:bg-[#252525]"
                open
              >
                <summary className="flex cursor-pointer items-center justify-between py-3 list-none outline-none">
                  <span className="text-sm font-bold text-primary dark:text-white">
                    Accommodations
                  </span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-primary dark:text-white">
                    expand_more
                  </span>
                </summary>
                <div className="pb-4 flex flex-col gap-3 pt-1">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Screen Reader Optimized
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      defaultChecked
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Closed Captions (CC)
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Audio Description
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Keyboard Navigable
                    </span>
                  </label>
                </div>
              </details>
              {/* Difficulty Level Filter */}
              <details className="group rounded-lg border border-[#e0e0e0] dark:border-[#333] px-3 open:bg-background-light dark:open:bg-[#252525]">
                <summary className="flex cursor-pointer items-center justify-between py-3 list-none outline-none">
                  <span className="text-sm font-bold text-primary dark:text-white">
                    Difficulty Level
                  </span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-primary dark:text-white">
                    expand_more
                  </span>
                </summary>
                <div className="pb-4 flex flex-col gap-3 pt-1">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Beginner
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Intermediate
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Advanced
                    </span>
                  </label>
                </div>
              </details>
              {/* Language Filter */}
              <details className="group rounded-lg border border-[#e0e0e0] dark:border-[#333] px-3 open:bg-background-light dark:open:bg-[#252525]">
                <summary className="flex cursor-pointer items-center justify-between py-3 list-none outline-none">
                  <span className="text-sm font-bold text-primary dark:text-white">
                    Language
                  </span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-primary dark:text-white">
                    expand_more
                  </span>
                </summary>
                <div className="pb-4 flex flex-col gap-3 pt-1">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      defaultChecked
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      English
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      Spanish
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      French
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      className="form-checkbox h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#333] dark:border-[#444]"
                      type="checkbox"
                    />
                    <span className="text-sm text-[#404040] dark:text-[#d0d0d0]">
                      ASL (American Sign Language)
                    </span>
                  </label>
                </div>
              </details>
            </div>
          </div>
        </aside>
        {/* Main Course Grid */}
        <div className="flex-1 w-full">
          {/* Sorting Bar */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[#757575] dark:text-[#a0a0a0]">
              Showing {courses.length} results
            </p>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium sr-only" htmlFor="sort">
                Sort by
              </label>
              <select
                className="bg-transparent border-none text-sm font-bold text-primary dark:text-white focus:ring-0 cursor-pointer"
                id="sort"
              >
                <option>Most Relevant</option>
                <option>Newest</option>
                <option>Highest Rated</option>
              </select>
              <span className="material-symbols-outlined text-lg">sort</span>
            </div>
          </div>
          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {courses.map((course: Course) => (
              <CourseCard key={course.id + "-course-card"} course={course} />
            ))}
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 w-full">
            <button
              className="flex h-10 px-4 items-center justify-center rounded-lg border border-[#e0e0e0] dark:border-[#333] bg-white dark:bg-[#252525] text-sm font-bold text-primary dark:text-white hover:bg-background-light dark:hover:bg-[#333] disabled:opacity-50"
              disabled
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white text-sm font-bold">
                1
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-transparent hover:bg-[#f2f2f2] dark:hover:bg-[#333] text-primary dark:text-white text-sm font-bold">
                2
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-transparent hover:bg-[#f2f2f2] dark:hover:bg-[#333] text-primary dark:text-white text-sm font-bold">
                3
              </button>
              <span className="flex h-10 w-10 items-center justify-center text-[#757575] dark:text-[#a0a0a0]">
                ...
              </span>
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-transparent hover:bg-[#f2f2f2] dark:hover:bg-[#333] text-primary dark:text-white text-sm font-bold">
                12
              </button>
            </div>
            <button className="flex h-10 px-4 items-center justify-center rounded-lg border border-[#e0e0e0] dark:border-[#333] bg-white dark:bg-[#252525] text-sm font-bold text-primary dark:text-white hover:bg-background-light dark:hover:bg-[#333]">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
