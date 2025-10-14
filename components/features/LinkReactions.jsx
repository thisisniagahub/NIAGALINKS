import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Heart, ThumbsUp, Star, Sparkles, Fire, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Confetti from 'react-dom-confetti';

/**
 * Link Reactions Component
 * Allows visitors to react to links with emojis
 */
const LinkReactions = React.memo(({ linkId, initialReactions = {} }) => {
  const [reactions, setReactions] = useState(initialReactions);
  const [userReactions, setUserReactions] = useState({});
  const [showAnimation, setShowAnimation] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Memoize reaction types to prevent unnecessary re-creation
  const reactionTypes = useMemo(() => [
    { id: 'love', icon: Heart, color: 'text-red-500', label: 'Love' },
    { id: 'like', icon: ThumbsUp, color: 'text-blue-500', label: 'Like' },
    { id: 'star', icon: Star, color: 'text-yellow-500', label: 'Star' },
    { id: 'sparkles', icon: Sparkles, color: 'text-purple-500', label: 'Amazing' },
    { id: 'fire', icon: Fire, color: 'text-orange-500', label: 'Fire' },
    { id: 'rocket', icon: Rocket, color: 'text-green-500', label: 'Rocket' },
  ], []);

  useEffect(() => {
    // Load user reactions from localStorage
    const storedReactions = localStorage.getItem(`reactions-${linkId}`);
    if (storedReactions) {
      setUserReactions(JSON.parse(storedReactions));
    }
    
    // Fetch latest reaction counts
    fetchReactions();
  }, [linkId]);

  const fetchReactions = useCallback(async () => {
    try {
      const response = await axios.get(`/api/links/${linkId}/reactions`);
      setReactions(response.data.reactions);
    } catch (error) {
      console.error('Failed to fetch reactions:', error);
    }
  }, [linkId]);

  const handleReaction = useCallback(async (reactionType) => {
    if (isLoading) return;
    
    setIsLoading(true);
    const isRemoving = userReactions[reactionType];
    
    // Optimistic update
    const newReactions = { ...reactions };
    const newUserReactions = { ...userReactions };
    
    if (isRemoving) {
      newReactions[reactionType] = Math.max(0, (newReactions[reactionType] || 0) - 1);
      delete newUserReactions[reactionType];
    } else {
      newReactions[reactionType] = (newReactions[reactionType] || 0) + 1;
      newUserReactions[reactionType] = true;
      
      // Trigger animation
      setShowAnimation({ [reactionType]: true });
      setTimeout(() => setShowAnimation({}), 1000);
    }
    
    setReactions(newReactions);
    setUserReactions(newUserReactions);
    
    // Save to localStorage
    localStorage.setItem(`reactions-${linkId}`, JSON.stringify(newUserReactions));
    
    try {
      // Send to server
      await axios.post(`/api/links/${linkId}/reactions`, {
        reactionType,
        action: isRemoving ? 'remove' : 'add',
      });
    } catch (error) {
      console.error('Failed to save reaction:', error);
      // Revert on error
      setReactions(reactions);
      setUserReactions(userReactions);
    } finally {
      setIsLoading(false);
    }
  }, [reactions, userReactions, isLoading, linkId]);

  // Memoize the total reactions calculation
  const totalReactions = useMemo(() => {
    return Object.values(reactions).reduce((sum, count) => sum + count, 0);
  }, [reactions]);

  // Memoize the most popular reaction calculation
  const mostPopularReaction = useMemo(() => {
    const entries = Object.entries(reactions);
    if (entries.length === 0) return null;
    
    const [type, count] = entries.reduce((max, curr) => 
      curr[1] > max[1] ? curr : max
    );
    
    return { type, count };
  }, [reactions]);

  // Memoize confetti config
  const confettiConfig = useMemo(() => ({
    angle: 90,
    spread: 360,
    startVelocity: 40,
    elementCount: 70,
    dragFriction: 0.12,
    duration: 3000,
    stagger: 3,
    width: '10px',
    height: '10px',
    colors: ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5'],
  }), []);

  // Memoize the reaction buttons array to prevent unnecessary re-renders
  const reactionButtons = useMemo(() => {
    return reactionTypes.map((reaction) => {
      const Icon = reaction.icon;
      const count = reactions[reaction.id] || 0;
      const isActive = userReactions[reaction.id];
      
      return (
        <motion.button
          key={reaction.id}
          onClick={() => handleReaction(reaction.id)}
          className={`
            relative flex items-center gap-1 px-3 py-1.5 rounded-full
            transition-all duration-200 group
            ${isActive 
              ? 'bg-white/20 scale-110' 
              : 'hover:bg-white/10'
            }
          `}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          disabled={isLoading}
        >
          <Icon 
            className={`
              w-5 h-5 transition-colors
              ${isActive ? reaction.color : 'text-gray-400 group-hover:' + reaction.color}
            `}
            fill={isActive ? 'currentColor' : 'none'}
          />
          
          {count > 0 && (
            <span className="text-xs font-medium text-gray-700">
              {count > 999 ? '999+' : count}
            </span>
          )}
          
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
              {reaction.label}
            </div>
          </div>
          
          {/* Animation */}
          {showAnimation[reaction.id] && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Confetti active={true} config={confettiConfig} />
            </div>
          )}
        </motion.button>
      );
    });
  }, [reactionTypes, reactions, userReactions, isLoading, handleReaction, showAnimation, confettiConfig]);

  // Memoize the floating reactions animation elements
  const floatingAnimations = useMemo(() => {
    return Object.entries(showAnimation).map(([type, show]) => {
      if (!show) return null;
      const reaction = reactionTypes.find(r => r.id === type);
      const Icon = reaction?.icon;
      
      return (
        <motion.div
          key={type}
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: -50, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none"
        >
          {Icon && (
            <Icon 
              className={`w-8 h-8 ${reaction.color}`} 
              fill="currentColor"
            />
          )}
        </motion.div>
      );
    }).filter(Boolean); // Remove null values
  }, [showAnimation, reactionTypes]);

  return (
    <div className="relative">
      {/* Reaction Bar */}
      <div className="flex items-center gap-2 p-2 bg-white/10 backdrop-blur-sm rounded-lg">
        {reactionButtons}
      </div>

      {/* Reaction Stats */}
      {totalReactions > 0 && (
        <div className="mt-2 text-xs text-gray-500 flex items-center gap-2">
          <span>{totalReactions} reactions</span>
          {mostPopularReaction && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1">
                Most popular:
                {(() => {
                  const reaction = reactionTypes.find(r => r.id === mostPopularReaction.type);
                  const Icon = reaction?.icon;
                  return Icon ? (
                    <>
                      <Icon className={`w-3 h-3 ${reaction.color}`} />
                      <span>{mostPopularReaction.count}</span>
                    </>
                  ) : null;
                })()}
              </span>
            </>
          )}
        </div>
      )}

      {/* Floating Reactions Animation */}
      <AnimatePresence>
        {floatingAnimations}
      </AnimatePresence>
    </div>
  );
});

