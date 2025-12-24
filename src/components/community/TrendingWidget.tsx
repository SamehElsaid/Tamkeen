export default function TrendingWidget() {
  return (
    <div className="bg-white dark:bg-[#222] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-primary dark:text-white">
          Trending Now
        </h2>
        <span className="material-symbols-outlined text-gray-400">
          trending_up
        </span>
      </div>
      <ul className="space-y-4">
        <li>
          <a className="block group" href="#">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Topic
            </span>
            <h3 className="font-bold text-primary dark:text-white group-hover:underline mt-0.5">
              #InclusiveDesign
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              2.4k posts
            </p>
          </a>
        </li>
        <li>
          <a className="block group" href="#">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Career
            </span>
            <h3 className="font-bold text-primary dark:text-white group-hover:underline mt-0.5">
              #CareerGrowth
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              1.8k posts
            </p>
          </a>
        </li>
        <li>
          <a className="block group" href="#">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Tech
            </span>
            <h3 className="font-bold text-primary dark:text-white group-hover:underline mt-0.5">
              Global Accessibility Awareness
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              5k posts
            </p>
          </a>
        </li>
      </ul>
      <button className="mt-5 w-full py-2 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
        Show more
      </button>
    </div>
  );
}

