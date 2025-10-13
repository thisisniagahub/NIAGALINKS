/**
 * QR Preset Selector Component
 * Social media and style presets
 */

import { motion } from 'framer-motion';

const QRPresetSelector = ({ onPresetSelect, activePreset }) => {
  const socialPresets = [
    { id: 'instagram', name: 'Instagram', icon: '📷', color: 'from-purple-600 to-pink-600' },
    { id: 'twitter', name: 'Twitter/X', icon: '🐦', color: 'from-blue-400 to-blue-600' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-800' },
    { id: 'github', name: 'GitHub', icon: '⚡', color: 'from-gray-700 to-gray-900' },
    { id: 'youtube', name: 'YouTube', icon: '▶️', color: 'from-red-500 to-red-700' },
    { id: 'facebook', name: 'Facebook', icon: '👍', color: 'from-blue-500 to-blue-700' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵', color: 'from-cyan-400 to-pink-500' },
    { id: 'spotify', name: 'Spotify', icon: '🎧', color: 'from-green-500 to-green-700' },
  ];

  const stylePresets = [
    { id: 'modern', name: 'Modern', icon: '✨', color: 'bg-gradient-to-br from-indigo-500 to-purple-600' },
    { id: 'classic', name: 'Classic', icon: '📐', color: 'bg-gray-800' },
    { id: 'minimal', name: 'Minimal', icon: '⚪', color: 'bg-gradient-to-br from-gray-400 to-gray-600' },
    { id: 'elegant', name: 'Elegant', icon: '💎', color: 'bg-gradient-to-br from-purple-700 to-indigo-800' },
    { id: 'bold', name: 'Bold', icon: '🔥', color: 'bg-gradient-to-br from-orange-500 to-red-600' },
    { id: 'professional', name: 'Professional', icon: '💼', color: 'bg-gradient-to-br from-slate-700 to-slate-900' },
  ];

  return (
    <div className="space-y-6">
      {/* Social Media Presets */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Social Media Presets
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {socialPresets.map((preset) => (
            <motion.button
              key={preset.id}
              type="button"
              onClick={() => onPresetSelect('social', preset.id)}
              className={`
                relative p-3 rounded-lg border-2 transition-all
                ${activePreset?.type === 'social' && activePreset?.id === preset.id
                  ? 'border-indigo-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${preset.color} opacity-10 rounded-lg`} />
              <div className="relative text-center">
                <div className="text-2xl mb-1">{preset.icon}</div>
                <div className="text-xs font-medium text-gray-900">{preset.name}</div>
              </div>
              
              {activePreset?.type === 'social' && activePreset?.id === preset.id && (
                <motion.div
                  className="absolute top-1 right-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Style Presets */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Style Presets
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {stylePresets.map((preset) => (
            <motion.button
              key={preset.id}
              type="button"
              onClick={() => onPresetSelect('style', preset.id)}
              className={`
                relative p-4 rounded-lg border-2 transition-all overflow-hidden
                ${activePreset?.type === 'style' && activePreset?.id === preset.id
                  ? 'border-indigo-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`absolute inset-0 ${preset.color} opacity-20`} />
              <div className="relative text-center">
                <div className="text-2xl mb-1">{preset.icon}</div>
                <div className="text-sm font-medium text-gray-900">{preset.name}</div>
              </div>
              
              {activePreset?.type === 'style' && activePreset?.id === preset.id && (
                <motion.div
                  className="absolute top-2 right-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Custom Option */}
      <button
        type="button"
        onClick={() => onPresetSelect('custom', null)}
        className={`
          w-full p-4 rounded-lg border-2 transition-all
          ${activePreset?.type === 'custom'
            ? 'border-indigo-500 bg-indigo-50'
            : 'border-gray-300 border-dashed bg-gray-50 hover:bg-gray-100'
          }
        `}
      >
        <div className="flex items-center justify-center gap-2">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span className="text-sm font-medium text-gray-700">Custom Design</span>
        </div>
      </button>
    </div>
  );
};

export default QRPresetSelector;
