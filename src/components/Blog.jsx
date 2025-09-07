import React from 'react';

function Blog() {
  return (
    <section className="blog-sxn container">
      <div className="blog">
        <div className="blog-intro">
          <h1>Blog</h1>
          <p>Check out my latest blog posts where I share insights on web development, project management, and more.</p>
        </div>

        <div className="blog-container flex">
          <div className="blog-card">
            <img src="/Assets/p-mgt.png" alt="Mgt" />
            <p>25 June 2025 / 5600 comments</p>
            <h3>Effective Project <br />Management Tips</h3>
          </div>

          <div className="blog-card">
            <img src="/Assets/brand.png" alt="Same color Tees" />
            <p>25 June 2025 / 7431 comments</p>
            <h3>Why Consistency is Key <br />in Personal Branding</h3>
          </div>

          <div className="blog-card">
            <img src="/Assets/2ps.png" alt="Man Paint" />
            <p>25 June 2025 / 1200 comments</p>
            <h3>Balancing Passion and <br />Profession: My Journey So Far</h3>
          </div>
        </div>

        <div className="slide">
          <div className="dot active-dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
    </section>
  );
}

export default Blog;