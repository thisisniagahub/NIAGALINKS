import React from 'react';
import { motion } from 'framer-motion';

/**
 * Skeleton loader for link cards
 */
export const LinkSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-20 mb-3" />
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-20 mb-3" />
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-20 mb-3" />
  </div>
);

/**
 * Skeleton loader for profile preview
 */
export const ProfileSkeleton = () => (
  <div className="animate-pulse">
    <div className="flex flex-col items-center">
      <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full mb-4" />
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-48" />
    </div>
  </div>
);

/**
 * Skeleton loader for analytics cards
 */
export const AnalyticsSkeleton = () => (
  <div className="animate-pulse grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32" />
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32" />
    <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32" />
  </div>
);

/**
 * Skeleton loader for table rows
 */
export const TableSkeleton = ({ rows = 5 }) => (
  <div className="animate-pulse">
    {[...Array(rows)].map((_, i) => (
      <div key={i} className="flex space-x-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded flex-1" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16" />
      </div>
    ))}
  </div>
);

/**
 * Skeleton loader for cards
 */
export const CardSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4" />
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      </div>
    </div>
  </div>
);

/**
 * Loading spinner component
 */
export const LoadingSpinner = ({ size = 'md', color = 'primary' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colors = {
    primary: 'text-blue-600 dark:text-blue-400',
    secondary: 'text-gray-600 dark:text-gray-400',
    success: 'text-green-600 dark:text-green-400',
    error: 'text-red-600 dark:text-red-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
  };

  return (
    <div className="flex justify-center items-center">
      <svg
        className={`animate-spin ${sizes[size]} ${colors[color]}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
};

/**
 * Loading overlay for full-screen loading states
 */
export const LoadingOverlay = ({ message = 'Loading...' }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
  >
    <LoadingSpinner size="lg" />
    <p className="mt-4 text-gray-700 dark:text-gray-300">{message}</p>
  </motion.div>
);

/**
 * Inline loading state
 */
export const InlineLoader = ({ text = 'Loading' }) => (
  <span className="inline-flex items-center">
    <span>{text}</span>
    <span className="ml-1 animate-pulse">
      <span className="animate-bounce inline-block delay-0">.</span>
      <span className="animate-bounce inline-block delay-100">.</span>
      <span className="animate-bounce inline-block delay-200">.</span>
    </span>
  </span>
);

/**
 * Progress bar component
 */
export const ProgressBar = ({ progress = 0, showPercentage = true }) => (
  <div className="w-full">
    <div className="flex justify-between items-center mb-1">
      <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
      {showPercentage && (
        <span className="text-sm text-gray-600 dark:text-gray-400">{progress}%</span>
      )}
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
      <motion.div
        className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />
    </div>
  </div>
);

/**
 * Shimmer effect component
 */
export const ShimmerEffect = ({ className = '' }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
  </div>
);

/**
 * Button loading state
 */
export const ButtonLoader = ({ children, loading = false, disabled = false, ...props }) => (
  <button
    disabled={loading || disabled}
    className={`relative ${loading ? 'cursor-not-allowed opacity-75' : ''}`}
    {...props}
  >
    {loading && (
      <span className="absolute inset-0 flex items-center justify-center">
        <LoadingSpinner size="sm" color="secondary" />
      </span>
    )}
    <span className={loading ? 'invisible' : ''}>{children}</span>
  </button>
);

export default {
  LinkSkeleton,
  ProfileSkeleton,
  AnalyticsSkeleton,
  TableSkeleton,
  CardSkeleton,
  LoadingSpinner,
  LoadingOverlay,
  InlineLoader,
  ProgressBar,
  ShimmerEffect,
  ButtonLoader,
};
