import React, { useState, useRef, useEffect } from "react";
import { motion as Motion } from "framer-motion";
import { Home, User, FolderOpen, Mail } from "lucide-react";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [highlight, setHighlight] = useState({ x: 0, width: 0 });
  const [hoverHighlight, setHoverHighlight] = useState(null);
  const linkRefs = useRef({});

  const links = [
    { id: "home", label: "Home", icon: <Home className="w-6 h-6" /> },
    { id: "about", label: "About", icon: <User className="w-6 h-6" /> },
    { id: "projects", label: "Projects", icon: <FolderOpen className="w-6 h-6" /> },
    { id: "contact", label: "Contact", icon: <Mail className="w-6 h-6" /> },
  ];

  // Set highlight for active link
  useEffect(() => {
    const el = linkRefs.current[active];
    if (el) {
      const rect = el.getBoundingClientRect();
      const container = el.parentElement.getBoundingClientRect();
      setHighlight({
        x: rect.left - container.left,
        width: rect.width,
      });
    }
  }, [active]);

  const handleClick = (id) => {
    setActive(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div className="relative bg-black/70 backdrop-blur-md px-6 py-3 rounded-full shadow-lg flex items-center space-x-6">
        {/* Highlight bar */}
        <Motion.div
          layout
          className="absolute bottom-0 h-1 rounded-full bg-blue-400"
          initial={false}
          animate={{
            x: hoverHighlight ? hoverHighlight.x : highlight.x,
            width: hoverHighlight ? hoverHighlight.width : highlight.width,
            boxShadow: "0px 0px 15px rgba(59,130,246,0.7)", // glow
            scale: hoverHighlight ? 1.1 : 1, // expand on hover
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />

        {/* Menu links */}
        {links.map((link) => (
          <a
            key={link.id}
            ref={(el) => (linkRefs.current[link.id] = el)}
            onClick={(e) => {
              e.preventDefault();
              handleClick(link.id);
            }}
            onMouseEnter={() => {
              const el = linkRefs.current[link.id];
              if (el) {
                const rect = el.getBoundingClientRect();
                const container = el.parentElement.getBoundingClientRect();
                setHoverHighlight({
                  x: rect.left - container.left,
                  width: rect.width,
                });
              }
            }}
            onMouseLeave={() => setHoverHighlight(null)}
            className={`relative flex flex-col items-center text-xs z-10 transition-colors cursor-pointer ${
              active === link.id ? "text-blue-400" : "text-white"
            }`}
          >
            {link.icon}
            <span className="mt-1">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
