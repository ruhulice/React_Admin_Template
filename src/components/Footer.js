import React from "react";

const Footer = () => {
  return (
    <footer
      className="shadow-sm text-center py-2"
      style={{ backgroundColor: "#d7d5cc" }}
    >
      &copy; {new Date().getFullYear()}{" "}
      <span style={{ color: "#e74c3c" }}>Design</span> &{" "}
      <span style={{ color: "#3498db" }}>Developed</span> by :{" "}
      <span style={{ color: "#27ae60" }}>IWM-ICT</span>, All rights reserved.
    </footer>
    // <footer
    //   className="shadow-sm text-center py-2"
    //   style={{ backgroundColor: "#d7d5cc" }}
    // >
    //   &copy; {new Date().getFullYear()} Design & Developed by : IWM-ICT. All
    //   rights reserved.
    // </footer>
  );
};

export default Footer;
