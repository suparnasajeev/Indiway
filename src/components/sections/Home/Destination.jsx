import kashmir from "../../../assets/images/home/hero1.png";
import kerala from "../../../assets/images/home/kerala.png";
import rajasthan from "../../../assets/images/home/rajasthan.png";
import goa from "../../../assets/images/home/goa.png";

function Destinations() {
  const places = [
    { name: "Kashmir", image: kashmir },
    { name: "Kerala", image: kerala },
    { name: "Rajasthan", image: rajasthan },
    { name: "Goa", image: goa },
    { name: "Kashmir", image: kashmir },
    { name: "Kerala", image: kerala }
  ];

  return (
    
      <section className="overflow-hidden py-6 md:py-16 bg-gradient-to-b from-[#0F1F4B] via-[#123B6D] to-[#0EA5E9]">
      <h1 className="text-center text-white text-4xl md:text-6xl font-bold pt-6 mb-6 md:mb-16">
        EXPLORE INDIA
      </h1>

      {/* INFINITE SCROLL WRAPPER */}
      <div className="flex gap-5 md:gap-10 w-max animate-[scroll_20s_linear_infinite] px-5">
        {places.map((place, index) => (
          <div
            key={index}
            className="min-w-[280px] md:min-w-[250px] h-[280px] md:h-[350px] rounded-[25px] md:rounded-[30px] overflow-hidden relative shadow-2xl"
          >
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-0 w-full bg-black/40 backdrop-blur-sm p-4 md:p-6">
              <h2 className="text-white text-3xl md:text-4xl font-bold">
                {place.name}
              </h2>
              <p className="text-white text-sm md:text-base">
                Explore Destination
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Destinations;