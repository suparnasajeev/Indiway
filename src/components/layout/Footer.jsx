import { Link, useNavigate } from "react-router-dom";
import { 
  FaInstagram, 
  FaWhatsapp, 
  FaFacebookF, 
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

function Footer() {
  const navigate = useNavigate();

  // Custom handler to make the location lowercase before navigating
  const handlePlaceClick = (place) => {
    navigate(`/package-view/${place.toLowerCase()}`);
  };

  return (
    <footer className="bg-[#0F1F4B] text-white py-12 md:py-14">
      <div className="max-w-6xl mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        
        {/* Logo & About */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-5">
            INDIWAY
          </h1>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            Explore India with unforgettable journeys, beautiful destinations and memorable experiences.
          </p>

          <h2 className="text-xl font-bold mt-6 mb-4">
            Follow Us
          </h2>
          <div className="flex gap-5">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-pink-500 text-3xl hover:scale-110 transition">
              <FaInstagram />
            </a>
            <a href="https://wa.me/917907917190" target="_blank" rel="noreferrer" className="text-green-500 text-3xl hover:scale-110 transition">
              <FaWhatsapp />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-blue-500 text-3xl hover:scale-110 transition">
              <FaFacebookF />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-red-500 text-3xl hover:scale-110 transition">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-5">
            Quick Links
          </h2>
          <p className="text-gray-300 mb-3"><Link to="/" className="hover:underline">Home</Link></p>
          <p className="text-gray-300 mb-3"><Link to="/about" className="hover:underline">About</Link></p>
          <p className="text-gray-300 mb-3"><Link to="/north" className="hover:underline">North Packages</Link></p>
          <p className="text-gray-300 mb-3"><Link to="/south" className="hover:underline">South Packages</Link></p>
          <p className="text-gray-300 mb-3"><Link to="/gallery" className="hover:underline">Gallery</Link></p>
          <p className="text-gray-300"><Link to="/contact" className="hover:underline">Contact</Link></p>
        </div>

        {/* Popular Places */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-5">
            Popular Places
          </h2>
          <p onClick={() => handlePlaceClick("Kashmir")} className="text-gray-300 mb-3 cursor-pointer hover:underline">Kashmir</p>
          <p onClick={() => handlePlaceClick("darjeeling")} className="text-gray-300 mb-3 cursor-pointer hover:underline">Darjeeling</p>
          <p onClick={() => handlePlaceClick("varanasi")} className="text-gray-300 mb-3 cursor-pointer hover:underline">Varanasi</p>
          <p onClick={() => handlePlaceClick("jaipur")} className="text-gray-300 cursor-pointer hover:underline">Jaipur</p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-5">
            Contact
          </h2>
          <p className="text-gray-300 mb-3 flex items-center gap-3">
            <FaMapMarkerAlt className="text-red-500" />
            INDIWAY
          </p>
          <p className="text-gray-300 mb-3 flex items-center gap-3">
            <FaPhoneAlt className="text-green-500" />
            +91 85474 27331 
          </p>
          <p className="text-gray-300 flex items-center gap-3">
            <FaEnvelope className="text-yellow-400" />
            info@indiway.com
          </p>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700 mt-10 pt-6 text-center text-gray-300 text-sm">
        © 2026 Indiway. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;