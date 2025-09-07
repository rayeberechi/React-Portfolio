import React from 'react';

function WhatIDo() {
  return (
    <section className="what-i-do container">
      <div className="skills flex">
        <div className="skills-txt">
          <h2>What I do?</h2>
          <p>My work lies at the intersection of design, strategy, and social impact. From crafting accessible websites to streamlining processes as a project manager. I thrive on creating meaningful experiences.</p>
          <a href="#" className="btn">Say Hello</a>
        </div>

        <div className="skills-container">
          <div className="skills-card">
            <h3>Web Development</h3>
            <p>I create responsive and user-friendly websites using the latest technologies, with user experience in mind.</p>
          </div>
          <div className="skills-card">
            <h3>Frontend Development</h3>
            <p>I specialize in building interactive and engaging user interfaces with HTML, CSS, JavaScript, and React, blending creativity and functionality.</p>
          </div>
          <div className="skills-card">
            <h3>Project Management</h3>
            <p>Leading teams, tracking milestones, and making sure every project stays on target and on time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;