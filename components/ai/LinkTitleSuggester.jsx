import { useState } from 'react';
import { Sparkles, Loader, Check } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const LinkTitleSuggester = ({ url, currentTitle, onApply }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState(null);
  const [showSuggestion, setShowSuggestion] = useState(false);

  const handleGetSuggestion = async () => {
    if (!url) {
      toast.error('Please enter a URL first');
      return;
    }

    setIsLoading(true);
    setSuggestion(null);

    try {
      const response = await axios.post('/api/ai/suggest-title', {
        url,
        currentTitle,
        context: 'link in bio',
      });

      if (response.data.success) {
        setSuggestion({
          title: response.data.title,
          description: response.data.description,
        });
        setShowSuggestion(true);
        toast.success('AI suggestions ready!');
      }
    } catch (error) {
      console.error('Title suggestion error:', error);
      toast.error(error.response?.data?.error || 'Failed to generate suggestions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplySuggestion = () => {
    if (suggestion && onApply) {
      onApply(suggestion.title);
      toast.success('Title applied!');
      setShowSuggestion(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleGetSuggestion}
        disabled={isLoading || !url}
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 
                 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Getting AI suggestions...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Get AI title suggestions
          </>
        )}
      </button>

      {showSuggestion && suggestion && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg 
                   border-2 border-blue-200"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-gray-800">AI Suggestion</span>
            </div>
          </div>

          <div className="space-y-2 mb-3">
            <div>
              <p className="text-xs text-gray-600 mb-1">Suggested Title:</p>
              <p className="text-sm font-medium text-gray-900">{suggestion.title}</p>
            </div>
            {suggestion.description && (
              <div>
                <p className="text-xs text-gray-600 mb-1">Description:</p>
                <p className="text-xs text-gray-700">{suggestion.description}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleApplySuggestion}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white 
                     py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all
                     flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Use this title
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default LinkTitleSuggester;
