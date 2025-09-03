import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";

function App() {
  return (
    <div className="bg-gray-900 text-white">
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="projects"><Projects /></section>
      <section id="projects"><Testimonials /></section>
      <section id="contact"><Contact /></section>
    </div>
  );
}

export default App;
