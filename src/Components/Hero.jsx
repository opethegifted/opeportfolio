import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Hero = () => {
  const phrases = ["Web Developer", "UI/UX Designer", "React Enthusiast"];
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [orbs, setOrbs] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Track mouse
  useEffect(() => {
    const handleMouseMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Track window size
  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize orbs and sparkles
  useEffect(() => {
    const newOrbs = [...Array(15)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: `hsl(${Math.random() * 360}, 80%, 70%)`,
      size: 4 + Math.random() * 6,
    }));
    setOrbs(newOrbs);

    const newSparkles = [...Array(12)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 2,
    }));
    setSparkles(newSparkles);
  }, [windowSize]);

  const blobVariants = {
    animate: {
      d: [
        "M42.1,-60.1C53.3,-50,56.6,-33.7,57.3,-18.5C58,-3.3,56.2,10.6,52,24.8C47.8,39,41.1,53.6,30.2,61.1C19.3,68.5,4.3,69,-11,69.1C-26.3,69.3,-52.5,68.9,-62.5,57.3C-72.5,45.8,-66.3,23.9,-63.3,5.8C-60.2,-12.3,-60.3,-24.7,-53.3,-35.8C-46.3,-46.8,-32.3,-56.6,-17.4,-63.4C-2.6,-70.2,12.1,-74.1,26.3,-72.7C40.5,-71.3,53,-64.2,42.1,-60.1Z",
        "M40.3,-61.4C52.2,-51.7,55.8,-34.5,57.2,-19.7C58.6,-4.9,57.9,7.5,53.9,21.6C50,35.8,42,51.7,28.2,60.4C14.4,69.1,-3.2,70.7,-17.1,65.1C-31,59.5,-41.2,46.6,-51.1,32.1C-60.9,17.5,-70.4,1.3,-66.3,-11.6C-62.2,-24.5,-44.5,-35,-30.6,-45.6C-16.7,-56.2,-8.3,-66.9,2.9,-70.4C14.1,-74,28.2,-70.6,40.3,-61.4Z",
        "M42.1,-60.1C53.3,-50,56.6,-33.7,57.3,-18.5C58,-3.3,56.2,10.6,52,24.8C47.8,39,41.1,53.6,30.2,61.1C19.3,68.5,4.3,69,-11,69.1C-26.3,69.3,-52.5,68.9,-62.5,57.3C-72.5,45.8,-66.3,23.9,-63.3,5.8C-60.2,-12.3,-60.3,-24.7,-53.3,-35.8C-46.3,-46.8,-32.3,-56.6,-17.4,-63.4C-2.6,-70.2,12.1,-74.1,26.3,-72.7C40.5,-71.3,53,-64.2,42.1,-60.1Z",
      ],
      transition: { duration: 20, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-between text-white px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* ===== Animated Gradient Background ===== */}
      <Motion.div
        className="absolute inset-0 -z-30 bg-gradient-to-tr from-purple-600 via-blue-500 to-pink-500"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* ===== Background Blob ===== */}
      <Motion.svg
        viewBox="0 0 500 500"
        className="absolute -z-20 w-[150%] h-[150%] top-[-25%] left-[-25%]"
        animate={{
          x: [(cursor.x - window.innerWidth / 2) / 30, 0, (cursor.x - window.innerWidth / 2) / 30],
          y: [(cursor.y - window.innerHeight / 2) / 30, 0, (cursor.y - window.innerHeight / 2) / 30],
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        <Motion.path
          fill="url(#bgGradient)"
          variants={blobVariants}
          animate="animate"
          d="M42.1,-60.1C53.3,-50,56.6,-33.7,57.3,-18.5C58,-3.3,56.2,10.6,52,24.8C47.8,39,41.1,53.6,30.2,61.1C19.3,68.5,4.3,69,-11,69.1C-26.3,69.3,-52.5,68.9,-62.5,57.3C-72.5,45.8,-66.3,23.9,-63.3,5.8C-60.2,-12.3,-60.3,-24.7,-53.3,-35.8C-46.3,-46.8,-32.3,-56.6,-17.4,-63.4C-2.6,-70.2,12.1,-74.1,26.3,-72.7C40.5,-71.3,53,-64.2,42.1,-60.1Z"
          transform="translate(250 250)"
        />
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </Motion.svg>

      {/* ===== Orbs and Sparkles ===== */}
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
          initial={{ x: orb.x, y: orb.y, scale: 1 }}
          animate={{
            x: [orb.x, orb.x + 100 * Math.random(), orb.x],
            y: [orb.y, orb.y + 100 * Math.random(), orb.y],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      {sparkles.map((spark, i) => (
        <Motion.div
          key={i}
          className="absolute bg-white rounded-full opacity-70"
          style={{ width: spark.size, height: spark.size }}
          initial={{ x: spark.x, y: spark.y, scale: 0 }}
          animate={{ scale: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 2,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* ===== Left Text & Socials ===== */}
      <div className="relative z-10 flex-1 text-center md:text-left mt-16 md:mt-0">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">Hi, I'm Opeyemi</h1>
        <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold mb-6">
          <Typewriter
            words={phrases}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={100}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </h2>

        <div className="flex justify-center md:justify-start space-x-6 md:space-x-8 mt-4">
          <a href="https://github.com/opethegifted" target="_blank" rel="noopener noreferrer">
            <Github className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 hover:text-blue-400 transition-colors" />
          </a>
          <a href="https://www.linkedin.com/in/opeyemi-apara-0673b4272/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 hover:text-blue-400 transition-colors" />
          </a>
          <a href="https://x.com/opethegifted" target="_blank" rel="noopener noreferrer">
            <Twitter className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 hover:text-blue-400 transition-colors" />
          </a>
          <a href="mailto:daparaopeyemi@example.com">
            <Mail className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 hover:text-blue-400 transition-colors" />
          </a>
        </div>
      </div>

      {/* ===== Right Blob Image ===== */}
      <div className="relative flex-1 flex justify-center md:justify-end items-center z-10 mt-10 md:mt-0">
        <Motion.svg viewBox="0 0 200 200" className="w-56 h-56 sm:w-72 sm:h-72 md:w-[420px] md:h-[420px] lg:w-[500px] lg:h-[500px]">
          <Motion.clipPath id="blobClip">
            <Motion.path
              variants={blobVariants}
              animate="animate"
              d="M42.1,-60.1C53.3,-50,56.6,-33.7,57.3,-18.5C58,-3.3,56.2,10.6,52,24.8C47.8,39,41.1,53.6,30.2,61.1C19.3,68.5,4.3,69,-11,69.1C-26.3,69.3,-52.5,68.9,-62.5,57.3C-72.5,45.8,-66.3,23.9,-63.3,5.8C-60.2,-12.3,-60.3,-24.7,-53.3,-35.8C-46.3,-46.8,-32.3,-56.6,-17.4,-63.4C-2.6,-70.2,12.1,-74.1,26.3,-72.7C40.5,-71.3,53,-64.2,42.1,-60.1Z"
              transform="translate(100 100)"
            />
          </Motion.clipPath>
          <Motion.image
            href="/animated-image1.png" // <-- public folder path
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#blobClip)"
          />
        </Motion.svg>
      </div>
    </section>
  );
};

export default Hero;
