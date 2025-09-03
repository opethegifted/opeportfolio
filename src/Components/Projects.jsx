import React from "react";
import { motion as Motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

// Example project data
const projects = [
  {
    title: "Brand Landing page",
    description: "A brand Landing page showcasing some of the available items.",
    image: "/Protech.png",
    github: "https://github.com/opethegifted/Protech",
    demo: "https://astonishing-youtiao-3ab768.netlify.app/",
  },
  {
    title: "Portfolio Website",
    description: "A portfolio website.",
    image: "/Portfolio.png",
    github: "https://github.com/opethegifted/portfolio-website",
    demo: "https://opeyemi-apara-portfolio.netlify.app/",
  },
  {
    title: "Linktree",
    description: "A Linktree with all the necessary links",
    image: "/LinkTree.png",
    github: "https://github.com/opethegifted/mylinktree",
    demo: "https://opeyemilinktree.netlify.app/",
  },
  {
    title: "Cafe-Bliss",
    description: "A landing Page for a Local Cafe",
    image: "/Cafe-Bliss.png",
    github: "https://github.com/opethegifted/Cafe-bliss",
    demo: "https://magenta-unicorn-9e9d15.netlify.app/",
  },
  {
    title: "To-do list",
    description: "A web application to do list",
    image: "/To-do-List.png",
    github: "https://github.com/opethegifted/To-Do-List-web-app",
    demo: "https://todolistweba.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <Motion.h2
          className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </Motion.h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.04 }}
            >
              {/* Project Image */}
              <div className="w-full h-48 overflow-hidden">
                <Motion.img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2 + 0.1,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600"
                  >
                    <Github className="w-5 h-5" /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-green-600"
                  >
                    <ExternalLink className="w-5 h-5" /> Live Demo
                  </a>
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
