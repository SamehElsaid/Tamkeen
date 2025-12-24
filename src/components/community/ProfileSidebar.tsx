export default function ProfileSidebar() {
  return (
    <aside className="hidden lg:block lg:col-span-3 sticky top-24">
      <div className="bg-white dark:bg-[#222] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {/* Profile Card Header */}
        <div className="relative h-20 bg-primary/10 dark:bg-white/10" />
        <div className="px-5 pb-5 -mt-10 text-center">
          <div
            className="mx-auto bg-center bg-no-repeat bg-cover rounded-full size-20 border-4 border-white dark:border-[#222]"
            data-alt="Profile picture of Jane Doe"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4wj_8cCvTz_DGJ3G0uKlylPKCrLIFCMUboZfaDnybJALLTle592pHdn-XSWZQrssmzglJiOAp0TwwCagyTJ2BQvj09KHVWO-r1i3lyC89dWFaPSdpyNZAhyVMPnlIymGlonICdbEIhMjIdoFHHxdfxeEERq6EO1aOqr3EUkyHnJXzIwl2uO87ITvXyXS9XRLOlXa14os3BYiVJDAVxSqHBK7TN0X-NVu10EtKuit3Je6sKrlewNYPEtjiys52P6OwCECG69cXB9s8")',
            }}
          />
          <h2 className="mt-3 text-lg font-bold text-primary dark:text-white">
            Jane Doe
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Product Designer
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-white/10 dark:text-white text-xs font-medium">
            <span className="material-symbols-outlined text-sm">
              visibility
            </span>
            Low Vision Mode
          </div>
        </div>
        {/* Navigation Menu */}
        <div className="px-3 pb-3">
          <nav className="flex flex-col gap-1">
            <a
              className="flex items-center gap-3 px-3 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-primary dark:text-white font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined filled">feed</span>
              My Feed
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">school</span>
              My Courses
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">bookmark</span>
              Saved Posts
            </a>
            <a
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-white transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">group</span>
              My Groups
            </a>
          </nav>
        </div>
        <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-800">
          <a
            className="text-sm font-semibold text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-white flex justify-between items-center group"
            href="#"
          >
            Recent Views
            <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}

