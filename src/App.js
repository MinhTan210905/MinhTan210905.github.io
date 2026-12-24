import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import useTheme from "./useTheme";
import {LanguageProvider} from "./language";
import "./styles.css";

export default function App() {
  const [isDark, toggleTheme] = useTheme();

  return (
    <LanguageProvider>
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Research />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </LanguageProvider>
  );
}
