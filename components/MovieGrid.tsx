
import React, { useState } from 'react';
import { Star, Clock, Calendar, Ticket } from 'lucide-react';
import { Movie } from '../types';
import { MOVIES, GENRES } from '../constants';

interface MovieGridProps {
  onSelectMovie: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ onSelectMovie }) => {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const filteredMovies = selectedGenre === 'All' 
    ? MOVIES 
    : MOVIES.filter(m => m.genre.includes(selectedGenre));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {GENRES.map(genre => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
              selectedGenre === genre 
                ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredMovies.map(movie => (
          <div 
            key={movie.id}
            onClick={() => onSelectMovie(movie)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/10 transition-transform duration-500 hover:-translate-y-2 hover:border-red-600/50"
          >
            <div className="aspect-[2/3] overflow-hidden relative">
              <img 
                src={movie.poster} 
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/20">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold">{movie.rating}</span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-lg font-bold group-hover:text-red-500 transition-colors line-clamp-1">{movie.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{movie.genre.join(', ')}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{movie.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{movie.releaseDate}</span>
                </div>
              </div>

              <button className="w-full bg-red-600/10 text-red-500 border border-red-600/30 group-hover:bg-red-600 group-hover:text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
                <Ticket className="w-4 h-4" />
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
