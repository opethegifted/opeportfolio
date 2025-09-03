import React, { useState, useEffect } from "react";
import { motion as Motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [orbs, setOrbs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "John Oseni",
      role: "Software Developer",
      message: "Opeyemi's web development skills are top-notch. He transformed my vision into a functional website.",
    },
    {
      name: "Akinosi Tunde",
      role: "Travel Consultant",
      message: "Working with Opeyemi was a game-changer for my business. The website he developed boosted our client engagement.",
    },
    {
      name: "Zama Nkosi",
      role: "Interior Designer",
      message: "Opeyemi's attention to detail and creativity brought my website to life. It's more than I imagined.",
    },
    {
      name: "Emmanuel Tebo",
      role: "Entrepreneur",
      message: "The website Opeyemi developed for my business has significantly improved our online presence.",
    },
  ];

  // Track mouse for floating orbs
  useEffect(() => {
    const handleMouseMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Initialize floating orbs
  useEffect(() => {
    const newOrbs = [...Array(8)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      size: 6 + Math.random() * 10,
    }));
    setOrbs(newOrbs);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Manual navigation
  const prev = () => setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const next = () => setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white px-6 py-20 overflow-hidden">
      {/* Floating orbs */}
      {orbs.map((orb, i) => (
        <Motion.div
          key={i}
          className="absolute rounded-full blur-2xl"
          style={{
            width: orb.size,
            height: orb.size,
            backgroundColor: orb.color,
            opacity: 0.3,
          }}
          animate={{
            x: [orb.x + (cursor.x - window.innerWidth / 2) / 50, orb.x, orb.x + (cursor.x - window.innerWidth / 2) / 50],
            y: [orb.y + (cursor.y - window.innerHeight / 2) / 50, orb.y, orb.y + (cursor.y - window.innerHeight / 2) / 50],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <h2 className="text-4xl md:text-5xl font-bold mb-12 relative z-10">Testimonials</h2>

      <div className="relative w-full max-w-4xl z-10 flex items-center justify-center">
        {/* Previous Button */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-purple-600 rounded-full w-10 h-10 flex items-center justify-center text-white hover:bg-purple-400 transition"
        >
          ‹
        </button>

        {/* Testimonial Card */}
        <Motion.div
          key={currentIndex}
          className="bg-gray-900 rounded-xl shadow-2xl p-8 flex flex-col items-center text-center relative w-80"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          {/* Quote Icon */}
          <Motion.div
            className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-purple-400 text-4xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <FaQuoteLeft />
          </Motion.div>

          {/* Floating Initials Avatar */}
          <Motion.div
            className="w-24 h-24 rounded-full mb-4 flex items-center justify-center text-2xl font-bold text-white"
            style={{
              backgroundColor: `hsl(${(currentIndex * 70) % 360}, 70%, 50%)`,
            }}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(128, 0, 255, 0.6)" }}
          >
            {testimonials[currentIndex].name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </Motion.div>

          <p className="text-lg mb-4 italic">"{testimonials[currentIndex].message}"</p>
          <h4 className="text-xl font-semibold">{testimonials[currentIndex].name}</h4>
          <p className="text-sm text-purple-400">{testimonials[currentIndex].role}</p>
        </Motion.div>

        {/* Next Button */}
        <button
          onClick={next}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-purple-600 rounded-full w-10 h-10 flex items-center justify-center text-white hover:bg-purple-400 transition"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
