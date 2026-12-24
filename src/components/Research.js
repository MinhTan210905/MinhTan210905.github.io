import React from "react";
import {useContent} from "../language";
import Wave from "./Wave";

export default function Research() {
  const {ui, research} = useContent();
  const {paper, result} = research;
  const percent = minutes => `${(minutes / result.max) * 100}%`;
  return (
    <section className="research" id="nghien-cuu">
      <div className="wrap">
        <h2>{research.title}</h2>
        <div className="paper">
          <h3>{paper.name}</h3>
          <p>{paper.summary}</p>
          <p className="source">{paper.source}</p>
          <a className="button" href={paper.link}>
            {ui.readPaper}
          </a>
        </div>
        <figure className="bars">
          <figcaption>{result.title}</figcaption>
          {result.rows.map(row => (
            <div className="bar" key={row.label}>
              <span>{row.label}</span>
              <b>
                {row.from}–{row.to} {ui.minutes}
              </b>
              <div className="track">
                <i style={{width: percent(row.to)}} />
              </div>
            </div>
          ))}
          <p>{result.note}</p>
        </figure>
      </div>
      <Wave />
    </section>
  );
}
