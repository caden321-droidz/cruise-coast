import { X, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white py-3 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
          <Clock className="h-5 w-5 animate-pulse" />
          <span className="font-black text-base md:text-lg">
            LIMITED TIME OFFER: Save up to 40% on Caribbean Cruises!
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="text-xs font-bold uppercase tracking-wide">Ends in:</span>
            <div className="flex items-center gap-1.5">
              <div className="text-center">
                <div className="text-lg font-black leading-none">{timeLeft.days}</div>
                <div className="text-[10px] font-medium opacity-80">DAYS</div>
              </div>
              <span className="font-black">:</span>
              <div className="text-center">
                <div className="text-lg font-black leading-none">{timeLeft.hours}</div>
                <div className="text-[10px] font-medium opacity-80">HRS</div>
              </div>
              <span className="font-black">:</span>
              <div className="text-center">
                <div className="text-lg font-black leading-none">{timeLeft.minutes}</div>
                <div className="text-[10px] font-medium opacity-80">MIN</div>
              </div>
              <span className="font-black">:</span>
              <div className="text-center">
                <div className="text-lg font-black leading-none">{timeLeft.seconds}</div>
                <div className="text-[10px] font-medium opacity-80">SEC</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="hover:bg-white/20 rounded-full p-1.5 transition-colors ml-2"
            aria-label="Close banner"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
