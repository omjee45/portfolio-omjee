import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/AboutMe";
import FeaturedProjects from "../components/sections/MyProjects";
import Contacts from "../components/sections/Contact";

const LandingPage = () => {
  return (
    <div className="relative min-h-screen bg-void">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <FeaturedProjects />
        <Contacts />
      </main>
    </div>
  );
};

export default LandingPage;
