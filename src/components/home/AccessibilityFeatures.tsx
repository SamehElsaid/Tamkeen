function AccessibilityFeatures() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 px-2">
        <h2 className="text-primary text-[22px] font-bold leading-tight tracking-[-0.015em]">
          Built for Everyone
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Feature 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">
              screen_search_desktop
            </span>
          </div>
          <div>
            <h3 className="font-bold text-primary">
              Screen Reader Ready
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Optimized for JAWS, NVDA, and VoiceOver navigation.
            </p>
          </div>
        </div>
        {/* Feature 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">
              closed_caption
            </span>
          </div>
          <div>
            <h3 className="font-bold text-primary">
              Captions &amp; Transcripts
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Every video includes accurate captions and downloadable
              transcripts.
            </p>
          </div>
        </div>
        {/* Feature 3 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">contrast</span>
          </div>
          <div>
            <h3 className="font-bold text-primary">High Contrast</h3>
            <p className="text-sm text-gray-500 mt-1">
              WCAG AAA compliant color contrast for better visibility.
            </p>
          </div>
        </div>
        {/* Feature 4 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">keyboard</span>
          </div>
          <div>
            <h3 className="font-bold text-primary">
              Keyboard Navigation
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Full platform functionality accessible without a mouse.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AccessibilityFeatures;

