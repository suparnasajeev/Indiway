import React from 'react';

function TravelStats() {
  return (
    <section className="bg-[#1e3a8a] px-5 py-[60px] flex justify-center text-white">
      <div className="max-w-[1100px] w-full text-center">
        
        <h2 className="text-[14px] font-bold uppercase tracking-[2px] text-[#93c5fd] mb-8">
          Our Achievements
        </h2>
        
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
          
          {/* Stat 1 */}
          <div className="p-4 text-center">
            <p className="text-[clamp(36px,5vw,48px)] font-extrabold text-white mb-2 leading-none">
              10,000+
            </p>
            <p className="text-[16px] text-[#bfdbfe] font-medium m-0">
              Happy Travelers
            </p>
          </div>

          {/* Stat 2 */}
          <div className="p-4 text-center">
            <p className="text-[clamp(36px,5vw,48px)] font-extrabold text-white mb-2 leading-none">
              500+
            </p>
            <p className="text-[16px] text-[#bfdbfe] font-medium m-0">
              Destinations Explored
            </p>
          </div>

          {/* Stat 3 */}
          <div className="p-4 text-center">
            <p className="text-[clamp(36px,5vw,48px)] font-extrabold text-white mb-2 leading-none">
              24/7
            </p>
            <p className="text-[16px] text-[#bfdbfe] font-medium m-0">
              Customer Support
            </p>
          </div>

          {/* Stat 4 */}
          <div className="p-4 text-center">
            <p className="text-[clamp(36px,5vw,48px)] font-extrabold text-white mb-2 leading-none">
              98%
            </p>
            <p className="text-[16px] text-[#bfdbfe] font-medium m-0">
              Satisfaction Rate
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default TravelStats;