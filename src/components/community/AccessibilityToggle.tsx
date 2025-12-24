export default function AccessibilityToggle() {
  return (
    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30">
      <div className="flex items-start gap-3">
        <span className="material-symbols-outlined text-blue-700 dark:text-blue-300 mt-1">
          settings_accessibility
        </span>
        <div>
          <h3 className="font-bold text-blue-900 dark:text-blue-100">
            Accessibility View
          </h3>
          <p className="text-sm text-blue-800 dark:text-blue-200 mt-1 mb-3">
            Adjust text size or contrast for better readability.
          </p>
          <button className="text-sm font-bold text-blue-700 dark:text-blue-300 underline hover:no-underline">
            Open Settings
          </button>
        </div>
      </div>
    </div>
  );
}

