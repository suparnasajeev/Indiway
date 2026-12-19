import React, { useState } from "react";
import bookImg from "../../assets/images/home/book.png";

function Booknow() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [food, setFood] = useState("");
  const [travellers, setTravellers] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const [showSuggestions, setShowSuggestions] = useState(false);

  // New state to manage field-level errors
  const [errors, setErrors] = useState({});

  const destinations = [
    "Varanasi", "Darjeeling", "Kashmir", "Kolkata", "Delhi", "Gujarat",
    "Sanchi", "Odisha", "Ayodhya", "Ladakh", "Assam", "Agra", "Udaipur",
    "Punjab", "Jaipur", "Kullu", "Meghalaya", "Bihar", "Shimla",
    "Kedarnath", "Rishikesh", "Sunderbans", "Mussoorie", "Sikkim",
    "Mahabalipuram", "ChikmagalurHillStation", "WesternGhats",
    "MaduraiRameshwaram", "GoaBeach", "TelanganaNature", "PuducherryHeritage",
    "LakshadweepParadise", "AndamanIslands", "HillStationEscape",
    "RameshwaramDhanushkodi", "KanyakumariTour", "HampiHeritage",
    "MunnarHillStation", "MysoreHeritage", "VelankanniPilgrimage",
    "BangaloreCity", "Thanjavur", "CochinKovalam", "CoorgKabini",
    "KarnatakaJainTemple", "Wayanad", "MumbaiGoaKarnataka",
    "BangaloreMysoreOoty",
  ];

  // Helper function to update value and clear its error when typing or selecting
  const handleFieldChange = (field, value, setter) => {
    setter(value);
    if (errors[field]) {
      setErrors((prev) => {
        const nextErrors = { ...prev };
        delete nextErrors[field];
        return nextErrors;
      });
    }
  };

  const book = (e) => {
    e.preventDefault();

    // Custom inline validation checks
    const tempErrors = {};
    if (!name.trim()) tempErrors.name = "Please enter your full name.";
    if (!email.trim()) tempErrors.email = "Please enter your email address.";
    if (!mobile.trim()) tempErrors.mobile = "Please enter your mobile number.";
    if (!destination.trim()) tempErrors.destination = "Please select or enter a valid destination.";
    if (!date) tempErrors.date = "Please select a travel date.";
    if (!days) tempErrors.days = "Please select how many days are needed.";
    if (!travellers) tempErrors.travellers = "Please select the number of travellers.";
    if (!food) tempErrors.food = "Please select your food preference.";
    if (!budget) tempErrors.budget = "Please select your budget.";

    // If there are any missing fields, set errors and halt execution
    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    // Format the date to DD-MM-YYYY if a date is selected
    let formattedDate = date;
    if (date) {
      const [year, month, day] = date.split("-");
      formattedDate = `${day}-${month}-${year}`; // Fixed template literal here
    }

    const text = `Hello INDIWAY,

        I want to book a tour.
        Name: ${name}
        Email: ${email}
        Mobile: ${mobile}
        Destination: ${destination}
        Travel Date: ${formattedDate}
        Number of Days: ${days}
        Travellers: ${travellers}
        Food Preference: ${food}
        Budget: ${budget}
        
        Message: ${message}`;

    const url = `https://wa.me/917907917190?text=${encodeURIComponent(text)}`; // Fixed template literal here

    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F1F4B] via-[#123B6D] to-[#E0F2FE] py-20 px-5 flex justify-center items-center">
      <div className="max-w-6xl w-full grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Side Image */}
        <div
          className="hidden md:block relative"
          style={{
            backgroundImage: `url(${bookImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[#0F1F4B]/70">
            <div className="h-full flex flex-col justify-center p-12 text-white">
              <h1 className="text-5xl font-bold">Plan Your Dream Trip</h1>
              <p className="mt-5 text-xl text-gray-200">
                Tell us your travel needs and we will create the perfect journey.
              </p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={book} className="p-10 flex flex-col gap-4" noValidate>
          <h2 className="text-3xl font-bold text-center text-[#0F1F4B]">
            Pack Bags, Not Stress
          </h2>

          <div>
            <input
              className={`input w-full ${errors.name ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              placeholder="Full Name"
              value={name}
              onChange={(e) => handleFieldChange("name", e.target.value, setName)}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1 px-1">{errors.name}</p>}
          </div>

          <div>
            <input
              className={`input w-full ${errors.email ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1 px-1">{errors.email}</p>}
          </div>

          <div>
            <input
              className={`input w-full ${errors.mobile ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              type="tel"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => handleFieldChange("mobile", e.target.value, setMobile)}
            />
            {errors.mobile && <p className="text-red-500 text-sm mt-1 px-1">{errors.mobile}</p>}
          </div>

          {/* Destination Search */}
          <div className="relative">
            <input
              className={`input w-full ${errors.destination ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              placeholder="Search Destination"
              value={destination}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                handleFieldChange("destination", e.target.value, setDestination);
                setShowSuggestions(true);
              }}
            />
            {errors.destination && <p className="text-red-500 text-sm mt-1 px-1">{errors.destination}</p>}

            {showSuggestions && destination && (
              <div className="absolute top-14 w-full bg-white shadow-xl rounded-xl z-50 max-h-60 overflow-y-auto">
                {destinations
                  .filter((item) =>
                    item.toLowerCase().includes(destination.toLowerCase())
                  )
                  .map((item, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        handleFieldChange("destination", item, setDestination);
                        setShowSuggestions(false);
                      }}
                      className="px-5 py-3 cursor-pointer hover:bg-blue-100"
                    >
                      {item}
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div>
            <input
              className={`input w-full ${errors.date ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              type="date"
              value={date}
              onChange={(e) => handleFieldChange("date", e.target.value, setDate)}
            />
            {errors.date && <p className="text-red-500 text-sm mt-1 px-1">{errors.date}</p>}
          </div>

          <div>
            <select
              className={`input w-full ${errors.days ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              value={days}
              onChange={(e) => handleFieldChange("days", e.target.value, setDays)}
            >
              <option value="">How many days needed?</option>
              <option>2-3 Days</option>
              <option>4-5 Days</option>
              <option>6-7 Days</option>
              <option>More than 1 week</option>
            </select>
            {errors.days && <p className="text-red-500 text-sm mt-1 px-1">{errors.days}</p>}
          </div>

          <div>
            <select
              className={`input w-full ${errors.travellers ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              value={travellers}
              onChange={(e) => handleFieldChange("travellers", e.target.value, setTravellers)}
            >
              <option value="">Number of Travellers</option>
              <option>1-2 People</option>
              <option>3-5 People</option>
              <option>Family Group</option>
            </select>
            {errors.travellers && <p className="text-red-500 text-sm mt-1 px-1">{errors.travellers}</p>}
          </div>

          <div>
            <select
              className={`input w-full ${errors.food ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              value={food}
              onChange={(e) => handleFieldChange("food", e.target.value, setFood)}
            >
              <option value="">Food Preference</option>
              <option>Veg</option>
              <option>Non-Veg</option>
              <option>Both</option>
            </select>
            {errors.food && <p className="text-red-500 text-sm mt-1 px-1">{errors.food}</p>}
          </div>

          <div>
            <select
              className={`input w-full ${errors.budget ? "border-red-500 focus:ring-red-500" : ""}`} // Fixed backticks
              value={budget}
              onChange={(e) => handleFieldChange("budget", e.target.value, setBudget)}
            >
              <option value="">Select Budget</option>
              <option>Below ₹20,000</option>
              <option>₹20,000 - ₹50,000</option>
              <option>Above ₹50,000</option>
            </select>
            {errors.budget && <p className="text-red-500 text-sm mt-1 px-1">{errors.budget}</p>}
          </div>

          <div>
            <textarea
              className="input w-full"
              rows="4"
              placeholder="Any special requirements... (Optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="bg-[#1d4ed8] text-white py-3 rounded-full font-semibold hover:bg-blue-800 transition"
          >
            Get Personalized Trip
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booknow;