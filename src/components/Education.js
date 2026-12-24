import React from "react";
import {useContent} from "../language";
import Wave from "./Wave";

function Entries({items}) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.name}>
          <b>{item.name}</b>
          <span>{item.by}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Education() {
  const {education, certificates} = useContent();

  return (
    <section className="education" id="hoc-van">
      <div className="wrap">
        <div className="school">
          <h2>{education.title}</h2>
          <h3>{education.school}</h3>
          <p>{education.major}</p>
          <p className="year">{education.time}</p>
          <Entries items={education.research} />
        </div>
        <div>
          <h2>{certificates.title}</h2>
          <Entries items={certificates.items} />
        </div>
      </div>
      <Wave />
    </section>
  );
}
