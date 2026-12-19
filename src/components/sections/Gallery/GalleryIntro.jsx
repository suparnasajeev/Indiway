function GalleryIntro() {
  return (
    <section className="text-center px-5 py-10 max-w-[800px] mx-auto">
      {/* Blue Accent Line */}
      <div className="w-[80px] h-1 bg-[#1d4ed8] mx-auto mb-[25px] rounded-full"></div>
      
      {/* Intro Paragraph */}
      <p className="text-[clamp(16px,4vw,20px)] text-[#64748b] leading-[1.7] max-w-[850px] mx-auto font-normal">
        Explore a collection of unforgettable moments, breathtaking destinations,
        and travel experiences shared by adventurers from across India.
      </p>
    </section>
  );
}

export default GalleryIntro;