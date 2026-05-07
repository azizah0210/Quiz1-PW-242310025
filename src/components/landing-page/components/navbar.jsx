"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        scrolled ? "nav-scrolled" : "nav-top"
      }`}
    >
      <div className="container">
        <a className="navbar-brand fw-bold text-gradient fs-3" href="#home">
          VelvetBeat
        </a>
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="bi bi-list text-white fs-1"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-lg-3 align-items-center">
            {["Home", "About", "Services", "Artists", "Contact"].map((item) => (
              <li key={item} className="nav-item">
                <a className="nav-link px-3" href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <button className="btn btn-vb-gradient rounded-pill px-4 py-2">
                Join Community
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
