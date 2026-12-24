import React from "react";
import {useContent} from "../language";

function Figure({project}) {
  const {columns, steps, list, figure} = project;
  return (
    <figure>
      {figure && <figcaption>{figure}</figcaption>}
      {columns && (
        <div className="columns">
          {columns.map(column => (
            <div key={column.title}>
              <b>{column.title}</b>
              <ul>
                {column.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {steps && (
        <ol className="steps">
          {steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {list && (
        <ul className="options">
          {list.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}

// Dự án có một link thì chỉ cần ghi link, có nhiều link thì ghi links.
export const linksOf = ({name, link, links}, ui) =>
  links || [{text: ui.sourceCode(name), link}];

export default function Projects() {
  const {ui, projects} = useContent();

  return (
    <section className="projects" id="du-an">
      <div className="wrap">
        <h2>{projects.title}</h2>
        {projects.featured.map(project => (
          <article key={project.name}>
            <p className="note">{project.note}</p>
            <div className="about">
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <p className="tech">{project.tech}</p>
              <p className="links">
                {linksOf(project, ui).map(({text, link}) => (
                  <a href={link} key={link}>
                    {text}
                  </a>
                ))}
              </p>
            </div>
            <Figure project={project} />
          </article>
        ))}
        <div className="others">
          <p className="note">{projects.othersTitle}</p>
          <ul>
            {projects.others.map(project => (
              <li key={project.name}>
                <h3>
                  <a href={project.link}>{project.name}</a>
                </h3>
                <p>{project.desc}</p>
                <p className="tech">{project.tech}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
