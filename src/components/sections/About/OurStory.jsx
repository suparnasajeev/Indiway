import React from 'react';

function OurStory() {
  return (
    <section id="our-story" className="bg-white px-5 py-[60px] flex justify-center">
      {/* Automatically handles mobile vs desktop structural layouts smoothly */}
      <div className="max-w-[1100px] w-full grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-10 items-center">
        
        {/* Left Column: Story Paragraphs */}
        <div>
          <h2 className="text-[clamp(30px,4vw,40px)] font-black text-[#0f172a] mb-6 tracking-[-0.5px]">
            Our Story
          </h2>
          {/* Clean dark blue structural vertical bar and dynamic padding */}
          <div className="flex flex-col gap-5 text-left border-l-4 border-[#1e3a8a] pl-[clamp(16px,3vw,24px)]">
            <p className="text-[17px] leading-[1.75] text-[#475569] m-0">
              At the heart of every great journey lies a story waiting to be discovered. We believe that travel is more than just visiting new places—it's about creating unforgettable memories, experiencing diverse cultures, and finding moments that stay with you forever. From the snow-capped mountains of the Himalayas to the serene backwaters of Kerala, from the vibrant streets of Rajasthan to the golden beaches of Goa, India is a land of endless wonders, and we are here to help you explore them all.
            </p>
            <p className="text-[17px] leading-[1.75] text-[#475569] m-0">
              Our mission is to make travel simple, comfortable, and truly memorable. Every itinerary is thoughtfully designed to blend adventure, relaxation, and authentic local experiences, ensuring that each trip becomes a journey worth cherishing. Whether you're planning a family vacation, a romantic getaway, or an adventure with friends, we are committed to turning your travel dreams into unforgettable realities.
            </p>
          </div>
        </div>

        {/* Right Column: Premium Destination Highlights Feature */}
        <div className="bg-[#1e3a8a] rounded-[24px] p-8 px-6 text-white text-left shadow-[0_20px_25px_-5px_rgba(30,58,138,0.15)] relative">
          <div className="text-[48px] leading-none mb-2 text-[#60a5fa]">“</div>
          <p className="text-[20px] font-semibold leading-[1.5] text-[#f8fafc] mb-6 italic">
            To travel is to live, to discover is to grow. Let us show you the true soul of India.
          </p>
          
          {/* Will drop to 1-column layout if the screen size gets extremely narrow */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3 mt-6 border-t border-white/15 pt-6">
            <div className="flex items-center gap-2 text-[14px] text-[#93c5fd] font-medium">🏔️ Himalayas</div>
            <div className="flex items-center gap-2 text-[14px] text-[#93c5fd] font-medium">🌴 Kerala Backwaters</div>
            <div className="flex items-center gap-2 text-[14px] text-[#93c5fd] font-medium">🕌 Rajasthan Streets</div>
            <div className="flex items-center gap-2 text-[14px] text-[#93c5fd] font-medium">🏖️ Goa Beaches</div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default OurStory;