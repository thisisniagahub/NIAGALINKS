/**
 * QR Pattern Selector Component
 * Allows users to choose QR code patterns
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

const QRPatternSelector = ({ value, onChange, type = 'dots' }) => {
  const patterns = {
    dots: [
      { id: 'rounded', name: 'Rounded', icon: '⬜', description: 'Smooth rounded dots' },
      { id: 'dots', name: 'Dots', icon: '⚫', description: 'Circular dots' },
      { id: 'classy', name: 'Classy', icon: '◆', description: 'Elegant style' },
      { id: 'classy-rounded', name: 'Classy Rounded', icon: '◇', description: 'Elegant with rounded' },
      { id: 'square', name: 'Square', icon: '⬛', description: 'Classic squares' },
      { id: 'extra-rounded', name: 'Extra Rounded', icon: '🔘', description: 'Very smooth' },
    ],
    corners: [
      { id: 'dot', name: 'Dot', icon: '⊙', description: 'Circular corner' },
      { id: 'square', name: 'Square', icon: '⌖', description: 'Square corner' },
      { id: 'extra-rounded', name: 'Extra Rounded', icon: '◉', description: 'Very smooth' },
      { id: 'rounded', name: 'Rounded', icon: '◎', description: 'Rounded corner' },
    ],
  };

  const items = patterns[type] || patterns.dots;

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        {type === 'dots' ? 'Dot Pattern' : 'Corner Pattern'}
      </label>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((pattern) => (
          <motion.button
            key={pattern.id}
            type="button"
            onClick={() => onChange(pattern.id)}
            className={`
              relative p-4 rounded-lg border-2 transition-all
              ${value === pattern.id
                ? 'border-indigo-500 bg-indigo-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-center">
              <div className="text-3xl mb-2">{pattern.icon}</div>
              <div className="text-sm font-medium text-gray-900">{pattern.name}</div>
              <div className="text-xs text-gray-500 mt-1">{pattern.description}</div>
            </div>
            
            {value === pattern.id && (
              <motion.div
                className="absolute top-2 right-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <svg className="w-5 h-5 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default QRPatternSelector;
