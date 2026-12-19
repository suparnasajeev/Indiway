import React from "react";
import HeroBg from "../../../assets/images/packages/South/home.jpg";

function Tour() {
  return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >

      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-blue-950/60"></div>



      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-5">

        <p className="text-yellow-400 text-lg tracking-[8px] font-semibold">
          EXPLORE THE BEAUTY OF
        </p>

 

  <div>
    <h1 className="text-white text-6xl md:text-7xl font-extrabold mt-5">
      SOUTH INDIA
    </h1>
  
  </div>

        <h2 className="text-blue-200 text-3xl md:text-4xl font-light mt-3">
          Like Never Before
        </h2>

        <p className="text-white text-xl mt-6 max-w-2xl">
          Mountains • Beaches • Culture • Heritage • Islands
        </p>
<a href="#packages">
  <button
    className="mt-10 bg-blue-600 hover:bg-blue-700 text-white 
               px-10 py-4 rounded-full text-lg font-bold 
               shadow-2xl transition duration-300 hover:scale-110"
  >
    Start Your Journey →
  </button>
</a>



</div>

      </div>
  );
}

export default Tour;