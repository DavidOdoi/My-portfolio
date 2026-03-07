import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MyStory } from "./components/MyStory";
import { HireMe } from "./components/HireMe";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>(
    window.location.pathname
  );

  // Simple client-side routing
  window.addEventListener("popstate", () => {
    setCurrentPage(window.location.pathname);
  });

  // Intercept link clicks for client-side navigation
  const handleNavigation = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPage(path);
    window.scrollTo(0, 0);
  };

  // Add navigation handler to window for use in components
  (window as any).navigateTo = handleNavigation;

  const renderPage = () => {
    if (currentPage === "/story") {
      return (
        <>
          <Navbar />
          <MyStory />
          <Footer />
        </>
      );
    }

    if (currentPage === "/hire") {
      return (
        <>
          <Navbar />
          <HireMe />
          <Footer />
        </>
      );
    }

    // Default home page
    return (
      <>
        <Navbar />
        <main>
          <section id="home">
            <Hero />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="skills">
            <Skills />
          </section>
          <section id="projects">
            <Projects />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </main>
        <Footer />
      </>
    );
  };

  return <div className="min-h-screen bg-slate-950">{renderPage()}</div>;
}
