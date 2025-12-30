import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50 border-b border-gray-200">
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between md:justify-center relative">
          <a href="#" className="flex items-center group mx-auto md:mx-0 md:absolute md:left-0">
            <img
              src="/grok_1766016245783-removebg-preview.png"
              alt="Cruise & Coast Travel"
              className="h-24 md:h-28 group-hover:scale-105 transition-transform"
            />
          </a>

          <div className="hidden md:flex items-center gap-12">
            <a href="#destinations" className="text-slate-700 hover:text-cyan-600 transition-colors font-bold uppercase tracking-wider text-xl">
              Destinations
            </a>
            <a href="#services" className="text-slate-700 hover:text-cyan-600 transition-colors font-bold uppercase tracking-wider text-xl">
              Services
            </a>
            <a href="tel:801-885-3148" className="group relative bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-3 rounded-full hover:from-cyan-700 hover:to-blue-700 transition-all font-bold uppercase tracking-wider text-lg flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-cyan-500/30 hover:scale-105 active:scale-95">
              <Phone className="h-4 w-4" />
              Call: 801-885-3148
            </a>
          </div>

          <button
            className="md:hidden text-slate-700 hover:text-cyan-600 transition-colors absolute right-6"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-6 flex flex-col gap-4 bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-lg">
            <a href="#destinations" className="text-slate-700 hover:text-cyan-600 transition-colors font-bold uppercase tracking-wider text-base">
              Destinations
            </a>
            <a href="#services" className="text-slate-700 hover:text-cyan-600 transition-colors font-bold uppercase tracking-wider text-base">
              Services
            </a>
            <a href="tel:801-885-3148" className="group bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-full hover:from-cyan-700 hover:to-blue-700 transition-all font-bold uppercase tracking-wider text-base flex items-center justify-center gap-2 shadow-lg">
              <Phone className="h-4 w-4" />
              Call: 801-885-3148
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
