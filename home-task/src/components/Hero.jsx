import React from "react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <h1>The Next Gen Interpreter</h1>
      <p style={{ marginBottom: "2rem", maxWidth: "600px", opacity: 0.8 }}>
        Experience lightning-fast execution and seamless integration with our
        modern runtime environment.
      </p>
      <button className="cta-btn">Get Started Free</button>
    </section>
  );
};

export default Hero;
