import React from "react";
import {useContent} from "../language";

export default function Skills() {
  const {ui, skills} = useContent();

  return (
    <section className="skills" id="ky-nang">
      <div className="wrap">
        <h2>{skills.title}</h2>
        <dl>
          {skills.rows.map(row => (
            <div key={row.name}>
              <dt>{row.name}</dt>
              <dd>{row.items}</dd>
              <dd className="used">
                {ui.usedIn}: {row.used}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
