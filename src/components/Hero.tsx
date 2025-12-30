export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      <div className="absolute inset-0 z-0 bg-slate-900">
        <img
          src="/starofseas.jpg"
          alt="Luxury cruise ship"
          className="w-full h-full object-contain object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-900/35 to-cyan-900/40"></div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-20"></div>

      <div className="relative z-10 container mx-auto px-6 text-center -mt-12 md:-mt-20">
        <div className="text-4xl md:text-6xl lg:text-8xl font-black text-white mb-6 md:mb-16 tracking-tight drop-shadow-2xl uppercase">
          Cruise & Coast Travel
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight drop-shadow-xl">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Create Memories
          </span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            That Last a Lifetime
          </span>
        </h1>

        <p className="text-base md:text-xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
          Experience world-class cruises and coastal getaways designed to create stories you'll treasure forever
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="group bg-white/15 backdrop-blur-md text-white px-10 py-5 rounded-full hover:bg-white/25 transition-all font-bold text-lg border-2 border-white/40 hover:border-white/60 hover:scale-110 active:scale-95"
          >
            Book Your Escape
          </a>
        </div>
      </div>

    </section>
  );
}
