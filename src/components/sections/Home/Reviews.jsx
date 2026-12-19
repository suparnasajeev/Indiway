import { useState } from "react";

function Reviews() {
  const reviews = [
    {
      name: "Ananya",
      place: "Kerala Trip",
      text: "Beautiful experience. The backwaters and nature spots were amazing.",
      stars: "★★★★★",
    },
    {
      name: "Rahul",
      place: "Rajasthan Tour",
      text: "Loved the culture and historical places. Great service.",
      stars: "★★★★★",
    },
    {
      name: "Meera",
      place: "Goa Vacation",
      text: "Perfect vacation planning. Beaches were amazing.",
      stars: "★★★★☆",
    },
    {
      name: "Arjun",
      place: "Kashmir Trip",
      text: "The mountain views were unforgettable.",
      stars: "★★★★★",
    },
    {
      name: "Priya",
      place: "Mumbai Tour",
      text: "Amazing city experience and travel support.",
      stars: "★★★★☆",
    },
  ];

  const [start, setStart] = useState(0);

  function next() {
    if (start < reviews.length - 3) {
      setStart(start + 1);
    }
  }

  function prev() {
    if (start > 0) {
      setStart(start - 1);
    }
  }

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-[#0F1F4B] via-[#123B6D] to-[#1d4ed8]">
      <h1 className="text-center text-3xl md:text-5xl text-white font-bold mb-10 md:mb-12">
        Traveler Testimonials
      </h1>

      <div className="relative flex items-center px-5 md:px-20">
        <button
          onClick={prev}
          className="absolute left-2 md:left-5 bg-white text-[#0F1F4B] w-10 h-10 md:w-12 md:h-12 rounded-full text-3xl shadow-xl z-10"
        >
          ‹
        </button>

        <div className="flex gap-6 overflow-hidden w-full justify-center">
          {reviews.slice(start, start + 3).map((review, index) => (
            <div
              key={index}
              className="bg-white w-full min-w-full md:min-w-0 md:w-96 rounded-3xl p-6 md:p-8 shadow-2xl"
            >
              <div className="w-14 h-14 rounded-full bg-blue-900 text-white flex items-center justify-center text-2xl font-bold">
                {review.name[0]}
              </div>

              <h2 className="text-xl md:text-2xl font-bold mt-4">
                {review.name}
              </h2>

              <p className="text-gray-500">{review.place}</p>

              <p className="text-yellow-500 text-xl md:text-2xl mt-5">
                {review.stars}
              </p>

              <p className="mt-5 text-gray-700 text-sm md:text-base">
                "{review.text}"
              </p>

              <p className="mt-6 text-blue-700 font-semibold">
                Verified Traveller ✓
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          className="absolute right-2 md:right-5 bg-white text-blue-900 w-10 h-10 md:w-12 md:h-12 rounded-full text-3xl shadow-xl z-10"
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default Reviews;