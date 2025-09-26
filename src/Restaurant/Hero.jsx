import React from "react";
import "./Style.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
        
      <div className="hero-overlay">
        <h1 className="hero-title">Gourmet Haven</h1>
        <p className="hero-subtitle">Fine dining with a modern twist</p>

      
        <div className="hero-buttons">
        
          <button
            className="btn primary"
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Reserve Table
          </button>

          <button
            className="btn secondary"
            onClick={() =>
              document
                .getElementById("menu")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            View Menu
          </button>
          
        </div>
      </div>
    </section>
  );
}
