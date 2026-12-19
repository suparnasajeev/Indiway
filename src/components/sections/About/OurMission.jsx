import React from 'react';

function OurMission() {
  return (
    // Main section container
    <section className="bg-[#f8fafc] px-5 py-[60px] flex justify-center">
      <div className="max-w-[1100px] w-full text-center">
        
        {/* Main Header & Paragraph */}
        <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0f172a] mb-5 tracking-[-0.5px]">
          Our Mission
        </h2>
        <p className="text-[clamp(16px,3.5vw,19px)] line-height-[1.7] text-[#475569] max-w-[800px] mx-auto mb-10 ">
          To inspire and connect people through meaningful travel experiences by making every journey 
          seamless, authentic, and unforgettable. We strive to showcase the incredible beauty, culture, 
          and diversity of India while delivering exceptional service, personalized itineraries, and 
          memories that last a lifetime.
        </p>

        {/* Grid for the 3 value pillars */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 mt-10">
          
          {/* Card 1 */}
          <div className="bg-white p-8 px-6 rounded-[16px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.05),0_2px_4px_-1px_rgba(15,23,42,0.03)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] w-12 h-12 rounded-[12px] flex items-center justify-center mb-5">
              🗺️
            </div>
            <h3 className="text-[18px] font-bold text-[#0f172a] mb-2">
              Seamless Journeys
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#64748b]">
              Carefully planned layouts and end-to-end booking coordination so you can travel completely stress-free.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 px-6 rounded-[16px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.05),0_2px_4px_-1px_rgba(15,23,42,0.03)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] w-12 h-12 rounded-[12px] flex items-center justify-center mb-5">
              🕌
            </div>
            <h3 className="text-[18px] font-bold text-[#0f172a] mb-2">
              Authentic Experiences
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#64748b]">
              Deep cultural immersion that takes you beyond traditional tourist tracks into the real heart of India.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 px-6 rounded-[16px] border border-[#e2e8f0] text-left shadow-[0_4px_6px_-1px_rgba(15,23,42,0.05),0_2px_4px_-1px_rgba(15,23,42,0.03)]">
            <div className="text-[24px] bg-[#eff6ff] text-[#1e3a8a] w-12 h-12 rounded-[12px] flex items-center justify-center mb-5">
              ✨
            </div>
            <h3 className="text-[18px] font-bold text-[#0f172a] mb-2">
              Lifelong Memories
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#64748b]">
              Tailor-made personal touch details designed to turn single trips into unforgettable life milestones.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default OurMission;