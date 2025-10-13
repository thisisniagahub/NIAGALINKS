import { useState } from 'react';
import { TrendingUp, Loader, Download, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const AnalyticsInsights = () => {
  const [insights, setInsights] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setInsights(null);

    try {
      const response = await axios.post('/api/ai/analytics-insights');

      if (response.data.success) {
        setInsights(response.data.insights);
        setIsOpen(true);
        toast.success('AI insights generated!');
      }
    } catch (error) {
      console.error('Insights error:', error);
      toast.error('Failed to generate insights');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    if (!insights) return;
    
    const blob = new Blob([insights], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-insights-${new Date().toISOString().split('T')[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Insights exported!');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          onClick={handleGenerateInsights}
          disabled={isLoading}
          className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 
                   text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all
                   disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {isLoading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <TrendingUp className="w-5 h-5" />
              Generate AI Insights
            </>
          )}
        </button>

        {insights && !isLoading && (
          <button
            onClick={handleGenerateInsights}
            className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-300
                     hover:border-green-600 hover:text-green-600 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && insights && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-600 p-2 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">AI Analytics Insights</h3>
                  <p className="text-sm text-gray-600">Powered by advanced AI analysis</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border-2
                           border-green-200 hover:border-green-600 transition-all text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                {insights}
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
              <span>Generated with GLM-4.6 AI</span>
              <span>{new Date().toLocaleString()}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnalyticsInsights;
