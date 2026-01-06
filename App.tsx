
import React, { useState } from 'react';
import Header from './components/Header';
import MovieGrid from './components/MovieGrid';
import AIAssistant from './components/AIAssistant';
import BookingFlow from './components/BookingFlow';
import { Movie } from './types';
// Consolidate and include Sparkles and other icons used in the component
import { Flame, Star, Zap, Play, Film, Ticket, MapPin, User, Armchair, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  return (
    <div className="min-h-screen pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-16">
        
        {/* Hero Section */}
        <section className="relative rounded-[2.5rem] overflow-hidden aspect-[21/9] min-h-[400px]">
          <img 
            src="https://picsum.photos/id/11/1600/900" 
            className="absolute inset-0 w-full h-full object-cover" 
            alt="Hero Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16 space-y-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-[10px] font-bold px-3 py-1 rounded uppercase tracking-widest">Premiere</span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold text-white">4.9/5 Rating</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif leading-tight">
              Galactic Vanguard: <br />
              <span className="text-red-600">The Final Frontier</span>
            </h1>
            
            <p className="text-gray-300 text-lg line-clamp-2 md:line-clamp-none">
              Witness the cinematic event of the decade. A breathtaking journey across the stars that will redefine humanity's place in the universe.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all transform hover:scale-105">
                <Play className="w-5 h-5 fill-current" />
                Watch Trailer
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-2xl font-bold transition-all">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* AI Discovery */}
        <AIAssistant />

        {/* Filter Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-600/10 p-2.5 rounded-xl border border-red-600/20">
                <Flame className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Now Showing</h2>
                <p className="text-xs text-gray-500">Discover trending blockbusters in your area</p>
              </div>
            </div>
            <button className="text-sm font-bold text-red-500 hover:text-red-400 flex items-center gap-1 transition-colors">
              View All <Zap className="w-4 h-4 fill-current" />
            </button>
          </div>

          <MovieGrid onSelectMovie={setSelectedMovie} />
        </section>

        {/* Why CineQuest section */}
        <section className="py-12 border-y border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto border border-white/10">
              <Ticket className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">Fast Booking</h3>
            <p className="text-gray-500 text-sm">Secure your seats in under 30 seconds with our optimized checkout.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto border border-white/10">
              <Sparkles className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">AI Discovery</h3>
            <p className="text-gray-500 text-sm">Can't decide? Let our Gemini-powered AI suggest the perfect movie.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto border border-white/10">
              <Armchair className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">VIP Experience</h3>
            <p className="text-gray-500 text-sm">Exclusive access to premium recliners and gourmet snack menus.</p>
          </div>
        </section>
      </main>

      {/* Booking Overlay */}
      {selectedMovie && (
        <BookingFlow 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}

      {/* Persistent Mobile Footer */}
      <footer className="fixed bottom-0 inset-x-0 bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 md:hidden z-40">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-red-500">
            <Film className="w-6 h-6" />
            <span className="text-[10px] font-bold">Movies</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <MapPin className="w-6 h-6" />
            <span className="text-[10px] font-bold">Theaters</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <Ticket className="w-6 h-6" />
            <span className="text-[10px] font-bold">Tickets</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
