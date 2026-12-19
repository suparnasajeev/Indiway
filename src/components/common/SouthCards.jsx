import React from "react";
import { useNavigate } from "react-router-dom";

function SouthCards({id, title, description, image }) {
  const navigate = useNavigate();

  return (
    
    <div>
    <div
      onClick={() => navigate(`/south-package-view/${id}`)}
      className="group relative h-[360px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

      {/* Duration Badge */}
      <div className="absolute top-4 left-4">
        <span className="bg-blue-800  backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          {description}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">

        <div>
          <h2 className="text-2xl text-white font-semibold leading-tight">
            {title.replace("Visit ", "")}
          </h2>

          <p className="text-blue-100 text-sm mt-1">
            Click to view itinerary
          </p>
        </div>

        {/* Arrow */}
        <button
          className="w-11 h-11 rounded-full bg-blue-800 hover:bg-blue-50 hover:text-blue-800 flex items-center justify-center text-white text-xl transition-transform duration-300 group-hover:translate-x-1"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/south-package-view/${id}`);
          }}
        >
          ⟫
        </button>

      </div>
    </div>

    </div>
  );
}

export default SouthCards; 