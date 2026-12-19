import mountains from "../../../assets/images/about/mountains.jpg";

function AboutHero() {
  return (
  <section className="flex justify-center bg-gradient-to-b from-[#0F1F4B] via-[#123B6D] to-[#E0F2FE] px-5 pt-32 pb-[60px]">
      <div className="grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 md:grid-cols-2">
        
        {/* Left Column: Text Content */}
        <div className="text-left">
          <span className="mb-6 inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-900">
            🌍 Your Journey Begins Here
          </span>
          
          <h1 className="mb-6 text-[clamp(32px,5vw,56px)] font-bold leading-tight text-white">
            Crafting Unforgettable 
            <span className="mt-2 block text-white">Travel Experiences</span>
          </h1>
          
          <p className="mb-8 text-lg leading-relaxed text-black">
            We believe that every journey should be more than just a trip—it should become a story worth remembering. From breathtaking destinations and carefully planned itineraries to comfortable stays and personalized service, we help travelers explore the world with confidence and ease.
          </p>
          
          <div>
            <a 
              href="#our-story" 
              className="mb-3 inline-block rounded-xl border border-slate-300 bg-blue-900 px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-blue-800"
            >
              Read Our Story
            </a>
          </div>
        </div>

        {/* Right Column: Framed Image */}
        <div className="relative h-[clamp(250px,40vh,400px)] overflow-hidden rounded-3xl shadow-[0_20px_25px_-5px_rgba(15,23,42,0.1)]">
          <img 
            src={mountains} 
            alt="Beautiful Indian mountain landscape" 
            className="h-full w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default AboutHero;