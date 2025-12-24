export default function SuggestedGroupsWidget() {
  return (
    <div className="bg-white dark:bg-[#222] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-primary dark:text-white">
          Suggested Groups
        </h2>
      </div>
      <ul className="space-y-5">
        <li className="flex items-start gap-3">
          <div
            className="bg-center bg-no-repeat bg-cover rounded-lg size-12 shrink-0 bg-gray-200"
            data-alt="Icon for Design Systems group showing abstract shapes"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA5ZXc4fBeSCwd2b13_vWavDBODukO7nY53gA7DyuT4F--hGjFS2e9gnmingNOoLpdTqEZT4RPfIYEfm8j18gwv4mNm1U8rZYrQi7bwtuzcRnuppcDgYkQD2dtf83oiS0Pv-0OOtseJYo5gMDGrNOmHUlWie7j3eOuJY7h9FIWwGMm5kcFgjMdfXVoieFhA3pESzV_kW0mF6lAOZBS741Lcl8zTFcSvqfAyfZaUqgEEcXONsOdvKK9bf0Ztm5a8MofgAuhXiqlVcq8s")',
            }}
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-primary dark:text-white truncate">
              Accessible Design Systems
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate mb-2">
              12k members
            </p>
            <button className="px-4 py-1.5 rounded-full border-2 border-primary dark:border-white text-primary dark:text-white text-sm font-bold hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-colors w-full sm:w-auto">
              Join
            </button>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <div
            className="bg-center bg-no-repeat bg-cover rounded-lg size-12 shrink-0 bg-gray-200"
            data-alt="Icon for Tech Mentors group showing code brackets"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDMeeG-gcWkFW5RXs1QDAfp2EbI3VtECn2_MdVrJ_RWC2jAbT0vmxbUebYmLMdxNOwVGcfcM1ViWuiveId4oyqEsgnmb0N6SeJhdIsCV2DsYerIP5DjJzL-YKJt4jaDYVeHOU9F5VHdbJyE42e-sHVKcsYfyezceGHx1saIRr0QbS9tLMZtiDxI-lvEKQmBFWnKHX5mMcPkLJta4yYSQY-1p0jKV7mNshdQ7PzcnT0v0j4FqGA9he1g9iSEb6he--30KBgX-EE8Rfq")',
            }}
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-primary dark:text-white truncate">
              Tech Mentors
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate mb-2">
              8.5k members
            </p>
            <button className="px-4 py-1.5 rounded-full border-2 border-primary dark:border-white text-primary dark:text-white text-sm font-bold hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-colors w-full sm:w-auto">
              Join
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
}

