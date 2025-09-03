import React, { useState, useEffect } from "react";
import { motion as Motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import emailjs from "@emailjs/browser"; // 👈 Add this import

const Contact = () => {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [orbs, setOrbs] = useState([]);
  const [trailOrbs, setTrailOrbs] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Track mouse for background orbs and trail
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });

      // Only add trail orbs when hovering over form
      const formElement = document.getElementById("contact-form");
      if (formElement && formElement.contains(e.target)) {
        setTrailOrbs((prev) => [
          ...prev,
          {
            x: e.clientX,
            y: e.clientY,
            size: 6 + Math.random() * 6,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
            id: Date.now() + Math.random(),
          },
        ]);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Remove old trail orbs after a short time
  useEffect(() => {
    if (trailOrbs.length === 0) return;
    const timeout = setTimeout(() => {
      setTrailOrbs((prev) => prev.slice(1));
    }, 200);
    return () => clearTimeout(timeout);
  }, [trailOrbs]);

  // Initialize floating background orbs
  useEffect(() => {
    const newOrbs = [...Array(8)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      size: 6 + Math.random() * 10,
    }));
    setOrbs(newOrbs);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ Updated handleSubmit with EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_ddocsxh",
        "template_es7xl1b", 
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "qW1zbOIpXZGSKyPuf" 
      )
      .then((res) => {
        console.log("Email sent successfully!", res.status, res.text);
        alert("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" }); // reset form
      })
      .catch((err) => {
        console.error("Failed to send email:", err);
        alert("❌ Failed to send message. Please try again.");
      });
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6 py-20 overflow-hidden">
      {/* Floating background orbs */}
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
            x: [
              orb.x + (cursor.x - window.innerWidth / 2) / 50,
              orb.x,
              orb.x + (cursor.x - window.innerWidth / 2) / 50,
            ],
            y: [
              orb.y + (cursor.y - window.innerHeight / 2) / 50,
              orb.y,
              orb.y + (cursor.y - window.innerHeight / 2) / 50,
            ],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating trail orbs */}
      {trailOrbs.map((orb) => (
        <Motion.div
          key={orb.id}
          className="pointer-events-none"
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            left: orb.x,
            top: orb.y,
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            backgroundColor: orb.color,
          }}
        />
      ))}

      {/* Header with Floating Initials Orb */}
      <div className="relative flex items-center justify-center mb-12">
        <Motion.div
          className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white mr-4"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
            backgroundColor: [
              "hsl(280, 70%, 50%)",
              "hsl(320, 70%, 50%)",
              "hsl(0, 70%, 50%)",
              "hsl(40, 70%, 50%)",
              "hsl(80, 70%, 50%)",
              "hsl(120, 70%, 50%)",
              "hsl(160, 70%, 50%)",
              "hsl(200, 70%, 50%)",
              "hsl(240, 70%, 50%)",
              "hsl(280, 70%, 50%)",
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          CM
        </Motion.div>
        <h2 className="text-4xl md:text-5xl font-bold relative z-10">
          Contact Me
        </h2>
      </div>

      {/* Contact Form */}
      <Motion.div
        id="contact-form"
        className="relative z-10 w-full max-w-3xl bg-gray-800 rounded-xl p-8 shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative">
          {/* Name Field */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="pl-10 p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition w-full"
              required
            />
          </div>

          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="pl-10 p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition w-full"
              required
            />
          </div>

          {/* Message Field */}
          <div className="relative">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              className="pl-10 p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition w-full"
              required
            ></textarea>
          </div>

          {/* Send Button */}
          <Motion.button
            type="submit"
            className="bg-purple-600 hover:bg-purple-400 text-white py-3 rounded-lg font-semibold transition w-full"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 15px rgba(128, 0, 255, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </Motion.button>
        </form>

        {/* Contact Info */}
        <Motion.div
          className="mt-8 flex flex-col md:flex-row justify-around gap-6 text-purple-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <FaEnvelope /> daparaopeyemi@example.com
          </div>
          <div className="flex items-center gap-2">
            <FaPhone /> +234 708 296 5847
          </div>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt /> Lagos, Nigeria
          </div>
        </Motion.div>
      </Motion.div>
    </section>
  );
};

export default Contact;
