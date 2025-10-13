import { useState } from 'react';
import { Sparkles, Loader, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const ProfileAnalyzer = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      const response = await axios.post('/api/ai/analyze-profile');

      if (response.data.success) {
        setAnalysis(response.data.analysis);
        setIsOpen(true);
        toast.success('Analysis complete!');
      }
    } catch (error) {
      console.error('Profile analysis error:', error);
      toast.error(error.response?.data?.error || 'Failed to analyze profile');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleAnalyze}
        disabled={isAnalyzing}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 
                 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all
                 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isAnalyzing ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <TrendingUp className="w-4 h-4" />
            AI Profile Analysis
          </>
        )}
      </button>

      <AnimatePresence>
        {isOpen && analysis && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl 
                     p-6 border-2 border-blue-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-gray-800">AI Analysis Results</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Close
              </button>
            </div>

            <div className="prose prose-sm max-w-none">
              <div className="bg-white rounded-lg p-4 text-gray-700 whitespace-pre-wrap">
                {analysis}
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => navigator.clipboard.writeText(analysis)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Copy analysis
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileAnalyzer;
