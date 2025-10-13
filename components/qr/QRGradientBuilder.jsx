/**
 * QR Gradient Builder Component
 * Allows users to create custom gradients for QR codes
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

const QRGradientBuilder = ({ gradient, onGradientChange, onEnableChange, enabled = false }) => {
  const [localGradient, setLocalGradient] = useState(gradient || {
    type: 'linear',
    rotation: 0,
    colorStops: [
      { offset: 0, color: '#667eea' },
      { offset: 1, color: '#764ba2' },
    ],
  });

  const presets = {
    sunset: {
      name: 'Sunset',
      type: 'linear',
      rotation: Math.PI / 4,
      colorStops: [
        { offset: 0, color: '#ff6b6b' },
        { offset: 1, color: '#ffd93d' },
      ],
    },
    ocean: {
      name: 'Ocean',
      type: 'linear',
      rotation: Math.PI / 2,
      colorStops: [
        { offset: 0, color: '#667eea' },
        { offset: 1, color: '#764ba2' },
      ],
    },
    forest: {
      name: 'Forest',
      type: 'linear',
      rotation: 0,
      colorStops: [
        { offset: 0, color: '#134e5e' },
        { offset: 1, color: '#71b280' },
      ],
    },
    fire: {
      name: 'Fire',
      type: 'radial',
      colorStops: [
        { offset: 0, color: '#ff0844' },
        { offset: 1, color: '#ffb199' },
      ],
    },
    purple: {
      name: 'Purple Dream',
      type: 'linear',
      rotation: Math.PI / 4,
      colorStops: [
        { offset: 0, color: '#a8edea' },
        { offset: 1, color: '#fed6e3' },
      ],
    },
  };

  const updateGradient = (updates) => {
    const newGradient = { ...localGradient, ...updates };
    setLocalGradient(newGradient);
    if (enabled) {
      onGradientChange(newGradient);
    }
  };

  const handleEnableChange = (newEnabled) => {
    onEnableChange(newEnabled);
    if (newEnabled) {
      onGradientChange(localGradient);
    } else {
      onGradientChange(null);
    }
  };

  const applyPreset = (preset) => {
    setLocalGradient(preset);
    if (enabled) {
      onGradientChange(preset);
    }
  };

  const getGradientPreview = (grad) => {
    const colors = grad.colorStops.map(stop => stop.color).join(', ');
    if (grad.type === 'radial') {
      return `radial-gradient(circle, ${colors})`;
    }
    const deg = ((grad.rotation || 0) * 180 / Math.PI) || 45;
    return `linear-gradient(${deg}deg, ${colors})`;
  };

  return (
    <div className="space-y-4">
      {/* Enable Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">Gradient Effect</label>
        <button
          type="button"
          onClick={() => handleEnableChange(!enabled)}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors
            ${enabled ? 'bg-indigo-600' : 'bg-gray-200'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${enabled ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
      </div>

      {enabled && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4"
        >
          {/* Gradient Presets */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Presets</label>
            <div className="grid grid-cols-5 gap-2">
              {Object.entries(presets).map(([key, preset]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="relative group"
                  title={preset.name}
                >
                  <div
                    className="h-12 rounded-lg shadow-sm hover:shadow-md transition-shadow border-2 border-gray-200 hover:border-indigo-400"
                    style={{ background: getGradientPreview(preset) }}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black bg-opacity-75 text-white text-xs py-1 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    {preset.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Gradient Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Type</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => updateGradient({ type: 'linear' })}
                className={`
                  flex-1 py-2 px-4 rounded-lg border-2 transition-all text-sm font-medium
                  ${localGradient.type === 'linear'
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Linear
              </button>
              <button
                type="button"
                onClick={() => updateGradient({ type: 'radial' })}
                className={`
                  flex-1 py-2 px-4 rounded-lg border-2 transition-all text-sm font-medium
                  ${localGradient.type === 'radial'
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Radial
              </button>
            </div>
          </div>

          {/* Rotation (for linear only) */}
          {localGradient.type === 'linear' && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">Rotation</label>
                <span className="text-sm text-gray-500">
                  {Math.round((localGradient.rotation || 0) * 180 / Math.PI)}°
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={Math.PI * 2}
                step="0.1"
                value={localGradient.rotation || 0}
                onChange={(e) => updateGradient({ rotation: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          )}

          {/* Color Stops */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Colors</label>
            {localGradient.colorStops.map((stop, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="color"
                  value={stop.color}
                  onChange={(e) => {
                    const newStops = [...localGradient.colorStops];
                    newStops[index] = { ...stop, color: e.target.value };
                    updateGradient({ colorStops: newStops });
                  }}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
                />
                <div className="flex-1">
                  <input
                    type="text"
                    value={stop.color}
                    onChange={(e) => {
                      const newStops = [...localGradient.colorStops];
                      newStops[index] = { ...stop, color: e.target.value };
                      updateGradient({ colorStops: newStops });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="#000000"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Preview</label>
            <div
              className="h-20 rounded-lg shadow-inner border-2 border-gray-200"
              style={{ background: getGradientPreview(localGradient) }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default QRGradientBuilder;
