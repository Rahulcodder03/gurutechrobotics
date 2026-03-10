import WhyChooseUs from "../components/WhyChooseUs";
import StatsSection from "../components/StatsSection";
import Testimonials from "../components/Testimonials";
import ProgramsSection from "../components/ProgramsSection";
import HeroPremium from "../components/HeroPremium";
import BrandStrip from "../components/BrandStrip";
import InnovationLabShowcase from "../components/InnovationLabShowcase";
import ProjectsShowcase from "../components/ProjectsShowcase";




export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <HeroPremium />
      {/* WHY CHOOSE US */}
      <WhyChooseUs />
      <BrandStrip />
      <ProgramsSection />
      <InnovationLabShowcase />
      <ProjectsShowcase />
      <StatsSection />
      <Testimonials />
      {/* COURSES PREVIEW (Animated Cards) */}
     
    </>
  );
}