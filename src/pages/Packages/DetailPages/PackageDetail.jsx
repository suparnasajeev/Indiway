import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingForm from "../../../components/Forms/BookingForm"; // Ensure the path matches where you put BookingForm.jsx

function PackageDetails({
  images = [],
  title,
  description,
  fullDescription,
  places,
  days,
  upcoming,
  inclusion,
  rate,
  itinerary, 
  destinationInfo
}) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <div className="relative">

        {/* Image Carousel */}
        <div className="relative w-full h-[100vh] md:h-screen overflow-hidden">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                index === currentImage ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Dark Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImage
                  ? "bg-yellow-400 scale-125"
                  : "bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="w-full px-5 sm:px-8 md:px-16 pb-8 md:pb-12 text-white">

            {/* Bestseller Badge */}
            <span className="inline-block content-font bg-amber-200 text-black font-semibold px-4 py-1 rounded-full shadow-lg">
              ⭐ Best Seller
            </span>

            {/* Title */}
            <h1 className="heading-font text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mt-4 leading-tight drop-shadow-xl">
              {title}
            </h1>
            
            {/* Subtitle / Short Description */}
            <p className="content-font text-sm sm:text-base md:text-lg text-gray-200 mt-3 max-w-2xl">
              {description}
            </p>

            {/* Info Cards */}
            <div className="content-font grid grid-cols-2 lg:flex gap-4 mt-8">
              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-300">
                  Duration
                </p>
                <p className="font-semibold mt-1">
                  {days}
                </p>
              </div>

              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-300">
                  Starting From
                </p>
                <p className="font-semibold text-amber-200 mt-1">
                  ₹ {rate}
                </p>
              </div>

              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-300">
                  Rating
                </p>
                <p className="font-semibold mt-1">
                  ⭐⭐⭐⭐⭐ 4.8/5
                </p>
              </div>

              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-300">
                  Travellers
                </p>
                <p className="font-semibold mt-1">
                  500+ Happy Guests
                </p>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                🏨 Premium Hotels
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                🚗 AC Transport
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                🍽️ Complimentary Meals
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                📸 Guided Sightseeing
              </span>
            </div>

          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute bottom-10 right-10 z-20 text-[12px] flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/30 shadow-lg hover:bg-white hover:text-blue-900 transition-all duration-300"
        >
          &larr; Back
        </button>

      </div>

      {/* ================= ABOUT + PRICE ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-5 md:p-10">

        {/* Left Side */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold text-blue-900">
            About This Tour
          </h2>
          <p className="mt-4 text-gray-700 leading-8">
            {fullDescription || description}
          </p>

          <h3 className="mt-6 text-2xl font-bold">
            📍 Places Covered
          </h3>
          <p className="mt-2 text-gray-700 text-lg leading-8">
            {places}
          </p>

          <h3 className="mt-6 text-2xl font-bold">
            ✔️ Inclusions
          </h3>
          <p className="mt-2 text-gray-700 text-lg leading-8">
            {inclusion}
          </p>

          <h3 className="mt-6 text-2xl font-bold">
            📅 Upcoming Departures
          </h3>
          <p className="mt-2 text-gray-700 text-lg leading-8">
            {upcoming}
          </p>
        </div>

        {/* Price Card */}
        <div className="sticky top-10 h-fit">
          <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-sky-700 text-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-amber-200 text-black font-bold text-center py-3">
              🔥 Limited Seats Available
            </div>

            <div className="p-8">
              <p className="uppercase tracking-wider text-blue-200">
                Starting From
              </p>
              <h1 className="text-5xl font-bold mt-2">
                ₹ {rate}
              </h1>
              <p className="text-blue-200 mt-2">
                Per Person
              </p>

              <hr className="my-6 border-blue-500" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>🏨 Premium Hotels</span>
                  <span>✔️</span>
                </div>
                <div className="flex justify-between">
                  <span>🚗 AC Transport</span>
                  <span>✔️</span>
                </div>
                <div className="flex justify-between">
                  <span>🍽️ Meals Included</span>
                  <span>✔️</span>
                </div>
                <div className="flex justify-between">
                  <span>🧑 Guide Assistance</span>
                  <span>✔️</span>
                </div>
              </div>

              <button 
                onClick={() => setShowForm(true)}
                className="mt-8 w-full bg-amber-200 text-black py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                BOOK NOW &rarr;
              </button>

              <p className="text-center text-xs text-blue-200 mt-4">
                Instant Confirmation • No Hidden Charges
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* ================= TRAVEL ITINERARY ================= */}
      <div className="px-5 md:px-10 pb-10">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          🗓️ Travel Itinerary
        </h2>

        <div className="bg-white shadow-xl rounded-2xl p-6 border-l-4 border-blue-800">
          <h3 className="text-xl font-bold text-blue-800">
            Your Journey
          </h3>

          <div className="grid md:grid-cols-2 gap-4 mt-5">
            {itinerary?.map((day, index) => (
              <div
                key={index}
                className="bg-blue-50 p-5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <h4 className="text-lg font-bold text-blue-800">
                  DAY {index + 1}
                </h4>
                <p className="text-gray-700 mt-2">
                  {typeof day === "object"
                    ? `${day.title} - ${day.details}`
                    : day}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Destination Snapshot */}
      <div className="shadow-lg p-8 mt-12">
        <h2 className="text-3xl font-bold text-blue-900 mb-8"> 📍 Destination Snapshot </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg">🌤️ Weather</h3>
            <p className="mt-2 text-gray-600">{destinationInfo?.weather || "N/A"}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg">🍂 Best Season</h3>
            <p className="mt-2 text-gray-600">{destinationInfo?.bestSeason || "N/A"}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg">⭐ Famous For</h3>
            <p className="mt-2 text-gray-600">{destinationInfo?.famousFor || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Tour Highlights */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-sky-50 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900"> ✨ Tour Highlights </h2>
          <p className="text-center text-gray-500 mt-3 mb-12">
            Every journey is packed with unforgettable experiences.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-3 hover:shadow-2xl transition duration-300 border-t-4 border-yellow-400">
              <div className="w-20 h-20 mx-auto rounded-full bg-yellow-100 flex items-center justify-center text-5xl">
                🌅
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-800">
                Scenic Views
              </h3>
              <p className="mt-3 text-gray-600 leading-7">
                Watch breathtaking sunrise and sunset from iconic viewpoints.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-3 hover:shadow-2xl transition duration-300 border-t-4 border-pink-400">
              <div className="w-20 h-20 mx-auto rounded-full bg-pink-100 flex items-center justify-center text-5xl">
                📸
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-800">
                Photography
              </h3>
              <p className="mt-3 text-gray-600 leading-7">
                Capture memorable moments at India's most beautiful destinations.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-3 hover:shadow-2xl transition duration-300 border-t-4 border-blue-400">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-5xl">
                🏛️
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-800">
                Heritage
              </h3>
              <p className="mt-3 text-gray-600 leading-7">
                Explore famous temples, monuments and historical landmarks.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-3 hover:shadow-2xl transition duration-300 border-t-4 border-green-400">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-5xl">
                🍛
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-800">
                Local Cuisine
              </h3>
              <p className="mt-3 text-gray-600 leading-7">
                Taste authentic regional delicacies prepared by local experts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WHY BOOK WITH US */}
      <div className="bg-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <h2 className="text-4xl font-bold text-center text-white">
            💙 Why Book With Us?
          </h2>
          <p className="text-center text-blue-100 mt-3 mb-12 text-lg">
            We make every journey comfortable, affordable and unforgettable.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="text-6xl">🛡️</div>
              <h3 className="font-bold text-2xl mt-5 text-slate-800">
                Safe Travel
              </h3>
              <p className="text-gray-600 mt-3">
                Experienced drivers, trusted hotels and secure transportation.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="text-6xl">💰</div>
              <h3 className="font-bold text-2xl mt-5 text-slate-800">
                Best Price
              </h3>
              <p className="text-gray-600 mt-3">
                Affordable packages with no hidden charges.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="text-6xl">👨‍💼</div>
              <h3 className="font-bold text-2xl mt-5 text-slate-800">
                Expert Guides
              </h3>
              <p className="text-gray-600 mt-3">
                Friendly local experts to make your trip memorable.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="text-6xl">📞</div>
              <h3 className="font-bold text-2xl mt-5 text-slate-800">
                24&times;7 Support
              </h3>
              <p className="text-gray-600 mt-3">
                Our travel team is available anytime during your journey.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 text-center">
            <div>
              <h1 className="text-5xl font-extrabold text-yellow-400">10K+</h1>
              <p className="text-blue-100 mt-2">Happy Travellers</p>
            </div>
            <div>
              <h1 className="text-5xl font-extrabold text-yellow-400">150+</h1>
              <p className="text-blue-100 mt-2">Tour Packages</p>
            </div>
            <div>
              <h1 className="text-5xl font-extrabold text-yellow-400">15+</h1>
              <p className="text-blue-100 mt-2">Years Experience</p>
            </div>
            <div>
              <h1 className="text-5xl font-extrabold text-yellow-400">&#9733;4.9</h1>
              <p className="text-blue-100 mt-2">Customer Rating</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ */}
      <div className="bg-gradient-to-b from-white to-slate-100 py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900">
            ❓ Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-500 mt-3 mb-12">
            Everything you need to know before booking your trip.
          </p>

          <div className="space-y-5">
            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                What is included in the tour package?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                The package includes hotel accommodation, transportation,
                sightseeing, selected meals, and entry tickets as mentioned in
                the itinerary.
              </p>
            </details>

            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                Are meals included?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                Complimentary breakfast is included for all days. Lunch and
                dinner are provided according to the selected package.
              </p>
            </details>

            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                Can I cancel or reschedule my booking?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                Yes. Cancellations and rescheduling are available as per our
                cancellation policy. Applicable charges may vary.
              </p>
            </details>

            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                What should I carry during the trip?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                Carry a valid ID proof, comfortable clothing, medicines (if
                required), sunglasses, sunscreen, comfortable footwear, and a
                camera.
              </p>
            </details>

            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                Is this tour suitable for families and senior citizens?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                Absolutely. Our tours are designed to be comfortable and enjoyable
                for families, children, and senior citizens.
              </p>
            </details>

            <details className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <summary className="cursor-pointer flex justify-between items-center font-semibold text-lg text-slate-800 list-none">
                How can I book this tour?
                <span className="text-2xl group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-7">
                Click the <strong>Book Now</strong> button or contact our travel
                experts through phone or WhatsApp to confirm your booking.
              </p>
            </details>
          </div>
        </div>
      </div>

      <BookingForm 
        isOpen={showForm} 
        onClose={() => setShowForm(false)} 
        packageTitle={title} 
      />
    </div>
  );
}

export default PackageDetails;