import React from "react";
import {profile} from "../portfolio";
import StationPlot from "./StationPlot";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.intro}</p>
        <p className="actions">
          <a className="button" href="#du-an">
            Xem dự án
          </a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </p>
        <StationPlot />
      </div>
    </section>
  );
}
