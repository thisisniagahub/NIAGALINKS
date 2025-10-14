import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDarkMode } from '@/hooks/useDarkMode';

/**
 * Dark Mode Toggle Component
 * Beautiful animated toggle with sun/moon icons
 */
const DarkModeToggle = ({ className = '' }) => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      onClick={toggleDarkMode}
      className={`
        relative w-14 h-7 rounded-full transition-colors duration-300
        ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}
        ${className}
      `}
      aria-label="Toggle dark mode"
    >
      {/* Toggle Circle */}
      <motion.div
        className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
        animate={{
          x: darkMode ? 28 : 0
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30
        }}
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-indigo-600" />
        ) : (
          <Sun className="w-4 h-4 text-yellow-500" />
        )}
      </motion.div>
    </button>
  );
};

export default DarkModeToggle;

/**
 * Dark Mode Toggle with Label
 */
export const DarkModeToggleWithLabel = ({ className = '' }) => {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {darkMode ? 'Dark Mode' : 'Light Mode'}
      </span>
      <DarkModeToggle />
    </div>
  );
};
