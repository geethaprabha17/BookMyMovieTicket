
import React from 'react';
import { Film, User, Search, MapPin } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-500 transition-colors">
            <Film className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white uppercase italic">
            CineQuest
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-400">
          <a href="#/" className="hover:text-white transition-colors">Movies</a>
          <a href="#/cinemas" className="hover:text-white transition-colors">Cinemas</a>
          <a href="#/offers" className="hover:text-white transition-colors">Offers</a>
          <a href="#/about" className="hover:text-white transition-colors">About</a>
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 border border-white/10 px-3 py-1.5 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            <span>Los Angeles</span>
          </div>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm font-medium transition-all">
            <User className="w-4 h-4" />
            <span>Login</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
