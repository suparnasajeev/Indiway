import React from 'react';

function Exp() {
  return (
    <section className="bg-[#f4f7fc] py-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        
        {/* Asymmetrical Heading Layout inspired by the reference image */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          
          <div className="max-w-xs shrink-0 mt-4">
            <p className="uppercase tracking-[3px] text-blue-600 font-bold text-xs">
              Popular Categories
            </p>
            <h2 className="heading-font text-4xl font-extrabold mt-3 text-slate-900 leading-tight">
              Journeys Crafted for Every Traveller
            </h2>
            <p className="mt-5 text-slate-500 text-sm leading-relaxed">
              Whether you're seeking spiritual peace, royal heritage, breathtaking mountains, or untouched wilderness, our thoughtfully crafted tours promise unforgettable memories.
            </p>
            
          </div>

          {/* Experience Cards Grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full">

            {/* Spiritual */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="text-4xl bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center">🛕</div>
                <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-blue-600 transition">
                  Spiritual Journeys
                </h3>
                <p className="text-gray-400 text-xs mt-1 font-medium">
                  Varanasi • Ayodhya • Kedarnath
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                  <li>✓ Sacred temples</li>
                  <li>✓ Evening Aarti</li>
                  <li>✓ Cultural experiences</li>
                </ul>
              </div>
            </div>

            {/* Mountains */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="text-4xl bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center">🏔️</div>
                <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-blue-600 transition">
                  Mountain Escapes
                </h3>
                <p className="text-gray-400 text-xs mt-1 font-medium">
                  Kashmir • Ladakh • Kullu
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                  <li>✓ Snow adventures</li>
                  <li>✓ Scenic drives</li>
                  <li>✓ Adventure activities</li>
                </ul>
              </div>
            </div>

            {/* Heritage */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="text-4xl bg-amber-50 w-14 h-14 rounded-xl flex items-center justify-center">🏰</div>
                <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-blue-600 transition">
                  Royal Heritage
                </h3>
                <p className="text-gray-400 text-xs mt-1 font-medium">
                  Jaipur • Agra • Delhi
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                  <li>✓ Historic forts</li>
                  <li>✓ Magnificent palaces</li>
                  <li>✓ Timeless architecture</li>
                </ul>
              </div>
            </div>

            {/* Nature */}
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="text-4xl bg-emerald-50 w-14 h-14 rounded-xl flex items-center justify-center">🌿</div>
                <h3 className="mt-5 text-xl font-bold text-slate-800 group-hover:text-blue-600 transition">
                  Nature & Wildlife
                </h3>
                <p className="text-gray-400 text-xs mt-1 font-medium">
                  Meghalaya • Assam • Sundarbans
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
                  <li>✓ Waterfalls & forests</li>
                  <li>✓ Boat safaris</li>
                  <li>✓ Wildlife encounters</li>
                </ul>
              </div>
            </div>

          </div>
        </div>


      </div>
    </section>
  );
}

export default Exp;