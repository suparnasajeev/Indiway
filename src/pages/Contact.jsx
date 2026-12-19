import React, { useState, useEffect } from "react";
import { MapPinned, Phone, Mail, Headphones } from "lucide-react";

import travel2 from "../assets/images/Contact/travel2.jpeg";
import call from "../assets/images/Contact/call.jpeg";
import call2 from "../assets/images/Contact/call2.jpeg";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [tourtype, setTourtype] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [bgIndex, setBgIndex] = useState(0);

  const heroImages = [call, call2];

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const book = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) newErrors.name = "Please enter your name";

    if (!email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!mobile.trim()) {
      newErrors.mobile = "Please enter your mobile number";
    } else if (!/^\d{10}$/.test(mobile)) {
      newErrors.mobile = "Enter a valid mobile number";
    }

    if (!city.trim()) newErrors.city = "Please enter your city";

    if (!date) newErrors.date = "Please select a date";

    if (!tourtype) newErrors.tourtype = "Please select a tour type";

    if (!message.trim()) newErrors.message = "Please enter a message";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const text = `Hello, I want to book a tour.\n\nName: ${name}\nEmail: ${email}\nMobile: ${mobile}\nCity: ${city}\nDate: ${date}\nTour Type: ${tourtype}\nMessage: ${message}`;

      window.location.href = `https://wa.me/917907917190?text=${encodeURIComponent(text)}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              i === bgIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex items-center h-full px-5 sm:px-8 md:px-14 lg:px-20">
          <div>
            <div className="flex items-center gap-2 text-white text-sm sm:text-base md:text-lg">
              <span className="font-bold">Contact Us</span>
            </div>

            <h1 className="mt-4 sm:mt-6 md:mt-8 text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold max-w-4xl leading-tight animate-slide-right">
              Expert Kochi Tour Packages & Travel Services at Best Prices
            </h1>

            <p className="mt-3 md:mt-4 text-gray-200 text-sm sm:text-base md:text-lg lg:text-lg max-w-2xl">
              Customized travel packages, affordable pricing, and 24/7 support.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CARDS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all">
            <MapPinned className="text-blue-800 mx-auto w-8 h-8 sm:w-10 sm:h-10" />
            <h2 className="font-bold mt-3 sm:mt-4 text-lg sm:text-xl">Office Address</h2>
            <p className="mt-2 text-gray-600 text-sm sm:text-base">
              Fort Kochi, Kerala, India
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all">
            <Phone className="text-blue-800 mx-auto w-8 h-8 sm:w-10 sm:h-10" />
            <h2 className="font-bold mt-3 sm:mt-4 text-lg sm:text-xl">Phone Number</h2>
            <p className="mt-2 text-gray-600 text-sm sm:text-base">+91 7907917190</p>
            <p className="text-gray-600 text-sm sm:text-base">+91 8547427331</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all">
            <Mail className="text-blue-800 mx-auto w-8 h-8 sm:w-10 sm:h-10" />
            <h2 className="font-bold mt-3 sm:mt-4 text-lg sm:text-xl">Email</h2>
            <p className="mt-2 text-gray-600 text-sm sm:text-base break-words">
              info@indiway.com
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all">
            <Headphones className="text-blue-800 mx-auto w-8 h-8 sm:w-10 sm:h-10" />
            <h2 className="font-bold mt-3 sm:mt-4 text-lg sm:text-xl">Support</h2>
            <p className="mt-2 text-gray-600 text-sm sm:text-base">
              24/7 support team ready to assist you.
            </p>
          </div>

        </div>
      </section>

      {/* ================= FORM + IMAGE SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pb-12 sm:pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 items-center">

          <img
            src={travel2}
            alt="Travel"
            className="w-full h-[250px] sm:h-[300px] md:h-[450px] lg:h-[700px] object-cover rounded-3xl shadow-xl"
          />

          <div className="bg-white p-5 sm:p-6 md:p-8 rounded-3xl shadow-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6 sm:mb-8">
              Pack Bags, Not Stress
            </h2>

            <form onSubmit={book} className="space-y-4">

              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>

              <div>
                <input
                  type="date"
                  placeholder="Travel Date"
                  value={date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
              </div>

              <div>
                <select
                  value={tourtype}
                  onChange={(e) => setTourtype(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                >
                  <option value="">Select Tour Type</option>
                  <option value="Family Tour">Family Tour</option>
                  <option value="Adventure Tour">Adventure Tour</option>
                  <option value="Honeymoon Tour">Honeymoon Tour</option>
                  <option value="Solo Tour">Solo Tour</option>
                </select>
                {errors.tourtype && <p className="text-red-500 text-sm mt-1">{errors.tourtype}</p>}
              </div>

              <div>
                <textarea
                  rows="4"
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 p-3 sm:p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm sm:text-base transition-all"
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-blue-800 text-center text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-900 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
                >
                  Contact us
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10 pb-12 sm:pb-16 md:pb-20">
        <iframe
          src="https://maps.google.com/maps?q=Kochi,Kerala&t=&z=11&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
          title="Google Map"
          className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded-3xl shadow-xl"
        />
      </section>

    </div>
  );
}

export default Contact;