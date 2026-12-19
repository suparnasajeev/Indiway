import munnar from "../../../assets/images/Gallery/munnar.jpg";
import pic1 from "../../../assets/images/Gallery/pic1.jpeg";
import pic2 from "../../../assets/images/Gallery/pic2.jpeg";
import pic4 from "../../../assets/images/Gallery/pic4.jpeg";
import pic5 from "../../../assets/images/Gallery/pic5.jpeg";
import himalayas from "../../../assets/images/Gallery/himalayas.jpg";
import kashmir from "../../../assets/images/Gallery/kashmir.jpg";
import arunachal from "../../../assets/images/Gallery/arunachal.jpg";
import ladakh from "../../../assets/images/Gallery/ladakh.jpg";
import Punjab from "../../../assets/images/Gallery/Punjab.jpg";
import Varanasi from "../../../assets/images/Gallery/Varanasi.jpg";
import andaman from "../../../assets/images/Gallery/andaman.jpg";
import hampi from "../../../assets/images/Gallery/hampi.jpg";
import mysore from "../../../assets/images/Gallery/mysore.jpg";
import meghalaya from "../../../assets/images/Gallery/meghalaya.jpg";

import { useState } from "react";

function GalleryGrid() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section>
      <div className="flex flex-wrap justify-center gap-[25px] px-5 py-10">
        
        {/* Munnar */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={munnar} alt="Munnar" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Munnar</h3>
            <p className="text-gray-600 text-sm">A peaceful escape through Munnar's rolling tea gardens and mist-covered hills, creating memories that will last a lifetime.</p>
          </div>
        </div>

        {/* Jaipur */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={pic5} alt="Jaipur" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Jaipur</h3>
            <p className="text-gray-600 text-sm">A memorable journey through Jaipur, where magnificent forts, royal palaces, and vibrant culture bring history to life.</p>
          </div>
        </div>

        {/* Meghalaya */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={meghalaya} alt="Meghalaya" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Meghalaya</h3>
            <p className="text-gray-600 text-sm">From living root bridges to breathtaking waterfalls, Meghalaya showcased nature at its finest and made for an unforgettable journey.</p>
          </div>
        </div>

        {/* Kerala */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={pic1} alt="Kerala Backwaters" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Kerala</h3>
            <p className="text-gray-600 text-sm">The serene backwaters of Kerala offered a perfect escape into nature, where every turn revealed a beautiful new view.</p>
          </div>
        </div>

        {/* Mumbai */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={pic2} alt="Mumbai" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Mumbai</h3>
            <p className="text-gray-600 text-sm">Standing proudly along Mumbai's waterfront, the Gateway of India is a symbol of the city's rich history, architectural beauty, and vibrant spirit.</p>
          </div>
        </div>

        {/* Goa */}
        <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
          <img src={pic4} alt="Goa" className="w-full h-[250px] object-cover" />
          <div className="p-[15px]">
            <h3 className="text-xl font-bold mb-2">Goa</h3>
            <p className="text-gray-600 text-sm">Relaxing by the shores of Goa, surrounded by stunning coastal views and vibrant energy, created memories to last a lifetime.</p>
          </div>
        </div>

        {showMore && (
          <>
            {/* Himalaya */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={himalayas} alt="Himalayas" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Himalaya</h3>
                <p className="text-gray-600 text-sm">Exploring the Himalayas was more than just a trip—it was an adventure filled with stunning landscapes, winding mountain trails, and memories that will stay with me forever.</p>
              </div>
            </div>

            {/* Kashmir */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={kashmir} alt="Kashmir" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Kashmir</h3>
                <p className="text-gray-600 text-sm">The beauty of Kashmir left us speechless. Its majestic landscapes, vibrant gardens, and warm hospitality made this journey truly special.</p>
              </div>
            </div>

            {/* Arunachal Pradesh */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={arunachal} alt="Arunachal Pradesh" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Arunachal Pradesh</h3>
                <p className="text-gray-600 text-sm">Exploring the cultural traditions of Arunachal Pradesh offered a beautiful glimpse into the region's unique heritage, vibrant communities, and timeless charm.</p>
              </div>
            </div>

            {/* Ladakh */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={ladakh} alt="Ladakh" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Ladakh</h3>
                <p className="text-gray-600 text-sm">A breathtaking journey through Ladakh, where rugged mountains, crystal-clear skies, and unforgettable landscapes create memories for a lifetime.</p>
              </div>
            </div>

            {/* Amritsar */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={Punjab} alt="Panjab" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Amritsar</h3>
                <p className="text-gray-600 text-sm">A visit to the iconic Golden Temple, one of Punjab's most treasured landmarks, filled with beauty, history, and unforgettable memories.</p>
              </div>
            </div>

            {/* Varanasi */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={Varanasi} alt="Varanasi" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Varanasi</h3>
                <p className="text-gray-600 text-sm">Exploring the timeless ghats and vibrant culture of Varanasi was an unforgettable experience filled with history, tradition, and breathtaking views.</p>
              </div>
            </div>

            {/* Andaman Island */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={andaman} alt="Antaman Island" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Andaman Island</h3>
                <p className="text-gray-600 text-sm">Exploring colorful coral reefs and marine life through scuba diving made this Andaman adventure truly extraordinary.</p>
              </div>
            </div>

            {/* Hampi */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={hampi} alt="Hambi" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Hampi</h3>
                <p className="text-gray-600 text-sm">Exploring the ancient ruins and timeless landscapes of Hampi was a journey through history, culture, and architectural wonder.</p>
              </div>
            </div>

            {/* Mysore */}
            <div className="flex-[1_1_300px] max-w-[350px] rounded-[15px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
              <img src={mysore} alt="Mysore" className="w-full h-[250px] object-cover" />
              <div className="p-[15px]">
                <h3 className="text-xl font-bold mb-2">Mysore</h3>
                <p className="text-gray-600 text-sm">Exploring Mysore's grand palaces and rich cultural heritage offered a glimpse into the city's royal past.</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Explore More Trigger */}
      <div
        onClick={() => setShowMore(!showMore)}
        className="text-center mb-[50px] cursor-pointer select-none"
      >
        <p className="text-[#1d4ed8] text-[18px] font-semibold mb-[5px] uppercase tracking-[1px]">
          {showMore ? "Show Less" : "Explore More"}
        </p>
        <div className="text-[#1d4ed8] text-[28px] font-bold">
          {showMore ? "↑" : "↓"}
        </div>
      </div>
    </section>
  );
}

export default GalleryGrid;