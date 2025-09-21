import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import AnimeCard from './AnimeCard';
import EmptyState from './EmptyState';

const Column = ({ 
  id, 
  title, 
  items = [], 
  onQuickMove, 
  compactMode = false, 
  badge = null,
  isMobile = false,
  searchTerm = null
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const itemIds = items.map(item => item.id);

  const getEmptyStateProps = () => {
    switch (id) {
      case 'animes':
        return {
          title: searchTerm ? 'No matching anime found' : 'No anime available',
          description: searchTerm ? 
            `Try adjusting your search term "${searchTerm}"` : 
            'Import anime data or reset to default',
          icon: 'search'
        };
      case 'watchlist':
        return {
          title: 'Your watchlist is empty',
          description: 'Drag anime here from the available list to watch later',
          icon: 'clock'
        };
      case 'watched':
        return {
          title: 'No anime watched yet',
          description: 'Mark anime as watched by dragging them here',
          icon: 'check'
        };
      default:
        return {
          title: 'Empty list',
          description: 'No items to display',
          icon: 'list'
        };
    }
  };

  return (
    <motion.div
      layout
      className={`flex flex-col bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden
        ${isOver ? 'bg-blue-500/20 border-blue-400/50' : ''}
        ${isMobile ? 'h-full' : 'flex-1 min-h-0'}
      `}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>
        {badge !== null && (
          <span className="px-3 py-1 bg-blue-500/80 text-white text-sm rounded-full font-medium">
            {badge}
          </span>
        )}
      </div>

      {/* Column Content */}
      <div 
        ref={setNodeRef}
        className="flex-1 overflow-auto p-4 min-h-[200px]"
        style={{
          // Custom scrollbar for better UX
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(255, 255, 255, 0.3) transparent',
        }}
      >
        {items.length === 0 ? (
          <EmptyState {...getEmptyStateProps()} />
        ) : (
          <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
            <motion.div 
              layout
              className={`grid gap-3 ${
                compactMode 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1' 
                  : 'grid-cols-1'
              }`}
            >
              {items.map((anime, index) => (
                <motion.div
                  key={anime.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      delay: index * 0.05,
                      duration: 0.3 
                    }
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <AnimeCard
                    anime={anime}
                    onQuickMove={onQuickMove}
                    compactMode={compactMode}
                    columnId={id}
                  />
                </motion.div>
              ))}
            </motion.div>
          </SortableContext>
        )}
      </div>

      {/* Drop Zone Indicator */}
      {isOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-blue-500/20 border-2 border-dashed border-blue-400 rounded-2xl flex items-center justify-center pointer-events-none z-10"
        >
          <div className="text-blue-200 text-center">
            <div className="text-2xl mb-2">📚</div>
            <div className="font-medium">Drop here to add to {title}</div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Column;