export default function CoursesDetail() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:flex-row lg:gap-12 lg:px-10 lg:py-12">
      {/* Left Column: Content */}
      <div className="flex flex-1 flex-col gap-10">
        {/* Hero Section */}
        <section className="flex flex-col gap-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-200">
            <div
              className="absolute inset-0 bg-cover bg-center"
              data-alt="Diverse group of professionals working together around a laptop in a bright office"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAxPjPJnNeoswUmWfJDB2stAbKtkbov3qkUIwb9TIbCmi8I2wmpiWInASXVLS7q8KsUxQ2j5SqHK4RMvTK-66lenOZ36IkagA7YeALmFfF2ofJIZlv8X1qYGNi6-wfsK7APwPDqP1WhLpLvplsS0N-oRbpdpaV_m8Q-0rajt8x5a7BBD1yNyrpTB1IbO0CNLDp343pbIc6QaF6hlAAKBRSbwoWYny10EyrL7Q9InE8W-Gr7G1cBX_NN227mzawSRDUYKvRpGlrRpfZC")',
              }}
            />
            {/* Overlay for text legibility if needed, keeping it clean for now */}
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-primary md:text-4xl lg:text-5xl">
              Advanced Project Management for Remote Teams
            </h1>
            <p className="text-lg leading-relaxed text-[#404040] md:max-w-3xl">
              Master the art of leading distributed teams with accessible tools,
              inclusive leadership strategies, and synchronous communication
              workflows designed for the modern enterprise.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#757575]">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-lg">star</span>
                <span className="text-primary">4.9</span> (2,341 reviews)
              </div>
              <span className="h-1 w-1 rounded-full bg-[#757575]" />
              <span>Intermediate Level</span>
              <span className="h-1 w-1 rounded-full bg-[#757575]" />
              <span>Last updated June 2024</span>
            </div>
          </div>
        </section>
        {/* Accessibility Features Bar */}
        <section
          aria-label="Course Accessibility Features"
          className="rounded-xl border border-[#e0e0e0] bg-white p-6 shadow-sm"
        >
          <h2 className="mb-4 text-lg font-bold text-primary">
            Accessibility Support
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col gap-2 rounded-lg bg-[#f9f9f9] p-3 text-center transition-colors hover:bg-[#f0f0f0]">
              <span
                aria-hidden="true"
                className="material-symbols-outlined mx-auto text-3xl text-primary"
              >
                sign_language
              </span>
              <span className="text-sm font-semibold">ASL Interpreted</span>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-[#f9f9f9] p-3 text-center transition-colors hover:bg-[#f0f0f0]">
              <span
                aria-hidden="true"
                className="material-symbols-outlined mx-auto text-3xl text-primary"
              >
                closed_caption
              </span>
              <span className="text-sm font-semibold">Closed Captions</span>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-[#f9f9f9] p-3 text-center transition-colors hover:bg-[#f0f0f0]">
              <span
                aria-hidden="true"
                className="material-symbols-outlined mx-auto text-3xl text-primary"
              >
                screen_search_desktop
              </span>
              <span className="text-sm font-semibold">Screen Reader Ready</span>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-[#f9f9f9] p-3 text-center transition-colors hover:bg-[#f0f0f0]">
              <span
                aria-hidden="true"
                className="material-symbols-outlined mx-auto text-3xl text-primary"
              >
                keyboard
              </span>
              <span className="text-sm font-semibold">Keyboard Navigable</span>
            </div>
          </div>
        </section>
        {/* About Section */}
        <section>
          <h2 className="mb-4 text-2xl font-bold text-primary">
            About This Course
          </h2>
          <div className="prose prose-lg max-w-none text-[#404040]">
            <p className="mb-4">
              This comprehensive course is designed for professionals looking to
              upskill in remote management. It covers essential strategies for
              communication, project tracking, and fostering an inclusive
              culture within distributed teams. The content is structured to be
              digestible and practical, ensuring you can apply these learnings
              immediately.
            </p>
            <p>
              We prioritize universal design in our curriculum. Whether you are
              managing a team of 5 or 50, learning how to leverage accessible
              technology will create a more productive environment for everyone.
            </p>
          </div>
        </section>
        {/* What You'll Learn Grid */}
        <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[#e0e0e0]">
          <h2 className="mb-6 text-2xl font-bold text-primary">
            What You'll Learn
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Implement asynchronous communication frameworks
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Evaluate and select accessible project management tools
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Facilitate inclusive virtual meetings and workshops
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Build trust and psychological safety in remote teams
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Conduct accessible performance reviews remotely
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-primary">
                check_circle
              </span>
              <span className="text-[#404040]">
                Create adaptable workflows for neurodiverse team members
              </span>
            </div>
          </div>
        </section>
        {/* Course Curriculum */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-primary">
            Course Curriculum
          </h2>
          <div className="flex flex-col divide-y divide-[#e0e0e0] rounded-xl border border-[#e0e0e0] bg-white">
            {/* Module 1 */}
            <details className="group p-4 open:bg-[#fafafa]" open>
              <summary className="flex cursor-pointer items-center justify-between font-bold text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 -ml-2">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                    expand_more
                  </span>
                  Module 1: Foundations of Remote Work
                </span>
                <span className="text-sm font-normal text-[#757575]">
                  3 Lessons • 45m
                </span>
              </summary>
              <div className="mt-4 flex flex-col gap-3 pl-9">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      play_circle
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      Introduction to Distributed Teams
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">10:00</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      play_circle
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      The Psychology of Remote Work
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">15:30</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      description
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      Reading: Setting Up Your Workspace
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">20:00</span>
                </div>
              </div>
            </details>
            {/* Module 2 */}
            <details className="group p-4 open:bg-[#fafafa]">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 -ml-2">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                    expand_more
                  </span>
                  Module 2: Inclusive Communication Strategies
                </span>
                <span className="text-sm font-normal text-[#757575]">
                  4 Lessons • 1h 15m
                </span>
              </summary>
              <div className="mt-4 flex flex-col gap-3 pl-9">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      play_circle
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      Sync vs Async Communication
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">18:00</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      play_circle
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      Writing for Accessibility
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">22:00</span>
                </div>
              </div>
            </details>
            {/* Module 3 */}
            <details className="group p-4 open:bg-[#fafafa]">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 -ml-2">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                    expand_more
                  </span>
                  Module 3: Accessible Leadership Tools
                </span>
                <span className="text-sm font-normal text-[#757575]">
                  2 Lessons • 35m
                </span>
              </summary>
              <div className="mt-4 flex flex-col gap-3 pl-9">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[#757575]"
                    >
                      play_circle
                    </span>
                    <span className="text-sm font-medium text-[#404040]">
                      Selecting the Right Tech Stack
                    </span>
                  </div>
                  <span className="text-sm text-[#757575]">20:00</span>
                </div>
              </div>
            </details>
          </div>
        </section>
        {/* Instructor Section */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-primary">
            Your Instructor
          </h2>
          <div className="flex flex-col gap-6 rounded-xl border border-[#e0e0e0] bg-white p-6 sm:flex-row sm:items-start">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#f2f2f2]">
              <div
                className="h-full w-full bg-cover bg-center"
                data-alt="Portrait of Dr. Elena Vance smiling in a professional setting"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3hUm8nvrvHm-vBnshr9Ey8HEzJdRCBDigBTm1No2uGZqsg1n8dMp8p9GorQANo4m0TWTPU4aD9yqDqIik_FcOF8HDpPqL4sYUGyVQW2DadHrBnwtaFq1u6lg_xGEUphrMbDNP4XKXeOL8QF4ebeemb4ljrMEJrfrVQA2O9gf3qn2oa5A9X00RFQIHVeK0NyY3uDZzVPW1NExiM15sHZyqAhF6Dl9AxJ5QUZET1BLFqLeo02QZfxqprEmeOX-K5TdtzZ-ogPOgeVxU")',
                }}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-xl font-bold text-primary">
                  Dr. Elena Vance
                </h3>
                <p className="text-sm font-medium text-[#757575]">
                  Senior Accessibility Consultant &amp; Organizational
                  Psychologist
                </p>
              </div>
              <div className="flex gap-4 text-sm text-[#404040]">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-lg">
                    star
                  </span>
                  4.9 Instructor Rating
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-lg">
                    school
                  </span>
                  12 Courses
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-lg">
                    group
                  </span>
                  45k Students
                </div>
              </div>
              <p className="text-[#404040]">
                Elena is a leading voice in inclusive workplace design. With
                over 15 years of experience consulting for Fortune 500
                companies, she helps organizations build systems where every
                employee can thrive. She holds a PhD in Organizational
                Psychology and is a certified IAAP Professional.
              </p>
            </div>
          </div>
        </section>
      </div>
      {/* Right Sidebar: Sticky Call to Action */}
      <aside className="w-full lg:w-[360px] lg:shrink-0">
        <div className="sticky top-24 flex flex-col gap-6">
          <div className="overflow-hidden rounded-xl border border-[#e0e0e0] bg-white shadow-lg">
            {/* Mobile only: small banner if needed, but we have big hero. Keeping simple. */}
            <div className="p-6">
              <div className="mb-6 flex items-end gap-2">
                <span className="text-3xl font-extrabold text-primary">
                  $199.00
                </span>
                <span className="mb-1 text-lg text-[#757575] line-through">
                  $249.00
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <button className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-base font-bold text-white transition-all hover:bg-black focus:ring-4 focus:ring-primary/50">
                  Enroll Now
                </button>
                <button className="flex h-12 w-full items-center justify-center rounded-lg border border-[#e0e0e0] bg-white text-base font-bold text-primary transition-colors hover:bg-background-light">
                  Try for Free
                </button>
              </div>
              <div className="mt-6 flex flex-col gap-4 border-t border-[#f2f2f2] pt-6">
                <h3 className="font-bold text-primary">
                  This course includes:
                </h3>
                <ul className="flex flex-col gap-3 text-sm text-[#404040]">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#757575]">
                      schedule
                    </span>
                    12 hours on-demand video
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#757575]">
                      download
                    </span>
                    15 downloadable resources
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#757575]">
                      all_inclusive
                    </span>
                    Full lifetime access
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#757575]">
                      devices
                    </span>
                    Access on mobile and TV
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#757575]">
                      workspace_premium
                    </span>
                    Certificate of completion
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-[#f9f9f9] px-6 py-4">
              <h4 className="mb-2 text-sm font-bold text-primary">
                Enterprise Training
              </h4>
              <p className="mb-3 text-xs text-[#757575]">
                Train 5 or more people? Get your team access to over 5,000+ top
                courses.
              </p>
              <a
                className="text-sm font-bold text-primary underline decoration-2 underline-offset-2"
                href="#"
              >
                Buy for my team
              </a>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}
