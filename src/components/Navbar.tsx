import { Search, Popcorn, Menu, User } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-10 h-[72px] flex items-center justify-between",
      isScrolled ? "bg-[#08090a]/95 backdrop-blur-md border-b border-white/5 shadow-2xl" : "surface-gradient"
    )}>
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
           <span className="text-2xl font-extrabold tracking-tighter text-[#e50914] uppercase">
             MOVIE<span className="text-white">TIME</span>
           </span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-[14px] font-semibold text-[#9ca3af]">
          <a href="#" className="hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#e50914] after:scale-x-100 group">Home</a>
          <a href="#" className="hover:text-white transition-colors py-1">Movies</a>
          <a href="#" className="hover:text-white transition-colors py-1">Series</a>
          <a href="#" className="hover:text-white transition-colors py-1">New releases</a>
          <a href="#" className="hover:text-white transition-colors py-1">Popular</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-white/10 border border-white/5 rounded-full px-4 py-1.5 focus-within:ring-1 ring-[#e50914]/50 transition-all">
          <Search className="w-4 h-4 text-[#9ca3af] mr-2" />
          <input 
            type="text" 
            placeholder="Titles, actors, genres..." 
            className="bg-transparent text-[13px] border-none focus:outline-none focus:ring-0 text-[#9ca3af] w-48 font-medium" 
          />
        </div>
        
        <button className="md:hidden p-2 text-[#9ca3af] hover:text-white transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-3 ml-2">
            <div className="w-8 h-8 rounded-full bg-[#1e2126] border border-white/10 flex items-center justify-center cursor-pointer hover:bg-[#2a2e35] transition-colors overflow-hidden">
               <User className="w-4 h-4 text-[#9ca3af]" />
            </div>
        </div>
      </div>
    </nav>
  );
}
