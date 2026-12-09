import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About, Experience, Footer, Projects, Services, Skills } from "@/components/portfolio/Sections";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your Name — Software Developer Portfolio" },
      { name: "description", content: "Software developer building thoughtful, modern websites and digital products. Explore skills, projects and get in touch." },
      { property: "og:title", content: "Your Name — Software Developer Portfolio" },
      { property: "og:description", content: "Thoughtful digital experiences built with creativity, technology and clean code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
