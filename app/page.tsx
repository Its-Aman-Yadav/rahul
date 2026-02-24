import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { MarqueeBanner } from "@/components/marquee-banner"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { HighlightsSection } from "@/components/highlights-section"
import { EducationSection } from "@/components/education-section"
import { ContactSection } from "@/components/contact-section"
import { ImageSection } from "@/components/image-section"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeBanner />
        <AboutSection />
        <ExperienceSection />
        <HighlightsSection />
        <EducationSection />
        <ImageSection src="/images/img3.jpg" alt="Field highlights" />
        <ContactSection />
      </main>
    </>
  )
}
