import React from "react";

function Home() {
  return (
    <section className="home bd-grid" id="home">
      <div className="home__data">
        <h1 className="home__title">
          Hi,<br />I'm <span className="home__title-color">Opeyemi Apara</span><br />Web Developer
        </h1>
        <a href="#contact" className="button">Let's Work</a>
      </div>

      <div className="home__social">
        <a href="https://www.linkedin.com/in/opeyemi-apara-0673b4272/" className="home__social-icon">
          <i className="bx bxl-linkedin"></i>
        </a>
        <a href="https://github.com/opethegifted" className="home__social-icon">
          <i className="bx bxl-github"></i>
        </a>
        <a href="https://x.com/opethegifted" className="home__social-icon">
          <i className="bx bxl-twitter"></i>
        </a>
      </div>

      <div className="home__img">
        <img src="/assets/img/perfil.png" alt="profile" className="home__blob-img" />
      </div>
    </section>
  );
}

export default Home;
