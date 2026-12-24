import React from "react";
import {useContent} from "../language";
import {total, total150} from "../data/stations";
import StationPlot from "./StationPlot";
import Skyline from "./Skyline";

export default function Hero() {
  const {ui, profile, plot} = useContent();
  const format = number => number.toLocaleString(ui.locale);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.intro}</p>
        <p className="actions">
          <a className="button" href="#du-an">
            {ui.seeProjects}
          </a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.huggingface}>Hugging Face</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </p>
        <p className="plot-note">
          {plot.caption(format(total), format(total150))}
        </p>
        <StationPlot />
      </div>
      <Skyline />
    </section>
  );
}
