
function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 px-10">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-6 flex items-center justify-center bg-white rounded text-primary">
                <span className="material-symbols-outlined text-sm">
                  accessibility_new
                </span>
              </div>
              <span className="text-lg font-bold">AccessLearn</span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering every learner with accessible education.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Platform</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <a className="hover:text-white" href="#">
                  Courses
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Community
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Instructors
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <a className="hover:text-white" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Careers
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Accessibility Statement
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <a className="hover:text-white" href="#">
                  Help Center
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="#">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 AccessLearn Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-white">Twitter</span>
            <span className="cursor-pointer hover:text-white">LinkedIn</span>
            <span className="cursor-pointer hover:text-white">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
