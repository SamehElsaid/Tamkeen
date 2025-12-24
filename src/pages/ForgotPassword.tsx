import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <section
      aria-labelledby="reset-heading"
      className="w-full max-w-[480px] flex flex-col gap-6 mx-auto"
    >
      <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden p-8 md:p-10">
        {/* Heading Group */}
        <div className="flex flex-col gap-4 mb-8">
          <h1
            className="text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.02em]"
            id="reset-heading"
          >
            Reset your password
          </h1>
          <p className="text-[#555555] text-base md:text-lg font-normal leading-relaxed">
            Enter the email address associated with your account and we'll send
            you a link to reset your password.
          </p>
        </div>
        {/* Form */}
        <form className="flex flex-col gap-6">
          {/* Email Field */}
          <label className="flex flex-col gap-2 w-full">
            <span className="text-primary text-base font-bold leading-normal">
              Email Address
            </span>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-[#757575]">
                <span className="material-symbols-outlined text-[20px]">
                  mail
                </span>
              </span>
              <input
                className="form-input flex w-full rounded-lg border border-[#e0e0e0] bg-white text-primary placeholder:text-[#757575] pl-11 pr-4 py-3.5 text-base md:text-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-1 transition-all"
                name="email"
                placeholder="name@company.com"
                required
                type="email"
              />
            </div>
          </label>
          {/* Action Button */}
          <button
            className="group flex w-full items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white text-base md:text-lg font-bold h-12 md:h-14 px-5 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            type="submit"
          >
            <span>Send Reset Link</span>
            <span className="material-symbols-outlined ml-2 text-[20px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </form>
        {/* Footer Link */}
        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-[#555555] hover:text-primary text-sm font-medium leading-normal underline underline-offset-4 decoration-1 hover:decoration-2 transition-all rounded p-1"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_back
            </span>
            Return to Log In
          </Link>
        </div>
      </div>
    </section>
  );
}
