import React from "react";

function Features() {
  return (
    <section className="features section" id="features">
      <h2 className="section-title">Why Choose Us</h2>
      <div className="features__grid bd-grid">
        <div className="feature__item">
          <i className="bx bx-smile feature__icon"></i>
          <h3>Friendly Experts</h3>
        </div>
        <div className="feature__item">
          <i className="bx bx-leaf feature__icon"></i>
          <h3>Modern Products</h3>
        </div>
        <div className="feature__item">
          <i className="bx bx-wallet feature__icon"></i>
          <h3>Affordable Packages</h3>
        </div>
        <div className="feature__item">
          <i className="bx bx-spa feature__icon"></i>
          <h3>Relaxing Vibe</h3>
        </div>
      </div>
    </section>
  );
}

export default Features;
