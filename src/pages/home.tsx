import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Education />
      <Footer />
    </div>
  );
}
