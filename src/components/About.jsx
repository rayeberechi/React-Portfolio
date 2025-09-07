import React from 'react';

function About() {
  return (
    <section className="cv container">
      <div className="cv-box flex">
        <div className="cv-img">
          <div className="img">
            <img src="/Assets/PFPic.png" alt="PFP" />
          </div>

          <div className="social-handles flex">
            <a href="https://github.com/rayeberechi" title="GitHub" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/faithyraymond" title="LinkedIn" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://twitter.com/faithyraymond" title="Twitter (X)" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-x-twitter"></i>
            </a>
            <a href="https://medium.com/@rayeberechi" title="Medium" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-medium"></i>
            </a>
            <a href="mailto:faitheberechiraymond@gmail.com" title="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="about">
          <h1>I am a Front-End Developer</h1>
          <p>
            With a passion for creating websites that inform, inspire, and serve a purpose, I specialize in responsive, user-friendly web experiences. My skillset includes HTML, CSS, JavaScript, and React, complemented by hands-on project management experience.
            <br />
            <br />
            I take pride in my ability to organize diverse teams and align technical solutions with real human needs. Whether it’s launching an awareness campaign, writing engaging content, or crafting code, I’m always looking to deliver my best.
          </p>
          <div className="about-cta">
            <a href="#" className="btn project-btn">My Projects</a>
            <a href="#" className="btn download-btn"><i className="fas fa-download"></i> Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;