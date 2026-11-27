import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/portfolio/Navbar";
import ScrollProgress from "@/components/portfolio/ScrollProgress";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniya Muhammed | Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Daniya Muhammed, a BCA graduate and full stack developer working with Python, Django, React and PostgreSQL.",
      },
      { property: "og:title", content: "Daniya Muhammed | Full Stack Developer" },
      {
        property: "og:description",
        content: "BCA graduate and full stack developer open to intern and junior developer roles.",
      },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#1a1230" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}