import React from 'react';

function Hero() {
  return (
    <section className="container gradient-bg">
      <div className="hero-section flex">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hello, I am <br /> <span>Faithy Raymond</span></h1>
            <p>I’m a <span className="underline">Creative Frontend Developer</span> and <span className="underline">Operations Manager</span> who bridges design, tech, and impact. Coming from a background in public health and humanitarian initiatives, I specialize in building web solutions that look good, feel intuitive, and drive real-world impact. I am passionate about organization, creative writing, and using tech for good. Let’s make something amazing together!</p>
            <a href="#" className="btn say-hello">Say Hello</a>
          </div>

          <div className="statistics-box flex">
            <div className="y-statistic">
              <h3>1Y.</h3>
              <p>Years of Experience</p>
            </div>
            <div className="p-statistic">
              <h3>50+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="h-statistic">
              <h3>32</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>

        <div className="hero-img">
          <img src="/Assets/PFPic.png" alt="PFP" />
        </div>
      </div>
    </section>
  );
}

export default Hero;