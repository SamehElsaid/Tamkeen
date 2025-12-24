import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#f2f2f2]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between whitespace-nowrap">
        <Link to={"/"}  className="flex items-center gap-4 text-primary">
          <div className="size-8 flex items-center justify-center bg-primary rounded text-white">
            <span className="material-symbols-outlined">accessibility_new</span>
          </div>
          <h2 className="text-primary text-xl font-bold leading-tight tracking-[-0.015em]">
            AccessLearn
          </h2>
        </Link>
        <div className="hidden lg:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-6">
            <Link to="/"
              className="text-primary text-sm font-medium leading-normal hover:opacity-70 transition-opacity"
            >
              Home
            </Link>
            <Link to="/courses"
              className="text-primary text-sm font-medium leading-normal hover:opacity-70 transition-opacity"
            >
              Courses
            </Link>
            <Link to="/community"
              className="text-primary text-sm font-medium leading-normal hover:opacity-70 transition-opacity"
            >
              Community
            </Link>
            <a
              className="text-primary text-sm font-medium leading-normal hover:opacity-70 transition-opacity"
              href="#"
            >
              About
            </a>
            <a
              className="text-primary text-sm font-medium leading-normal hover:opacity-70 transition-opacity"
              href="#"
            >
              Contact
            </a>
          </div>
          <div className="flex gap-2">
            <Link to="/login" className="flex items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-transparent border border-primary text-primary text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-50 transition-colors">
              <span className="truncate">Log In</span>
            </Link>
            <Link to="/signup" className="flex items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-sm">
              <span className="truncate">Sign Up</span>
            </Link>
          </div>
        </div>
        {/* Mobile Menu Icon */}
        <div className="lg:hidden">
          <span className="material-symbols-outlined cursor-pointer">menu</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
