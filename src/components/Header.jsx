import React from 'react';

function Header() {
  return (
    <header>
      <nav className="nav flex">
        <div className="logo flex">
          <div className="letter-grid">
            <p>F</p>
          </div>
          <h2>Faithy.</h2>
        </div>

        <div className="navbar">
          <ul className="menu flex">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Process</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#" className="contact-btn btn">Contact</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;