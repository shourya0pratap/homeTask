import React from "react";
const featureData = [
  { title: "Fast Execution", desc: "Optimized bytecode for peak performance." },
  { title: "Safe Memory", desc: "Built-in protection against memory leaks." },
  { title: "Cross Platform", desc: "Run your code anywhere, anytime." },
];

const Features = () => {
  return (
    <section className="features" id="features">
      {featureData.map((f, i) => (
        <div key={i} className="feature-card">
          <h3>{f.title}</h3>
          <p style={{ opacity: 0.7, marginTop: "10px" }}>{f.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;
