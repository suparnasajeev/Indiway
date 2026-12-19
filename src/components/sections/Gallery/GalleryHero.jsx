import Landscape from "../../../assets/images/Gallery/landscapeee.jpeg";

function GalleryHero() {
  return (
    <section className="py-10 text-center bg-gradient-to-b from-[#0F1F4B] via-[#123B6D] to-[#E0F2FE] px-5 pt-28">
      <span className="inline-block bg-[#eff6ff] text-[#1d4ed8] px-4 py-2 rounded-full mb-5 font-semibold">
        📸 Travel Memories
      </span>
      
      <h1 className="text-[clamp(32px,8vw,56px)] font-extrabold mb-5 leading-[1.2] text-white">
        Explore India Through
        <span className="text-[#1d4ed8] text-white"> Our Travelers' Memories</span>
      </h1>

      <p className="max-w-[700px] mx-auto text-white">
        Every picture tells a story. Explore unforgettable moments shared by our
        travelers as they discover the beauty, culture, and adventures of India.
      </p>

      <div className="mt-[30px]">
        <img
          src={Landscape}
          alt="Beautiful Indian landscape"
          className="w-full max-h-[500px] h-auto object-cover rounded-[20px]"
        />
      </div>
    </section>
  );
}

export default GalleryHero;