import { Play, Info, Star, Bookmark } from 'lucide-react';
import { Movie } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface MovieCardProps {
  movie: Movie;
  onSelect?: (movie: Movie) => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className="relative group min-w-[160px] md:min-w-[200px] aspect-[2/3] rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ring-0 ring-[#e50914]/50 hover:ring-2 cursor-pointer bg-[#1e2126] border border-white/5"
      onClick={() => onSelect?.(movie)}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="flex items-center gap-1 text-[#f59e0b] text-[11px] font-bold">
            <Star className="w-3 h-3 fill-current" />
            <span>{movie.ratingAverage}</span>
          </div>
          <span className="text-[10px] font-medium text-[#9ca3af]">
            {movie.year}
          </span>
        </div>
        
        <h3 className="text-[13px] font-bold leading-tight mb-3 line-clamp-2">
          {movie.title}
        </h3>
        
        <div className="flex items-center gap-2">
          <button className="flex-1 bg-[#e50914] hover:bg-[#b20710] text-white py-1.5 rounded-[4px] text-[11px] font-bold uppercase transition-all flex items-center justify-center gap-1.5">
            <Play className="w-2.5 h-2.5 fill-current" />
            Watch
          </button>
        </div>
      </div>

      {/* Static Labels */}
      <div className="absolute top-2 left-2 flex flex-col gap-1.5">
        {movie.isTranslated && (
          <div className="bg-[#f59e0b] text-black px-1.5 py-0.5 rounded-[3px] text-[9px] font-bold uppercase tracking-wider shadow-lg">
            AGASOBANUYE
          </div>
        )}
        {movie.isNew && (
          <div className="bg-[#e50914] text-white px-1.5 py-0.5 rounded-[3px] text-[9px] font-bold uppercase tracking-wider shadow-lg">
            NEW
          </div>
        )}
      </div>
    </motion.div>
  );
}
