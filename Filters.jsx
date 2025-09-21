import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';

const Filters = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { value: 'popularity', label: 'Popularity' },
    { value: 'alphabetical', label: 'A-Z' },
    { value: 'year', label: 'Year' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative min-w-[140px]"
    >
      <div className="relative">
        <ArrowUpDown 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" 
        />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 appearance-none cursor-pointer"
          aria-label="Sort anime by"
        >
          {sortOptions.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              className="bg-slate-800 text-white"
            >
              Sort: {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom dropdown arrow */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg 
            className="w-4 h-4 text-white/60" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 9l-7 7-7-7" 
            />
          </svg>
        </div>
      </div>

      {/* Sort indicator */}
      <div className="absolute top-full left-0 right-0 mt-1 text-xs text-white/60">
        {sortOptions.find(opt => opt.value === sortBy)?.label}
      </div>
    </motion.div>
  );
};

export default Filters;