import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { GripVertical, Plus, Clock, Check, Eye } from 'lucide-react';

const AnimeCard = ({ 
  anime, 
  onQuickMove, 
  compactMode = false, 
  columnId,
  isDragOverlay = false 
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: anime.id,
    data: {
      title: anime.title,
      sortable: {
        containerId: columnId,
      },
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Generate placeholder image with anime title initial
  const getPlaceholderImage = () => {
    const initial = anime.title.charAt(0).toUpperCase();
    const colors = [
      'from-purple-400 to-pink-400',
      'from-blue-400 to-cyan-400',
      'from-green-400 to-blue-400',
      'from-yellow-400 to-orange-400',
      'from-red-400 to-pink-400',
      'from-indigo-400 to-purple-400',
    ];
    const colorIndex = anime.title.charCodeAt(0) % colors.length;
    
    return (
      <div className={`w-full h-full bg-gradient-to-br ${colors[colorIndex]} flex items-center justify-center text-white text-2xl font-bold`}>
        {initial}
      </div>
    );
  };

  const getQuickMoveButtons = () => {
    const buttons = [];
    
    if (columnId !== 'watchlist') {
      buttons.push({
        icon: Clock,
        label: 'Add to Watchlist',
        onClick: () => onQuickMove(anime.id, 'watchlist'),
        color: 'bg-yellow-500/80 hover:bg-yellow-500',
      });
    }
    
    if (columnId !== 'watched') {
      buttons.push({
        icon: Check,
        label: 'Mark as Watched',
        onClick: () => onQuickMove(anime.id, 'watched'),
        color: 'bg-green-500/80 hover:bg-green-500',
      });
    }
    
    if (columnId !== 'animes') {
      buttons.push({
        icon: Eye,
        label: 'Move to Available',
        onClick: () => onQuickMove(anime.id, 'animes'),
        color: 'bg-blue-500/80 hover:bg-blue-500',
      });
    }

    return buttons;
  };

  const quickMoveButtons = getQuickMoveButtons();

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      data-anime-id={anime.id}
      className={`group relative bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden transition-all duration-200 hover:shadow-xl hover:shadow-black/20 hover:bg-white/15
        ${isDragging ? 'opacity-50 rotate-3 scale-105' : ''}
        ${isDragOverlay ? 'rotate-3 scale-105 shadow-2xl' : ''}
        ${compactMode ? 'h-20' : 'h-32'}
      `}
      whileHover={{ y: -2 }}
      layout
    >
      <div className="flex h-full">
        {/* Drag Handle */}
        <div 
          {...attributes}
          {...listeners}
          className="flex items-center justify-center w-8 bg-white/5 cursor-grab active:cursor-grabbing drag-handle border-r border-white/10"
          aria-label={`Drag ${anime.title}`}
        >
          <GripVertical size={16} className="text-white/60" />
        </div>

        {/* Image */}
        <div className={`relative ${compactMode ? 'w-16' : 'w-24'} flex-shrink-0`}>
          {!imageError && anime.image ? (
            <>
              <img
                src={anime.image}
                alt={`${anime.title} poster`}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                loading="lazy"
              />
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-600 to-gray-700" />
              )}
            </>
          ) : (
            getPlaceholderImage()
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-3 min-w-0 flex flex-col justify-between">
          <div>
            <h3 className={`font-semibold text-white truncate ${compactMode ? 'text-sm' : 'text-base'}`}>
              {anime.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {anime.year && (
                <span className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded">
                  {anime.year}
                </span>
              )}
            </div>
          </div>
          
          {!compactMode && (
            <div className="flex flex-wrap gap-1 mt-2">
              {anime.genres.slice(0, 2).map((genre, index) => (
                <span
                  key={index}
                  className="text-xs text-white/80 bg-blue-500/30 px-2 py-1 rounded-full"
                >
                  {genre}
                </span>
              ))}
              {anime.genres.length > 2 && (
                <span className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded-full">
                  +{anime.genres.length - 2}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Quick Move Buttons */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {quickMoveButtons.map((button, index) => (
            <motion.button
              key={index}
              onClick={button.onClick}
              className={`p-1.5 rounded-lg text-white text-xs transition-colors duration-200 ${button.color}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={button.label}
            >
              <button.icon size={12} />
            </motion.button>
          ))}
        </div>

        {/* Keyboard accessibility helper */}
        <div className="sr-only">
          {anime.title} - {anime.year} - Genres: {anime.genres.join(', ')}
          Press Enter to open move menu, or use arrow keys to reorder
        </div>
      </div>
    </motion.div>
  );
};

export default AnimeCard;