// src/components/StarsBackground.jsx
import React, { useEffect, useState } from "react";
import "./StarsBackground.css";

export default function StarsBackground() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const numStars = 100; // Number of stars
    const tempStars = [];
    for (let i = 0; i < numStars; i++) {
      tempStars.push({
        id: i,
        top: Math.random() * 100, // percentage
        left: Math.random() * 100,
        size: Math.random() * 3 + 1, // 1px to 4px
        delay: Math.random() * 5, // twinkle delay
      });
    }
    setStars(tempStars);
  }, []);

  return (
    <div className="stars-background">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        ></div>
      ))}
    </div>
  );
}
