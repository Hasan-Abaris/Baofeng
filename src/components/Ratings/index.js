import React from "react";

const Rating = ({ rating = 5 }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4,5].map((star) => (
        <span
          key={star}
          className={`text-yellow-400 text-lg ${
            star <= rating ? "opacity-100" : "opacity-30"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;