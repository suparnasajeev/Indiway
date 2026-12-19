import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../assets/images/logo/logo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMenu(false);
    setMobileDropdown(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 py-4 transition-all duration-300 ${
        scrolled ? "bg-[#0F1F4B]/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      {/* Wrapper maintains grid alignment and handles spacing across viewports */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
        
        {/* LOGO AREA */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 shrink-0 group">
          <img src={logo} alt="INDIWAY Logo" className="w-10 md:w-14 object-contain" />
          <h1 className="text-white text-xl md:text-3xl font-bold tracking-wide">
            INDIWAY
          </h1>
        </Link>

        {/* CLEAN HORIZONTAL DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium text-lg lg:text-xl">
          <li className="hover:text-blue-200 transition-colors">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-200 transition-colors">
            <Link to="/about">About</Link>
          </li>
          
          {/* DROPDOWN LINK */}
          <li className="relative group cursor-pointer py-2">
            <div className="flex items-center gap-1 hover:text-blue-200 transition-colors">
              Packages <span className="text-xs transition-transform group-hover:rotate-180 duration-200">▼</span>
            </div>
            
            {/* Pop-down panel matches the clean text flow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 bg-white text-black rounded-xl w-56 shadow-xl overflow-hidden z-50">
              <Link 
                to="/north" 
                className="block px-4 py-3 text-sm font-semibold hover:bg-blue-100 transition border-b border-gray-100"
              >
                North India
              </Link>
              <Link 
                to="/south" 
                className="block px-4 py-3 text-sm font-semibold hover:bg-blue-100 transition"
              >
                South India
              </Link>
            </div>
          </li>

          <li className="hover:text-blue-200 transition-colors">
            <Link to="/gallery">Gallery</Link>
          </li>

          <li className="hover:text-blue-200 transition-colors">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* CALL TO ACTION / MOBILE TOGGLE BOX */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Desktop Button */}
          <Link to="/booknow" className="hidden md:block">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-blue-800 hover:scale-105 active:scale-95 transition duration-300 text-base">
              Plan My Trip
            </button>
          </Link>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMenu(!menu)}
            className="md:hidden text-white text-3xl focus:outline-none focus:ring-2 focus:ring-white/20 rounded p-1 transition-transform duration-200"
          >
            {menu ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE PANEL ACCORDION OVERLAY */}
      {menu && (
        <div className="md:hidden bg-[#0F1F4B] text-white mt-4 py-5 px-6 space-y-4 text-center rounded-b-2xl shadow-2xl transition-all duration-300">
          <Link to="/" onClick={closeMenu} className="block py-2 text-lg font-medium border-b border-white/10">
            Home
          </Link>
          <Link to="/about" onClick={closeMenu} className="block py-2 text-lg font-medium border-b border-white/10">
            About
          </Link>
          
          <div className="border-b border-white/10 py-2">
            <button 
              onClick={() => setMobileDropdown(!mobileDropdown)} 
              className="w-full flex items-center justify-center gap-2 text-lg font-medium focus:outline-none"
            >
              Packages 
              <span className={`text-sm transition-transform duration-200 ${mobileDropdown ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
            
            {mobileDropdown && (
              <div className="mt-3 bg-[#162a61] rounded-xl overflow-hidden text-sm flex flex-col">
                <Link to="/north" onClick={closeMenu} className="block px-4 py-3 hover:bg-blue-800 border-b border-white/5">
                  North India
                </Link>
                <Link to="/south" onClick={closeMenu} className="block px-4 py-3 hover:bg-blue-800">
                  South India
                </Link>
              </div>
            )}
          </div>

          <Link to="/gallery" onClick={closeMenu} className="block py-2 text-lg font-medium border-b border-white/10">
            Gallery
          </Link>

          <Link to="/contact" onClick={closeMenu} className="block py-2 text-lg font-medium border-b border-white/10">
            Contact
          </Link>

          <div className="pt-2">
            <Link to="/booknow" onClick={closeMenu} className="inline-block w-full">
              <button className="w-full bg-blue-700 text-white py-3.xl rounded-full font-semibold shadow-xl hover:bg-blue-800 active:scale-95 duration-200">
                Plan My Trip
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;