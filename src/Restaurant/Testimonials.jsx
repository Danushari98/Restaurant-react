import React, { useState, useEffect } from "react";
import "./Style.css";

export default function Testimonials() {
  const testimonials = [
    { name: "John Doe", feedback: "Amazing food and wonderful service! Highly recommend Gourmet Haven." },
    { name: "Sarah Lee", feedback: "The ambiance is fantastic and the staff were super friendly." },
    { name: "Michael Smith", feedback: "One of the best dining experiences I’ve had. Will definitely come back!" },
    { name: "Emily Johnson", feedback: "Delicious meals and great presentation. Everything was perfect!" },
    { name: "David Williams", feedback: "The chef’s special was outstanding. A true fine dining experience." },
    { name: "Sophia Brown", feedback: "Loved the desserts! They were a sweet ending to a perfect dinner." },
    { name: "James Taylor", feedback: "Staff went above and beyond to make us feel welcome. Fantastic place." },
    { name: "Olivia Davis", feedback: "A hidden gem! Cozy atmosphere and the food is worth every penny." },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically change testimonial every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // 5000ms = 5 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <h2>Testimonials</h2>
      <div className="testimonial-card">
        <p>"{currentTestimonial.feedback}"</p>
        <h4>- {currentTestimonial.name}</h4>
      </div>
    </section>
  );
}
