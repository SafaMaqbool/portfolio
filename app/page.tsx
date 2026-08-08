import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/Hero";
import { ArchitectureMatrix } from "@/components/architecture/ArchitectureMatrix";
import { Projects } from "@/components/projects/Projects";
import { WorkflowVisualizer } from "@/components/ai-automation/WorkflowVisualizer";
import { Services } from "@/components/services/Services";
import { Security } from "@/components/security/Security";
import { Process } from "@/components/process/Process";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <ArchitectureMatrix />
        <Projects />
        <WorkflowVisualizer />
        <Services />
        <Security />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
