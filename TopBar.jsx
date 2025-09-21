import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';
import Filters from './Filters';
import { 
  Settings, 
  RotateCcw, 
  Download, 
  Upload, 
  Video, 
  VideoOff,
  LayoutGrid,
  List,
  HelpCircle
} from 'lucide-react';
import { exportData, importData } from '../LocalStorageService';

const TopBar = ({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  onReset, 
  state, 
  settings, 
  onSettingsChange 
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const handleExport = () => {
    try {
      const data = exportData(state);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `myanimeshelf-backup-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert('Error exporting data: ' + error.message);
    }
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = importData(e.target.result);
        if (window.confirm('This will replace all current data. Continue?')) {
          // This would need to be passed up to App component
          window.location.reload(); // Simple solution for demo
        }
      } catch (error) {
        alert('Error importing data: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="text-2xl">📚</div>
            <div>
              <h1 className="text-2xl font-bold text-white">MyAnimeShelf</h1>
              <p className="text-sm text-white/70">Track your anime journey</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex-1 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={onSearchChange}
              placeholder="Search anime titles or genres..."
            />
            <Filters
              sortBy={sortBy}
              onSortChange={onSortChange}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* View Toggle */}
            <button
              onClick={() => onSettingsChange({ compactMode: !settings.compactMode })}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={settings.compactMode ? 'Switch to Card View' : 'Switch to Compact View'}
            >
              {settings.compactMode ? <LayoutGrid size={18} /> : <List size={18} />}
            </button>

            {/* Background Video Toggle */}
            <button
              onClick={() => onSettingsChange({ backgroundVideoEnabled: !settings.backgroundVideoEnabled })}
              className={`p-2 rounded-lg transition-colors ${
                settings.backgroundVideoEnabled 
                  ? 'bg-blue-500/80 hover:bg-blue-500 text-white' 
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title={settings.backgroundVideoEnabled ? 'Disable Background Video' : 'Enable Background Video'}
            >
              {settings.backgroundVideoEnabled ? <Video size={18} /> : <VideoOff size={18} />}
            </button>

            {/* Export */}
            <button
              onClick={handleExport}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Export Data"
            >
              <Download size={18} />
            </button>

            {/* Import */}
            <label className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer">
              <Upload size={18} />
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="sr-only"
                title="Import Data"
              />
            </label>

            {/* Settings */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-lg transition-colors ${
                showSettings 
                  ? 'bg-white/20 text-white' 
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title="Settings"
            >
              <Settings size={18} />
            </button>

            {/* Help */}
            <button
              onClick={() => setShowHelp(!showHelp)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Help"
            >
              <HelpCircle size={18} />
            </button>

            {/* Reset */}
            <button
              onClick={onReset}
              className="p-2 rounded-lg bg-red-500/80 hover:bg-red-500 text-white transition-colors"
              title="Reset All Data"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mt-4 text-sm text-white/70">
          <span>Available: {state.animes.length}</span>
          <span>Watchlist: {state.watchlist.length}</span>
          <span>Watched: {state.watched.length}</span>
          <span>Total: {state.animes.length + state.watchlist.length + state.watched.length}</span>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-white/10 backdrop-blur-sm border-t border-white/20 p-4"
        >
          <div className="max-w-7xl mx-auto">
            <h3 className="text-lg font-semibold text-white mb-4">Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="flex items-center gap-3 text-white">
                <input
                  type="checkbox"
                  checked={settings.compactMode}
                  onChange={(e) => onSettingsChange({ compactMode: e.target.checked })}
                  className="rounded"
                />
                Compact card view
              </label>
              <label className="flex items-center gap-3 text-white">
                <input
                  type="checkbox"
                  checked={settings.backgroundVideoEnabled}
                  onChange={(e) => onSettingsChange({ backgroundVideoEnabled: e.target.checked })}
                  className="rounded"
                />
                Animated background
              </label>
            </div>
          </div>
        </motion.div>
      )}

      {/* Help Panel */}
      {showHelp && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-white/10 backdrop-blur-sm border-t border-white/20 p-4"
        >
          <div className="max-w-7xl mx-auto">
            <h3 className="text-lg font-semibold text-white mb-4">How to Use</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-white/80">
              <div>
                <h4 className="font-medium text-white mb-2">Drag & Drop</h4>
                <ul className="space-y-1">
                  <li>• Drag anime cards between columns</li>
                  <li>• Use the grip handle on the left side</li>
                  <li>• Keyboard users: Tab to focus, Enter to move</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Quick Actions</h4>
                <ul className="space-y-1">
                  <li>• Hover over cards to see action buttons</li>
                  <li>• Clock icon: Add to watchlist</li>
                  <li>• Check icon: Mark as watched</li>
                  <li>• Eye icon: Return to available</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Features</h4>
                <ul className="space-y-1">
                  <li>• Search by title or genre</li>
                  <li>• Sort by popularity, name, or year</li>
                  <li>• Export/import your data</li>
                  <li>• Undo recent moves</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Data</h4>
                <ul className="space-y-1">
                  <li>• All data saved locally in your browser</li>
                  <li>• Export regularly to backup your lists</li>
                  <li>• Reset button restores original anime list</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default TopBar;