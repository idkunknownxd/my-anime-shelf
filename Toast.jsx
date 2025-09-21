import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Undo2 } from 'lucide-react';

const Toast = ({ message, canUndo = false, onUndo, onClose }) => {
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onClose]);

  const handleUndo = () => {
    if (onUndo) {
      onUndo();
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50"
    >
      <div className="bg-slate-800/95 backdrop-blur-sm border border-white/20 rounded-xl shadow-2xl overflow-hidden min-w-[320px] max-w-md">
        {/* Progress bar */}
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: 5, ease: 'linear' }}
          className="h-1 bg-blue-500"
        />
        
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">
                {canUndo ? '↩️' : '✅'}
              </div>
              <div>
                <p className="text-white font-medium">{message}</p>
                {canUndo && (
                  <p className="text-white/60 text-sm mt-1">
                    {timeLeft}s remaining
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {canUndo && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleUndo}
                  className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/80 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  <Undo2 size={14} />
                  Undo
                </motion.button>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={16} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Toast;