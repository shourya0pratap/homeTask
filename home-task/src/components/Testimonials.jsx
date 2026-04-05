import React from "react";

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>
        What Developers Say
      </h2>
      <div className="testimonial-item">
        <p>
          "The syntax is incredibly intuitive. It changed how I view systems
          programming."
        </p>
        <cite>— Alex Rivera, Senior Dev</cite>
      </div>
      <div className="testimonial-item">
        <p>"Cleanest landing page and smoothest API I've used this year."</p>
        <cite>— Sarah Chen, Full Stack Engineer</cite>
      </div>
    </section>
  );
};

export default Testimonials;
