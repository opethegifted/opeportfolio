import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";

const About = () => {
  const [path, setPath] = useState(
    "M421,298Q399,346,355,369.5Q311,393,262.5,412Q214,431,171,401.5Q128,372,106,331.5Q84,291,75.5,239.5Q67,188,103,150Q139,112,183.5,101Q228,90,276.5,78Q325,66,355,107.5Q385,149,414.5,194.5Q444,240,421,298Z"
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPath(
        "M416,303Q401,366,344.5,394Q288,422,228,430Q168,438,132,389Q96,340,77,288Q58,236,93,191Q128,146,174,118Q220,90,280,82.5Q340,75,382,118.5Q424,162,427,201Q430,240,416,303Z"
      );
      setTimeout(() => {
        setPath(
          "M421,298Q399,346,355,369.5Q311,393,262.5,412Q214,431,171,401.5Q128,372,106,331.5Q84,291,75.5,239.5Q67,188,103,150Q139,112,183.5,101Q228,90,276.5,78Q325,66,355,107.5Q385,149,414.5,194.5Q444,240,421,298Z"
        );
      }, 2000);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-900 text-white" id="about">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Blob Image */}
        <div className="w-80 h-80 relative">
          <svg
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
          >
            <defs>
              <clipPath id="blobClip">
                <Motion.path
                  initial={{ d: path }}
                  animate={{ d: path }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </clipPath>
            </defs>

            {/* ✅ Reference from public folder */}
            <image
              href="/animated-image1.png"
              width="100%"
              height="100%"
              clipPath="url(#blobClip)"
              preserveAspectRatio="xMidYMid slice"
            />
          </svg>
        </div>

        {/* About Text */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Hi, I’m a passionate web developer who loves bringing ideas to life
            through clean, responsive, and modern designs. With experience in
            both frontend and backend development, I create websites and
            applications that are not only functional but also visually
            appealing.
          </p>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">
            My journey in tech has been fueled by curiosity and the desire to
            build impactful digital experiences. Whether it’s a portfolio, a web
            app, or a business site, I’m always excited to take on new
            challenges and grow my skills.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
