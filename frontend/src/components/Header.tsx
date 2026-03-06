import React from 'react';
import { Image, Search, Grid, Settings } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-md z-20">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <Image size={20} />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">LensFlow</h1>
        </div>
        <div className="relative w-64 lg:w-96">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search size={18} />
          </div>
          <input
            className="block w-full rounded-xl border-none bg-slate-100 dark:bg-slate-800/50 py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-500"
            placeholder="Search library, people, tags..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <nav className="hidden md:flex items-center gap-1">
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-primary bg-primary/10">Gallery</button>
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Shared</button>
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Albums</button>
        </nav>
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <Grid size={20} />
          </button>
          <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden ml-2 border border-slate-300 dark:border-slate-700">
             <div className="h-full w-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">US</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
