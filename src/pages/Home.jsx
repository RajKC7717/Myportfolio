import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import Navbar from '../components/Navbar';
import './Home.css'; // We will create this in the next step

const Home = () => {
  // Refs for the elements we want to animate
  const prefixRef = useRef(null); // For "I'm"
  const suffixRef = useRef(null); // For "Choudhari"
  
  // Initial setup: Hide the cursive text
  useEffect(() => {
    gsap.set([prefixRef.current, suffixRef.current], { 
      opacity: 0, 
      y: 10 // Slightly offset for a slide-up effect
    });
  }, []);

  const handleMouseEnter = () => {
    // Kill existing animations to prevent conflicts if hovered quickly
    gsap.killTweensOf([prefixRef.current, suffixRef.current]);

    // Animate IN immediately
    gsap.to([prefixRef.current, suffixRef.current], {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
      stagger: 0.1 // Small delay between "I'm" and "Choudhari" appearing
    });
  };

  const handleMouseLeave = () => {
    // Animate OUT with a delay (2-3 seconds)
    gsap.to([prefixRef.current, suffixRef.current], {
      opacity: 0,
      y: 10,
      duration: 0.8,
      delay: 1.5, // The requested 2-3 second delay before disappearing
      ease: "power3.in"
    });
  };

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div 
          className="name-wrapper"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Top Left Text */}
          <span ref={prefixRef} className="cursive-text prefix">I'm</span>
          
          {/* Main Bold Text */}
          <h1 className="main-name">RAJ</h1>
          
          {/* Bottom Right Text */}
          <span ref={suffixRef} className="cursive-text suffix">Choudhari</span>
        </div>
      </section>

      {/* Placeholder for scroll content */}
      <div id="scroll-target" className="content-section">
        <h2>About Me Content</h2>
        <p>Scroll down content goes here...</p>
      </div>
    </div>
  );
};

export default Home;