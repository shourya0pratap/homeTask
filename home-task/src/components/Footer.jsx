import React from "react";

const Footer = () => {
  return (
    <footer>
      <p>&copy; 2026 Syntax tech. Built with React & Pure CSS.</p>
      <div
        style={{
          marginTop: "1rem",
          display: "flex",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <span>Twitter</span> | <span>GitHub</span> | <span>Discord</span>
      </div>
    </footer>
  );
};

export default Footer;
