import React from "react";
import {
  profile,
  research,
  projects,
  skills,
  education,
  contact
} from "../portfolio";

const links = [
  {href: "#nghien-cuu", text: research.title},
  {href: "#du-an", text: projects.title},
  {href: "#ky-nang", text: skills.title},
  {href: "#hoc-van", text: education.title},
  {href: "#lien-he", text: contact.title}
];

export default function Header({isDark, onToggleTheme}) {
  return (
    <header className="top">
      <a className="brand" href="#top">
        {profile.name}
      </a>
      <nav aria-label="Các phần của trang">
        {links.map(link => (
          <a key={link.href} href={link.href}>
            {link.text}
          </a>
        ))}
      </nav>
      <button type="button" id="theme" onClick={onToggleTheme}>
        {isDark ? "Nền sáng" : "Nền tối"}
      </button>
    </header>
  );
}
