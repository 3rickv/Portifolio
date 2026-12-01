import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ClientsSection from "@/components/ClientsSection";
import ExperienceSkills from "@/components/ExperienceSkills";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main>
        <Hero />
        <ProjectsShowcase />
        <ClientsSection />
        <ExperienceSkills />
      </main>
      <ContactFooter />
    </div>
  );
}
