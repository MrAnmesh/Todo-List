import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="footer">
      <p>Made with ❤️ by Anmesh</p>
      <div className="footer-links">
        <a
          href="https://github.com/MrAnmesh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub size={22} />
        </a>
        <a
          href="https://www.linkedin.com/in/anmesh-mishra/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin size={22} />
        </a>
        <a href="mailto:anmeshmishra17@gmail.com">
          <MdEmail size={22} />
        </a>
      </div>
    </footer>
  );
}
