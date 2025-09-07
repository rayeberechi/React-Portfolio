import React from 'react';

function Portfolio() {
  return (
    <section className="container portfolio-sxn">
      <div className="p-sxn">
        <div className="portfolio-intro">
          <h1>Portfolio</h1>
          <p>Here are a few examples of my work across web development, communications, and nonprofit projects, Each one crafted with care, creativity, and a focus on impact.</p>
        </div>

        <div className="portfolio-container flex">
          {/* Card 1 */}
          <div className="p-card">
            <img src="/Assets/health.png" alt="Healthy Family" />
            <h5>Awareness Campaign Website</h5>
            <h3>Health & Nutrition Awareness Hub</h3>
            <p>A responsive platform built to support outreach and advocacy in maternal and child health across rural communities.</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
          {/* Card 2 */}
          <div className="p-card">
            <img src="/Assets/web-dev.png" alt="Girl Dev" />
            <h5>Learning Platform</h5>
            <h3>Web Developer 001</h3>
            <p>A simple, interactive site for individualslooking to upskill in Web development. Built as part of my personal tech learning journey</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
          {/* Card 3 */}
          <div className="p-card">
            <img src="/Assets/npo.png" alt="Donate img" />
            <h5>Nonprofit Website</h5>
            <h3>Nonprofit Organization Site</h3>
            <p>A clean, modern website for a nonprofit organization, designed to increase visibility and engagement with their mission.</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
          {/* Card 4 */}
          <div className="p-card">
            <img src="/Assets/blogpost.png" alt="Portfolio Item 4" />
            <h5>Personal Portfolio</h5>
            <h3>Faithy's Portfolio</h3>
            <p>A personal portfolio website showcasing my skills, projects, and experiences in web development and project management.</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
          {/* Card 5 */}
          <div className="p-card">
            <img src="/Assets/insight.png" alt="Tech Insight" />
            <h5>Blog Platform</h5>
            <h3>Tech Insights Blog</h3>
            <p>A blog platform where I share insights on web development, project management, and technology trends.</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
          {/* Card 6 */}
          <div className="p-card">
            <img src="/Assets/connect.png" alt="Community Engagement" />
            <h5>Community Engagement Site</h5>
            <h3>Community Connect</h3>
            <p>A platform designed to connect community members with local resources and services, enhancing engagement and support.</p>
            <a href="#" className="btn">Case Study<i className="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>

        <div className="more">
          <a href="#" className="btn">More Projects</a>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;