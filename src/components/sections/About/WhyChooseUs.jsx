import React from 'react';

function WhyChooseUs() {
  return (
    <section className="bg-[#f8fafc] px-5 py-[60px] flex justify-center">
      <div className="max-w-[1100px] w-full text-center">
        
        <h2 className="text-[clamp(28px,4vw,40px)] font-black text-[#0f172a] mb-4 tracking-[-0.5px]">
          Why Travel With Us?
        </h2>
        <p className="text-[18px] leading-[1.7] text-[#475569] max-w-[800px] mx-auto mb-10">
          We believe every journey should be effortless, inspiring, and unforgettable. Our commitment to 
          quality, comfort, and personalized experiences ensures that every traveler discovers the true 
          beauty and cultural richness of India.
        </p>

        {/* Clean semantic grid mapping */}
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 list-none p-0 m-0">
          
          {/* Card 1 */}
          <li className="flex gap-5 bg-white p-6 rounded-[20px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.02),0_10px_15px_-3px_rgba(15,23,42,0.04)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] min-w-[52px] h-12 dynamic-height rounded-[14px] flex items-center justify-center h-12 w-12 shrink-0">
              🗺️
            </div>
            <div>
              <h3 className="text-[19px] font-bold text-[#0f172a] mb-2">Expertly Curated Tours</h3>
              <p className="text-[15px] leading-[1.6] text-[#64748b] m-0">Every itinerary is thoughtfully planned to showcase the best destinations, hidden gems, and authentic local experiences across India.</p>
            </div>
          </li>

          {/* Card 2 */}
          <li className="flex gap-5 bg-white p-6 rounded-[20px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.02),0_10px_15px_-3px_rgba(15,23,42,0.04)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] min-w-[52px] h-12 w-12 shrink-0 rounded-[14px] flex items-center justify-center">
              🏨
            </div>
            <div>
              <h3 className="text-[19px] font-bold text-[#0f172a] mb-2">Comfortable Stays</h3>
              <p className="text-[15px] leading-[1.6] text-[#64748b] m-0">We partner with trusted accommodations to ensure a relaxing and enjoyable stay wherever your journey takes you.</p>
            </div>
          </li>

          {/* Card 3 */}
          <li className="flex gap-5 bg-white p-6 rounded-[20px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.02),0_10px_15px_-3px_rgba(15,23,42,0.04)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] min-w-[52px] h-12 w-12 shrink-0 rounded-[14px] flex items-center justify-center">
              ⚡
            </div>
            <div>
              <h3 className="text-[19px] font-bold text-[#0f172a] mb-2">Hassle-Free Travel</h3>
              <p className="text-[15px] leading-[1.6] text-[#64748b] m-0">From transportation and sightseeing to personalized assistance, we take care of every detail so you can focus on making memories.</p>
            </div>
          </li>

          {/* Card 4 */}
          <li className="flex gap-5 bg-white p-6 rounded-[20px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.02),0_10px_15px_-3px_rgba(15,23,42,0.04)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] min-w-[52px] h-12 w-12 shrink-0 rounded-[14px] flex items-center justify-center">
              🤝
            </div>
            <div>
              <h3 className="text-[19px] font-bold text-[#0f172a] mb-2">Trusted Travel Experts</h3>
              <p className="text-[15px] leading-[1.6] text-[#64748b] m-0">Our passionate team is dedicated to helping you explore India with confidence, offering guidance and support at every step of your adventure.</p>
            </div>
          </li>

        </ul>

      </div>
    </section>
  );
}

export default WhyChooseUs;