
export default Board;import React from 'react';
import { motion } from 'framer-motion';
import Column from './Column';

const Board = ({ state, searchTerm, sortBy, onQuickMove, compactMode }) => {
  // Filter and sort anime in the main column
  const getFilteredAndSortedAnime = () => {
    let filtered = state.animes;

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(anime =>
        anime.title.toLowerCase().includes(term) ||
        anime.genres.some(genre => genre.toLowerCase().includes(term))
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        case 'year':
          return (b.year || 0) - (a.year || 0); // Newest first
        case 'popularity':
        default:
          // Default order is the order they appear in the dataset (popularity)
          return 0;
      }
    });

    return sorted;
  };

  const filteredAnimes = getFilteredAndSortedAnime();

  return (
    <div className="flex-1 overflow-hidden">
      <div className="h-full flex flex-col lg:flex-row gap-4 p-4">
        {/* Desktop: 3-column layout */}
        <div className="hidden lg:flex flex-1 gap-4 h-full">
          <Column
            id="animes"
            title="Available Anime"
          />