import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import hero from "../../../assets/images/home/hero1.png";

function Hero() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  
  const navigate = useNavigate(); // 2. Initialize the navigate function

  const packages = [
    "varanasi", "darjeeling", "kashmir", "kolkata", "delhi", "gujarat", 
    "sanchi", "odisha", "ayodhya", "ladakh", "assam", "agra", "udaipur", 
    "punjab", "jaipur", "kullu", "meghalaya", "bihar", "shimla", 
    "kedarnath", "rishikesh", "sunderbans", "mussoorie", "sikkim", 
    "mahabalipuram", "chikmagalurHillStation", "westernGhats", 
    "maduraiRameshwaram", "goaBeach", "telanganaNature", "puducherryHeritage", 
    "lakshadweepParadise", "andamanIslands", "hillStationEscape", 
    "rameshwaramDhanushkodi", "kanyakumariTour", "hampiHeritage", 
    "munnarHillStation", "mysoreHeritage", "velankanniPilgrimage", 
    "bangaloreCity", "thanjavur", "cochinKovalam", "coorgKabini", 
    "karnatakaJainTemple", "wayanad", "mumbaiGoaKarnataka", 
    "bangaloreMysoreOoty",
  ];

  const filtered = packages.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      className="relative flex h-screen items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Background Overlay */}
      <div className="flex h-full w-full items-center bg-black/30">
        <div className="px-5 md:px-20">
          <h1 className=" text-4xl font-bold text-white md:text-7xl">
            EXPLORE INDIA
          </h1>
          <p className="mt-6 max-w-xl text-base text-white md:mt-8 md:text-xl">
            Discover unforgettable travel packages across India.
          </p>
        </div>
      </div>

      {/* GLASS SEARCH BOX */}
      <div className="absolute bottom-8 left-1/2 w-[90%] -translate-x-1/2 md:bottom-12 md:w-[500px]">
        <div className="flex items-center rounded-2xl border border-white/30 bg-white/20 px-4 py-3 shadow-xl backdrop-blur-md md:px-5 md:py-4">
          <span className="text-lg md:text-xl">🔍</span>
          <input
            type="text"
            placeholder="Search your destination..."
            value={search}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpen(true);
            }}
            className="ml-3 w-full bg-transparent text-sm text-white placeholder-white outline-none md:text-lg"
          />
        </div>

        {/* Dropdown Suggestions */}
        {open && search && (
          <div className="absolute bottom-16 w-full max-h-60 overflow-y-auto rounded-xl bg-white shadow-2xl">
            {filtered.length > 0 ? (
              filtered.map((item, index) => (
                <div
                  key={index}
                  onMouseDown={() => {
                    setSearch(item);
                    setOpen(false);
                    navigate(`/package-view/${item}`); // 3. Use item as the id to navigate
                  }}
                  className="cursor-pointer px-4 py-3 text-sm hover:bg-blue-100 md:px-5 md:text-base"
                >
                  {item}
                </div>
              ))
            ) : (
              <div className="px-5 py-3 text-gray-500">
                No destination found
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;