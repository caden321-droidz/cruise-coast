import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-12 md:py-20 border-t border-cyan-400/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 mb-8 md:mb-16">
          <div className="text-center md:text-left">
            <div className="mb-4 md:mb-6">
              <img
                src="/grok_1766016245783-removebg-preview.png"
                alt="Cruise & Coast Travel"
                className="h-12 md:h-16 mx-auto md:mx-0"
              />
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 md:mb-8 text-sm">
              Creating unforgettable memories.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center hover:from-cyan-600 hover:to-blue-600 transition-all border border-cyan-400/30 hover:border-cyan-400/80 group">
                <Facebook className="h-4 w-4 md:h-5 md:w-5 text-cyan-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center hover:from-cyan-600 hover:to-blue-600 transition-all border border-cyan-400/30 hover:border-cyan-400/80 group">
                <Instagram className="h-4 w-4 md:h-5 md:w-5 text-cyan-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center hover:from-cyan-600 hover:to-blue-600 transition-all border border-cyan-400/30 hover:border-cyan-400/80 group">
                <Twitter className="h-4 w-4 md:h-5 md:w-5 text-cyan-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center hover:from-cyan-600 hover:to-blue-600 transition-all border border-cyan-400/30 hover:border-cyan-400/80 group">
                <Mail className="h-4 w-4 md:h-5 md:w-5 text-cyan-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <h4 className="font-black text-lg mb-6 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#destinations" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Destinations</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Services</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Contact</a></li>
            </ul>
          </div>

          <div className="hidden md:block">
            <h4 className="font-black text-lg mb-6 uppercase tracking-wider">Cruises</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Luxury Cruises</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Flight Booking</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Hotels</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Custom Itineraries</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-base md:text-lg mb-4 md:mb-6 uppercase tracking-wider">Newsletter</h4>
            <p className="text-slate-400 mb-4 md:mb-6 text-sm">Get exclusive deals delivered to your inbox</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-xl focus:border-cyan-400 focus:outline-none text-white placeholder-slate-500 font-medium text-sm"
              />
              <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all font-bold">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-slate-500 text-xs md:text-sm font-medium text-center md:text-left">
            © 2025 Cruise & Coast Travel. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm">
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Terms</a>
            <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
