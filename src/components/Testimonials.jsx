import React from 'react';

function Testimonials() {
  return (
    <section className="container">
      <div className="testimonial">
        <div className="t-intro">
          <h1>Testimonials</h1>
          <p>Here’s what some of my clients have to say about working with me:</p>
        </div>

        <div className="quote">
          <blockquote>“Faithy is incredibly talented and a joy to work with. Highly recommended!”</blockquote>
          <cite>– MD, CCF</cite>
        </div>

        <div className="quote">
          <blockquote>"Collaborating with Faithy was an absolute pleasure. Her mix of creativity and organization is hard to come by!"</blockquote>
          <cite>– CEO, Tech Innovations</cite>
        </div>

        <div className="slide">
          <div className="dot"></div>
          <div className="dot active-dot"></div>
          <div className="dot"></div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;