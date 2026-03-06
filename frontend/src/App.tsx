import React, { useEffect, useState, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Calendar, ChevronDown, X, Plus } from 'lucide-react';

interface Photo {
  id: number;
  path: string;
  filename: string;
  thumbnail_path: string;
  date_taken: string;
}

const App: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const parentRef = useRef<HTMLDivElement>(null);

  // Set up masonry column count based on viewport width
  // A simplistic masonry representation for the virtualizer:
  const columnCount = 5;

  useEffect(() => {
    // In a real application, we would handle pagination (Lazy Loading max 50 items)
    fetch('/api/photos?skip=0&limit=50')
      .then(res => res.json())
      .then(data => {
        // Mock data to visualize if backend is empty
        if (data.length === 0) {
            const mockPhotos = Array.from({ length: 50 }).map((_, i) => ({
              id: i,
              path: `/path/to/mock_${i}.jpg`,
              filename: `mock_${i}.jpg`,
              thumbnail_path: `https://picsum.photos/seed/${i}/400/400`,
              date_taken: new Date().toISOString()
            }));
            setPhotos(mockPhotos);
        } else {
            setPhotos(data);
        }
      })
      .catch(err => console.error("Error fetching photos:", err));
  }, []);

  // Use simple virtual grid
  const rowCount = Math.ceil(photos.length / columnCount);

  const virtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200, // estimated row height
    overscan: 5,
  });

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased overflow-hidden">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main ref={parentRef} className="flex-1 overflow-y-auto custom-scrollbar relative">

          <div className="sticky top-0 z-10 p-6 flex items-center gap-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md overflow-x-auto no-scrollbar">
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-primary/50 transition-colors shrink-0">
              Favorites <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-primary/50 transition-colors shrink-0">
              RAW <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-primary/50 transition-colors shrink-0">
              Edited <ChevronDown size={14} />
            </button>
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700"></div>
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-primary/50 transition-colors shrink-0">
              Landscape <X size={14} />
            </button>
          </div>

          <div className="px-6 pb-20 relative">
            <div className="absolute left-10 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 z-0"></div>

            <div className="relative z-10 mb-12 mt-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white ring-4 ring-background-light dark:ring-background-dark">
                  <Calendar size={20} />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xl font-bold">Today</h3>
                  <p className="text-xs text-slate-500 font-medium">Auto-generated timeline</p>
                </div>
              </div>

              <div
                className="ml-14 relative"
                style={{ height: `${virtualizer.getTotalSize()}px` }}
              >
                {virtualizer.getVirtualItems().map((virtualRow) => {
                  // Get items for this row
                  const startIndex = virtualRow.index * columnCount;
                  const rowItems = photos.slice(startIndex, startIndex + columnCount);

                  return (
                    <div
                      key={virtualRow.key}
                      className="absolute top-0 left-0 w-full flex gap-3"
                      style={{
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                    >
                      {rowItems.map((photo) => (
                        <div key={photo.id} className="w-1/5 pb-3">
                          <div className="aspect-square rounded-xl overflow-hidden group cursor-pointer relative shadow-sm border border-slate-200 dark:border-slate-800">
                            <img
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 bg-slate-200 dark:bg-slate-800"
                              src={photo.thumbnail_path}
                              alt={photo.filename}
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                              <span className="text-[10px] text-white font-medium truncate">{photo.filename}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="fixed bottom-6 right-6 z-30">
            <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 hover:scale-110 transition-transform active:scale-95">
              <Plus size={28} />
            </button>
          </div>

        </main>
      </div>
    </div>
  );
};

export default App;
