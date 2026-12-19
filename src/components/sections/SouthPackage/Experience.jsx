import React from 'react';

function Exp() {
  return (
    <section className="bg-[#f4f7fc] py-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          
          {/* Left Content */}
          <div className="max-w-xs shrink-0 mt-4">
            <p className="uppercase tracking-[3px] text-green-600 font-bold text-xs">
              South India Experiences
            </p>

            <h2 className="heading-font text-4xl font-extrabold mt-3 text-slate-900 leading-tight">
              Discover the Soul of South India
            </h2>

            <p className="mt-5 text-slate-500 text-sm leading-relaxed">
              From ancient temples and peaceful backwaters to misty hills,
              golden beaches, and rich wildlife — explore unforgettable
              journeys across South India.
            </p>
          </div>


          {/* Experience Cards */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full">

            {/* Temples */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 min-h-[260px]">
              <div className="text-4xl bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center">
                🛕
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-green-600 transition">
                Temple Trails
              </h3>

              <p className="text-gray-400 text-xs mt-1 font-medium">
                Madurai • Rameswaram • Tirupati
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                <li>✓ Ancient temples</li>
                <li>✓ Spiritual journeys</li>
                <li>✓ Traditional culture</li>
              </ul>
            </div>


            {/* Hills */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 min-h-[260px]">
              <div className="text-4xl bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center">
                ⛰️
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-green-600 transition">
                Hill Escapes
              </h3>

              <p className="text-gray-400 text-xs mt-1 font-medium">
                Munnar • Ooty • Coorg
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                <li>✓ Tea plantations</li>
                <li>✓ Cool climate</li>
                <li>✓ Scenic viewpoints</li>
              </ul>
            </div>


            {/* Backwaters */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 min-h-[260px]">
              <div className="text-4xl bg-cyan-50 w-14 h-14 rounded-xl flex items-center justify-center">
                🚤
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-green-600 transition">
                Backwater Bliss
              </h3>

              <p className="text-gray-400 text-xs mt-1 font-medium">
                Alleppey • Kumarakom • Kerala
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                <li>✓ Houseboat cruises</li>
                <li>✓ Peaceful lagoons</li>
                <li>✓ Village experiences</li>
              </ul>
            </div>


            {/* Beaches & Wildlife */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 min-h-[260px]">
              <div className="text-4xl bg-emerald-50 w-14 h-14 rounded-xl flex items-center justify-center">
                🌴
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-green-600 transition">
                Nature & Beaches
              </h3>

              <p className="text-gray-400 text-xs mt-1 font-medium">
                Goa • Wayanad • Kanyakumari
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                <li>✓ Sandy beaches</li>
                <li>✓ Forest adventures</li>
                <li>✓ Sunset viewpoints</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Exp;