import { Link } from "react-router-dom";
import gallery1 from "../../../assets/images/home/gallery1.jpeg";
import gallery2 from "../../../assets/images/home/gallery2.jpeg";
import gallery3 from "../../../assets/images/home/gallery3.jpeg";
import gallery4 from "../../../assets/images/home/gallery4.jpeg";
import gallery5 from "../../../assets/images/home/gallery5.jpeg";
import gallery6 from "../../../assets/images/home/gallery6.jpeg";

function Gallery() {
  const photos = [
    gallery3,
    gallery4,
    gallery5,
    gallery6,
    gallery1,
    gallery2,
  ];

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-blue-950 via-blue-800 to-cyan-500">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12 text-white">
        Travel Memories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 px-5 md:px-20">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            className="h-64 md:h-72 w-full object-cover rounded-3xl shadow-xl hover:scale-105 transition duration-300"
            alt={`Travel memory ${index + 1}`}
          />
        ))}
      </div>

      <div className="text-center mt-10 md:mt-12">
        <Link to="/gallery">
          <button className="bg-white text-blue-900 px-7 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-xl shadow-xl hover:bg-blue-200 hover:scale-105 transition duration-300">
            Explore Now
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Gallery;