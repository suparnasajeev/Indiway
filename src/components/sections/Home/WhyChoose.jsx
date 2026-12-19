function WhyChoose() {
  const items = [
    {
      icon: "✈️",
      title: "Best Tour Packages",
      text: "Handpicked destinations and memorable experiences",
    },
    {
      icon: "🏨",
      title: "Comfortable Stays",
      text: "Quality hotels and relaxing travel arrangements",
    },
    {
      icon: "🗺️",
      title: "Expert Guides",
      text: "Local experts to make your journey easier",
    },
    {
      icon: "☎️",
      title: "24/7 Support",
      text: "We are always available for your travel needs",
    },
  ];

  return (
    <section className="py-14 md:py-20 bg-[#0F1F4B]">
      <h1 className="text-center text-3xl md:text-5xl font-bold text-white mb-10 md:mb-14">
        Why Choose INDIWAY?
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 px-5">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white/15 backdrop-blur-lg w-full max-w-[320px] md:w-72 p-6 md:p-8 rounded-3xl text-center text-white hover:scale-105 hover:bg-white/20 transition duration-300"
          >
            <div className="text-4xl md:text-5xl">
              {item.icon}
            </div>

            <h2 className="text-xl md:text-2xl font-bold mt-5">
              {item.title}
            </h2>

            <p className="mt-3 text-sm md:text-base">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;