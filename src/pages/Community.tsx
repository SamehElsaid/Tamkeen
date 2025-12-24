import ProfileSidebar from "../components/community/ProfileSidebar";
import CreatePostWidget from "../components/community/CreatePostWidget";
import PostCard from "../components/community/PostCard";
import TrendingWidget from "../components/community/TrendingWidget";
import SuggestedGroupsWidget from "../components/community/SuggestedGroupsWidget";
import AccessibilityToggle from "../components/community/AccessibilityToggle";
import CommunityFooter from "../components/community/CommunityFooter";

export default function Community() {
  return (
    <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Sidebar (Profile & Navigation) */}
        <ProfileSidebar />

        {/* Main Feed Column */}
        <section className="col-span-1 lg:col-span-6 flex flex-col gap-6">
          {/* Create Post Widget */}
          <CreatePostWidget />

          {/* Post 1 (Text only) */}
          <PostCard
            authorName="Sarah Jenkins"
            authorRole="Accessibility Advocate"
            authorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBHWkDeiYKlOhbLQtYoRbVDF2btfLjxU0kqvHFh-wdvMCPFcQPfRVTwXH_bAk5Z9IbK7myGf_aQPNBN4g-fkLw88_m9cq-ap0NtEN-wQPT53-Cm6D3K_HBsxGNjHSMbVOJt5hTc_Rnkh1L0WBm70PVP0LhIA3Gzyy5ltvmdzhonSpIc7LpzfJnDcPUrq-2K0qpTzGApWhCpi1mCcaNIe8hT0rcclBhbXDrK05th0MMLQzhZVw4aEizJ5NmMfoBoB90WGcw7jJlA-83E"
            timeAgo="2h ago"
            content={
              <>
                Just completed the new module on WCAG 2.2 updates. The focus
                ring enhancements are a game changer for keyboard navigation!
                Highly recommend checking it out if you work in design
                systems. 🚀{" "}
                <a
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                  href="#"
                >
                  #Accessibility
                </a>{" "}
                <a
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                  href="#"
                >
                  #WCAG
                </a>
              </>
            }
            likes={42}
            comments={12}
            shares={5}
            mediaType="text"
          />

          {/* Post 2 (Image) */}
          <PostCard
            authorName="David Chen"
            authorRole="Frontend Developer"
            authorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuATA2H8nLUyinkml6YfcHQ-cl985MWy66hCFS5ERFSzgZD62iH4-gXWQvfGFLlNpAtcxpyBY36K_fnnxYrbLfnRaKW81FxuXpqoYgoDVsvIrFb_Ex8_X4pZjlgCm1eU6VEtxBw29aJPVHDG__8ufN_eCFxsGvL6sP-9PMmRylOkekmgvA40h5Wp_170l0B-hCg2qaF10ojGF9gyJkcWyoaxd1unh3L73B4SuKf_z-wT4PCDUpMw4LV2fPf98bI7t9C8aKg9l4BbfhLb"
            timeAgo="5h ago"
            content="Proud to share that I've received my Certification in Digital Accessibility! It's been a long journey but learning how to build inclusive web experiences is worth every second."
            likes={128}
            comments={34}
            mediaType="image"
            mediaUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBzQlx57vA0GU8mIWKK9u7qhajUoKI82OYLRscG9AyF8hGguspjz7fzOhpwg4XZnoLvqBkJsI7vuWXgPyN1SQXzyZgEaTKidG-LcyOCksORFo7ipi6aHKc5rS3VqpCqa72UKjE0uFA_0AJ6281JlgI0ysqsj7EFhMWQmhOTYGizY5XIUrM5NSjnb2tGJ5K9QCERsL3slGyvjTLWDUT89KIWSmPXduaIj-rp9pL_P9SwsZ96OCOUi50jarBNeQF_zX0URW4GKEUYaPU-"
            mediaAlt="Certificate of Achievement for Digital Accessibility displayed on a desk with a laptop"
          />

          {/* Post 3 (Video) */}
          <PostCard
            authorName="Elena Rodriguez"
            authorRole="Assistive Tech Specialist"
            authorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuC6IdRagMqsV7N7wWRcBJp5qIUh13rhTuwOc6RaWemc5UKYLCEws06IRxiW-juckfOCTZShmPoHsSQa2-a5MOSLO0Ep7kPSqusRkFzQ8lIfH0QfQGBP0RbAtPPrBXL_iIu-XPLJrUe2h7sr_Ei3ogk8Vhl_cZvXnpntJjRHJWKXFpflQqhbKNMI6fbD6w2mbuOTenfJg-b9DP_-SfWLp32_2-rTmemmD7NnSQErcQHDWyQyIX3gSXs3m5FFxqmzWJdrCsM1y0u2YFvh"
            timeAgo="1d ago"
            content="Here's a quick demo of the new screen reader features in the latest OS update. The verbosity controls are much more granular now."
            likes={89}
            comments={21}
            shares={8}
            mediaType="video"
            mediaUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuD7k-xhEkXpq9UiG7iOFCEVrLBBZ46e6UI8R-_3iRo8cPRePWuMDppAfjQOdM-yik64DLGd6rha6LK3Bl84HU8IRIujdZ2R8I957A47PC6nkGvToq5spg1sYzFFdV2cyPv3QjtcPUaUFL2lSXbyz_ERf48TAIQrPj_UEOpYxg1OAOMtiZzXR6aB9dgkEYMcigovjR3O8-ged89c_NezCbqOGsaVEzjirhXOa3gxVqo8azyiDTzzloUIw3tqcwNisN-UDOSrHvArudW4"
            mediaAlt="Play video about screen reader features"
            videoDuration="2:14"
          />
        </section>

        {/* Right Sidebar (Trending & Suggested) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
          <TrendingWidget />
          <SuggestedGroupsWidget />
          <AccessibilityToggle />
          <CommunityFooter />
        </aside>
      </div>
    </main>
  );
}
