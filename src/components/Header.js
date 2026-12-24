import React from "react";
import {useContent} from "../language";

export default function Header({isDark, onToggleTheme}) {
  const content = useContent();
  const {ui, profile, toggleLanguage} = content;
  const links = [
    {href: "#nghien-cuu", text: content.research.title},
    {href: "#du-an", text: content.projects.title},
    {href: "#ky-nang", text: content.skills.title},
    {href: "#hoc-van", text: content.education.title},
    {href: "#lien-he", text: content.contact.title}
  ];

  return (
    <header className="top">
      <a className="brand" href="#top">
        {profile.name}
      </a>
      <nav aria-label={ui.sections}>
        {links.map(link => (
          <a key={link.href} href={link.href}>
            {link.text}
          </a>
        ))}
      </nav>
      <button type="button" id="language" onClick={toggleLanguage}>
        <span lang={ui.language === "vi" ? "en" : "vi"}>
          {ui.switchLanguage}
        </span>
      </button>
      <button type="button" id="theme" onClick={onToggleTheme}>
        {isDark ? ui.lightTheme : ui.darkTheme}
      </button>
    </header>
  );
}
