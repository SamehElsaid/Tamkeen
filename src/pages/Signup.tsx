export default function Signup() {
  return (
    <div className="w-full max-w-[800px] flex flex-col gap-8 mx-auto">
      {/* Progress Section */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-primary mb-2">
              Join Our Community
            </h2>
            <p className="text-[#666] dark:text-[#999] text-base">
              Create your account to access courses and connect with peers.
            </p>
          </div>
          <span className="text-sm font-bold bg-[#f0f0f0] px-3 py-1 rounded-full text-primary">
            Step 3 of 3
          </span>
        </div>
        {/* Stepper Visual */}
        <div aria-label="Registration Progress" className="w-full">
          {/* Labels */}
          <div className="flex justify-between mb-2 text-sm font-bold text-primary">
            <span className="flex items-center gap-2 text-primary">
              <span className="flex items-center justify-center size-5 bg-primary text-white rounded-full text-[10px]">
                <span className="material-symbols-outlined text-xs">check</span>
              </span>
              Personal Info
            </span>
            <span className="flex items-center gap-2 text-primary">
              <span className="flex items-center justify-center size-5 bg-primary text-white rounded-full text-[10px]">
                <span className="material-symbols-outlined text-xs">check</span>
              </span>
              Accessibility
            </span>
            <span className="flex items-center gap-2 text-primary">
              <span className="flex items-center justify-center size-5 border-2 border-primary bg-white text-primary rounded-full text-[10px]">
                3
              </span>
              Profile
            </span>
          </div>
          {/* Bar */}
          <div className="h-2 w-full bg-[#e0e0e0] rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: "85%" }}
            />
          </div>
        </div>
      </div>
      {/* Form Card */}
      <div className="bg-white dark:bg-[#222] rounded-xl border border-[#e0e0e0] dark:border-[#333] shadow-sm p-6 md:p-10">
        <form className="flex flex-col gap-8" >
          {/* Section Header */}
          <div className="flex flex-col gap-1 border-b border-[#f0f0f0] pb-6">
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">diversity_3</span>
              Disability Profile
            </h3>
            <p className="text-[#666] text-sm">
              Select the profiles that describe you best. This helps us
              customize your learning experience and connect you with relevant
              peer groups.
            </p>
          </div>
          {/* Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Option: Deaf / HoH */}
            <label className="group relative cursor-pointer">
              <input
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="deaf"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      hearing_disabled
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      Deaf / Hard of Hearing
                    </span>
                    <span className="text-xs text-[#666]">
                      Sign language support
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
            {/* Option: Visual Impairment */}
            <label className="group relative cursor-pointer">
              <input
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="visual"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      visibility_off
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      Visual Impairment
                    </span>
                    <span className="text-xs text-[#666]">
                      Screen reader friendly
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
            {/* Option: ADHD (Selected State Example) */}
            <label className="group relative cursor-pointer">
              <input
                defaultChecked
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="adhd"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      psychology
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      ADHD / Neurodiverse
                    </span>
                    <span className="text-xs text-[#666]">
                      Focus assist tools
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
            {/* Option: Mobility */}
            <label className="group relative cursor-pointer">
              <input
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="mobility"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      accessible_forward
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      Mobility Impairment
                    </span>
                    <span className="text-xs text-[#666]">
                      Keyboard navigation priority
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
            {/* Option: Non-verbal */}
            <label className="group relative cursor-pointer">
              <input
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="mute"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      record_voice_over
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      Non-verbal / Mute
                    </span>
                    <span className="text-xs text-[#666]">
                      Text-based communication
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
            {/* Option: Autism */}
            <label className="group relative cursor-pointer">
              <input
                className="peer sr-only"
                name="disability_type"
                type="checkbox"
                defaultValue="autism"
              />
              <div className="flex items-center p-4 rounded-lg border-2 border-[#e0e0e0] hover:border-[#aaa] peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-[#f5f5f5] peer-checked:bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">
                      extension
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary text-base">
                      Autism Spectrum
                    </span>
                    <span className="text-xs text-[#666]">
                      Sensory friendly interface
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined">
                    check_circle
                  </span>
                </div>
              </div>
            </label>
          </div>
          {/* Additional Details Text Field */}
          <div className="flex flex-col gap-2">
            <label className="flex flex-col">
              <span className="text-primary text-base font-bold pb-2">
                Any specific accommodations we should know about? (Optional)
              </span>
              <textarea
                className="form-input flex w-full min-w-0 resize-y overflow-hidden rounded-lg text-primary focus:outline-0 focus:ring-2 focus:ring-primary border border-[#e0e0e0] bg-white h-24 placeholder:text-[#757575] p-[15px] text-base font-normal leading-normal"
                placeholder="E.g., I require specific color contrast settings..."
                defaultValue={""}
              />
            </label>
          </div>
          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row gap-4 pt-4 border-t border-[#f0f0f0]">
            <button
              className="flex-1 sm:flex-none sm:w-32 h-12 items-center justify-center rounded-lg border-2 border-[#e0e0e0] text-primary font-bold hover:bg-gray-50 transition-colors"
              type="button"
            >
              Back
            </button>
            <button
              className="flex-1 h-12 items-center justify-center rounded-lg bg-primary text-white text-base font-bold shadow-lg shadow-gray-200 hover:opacity-90 transition-opacity flex gap-2"
              type="submit"
            >
              <span>Create Account</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>
        </form>
      </div>
      {/* Footer / Disclaimer */}
      <div className="text-center pb-8">
        <p className="text-[#757575] text-sm">
          By creating an account, you agree to our{" "}
          <a className="underline text-primary font-medium" href="#">
            Terms of Service
          </a>{" "}
          and{" "}
          <a className="underline text-primary font-medium" href="#">
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-1 text-xs text-[#999]">
            <span className="material-symbols-outlined text-sm">lock</span>
            Encrypted Data
          </div>
          <div className="flex items-center gap-1 text-xs text-[#999]">
            <span className="material-symbols-outlined text-sm">
              verified_user
            </span>
            HIPAA Compliant
          </div>
        </div>
      </div>
    </div>
  );
}
