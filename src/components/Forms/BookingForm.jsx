import React, { useState } from "react";

function BookingForm({ isOpen, onClose, packageTitle }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [request, setRequest] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const msg = `
  🌍 New Tour Booking Request

  👤 Name: ${name}
  📞 Phone: ${phone}
  📧 Email: ${email}
  👥 Travelers: ${travelers}
  📅 Dates: ${startDate} to ${endDate}
  📝 Request: ${request}

  🏨 Package: ${packageTitle}
  `;

    window.open(
      `https://wa.me/917907917190?text=${encodeURIComponent(msg)}`, 
      "_blank"
    );
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[999] px-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 relative shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-2xl text-gray-500 hover:text-black"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold text-blue-900 text-center">
          Book Your Trip
        </h2>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Fill your details & we’ll contact you on WhatsApp
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded-xl"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-3 rounded-xl"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="number"
            placeholder="Number of Travelers"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full border p-3 rounded-xl"
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border p-3 rounded-xl"
              required
            />
          </div>

          <textarea
            placeholder="Special Requests"
            value={request}
            onChange={(e) => setRequest(e.target.value)}
            className="w-full border p-3 rounded-xl"
            rows="3"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition"
          >
            💬 Send on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;