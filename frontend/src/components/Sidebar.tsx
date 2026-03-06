import React from 'react';
import { FolderOpen, Users, Calendar, LayoutGrid, LayoutTemplate, Key, Tag, MapPin, UploadCloud } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar-glass w-64 shrink-0 flex flex-col border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-10">
      <div className="flex flex-col flex-1 gap-6 p-4 overflow-y-auto custom-scrollbar">
        <div className="flex flex-col gap-1">
          <div className="px-3 mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Library</span>
            <span className="text-xs font-medium text-primary">0</span>
          </div>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl bg-primary/10 text-primary font-medium group transition-all">
            <FolderOpen size={18} className="transition-transform group-hover:scale-110" />
            <span className="text-sm">Folders</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Users size={18} />
            <span className="text-sm">People</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Calendar size={18} />
            <span className="text-sm">Calendar</span>
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <div className="px-3 mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Filters</span>
          </div>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <LayoutGrid size={18} />
            <span className="text-sm">Category</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <LayoutTemplate size={18} />
            <span className="text-sm">Album</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Key size={18} />
            <span className="text-sm">Keyword</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Tag size={18} />
            <span className="text-sm">Tag</span>
          </button>

          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <MapPin size={18} />
            <span className="text-sm">Map</span>
          </button>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
            <UploadCloud size={18} />
            <span>Import Photos</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
