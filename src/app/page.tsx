import SiteWrapper from "@/components/SiteWrapper";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SocialBar from "@/components/SocialBar";
import FocusAreas from "@/components/FocusAreas";
import ProjectList from "@/components/ProjectList";
import Banner from "@/components/Banner";
import SharePreview from "@/components/SharePreview";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import HomeAnimations from "@/components/HomeAnimations";

export default function Home() {
  return (
    <>
      <SiteWrapper>
        <HomeAnimations />
        <AnnouncementBar />
        <Header />
        <Hero />
        <SocialBar />
        <FocusAreas />
        <ProjectList />
        <Banner />
        <SharePreview />
        <CtaSection />
      </SiteWrapper>
      <Footer />
    </>
  );
}
