import React, { useState, useEffect } from "react";
import "./Style.css";
import menuItems from "../Restaurant/menuItems";

export default function Menu() {
  // Load initial state from localStorage or default
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("menuItems");
    if (saved) {
      return JSON.parse(saved);
    }
    return menuItems.map((item) => ({ ...item, likes: 0, liked: false }));
  });

  const [showAll, setShowAll] = useState(false);

  // Save items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("menuItems", JSON.stringify(items));
  }, [items]);

  const toggleLike = (i) => {
    setItems((prev) =>
      prev.map((item, idx) =>
        idx === i
          ? {
              ...item,
              likes: item.liked ? item.likes - 1 : item.likes + 1,
              liked: !item.liked,
            }
          : item
      )
    );
  };

  // Show only first 4 items initially
  const displayedItems = showAll ? items : items.slice(0, 4);

  return (
    <section className="section menu" id="menu">
      <h2 className="section-heading">Our Menu</h2>

      <div className={`menu-grid ${!showAll ? "limited" : ""}`}>
        {displayedItems.map((item, i) => (
          <div key={i} className="menu-card">
            <div className="menu-img-container">
              <img src={item.img} alt={item.name} />
              <button
                className={`like-btn ${item.liked ? "active" : ""}`}
                onClick={() => toggleLike(i)}
              >
                {item.liked ? "❤️" : "🤍"} {item.likes}
              </button>
            </div>
            <div className="menu-info-line">
              <span className="menu-name">{item.name}</span>
              <span className="menu-price">{item.price}</span>
            </div>
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="view-all-container">
          <button className="view-all-btn" onClick={() => setShowAll(true)}>
            View Menus
          </button>
        </div>
      )}
    </section>
  );
}
