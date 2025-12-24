export default function VerifyEmail() {
  return (
    <section
      aria-label="Design State Preview"
      className="w-full max-w-[480px] flex flex-col gap-2 opacity-80 mx-auto"
    >
      <div className="flex items-center gap-2 px-1 mb-2">
        <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
          State Preview
        </span>
        <span className="text-sm font-medium text-gray-500">
          Success Message
        </span>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden p-8 md:p-10 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f0f9f4]">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-green-700 text-[40px]"
          >
            mark_email_read
          </span>
        </div>
        <div className="flex flex-col gap-3 mb-8">
          <h2 className="text-primary text-2xl md:text-3xl font-bold leading-tight tracking-[-0.02em]">
            Check your email
          </h2>
          <p className="text-[#555555] text-base leading-relaxed">
            We have sent a password recover link to <br />{" "}
            <strong className="text-primary font-semibold">
              user@example.com
            </strong>
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <button className="flex w-full items-center justify-center rounded-lg border-2 border-[#e0e0e0] bg-transparent hover:bg-gray-50 text-primary text-base font-bold h-12 px-5 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-primary">
            Open Email App
          </button>
          <p className="text-sm text-[#757575]">
            Didn't receive the email?{" "}
            <a
              className="text-primary font-bold underline hover:no-underline rounded px-1"
              href="#"
            >
              Click to resend
            </a>
          </p>
          <div className="mt-4 pt-4 border-t border-[#f2f2f2]">
            <a
              className="text-[#555555] hover:text-primary text-sm font-medium leading-normal underline transition-colors rounded p-1"
              href="#"
            >
              Back to Log In
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
