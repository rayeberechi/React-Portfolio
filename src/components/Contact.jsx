import React from 'react';

function Contact() {
  return (
    <section className="lets-work container">
      <div className="biz flex">
        <div className="left-form">
          <div className="biz-txt">
            <h3>Let's Discuss Your Project</h3>
            <p>Whether you want to craft a new site, improve your existing one, or kick off a meaningful project — I’m always ready to help. Reach out and let’s make it happen together.</p>
          </div>

          <div className="contact-address-container">
            <div className="info-box">
              <div className="icon-wrap"><i className="fas fa-map-marker-alt"></i></div>
              <div className="ib-txt">
                <h3>Address</h3>
                <p>Nigeria</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon-wrap"><i className="fas fa-envelope"></i></div>
              <div className="ib-txt">
                <h3>Email</h3>
                <p>faithy@gmail.com</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon-wrap"><i className="fas fa-phone-alt"></i></div>
              <div className="ib-txt">
                <h3>Phone</h3>
                <p>+234 123 4567 89</p>
              </div>
            </div>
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

        <div className="contact-form right-form">
          <p>If you have any questions or inquiries, please feel free to reach out using the form below:</p>

          <form>
            <div className="form-group">
              <input type="text" id="name" placeholder="Name*" required />
            </div>
            <div className="form-group">
              <input type="email" id="email" placeholder="Email*" required />
            </div>
            <div className="form-group">
              <input type="text" id="location" placeholder="Location" />
            </div>
            <div className="form-group-row">
              <div className="form-group">
                <input type="text" id="budget" placeholder="Budget*" required />
              </div>
              <div className="form-group">
                <input type="text" id="subject" placeholder="Subject*" required />
              </div>
            </div>
            <div className="form-group">
              <textarea id="message" placeholder="Message*" rows="1" required></textarea>
            </div>
            <button type="submit" className="submit-btn btn">
              Submit <i className="fas fa-arrow-right"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;