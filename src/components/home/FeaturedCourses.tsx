function FeaturedCourses() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 px-2">
        <h2 className="text-primary text-[22px] font-bold leading-tight tracking-[-0.015em]">
          Featured Courses
        </h2>
        <a
          className="text-sm font-bold text-primary hover:underline flex items-center gap-1"
          href="#"
        >
          View All{" "}
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Course 1 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Close up of code on a computer screen representing web development"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOxC_WFX1ByGK9LNQ3oPhABso_wQzRlMuQl0N2lSP4BNeMQo-UyGQ9NJzbqdp10-rsugPGQ0budhjxfa46WvIanFhURPy6NuCqQ9vbkw_-SiJDAkSQFb2NCiHXbuBW18auMn96CITpXGBlR_RuAtnNecvbl4whmO2ookifZFEtKGU7rRS_n79G21L-SbxrUS8ROMTsDwvaArm4YU9FeR3lc_nyCNHSF9At7iGVwLHABAcHZa_K2ki2cMdWrTGn0K9-ZrECIHVga9rg")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Web Development for Screen Readers
              </h3>
              <p className="text-[#757575] text-sm">By Jane Doe</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Audio
              </span>
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Text-only
              </span>
            </div>
          </div>
        </div>
        {/* Course 2 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Diverse group of people in a meeting discussing leadership"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDSr_v-AzQXs5GQ-3jJMiFacSo-bZfaG0XlqQ1V2Ude_44m5Ze9n2npG9tgGIfV_gHADv2NG7oMLIwaGrI2pYCND2dRuYrYIkxd3hIdxcp16T1p4ZmjHNCOcfepmGlpFkKMhBAtrufrQQwD3BgKwnknZwXVNueoM7wo4uNmIkzZeEElcm0B4sZTW_3MBEUX8kOR5eLvYRjGUtjgO40KAa7yEzi5Pb3UGdnUOT8MjY_vj01GN5W3jt3vFCYnHRu-akqA606voIos68DB")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Inclusive Leadership 101
              </h3>
              <p className="text-[#757575] text-sm">By Mark Smith</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Captions
              </span>
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Sign Language
              </span>
            </div>
          </div>
        </div>
        {/* Course 3 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Wireframe sketches on a whiteboard showing design patterns"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOpbaXiIjz4kDmJqUfFAgrCQHYHHfHm_c6474ILzFaOMj4U-VqnartE4Lm4do8kI7sfUsVOw6Dc72dBJhSzZrvAMoolpW_44ziIe9i_ElXnxH_yjtlle3nE9Wqxvd5W_hVuL7tR-NSVnz_ymI3cBmKILZs29gajALFnHnoEmx8lLESzw262OfF-WCOStojNNdCSIRnCgMvSB-xRd8xAL-WKNkQ2gBjHefGH0MP4DzfFpOy9g2EZVJSYzczwnANIyljjWoMhJO1gIBS")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Accessible Design Patterns
              </h3>
              <p className="text-[#757575] text-sm">By Sarah Lee</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Screen Reader
              </span>
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                High Contrast
              </span>
            </div>
          </div>
        </div>
        {/* Course 4 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Hands using a braille display device"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCvCKKERqYaY9zTD5X3tsvgF92JVbMn-dWc-ErRecH4UBSiyAQB82lYB3_vo-8uGCLPu6gjHgmyc1klhll12eWYwfEhy-Z3nuE8NpWBWl_7lysl11MRV-JSvn4_XvJlXnRAmtFZD-mRjhO56cTOj2U1Atbh7T1PZTCYg2lYMcDVUh_qzmNTlHOU6uqNypWgOE_H69nkkdIvsB1tDyQsOd98WF-x6rf22p0zdi3qfGv4LqpCHCi-YfgzDGszSCs-mL4GrT1FIec5rD-A")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Assistive Tech Fundamentals
              </h3>
              <p className="text-[#757575] text-sm">By Alex Chen</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Audio Description
              </span>
            </div>
          </div>
        </div>
        {/* Course 5 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Person working on a laptop with a focused expression"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0E9NEH36omF7dykNGbTGtxTvCBRMomcBd_COBXTWxgWPRXrkfe1xzD9nSGv81f_oBpnKaUjVBhbaurRxpz8BT3NcNM3-H90KmoCat6tx6GThk-zsup3D_Xqm6tA_KSSPx72mKIlpeDnlLfs7_DpYkF6n9c4HI_7aqv2cyDIMG_OGvbqK6Rhw1UcFvdsXQ5Opnk8m1S4zRBvm6-2WbzOE8Rr7LBcil_KGfsTSmqjU4sPMm_HmbELoYf9CUZ6nA0u0ohlcbgk1G5_bv")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Digital Advocacy
              </h3>
              <p className="text-[#757575] text-sm">By Maria Garcia</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Sign Language
              </span>
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Captions
              </span>
            </div>
          </div>
        </div>
        {/* Course 6 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
          <div
            className="w-full aspect-video bg-cover bg-center relative"
            data-alt="Upward trending chart graphics representing growth"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4h6HR5C6L9kssmc4wkaM-1QGQCG9uT8tvKnXiOMfZ8HHdidnpuvboJHo1N9_JknP02uqWT72vUkhAGzFaHI84IBIgR0tyOjyPWbI8KwYoeQ1LApWluen078zCtH_WLioK9FfzFJQawIIoh4IJSPsxUqI3kh2CMxlJUXj4q190tfWCjrZtMln4jVQEP8OjEugSq5Ir-YlpgtPdTeZzV0EZYygH1jwOc2UDZ0RY-slffobN-19ifdZONNkt-MNiDJAOKqYTE0FM2jiN")',
            }}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div>
              <h3 className="text-primary text-lg font-bold leading-tight mb-1">
                Career Growth Strategies
              </h3>
              <p className="text-[#757575] text-sm">By John Doe</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10">
                Easy Read
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCourses;

