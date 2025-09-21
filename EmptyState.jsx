import React from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, Check, List } from 'lucide-react';

const EmptyState = ({ title, description, icon = 'list' }) => {
  const getIcon = () => {
    switch (icon) {
      case 'search':
        return <Search size={48} className="text-white/40" />;
      case 'clock':
        return <Clock size={48} className="text-white/40" />;
      case 'check':
        return <Check size={48} className="text-white/40" />;
      default:
        return <List size={48} className="text-white/40" />;
    }
  };

  const getEmoji = () => {
    switch (icon) {
      case 'search':
        return '🔍';
      case 'clock':
        return '⏰';
      case 'check':
        return '✅';
      default:
        return '📝';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center h-full min-h-[200px] text-center p-8"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="mb-4"
      >
        <div className="text-4xl mb-2">{getEmoji()}</div>
        {getIcon()}
      </motion.div>
      
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-lg font-semibold text-white/80 mb-2"
      >
        {title}
      </motion.h3>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-white/60 max-w-xs leading-relaxed"
      >
        {description}
      </motion.p>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 0.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transform translate-x-full"
        style={{ width: '200%', left: '-100%' }}
      />
    </motion.div>
  );
};

export default EmptyState;