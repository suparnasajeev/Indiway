import React from "react";

function Review() {
  return (
    <div className="bg-blue-50 py-20 px-6">

      {/* Heading */}
      <h1 className="text-center text-4xl font-bold text-blue-900">
        ❤️ What Our Travelers Say
      </h1>

      <p className="text-center text-gray-600 mt-3 text-lg">
        Thousands of happy memories created across North India
      </p>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-6xl mx-auto">

        {/* Review 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "Kashmir truly lived up to its title of 'Paradise on Earth.' The Shikara ride on Dal Lake and the breathtaking views of Gulmarg were unforgettable. Everything was perfectly organized, from the hotel stay to the sightseeing. I couldn't have asked for a better holiday."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Ananya Mishra
          </h3>
        </div>


        {/* Review 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "Watching the sunrise from Tiger Hill was the highlight of my trip. The toy train ride, tea gardens, and peaceful atmosphere made Darjeeling an amazing destination. The itinerary was well planned, and we had enough time to enjoy every attraction without feeling rushed."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Rahul Nair
          </h3>
        </div>


        {/* Review 3 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "Jaipur's magnificent forts, colorful markets, and royal palaces made me fall in love with the Pink City. The guide was knowledgeable, the accommodation was excellent, and the travel arrangements were seamless. I would definitely book another trip with this team."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Vaidehi Pandit
          </h3>
        </div>


        {/* Review 4 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "A perfect family vacation with comfortable transportation,
            excellent hotels, and friendly guidance throughout the trip."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Suresh K.
          </h3>
        </div>


        {/* Review 5 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "The waterfalls, caves, and lush green landscapes of Meghalaya were simply stunning. Visiting places like Cherrapunji and Dawki felt like stepping into another world. The entire journey was comfortable, well-managed, and worth every penny."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Meera P.
          </h3>
        </div>


        {/* Review 6 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
          <h2 className="text-yellow-500 text-2xl">★★★★★</h2>

          <p className="text-gray-600 mt-4 text-lg">
            "From beaches to hill stations and heritage places, the
            package covered everything beautifully. Highly recommended."
          </p>

          <h3 className="text-blue-900 font-bold mt-6">
            — Arjun N.
          </h3>
        </div>

      </div>

    </div>
  );
}

export default Review;