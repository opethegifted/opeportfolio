import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs } from "react-icons/fa";

const Skills = () => {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [orbs, setOrbs] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  const skills = [
    { name: "React", icon: <FaReact />, level: 90 },
    { name: "JavaScript", icon: <FaJsSquare />, level: 85 },
    { name: "HTML5", icon: <FaHtml5 />, level: 95 },
    { name: "CSS3", icon: <FaCss3Alt />, level: 90 },
    { name: "Node.js", icon: <FaNodeJs />, level: 70 },
  ];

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
    const newOrbs = [...Array(8)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: `hsl(${Math.random() * 360}, 80%, 70%)`,
      size: 5 + Math.random() * 8,
    }));
    setOrbs(newOrbs);

    const newSparkles = [...Array(10)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 2,
    }));
    setSparkles(newSparkles);
  }, [windowSize]);

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white px-6 py-20 overflow-hidden">
      {/* Orbs */}
      {orbs.map((orb, i) => (
        <Motion.div
          key={i}
          className="absolute rounded-full blur-2xl"
          style={{ width: orb.size, height: orb.size, backgroundColor: orb.color, opacity: 0.3 }}
          animate={{
            x: [orb.x + (cursor.x - window.innerWidth / 2) / 50, orb.x, orb.x + (cursor.x - window.innerWidth / 2) / 50],
            y: [orb.y + (cursor.y - window.innerHeight / 2) / 50, orb.y, orb.y + (cursor.y - window.innerHeight / 2) / 50],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Sparkles */}
      {sparkles.map((spark, i) => (
        <Motion.div
          key={i}
          className="absolute bg-white rounded-full opacity-70"
          style={{ width: spark.size, height: spark.size }}
          animate={{
            x: [
              spark.x + (cursor.x - window.innerWidth / 2) / 40,
              spark.x,
              spark.x + (cursor.x - window.innerWidth / 2) / 40,
            ],
            y: [
              spark.y + (cursor.y - window.innerHeight / 2) / 40,
              spark.y,
              spark.y + (cursor.y - window.innerHeight / 2) / 40,
            ],
            scale: [0, 1, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 2,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      <h2 className="text-4xl md:text-5xl font-bold mb-12 z-10 relative">My Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-5xl z-10 relative">
        {skills.map((skill, i) => (
          <Motion.div
            key={i}
            className="flex flex-col items-center bg-gradient-to-tr from-purple-800 via-pink-700 to-blue-600 rounded-xl p-6 shadow-2xl cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.5)" }}
          >
            <div className="text-6xl mb-4">{skill.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
            <div className="w-24 h-2 bg-gray-600 rounded-full overflow-hidden">
              <Motion.div
                className="h-full bg-white"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
