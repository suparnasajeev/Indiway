import React from "react";
import { useNavigate } from "react-router-dom";

function Packages() {
  const navigate = useNavigate();
  const packages = [
    {
      id: "kashmir",
      name: "Kashmir Paradise",
      place: "4 Days / 3 Nights",
      price: "₹17,500",
    },
    {
      id: "punjab",
      name: "Punjab Culture",
      place: "5 Days / 4 Nights",
      price: "₹24,000",
    },
    {
      id: "jaipur",
      name: "Jaipur Heritage",
      place: "4 Days / 3 Nights",
      price: "₹23,000",
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-14 md:py-20">
      <h1 className="mb-10 text-center text-3xl font-bold text-[#0F1F4B] md:mb-14 md:text-5xl">
        Featured Packages
      </h1>

      <div className="flex flex-col items-center justify-center gap-6 px-5 md:flex-row md:gap-10">
        {packages.map((item, index) => (
          <div
            key={index}
            className="w-full max-w-[320px] rounded-3xl p-6 shadow-xl transition hover:scale-105 md:w-80 md:p-8"
          >
            <h2 className="text-xl font-bold md:text-2xl">
              {item.name}
            </h2>

            <p className="mt-3 text-gray-600">
              {item.place}
            </p>

            <p className="mt-4 text-lg font-bold text-[#1d4ed8] md:text-xl">
              {item.price}
            </p>

            <div className="mt-3">⭐⭐⭐⭐⭐</div>

            <button 
            onClick={() => navigate(`/package-view/${item.id}`)}
            className="mt-6 rounded-full bg-[#1d4ed8] px-5 py-3 text-white transition hover:bg-[#1e40af]">
              View Package
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
