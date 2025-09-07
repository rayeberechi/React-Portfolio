import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import WorkProcess from './components/WorkProcess';
import Portfolio from './components/Portfolio';
import IdeationCTA from './components/IdeationCTA';
import Blog from './components/Blog';
import WhatIDo from './components/WhatIDo';
import HappyClients from './components/HappyClients';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WorkProcess />
        <Portfolio />
        <IdeationCTA />
        <Blog />
        <WhatIDo />
        <HappyClients />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;