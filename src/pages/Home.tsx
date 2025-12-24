import HeroSection from "../components/home/HeroSection";
import AccessibilityFeatures from "../components/home/AccessibilityFeatures";
import FeaturedCourses from "../components/home/FeaturedCourses";
import CommunityHighlights from "../components/home/CommunityHighlights";
import AboutUsSection from "../components/home/AboutUsSection";

function Home() {
  return (
    <div className="flex flex-col flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-10 py-5 gap-12">
      <HeroSection />
      <AccessibilityFeatures />
      <FeaturedCourses />
      <CommunityHighlights />
      <AboutUsSection />
    </div>
  );
}

export default Home;
