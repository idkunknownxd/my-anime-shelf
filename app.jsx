import React, { useState, useEffect } from 'react';
import { DndContext, DragOverlay, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { animeList } from './data/animeList';
import { loadAnimeData, saveAnimeData, loadSettings, saveSettings } from './LocalStorageService';
import Board from './components/Board';
import TopBar from './components/TopBar';
import AnimeCard from './components/AnimeCard';
import Toast from './components/Toast';

function App() {
  const [state, setState] = useState(() => {
    const saved = loadAnimeData();
    // If no saved data, initialize with the anime list
    if (saved.animes.length === 0) {
      return {
        ...saved,
        animes: [...animeList],
      };
    }
    return saved;
  });

  const [settings, setSettings] = useState(loadSettings);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [activeId, setActiveId] = useState(null);
  const [toast, setToast] = useState(null);
  const [undoStack, setUndoStack] = useState([]);

  // Set up drag sensors with keyboard support
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveAnimeData(state);
  }, [state]);

  // Save settings whenever they change
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Show toast for 5 seconds with undo option
  const showToast = (message, canUndo = false, undoAction = null) => {
    setToast({ message, canUndo, undoAction });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  // Handle drag start
  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const animeId = active.id;
    const sourceContainer = active.data.current?.sortable?.containerId || findContainer(animeId);
    const targetContainer = over.id;

    if (sourceContainer === targetContainer) return;

    moveAnime(animeId, sourceContainer, targetContainer);
  };

  // Find which container an anime is in
  const findContainer = (animeId) => {
    if (state.animes.find(anime => anime.id === animeId)) return 'animes';
    if (state.watchlist.find(anime => anime.id === animeId)) return 'watchlist';
    if (state.watched.find(anime => anime.id === animeId)) return 'watched';
    return null;
  };

  // Move anime between containers
  const moveAnime = (animeId, sourceContainer, targetContainer) => {
    // Save current state for undo
    const previousState = { ...state };
    setUndoStack(prev => [...prev.slice(-9), previousState]); // Keep last 10 states

    setState(prevState => {
      const newState = { ...prevState };
      
      // Find the anime object
      let anime = null;
      if (sourceContainer === 'animes') {
        anime = newState.animes.find(a => a.id === animeId);
        newState.animes = newState.animes.filter(a => a.id !== animeId);
      } else if (sourceContainer === 'watchlist') {
        anime = newState.watchlist.find(a => a.id === animeId);
        newState.watchlist = newState.watchlist.filter(a => a.id !== animeId);
      } else if (sourceContainer === 'watched') {
        anime = newState.watched.find(a => a.id === animeId);
        newState.watched = newState.watched.filter(a => a.id !== animeId);
      }

      // Add to target container (prevent duplicates)
      if (anime) {
        if (targetContainer === 'animes' && !newState.animes.find(a => a.id === animeId)) {
          newState.animes.push(anime);
        } else if (targetContainer === 'watchlist' && !newState.watchlist.find(a => a.id === animeId)) {
          newState.watchlist.push(anime);
        } else if (targetContainer === 'watched' && !newState.watched.find(a => a.id === animeId)) {
          newState.watched.push(anime);
        }
      }

      return newState;
    });

    // Show toast with undo option
    const targetName = targetContainer === 'watchlist' ? 'Watchlist' : 
                      targetContainer === 'watched' ? 'Watched' : 'Available Anime';
    
    showToast(`Moved to ${targetName}`, true, () => {
      setState(previousState);
      setUndoStack(prev => prev.slice(0, -1));
    });

    // Show confetti animation for watched items
    if (targetContainer === 'watched') {
      // Trigger confetti animation (handled by the component)
      const animeElement = document.querySelector(`[data-anime-id="${animeId}"]`);
      if (animeElement) {
        animeElement.classList.add('animate-confetti');
        setTimeout(() => {
          animeElement.classList.remove('animate-confetti');
        }, 800);
      }
    }
  };

  // Quick move function for button clicks
  const quickMove = (animeId, targetContainer) => {
    const sourceContainer = findContainer(animeId);
    if (sourceContainer && sourceContainer !== targetContainer) {
      moveAnime(animeId, sourceContainer, targetContainer);
    }
  };

  // Reset all data
  const resetData = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setState({
        version: '1.0.0',
        animes: [...animeList],
        watchlist: [],
        watched: [],
        lastUpdated: new Date().toISOString(),
      });
      showToast('Data reset to initial state');
    }
  };

  // Update settings
  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Get the active anime being dragged
  const activeAnime = activeId ? 
    [...state.animes, ...state.watchlist, ...state.watched].find(anime => anime.id === activeId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background Video */}
      <AnimatePresence>
        {settings.backgroundVideoEnabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[-2]"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="video-background"
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23667eea'/%3E%3Cstop offset='100%25' style='stop-color:%23764ba2'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23bg)'/%3E%3C/svg%3E"
            >
              <source 
                src="https://cdn.pixabay.com/video/2021/08/25/87562-591142295_large.mp4" 
                type="video/mp4" 
              />
              {/* Fallback gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
            </video>
            <div className="video-overlay" />
          </motion.div>
        )}
      </AnimatePresence>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        accessibility={{
          announcements: {
            onDragStart: ({ active }) => `Picked up ${active.data.current?.title || active.id}`,
            onDragOver: ({ active, over }) => 
              over ? `Moved ${active.data.current?.title || active.id} over ${over.id}` : '',
            onDragEnd: ({ active, over }) =>
              over ? `Dropped ${active.data.current?.title || active.id} in ${over.id}` : 
              `Dropped ${active.data.current?.title || active.id}`,
          },
        }}
      >
        <div className="relative z-10">
          <TopBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={resetData}
            state={state}
            settings={settings}
            onSettingsChange={updateSettings}
          />

          <Board
            state={state}
            searchTerm={searchTerm}
            sortBy={sortBy}
            onQuickMove={quickMove}
            compactMode={settings.compactMode}
          />
        </div>

        <DragOverlay>
          {activeAnime && (
            <AnimeCard
              anime={activeAnime}
              isDragOverlay
              compactMode={settings.compactMode}
            />
          )}
        </DragOverlay>
      </DndContext>

      {/* Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            canUndo={toast.canUndo}
            onUndo={toast.undoAction}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;