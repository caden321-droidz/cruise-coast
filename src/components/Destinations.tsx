import { Ship, Palmtree, Hotel, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const vacationPackages = [
  {
    name: 'Family Cruises',
    icon: Ship,
    image: 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/2700/1062/75/vision-dam/digital/parks-platform/parks-global-assets/disney-cruise-line/castaway-cay/0914ZO_1263AS_xak-5x2.jpg?2023-03-15T17:14:52+00:00',
    description: 'Sail away to paradise with world-class amenities, entertainment, and ports of call',
    features: ['Multiple destinations', 'All meals included', 'Onboard entertainment', 'Ocean views'],
    highlight: 'Most Popular',
  },
  {
    name: 'Luxury Cruises',
    icon: Ship,
    image: 'https://www.cruisemummy.co.uk/wp-content/uploads/Windstar-cruise-ships-1.jpg',
    description: 'Discover the ultimate in luxury cruise experiences with intimate ships and unparalleled service',
    features: ['Intimate vessels', 'Personalized service', 'Gourmet cuisine', 'Exclusive destinations'],
    highlight: 'Sail in Style',
  },
  {
    name: 'River Cruises',
    icon: Ship,
    image: 'https://hips.hearstapps.com/hmg-prod/images/scenic-veranda-luxury-cruise-lines-6549956b1b714.jpg?crop=1.00xw:0.771xh;0,0.0764xh&resize=1200:*',
    description: 'Experience intimate luxury journeys through scenic waterways and historic towns',
    features: ['Scenic routes', 'Cultural excursions', 'Intimate vessels', 'Gourmet dining'],
    highlight: 'Premium Experience',
  },
  {
    name: 'All-Inclusive Resorts',
    icon: Palmtree,
    image: 'https://wallpapercave.com/wp/kmZjmQU.jpg',
    description: 'Indulge in unlimited food, drinks, and activities at stunning beachfront resorts',
    features: ['Unlimited dining', 'Premium beverages', 'Water sports', 'Spa access'],
    highlight: 'Best Value',
  },
  {
    name: 'Resort Getaways',
    icon: Hotel,
    image: 'https://wallpaperaccess.com/full/3434639.jpg',
    description: 'Escape to luxurious resort destinations with personalized service and amenities',
    features: ['Private beaches', 'Fine dining', 'Concierge service', 'Premium rooms'],
    highlight: 'Ultimate Luxury',
  },
];

export default function Destinations() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % vacationPackages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + vacationPackages.length) % vacationPackages.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentPackage = vacationPackages[currentIndex];
  const IconComponent = currentPackage.icon;

  return (
    <section id="destinations" className="py-32 bg-gradient-to-b from-white via-slate-50 to-cyan-50/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-4 leading-tight">
            Unforgettable Adventures Await
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover the perfect vacation package tailored to your dream getaway
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96 md:h-auto overflow-hidden">
                <img
                  src={currentPackage.image}
                  alt={currentPackage.name}
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>

                <div className="absolute top-6 left-6 bg-gradient-to-r from-yellow-400 to-yellow-500 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <span className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    {currentPackage.highlight}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>

              <div className="p-10 md:p-12 flex flex-col justify-center">
                <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                  {currentPackage.name}
                </h3>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {currentPackage.description}
                </p>

                <div className="space-y-3 mb-10">
                  {currentPackage.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600"></div>
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <a href="#contact" className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center">
                  Explore {currentPackage.name}
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 bg-white hover:bg-slate-50 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 active:scale-95 z-10"
            aria-label="Previous package"
          >
            <ChevronLeft className="h-6 w-6 text-slate-900" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 bg-white hover:bg-slate-50 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 active:scale-95 z-10"
            aria-label="Next package"
          >
            <ChevronRight className="h-6 w-6 text-slate-900" />
          </button>

          <div className="flex justify-center gap-3 mt-8">
            {vacationPackages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-3 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'w-12 bg-gradient-to-r from-cyan-600 to-blue-600'
                    : 'w-3 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to package ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
