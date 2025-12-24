export default function CreatePostWidget() {
  return (
    <div className="bg-white dark:bg-[#222] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-4 sm:p-5">
      <div className="flex gap-4 mb-4">
        <div
          className="bg-center bg-no-repeat bg-cover rounded-full size-12 shrink-0 border border-gray-200 dark:border-gray-700"
          data-alt="Profile picture of Jane Doe"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOlcJ68DEKSDRcTTq6Hzr5G182oEhJ4Go-x9-I-vFOpUZaSbKcyjZfU6QOzHjRig3hTpUMMWPPodUEsCmMVkFum2du64rCMCx5SrO7ovV8gjyHbNcbC6IY6stnVNkFUzs5ZYL2H7FDVroPziRloSHcJB5wy5coU9WSmlOSOw6lHkrYpPjzYypG68NbZ3-d7zvKNGiXRXmbKRzPuq6frgdk3C9aJlz9y4H5yrN6nMMqDjxCJOt2xCNBb-NtecNOB4EVXIXTWS9QMDO6")',
          }}
        />
        <div className="flex-1">
          <label className="sr-only" htmlFor="post-composer">
            Create a post
          </label>
          <textarea
            className="w-full bg-gray-50 dark:bg-[#333] border-none rounded-xl p-3 sm:p-4 text-base text-primary dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-primary dark:focus:ring-white resize-none h-24 sm:h-28"
            id="post-composer"
            placeholder="What's on your mind, Jane?"
            defaultValue={""}
          />
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            aria-label="Add photo"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
          >
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">
              image
            </span>
            <span className="hidden sm:inline text-sm font-medium">
              Photo
            </span>
          </button>
          <button
            aria-label="Add video"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
          >
            <span className="material-symbols-outlined text-green-600 dark:text-green-400">
              smart_display
            </span>
            <span className="hidden sm:inline text-sm font-medium">
              Video
            </span>
          </button>
          <button
            aria-label="Add document"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
          >
            <span className="material-symbols-outlined text-orange-600 dark:text-orange-400">
              article
            </span>
            <span className="hidden sm:inline text-sm font-medium">
              Article
            </span>
          </button>
        </div>
        <button className="bg-primary dark:bg-white text-white dark:text-primary font-bold px-6 py-2 rounded-lg hover:opacity-90 transition-opacity focus:ring-4 focus:ring-primary/30 dark:focus:ring-white/30">
          Post
        </button>
      </div>
    </div>
  );
}

