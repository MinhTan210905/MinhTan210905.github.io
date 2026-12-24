import React from "react";
import {useContent} from "../language";

export default function Contact() {
  const {profile, contact} = useContent();

  return (
    <footer id="lien-he">
      <div className="wrap">
        <div>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
        </div>
        <div>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p className="links">
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.huggingface}>Hugging Face</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
