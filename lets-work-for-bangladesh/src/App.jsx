import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import About from './components/About.jsx';
import Programs from './components/Programs.jsx';
import Stories from './components/Stories.jsx';
import GetInvolved from './components/GetInvolved.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Programs />
        <Stories />
        <GetInvolved />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
