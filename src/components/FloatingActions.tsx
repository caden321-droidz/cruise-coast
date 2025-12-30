import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      <a
        href="#contact"
        className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-3xl hover:from-cyan-700 hover:to-blue-700 transition-all hover:scale-110 active:scale-95 font-bold flex items-center gap-3 group ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        style={{ transition: 'all 0.3s ease-in-out' }}
      >
        <MessageCircle className="h-5 w-5 group-hover:rotate-12 transition-transform" />
        <span className="hidden md:inline">Quick Quote</span>
      </a>
    </>
  );
}