LinkReactions.displayName = 'LinkReactions';

/**
 * Reaction Summary Component
 * Shows aggregated reactions across all links
 */
export const ReactionSummary = ({ userId }) => {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, [userId]);

  const fetchSummary = async () => {
    try {
      const response = await axios.get(`/api/users/${userId}/reaction-summary`);
      setSummary(response.data);
    } catch (error) {
      console.error('Failed to fetch reaction summary:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="animate-pulse bg-gray-200 rounded-lg h-24" />;
  }

  if (!summary) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Reaction Insights
      </h3>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {summary.totalReactions}
          </div>
          <div className="text-xs text-gray-500">Total Reactions</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {summary.uniqueReactors}
          </div>
          <div className="text-xs text-gray-500">Unique Visitors</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {summary.engagementRate}%
          </div>
          <div className="text-xs text-gray-500">Engagement Rate</div>
        </div>
      </div>
      
      {summary.topReactions && summary.topReactions.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <div className="text-xs text-gray-500 mb-2">Top Reactions</div>
          <div className="flex gap-2">
            {summary.topReactions.map((item) => (
              <div 
                key={item.type}
                className="flex items-center gap-1 bg-gray-50 rounded-full px-2 py-1"
              >
                <span className="text-xs">{item.emoji}</span>
                <span className="text-xs font-medium">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkReactions;
