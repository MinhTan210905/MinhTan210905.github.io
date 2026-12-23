import React from "react";
import {skills} from "../portfolio";

export default function Skills() {
  return (
    <section className="skills" id="ky-nang">
      <div className="wrap">
        <h2>{skills.title}</h2>
        <dl>
          {skills.rows.map(row => (
            <div key={row.name}>
              <dt>{row.name}</dt>
              <dd>{row.items}</dd>
              <dd className="used">Đã dùng trong: {row.used}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
