import React from "react";
import "./about.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-container">

        <h1>About iNotebook</h1>

        <p className="about-intro">
          iNotebook is a simple and secure note-taking application
          that helps you create, manage and organize your notes easily.
        </p>

        <div className="about-box">
          <h2>What can you do?</h2>

          <p>✦ Create new notes</p>
          <p>✦ Edit your notes</p>
          <p>✦ Delete notes you don't need</p>
          <p>✦ Keep your important ideas organized</p>
        </div>

        <div className="about-box">
          <h2>Built With</h2>

          <div className="technologies">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Bootstrap</span>
          </div>
        </div>

        <p className="about-footer">
          Simple notes. Simple life.
        </p>

      </div>

    </div>
  );
}

export default About;
