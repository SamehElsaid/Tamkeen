import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="w-full max-w-[520px] flex flex-col gap-6 mx-auto">
      {/* Login Card */}
      <div className="bg-white dark:bg-[#222222] rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 p-8 sm:p-10 w-full relative overflow-hidden">
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8 text-center">
          {/* Logo */}
          <div className="mb-6 bg-primary/5 dark:bg-white/10 p-3 rounded-xl">
            <div className="size-8 text-primary dark:text-white">
              <svg
                aria-hidden="true"
                className="w-full h-full"
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-primary dark:text-white tracking-tight text-[32px] font-bold leading-tight mb-2">
            Welcome Back
          </h1>
          <p className="text-[#757575] dark:text-gray-400 text-base font-normal leading-normal max-w-xs mx-auto">
            Please sign in to access your dashboard and continue your learning
            journey.
          </p>
        </div>
        {/* Login Form */}
        <form action="#" className="flex flex-col gap-5" method="POST">
          {/* Email/Username Field */}
          <div className="flex flex-col gap-2">
            <label
              className="text-primary dark:text-white text-base font-bold leading-normal"
              htmlFor="email"
            >
              Email or Username
            </label>
            <div className="relative group">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 material-symbols-outlined select-none pointer-events-none"
                style={{ fontSize: "20px" }}
              >
                person
              </span>
              <input
                className="form-input flex w-full resize-none overflow-hidden rounded-lg text-primary dark:text-white bg-white dark:bg-[#1a1a1a] border border-[#e0e0e0] dark:border-gray-700 h-14 pl-12 pr-4 placeholder:text-[#757575] text-base font-normal leading-normal transition-all duration-200 focus:outline-0 focus:border-primary dark:focus:border-white focus:ring-4 focus:ring-primary/10 dark:focus:ring-white/10"
                id="email"
                name="email"
                placeholder="Enter your email address"
                required
                type="text"
              />
            </div>
          </div>
          {/* Password Field */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label
                className="text-primary dark:text-white text-base font-bold leading-normal"
                htmlFor="password"
              >
                Password
              </label>
            </div>
            <div className="relative group">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 material-symbols-outlined select-none pointer-events-none"
                style={{ fontSize: "20px" }}
              >
                lock
              </span>
              <input
                className="form-input flex w-full resize-none overflow-hidden rounded-lg text-primary dark:text-white bg-white dark:bg-[#1a1a1a] border border-[#e0e0e0] dark:border-gray-700 h-14 pl-12 pr-12 placeholder:text-[#757575] text-base font-normal leading-normal transition-all duration-200 focus:outline-0 focus:border-primary dark:focus:border-white focus:ring-4 focus:ring-primary/10 dark:focus:ring-white/10"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                type="password"
              />
              <button
                aria-label="Toggle password visibility"
                className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-[#757575] hover:text-primary dark:hover:text-white transition-colors focus:outline-none focus:text-primary dark:focus:text-white rounded-r-lg"
                type="button"
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "22px" }}
                >
                  visibility
                </span>
              </button>
            </div>
          </div>
          {/* Utility Row: Remember Me & Forgot Password */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-1">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1a1a1a] checked:bg-primary dark:checked:bg-white checked:border-primary dark:checked:border-white focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 transition-all"
                  type="checkbox"
                />
                <span className="material-symbols-outlined absolute pointer-events-none opacity-0 peer-checked:opacity-100 text-white dark:text-primary text-sm left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold select-none">
                  check
                </span>
              </div>
              <span className="text-primary dark:text-gray-200 text-sm font-medium select-none">
                Remember me
              </span>
            </label>
            <Link
              to="/forgot-password"
              className="text-primary dark:text-white text-sm font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded px-1 -mx-1"
            >
              Forgot password?
            </Link>
          </div>
          {/* Submit Button */}
          <button
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-4 bg-primary dark:bg-white text-white dark:text-primary hover:bg-black dark:hover:bg-gray-200 text-base font-bold leading-normal tracking-[0.015em] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary/40 dark:focus:ring-white/40 shadow-sm mt-2"
            type="submit"
          >
            <span className="truncate">Log In</span>
          </button>
        </form>
        {/* Divider */}
        <div className="relative flex py-8 items-center">
          <div className="grow border-t border-[#e0e0e0] dark:border-gray-700" />
          <span className="shrink mx-4 text-[#757575] dark:text-gray-500 text-sm font-medium">
            Or continue with
          </span>
          <div className="grow border-t border-[#e0e0e0] dark:border-gray-700" />
        </div>
        {/* Social Login Placeholders (Accessible buttons) */}
        <div className="flex gap-4 mb-6">
          <button className="flex-1 flex items-center justify-center gap-3 h-12 rounded-lg border border-[#e0e0e0] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 bg-white dark:bg-[#1a1a1a]">
            <img
              alt="Google"
              className="size-5"
              data-alt="Google G logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3NkGALzNA1zs83eiGHqNhvHXsBLlmfIGlrrah2aGTZidC4qPN_37GREtcDfJn-fgz2rsdfhWMUVhVYUBkIGGbmVL0-YwVefiLi9qdUF83SVUEVI3CbxI12NG9zOsg-_tLBqM4Iqqz3-Z18oRJBDKJ5zoznpb2h50xIj9xmTCgB2sDqxVNS6QOO266rBTtQYhagv9QBSyfaxtVDjS07zrw4TslHFv6si280o0fsP4emy7fhH9jxdH9QFBBH-OZvdWLcpD_H7tb3bZu"
            />
            <span className="text-primary dark:text-white text-sm font-bold">
              Google
            </span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-3 h-12 rounded-lg border border-[#e0e0e0] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-white/20 bg-white dark:bg-[#1a1a1a]">
            <svg
              aria-hidden="true"
              className="size-5 text-primary dark:text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.15-.04-.21.09-1.35.744-2.79 1.835-3.69C14.65 1.25 15.65.65 16.365.1c.05.3.09.8.09 1.33zM21.5 7.42c-2.43 1.18-2.6 3.65-1.2 5.68-1.55 2.25-3.17 4.5-5.26 4.53-1.07 0-1.85-.62-3.13-.62-1.32 0-1.92.6-3.07.65-2.02.04-3.8-2.33-5.18-5.32-1.97-4.28.32-7.6 3.03-7.7 1.22-.05 2.1.66 2.8.66.67 0 1.93-.8 3.25-.68.65.02 2.37.15 3.52 1.83-.09.06-2.08 1.22-2.08 3.58 0 2.65 2.27 3.6 2.31 3.62h.01z" />
            </svg>
            <span className="text-primary dark:text-white text-sm font-bold">
              Apple
            </span>
          </button>
        </div>
        {/* Create Account Link */}
        <div className="text-center">
          <p className="text-[#757575] dark:text-gray-400 text-sm">
            New to AccessEnterprise?
            <a
              className="text-primary dark:text-white font-bold ml-1 hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded px-1"
              href="#"
            >
              Create an account
            </a>
          </p>
        </div>
      </div>
      {/* Footer Info */}
      <div className="text-center px-4">
        <p className="text-xs text-[#757575] dark:text-gray-500">
          © 2024 AccessEnterprise. All rights reserved.{" "}
          <br className="sm:hidden" />
          <a
            className="underline hover:text-primary dark:hover:text-white ml-2"
            href="#"
          >
            Privacy Policy
          </a>
          <span className="mx-1">·</span>
          <a
            className="underline hover:text-primary dark:hover:text-white"
            href="#"
          >
            Accessibility Statement
          </a>
        </p>
      </div>
    </div>
  );
}
