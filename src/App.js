import React, {useEffect} from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import {useLocalStorage} from "./hooks/useLocalStorage";
import "./styles.css";

export default function App() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [isDark, setIsDark] = useLocalStorage("isDark", prefersDark);

  // Màu của cả trang đổi theo thuộc tính data-theme trên thẻ <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <>
      <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
      <main>
        <Hero />
        <Research />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
