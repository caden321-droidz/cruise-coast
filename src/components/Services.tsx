const services = [
  {
    title: 'Luxury Cruises',
    description: 'Premium cruise experiences with world-class amenities and unforgettable itineraries.',
  },
  {
    title: 'Flight Booking',
    description: 'Seamless flight arrangements with competitive rates and flexible options.',
  },
  {
    title: 'Hotel Reservations',
    description: 'Hand-selected accommodations from boutique hotels to luxury resorts.',
  },
  {
    title: 'Custom Itineraries',
    description: 'Personalized travel plans tailored to your preferences and interests.',
  },
  {
    title: 'Travel Insurance',
    description: 'Comprehensive coverage for peace of mind throughout your journey.',
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock assistance to ensure your trip goes smoothly.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Everything for Your Adventure
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Complete travel solutions designed to turn your dreams into reality
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <ul className="space-y-6 mb-12 list-disc list-inside">
            {services.map((service, index) => (
              <li
                key={index}
                className="text-white"
              >
                <span className="text-2xl font-bold text-cyan-400">{service.title}</span>
                <span className="text-lg text-slate-300"> - {service.description}</span>
              </li>
            ))}
          </ul>

          <div className="text-center">
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-12 py-4 rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
