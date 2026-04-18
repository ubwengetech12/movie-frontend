import { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MovieRow } from './components/MovieRow';
import { MovieCard } from './components/MovieCard';
import { GenreFilter } from './components/GenreFilter';
import { movieService, MOCK_MOVIES } from './services/movieService';
import { Genre, Movie } from './types';
import { ScrollText, Tv, Film, Star, TrendingUp, Clock, Grid, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

export default function App() {
  const [activeGenre, setActiveGenre] = useState<Genre | undefined>(undefined);
  
  const featuredMovies = useMemo(() => movieService.getPopular().slice(0, 5), []);
  const newReleases = useMemo(() => movieService.getNewReleases(), []);
  const popularMovies = useMemo(() => movieService.getPopular(), []);
  const agasobanuyeMovies = useMemo(() => MOCK_MOVIES.filter(m => m.isTranslated), []);
  
  const filteredMovies = useMemo(() => {
    if (!activeGenre) return [];
    return movieService.getByGenre(activeGenre);
  }, [activeGenre]);

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#e50914]/30 selection:text-white pb-20 overflow-x-hidden bg-[#08090a]">
      <Navbar />

      <main>
        <Hero movies={featuredMovies} />

        <section id="content" className="relative -mt-20 md:-mt-32 z-20 pb-20">
          <GenreFilter activeGenre={activeGenre} onGenreSelect={setActiveGenre} />

          <AnimatePresence mode="wait">
            {!activeGenre ? (
              <motion.div
                key="default-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <MovieRow 
                  title="New Releases" 
                  movies={newReleases} 
                />
                
                <MovieRow 
                  title="Agasobanuye" 
                  movies={agasobanuyeMovies} 
                  className="bg-[#121417]/50 py-12 border-y border-white/5"
                />

                <MovieRow 
                  title="Now trending" 
                  movies={popularMovies} 
                />

                {/* Categories Grid (Minimalist design entry) */}
                <div className="px-4 md:px-10 mb-20">
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { label: 'Top Rated', icon: Star, color: 'text-[#f59e0b]', count: '540+' },
                        { label: 'Trending', icon: TrendingUp, color: 'text-[#e50914]', count: '120+' },
                        { label: 'TV Shows', icon: Tv, color: 'text-blue-500', count: '89+' },
                        { label: 'Coming Soon', icon: Clock, color: 'text-purple-500', count: '15+' },
                      ].map((cat, i) => (
                        <motion.div 
                          key={i}
                          whileHover={{ y: -5 }}
                          className="bg-[#121417] border border-white/5 p-8 rounded-xl flex flex-col items-center justify-center gap-4 group cursor-pointer hover:bg-[#1e2126] transition-all"
                        >
                          <div className={cn("p-4 bg-black/40 rounded-xl group-hover:scale-110 transition-transform shadow-xl", cat.color)}>
                            <cat.icon className="w-8 h-8" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-[18px] font-bold tracking-tight uppercase">{cat.label}</h3>
                            <p className="text-[12px] font-semibold uppercase text-[#9ca3af] mt-1">{cat.count} Items</p>
                          </div>
                        </motion.div>
                      ))}
                   </div>
                </div>

                <MovieRow 
                  title="Explosive Action" 
                  movies={movieService.getByGenre('Action')} 
                />
              </motion.div>
            ) : (
              <motion.div
                key="genre-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="px-4 md:px-12"
              >
                <div className="flex items-center gap-4 mb-10">
                  <Film className="w-8 h-8 text-[#e50914]" />
                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter uppercase">
                    {activeGenre} <span className="text-[#e50914]">Movies</span>
                  </h2>
                </div>
                
                {filteredMovies.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
                    {filteredMovies.map((movie) => (
                      <div key={movie.id}>
                        <MovieCard movie={movie} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-40 bg-white/5 rounded-3xl border border-dashed border-white/20">
                     <ScrollText className="w-16 h-16 text-white/20 mb-4" />
                     <p className="text-xl font-bold tracking-tight uppercase opacity-40">No movies found in this genre</p>
                     <button 
                        onClick={() => setActiveGenre(undefined)}
                        className="mt-6 px-8 py-3 bg-[#e50914] rounded-[6px] font-bold uppercase text-[12px] hover:bg-[#b20710] transition-all"
                      >
                        Back to Home
                      </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="bg-[#08090a] border-t border-white/5 pt-20 pb-10 px-4 md:px-12 relative z-10 font-sans">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-tighter uppercase text-[#e50914]">
                MOVIE<span className="text-white">TIME</span>
              </span>
            </div>
            <p className="text-[14px] font-medium text-[#9ca3af] leading-relaxed">
              Experience the best of Rwandan translations (Agasobanuye) and international blockbusters. Movie Time brings the theater experience right to your pocket.
            </p>
            <div className="flex items-center gap-4">
               <a href="#" className="p-3 bg-[#121417] rounded-full hover:bg-[#e50914] transition-all hover:scale-110"><Facebook className="w-4 h-4 text-[#9ca3af] hover:text-white" /></a>
               <a href="#" className="p-3 bg-[#121417] rounded-full hover:bg-[#1da1f2] transition-all hover:scale-110"><Twitter className="w-4 h-4 text-[#9ca3af] hover:text-white" /></a>
               <a href="#" className="p-3 bg-[#121417] rounded-full hover:bg-[#e1306c] transition-all hover:scale-110"><Instagram className="w-4 h-4 text-[#9ca3af] hover:text-white" /></a>
               <a href="#" className="p-3 bg-[#121417] rounded-full hover:bg-[#ff0000] transition-all hover:scale-110"><Youtube className="w-4 h-4 text-[#9ca3af] hover:text-white" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider mb-8 border-b border-[#e50914] inline-block pb-1">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-[13px] font-medium text-[#9ca3af]">
              <li className="hover:text-white transition-colors"><a href="#">New Releases</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Popular Movies</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Series & Shows</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Agasobanuye Zone</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-[14px] font-bold uppercase tracking-wider mb-8 border-b border-[#e50914] inline-block pb-1">Account</h4>
            <ul className="flex flex-col gap-4 text-[13px] font-medium text-[#9ca3af]">
              <li className="hover:text-white transition-colors"><a href="#">My Profile</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Subscription</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Watch History</a></li>
              <li className="hover:text-white transition-colors"><a href="#">Help Center</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[14px] font-bold uppercase tracking-wider mb-2 border-b border-[#e50914] inline-block pb-1 self-start">Newsletter</h4>
            <p className="text-[13px] text-[#9ca3af]">Stay updated with movies translated by Sobac, Yanga & Rambo.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS"
                className="bg-[#121417] border border-white/5 rounded-lg px-4 py-2 text-[13px] text-white placeholder:text-[#9ca3af]/50 focus:outline-none focus:border-[#e50914] w-full"
              />
              <button className="bg-[#e50914] px-4 py-2 rounded-lg hover:bg-[#b20710] transition-all active:scale-95">
                <Grid className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-white/5">
           <p className="text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">© 2024 MOVIE TIME. ALL RIGHTS RESERVED.</p>
           <div className="flex gap-8 text-[11px] font-medium text-[#9ca3af] uppercase tracking-wider">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
           </div>
        </div>
      </footer>
    </div>
  );
}

