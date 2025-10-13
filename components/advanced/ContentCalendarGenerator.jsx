import { useState } from 'react';
import { Calendar, Loader, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const ContentCalendarGenerator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [calendar, setCalendar] = useState(null);
  const [formData, setFormData] = useState({
    niche: '',
    goals: '',
    targetAudience: '',
  });

  const handleGenerate = async () => {
    if (!formData.niche) {
      toast.error('Please enter your niche');
      return;
    }

    setIsLoading(true);
    setCalendar(null);

    try {
      const response = await axios.post('/api/ai/content-calendar', formData);

      if (response.data.success) {
        setCalendar(response.data.calendar);
        toast.success('30-day calendar generated!');
      }
    } catch (error) {
      console.error('Calendar error:', error);
      toast.error('Failed to generate calendar');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    if (!calendar) return;
    
    const blob = new Blob([calendar], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `content-calendar-${new Date().toISOString().split('T')[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Calendar exported!');
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 
                 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all font-medium"
      >
        <Calendar className="w-5 h-5" />
        30-Day Content Calendar
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h3 className="font-bold text-gray-900 text-lg">Generate Content Strategy</h3>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Niche / Industry *
                </label>
                <input
                  type="text"
                  value={formData.niche}
                  onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                  placeholder="e.g., Tech, Fitness, Fashion, Finance"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl 
                           focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Goals
                </label>
                <input
                  type="text"
                  value={formData.goals}
                  onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                  placeholder="e.g., Increase engagement, Drive sales, Build community"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl 
                           focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  placeholder="e.g., Young professionals, Students, Entrepreneurs"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl 
                           focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                       py-4 rounded-xl font-medium hover:shadow-lg transition-all 
                       disabled:opacity-50 disabled:cursor-not-allowed flex items-center 
                       justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Generating your 30-day plan...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Calendar
                </>
              )}
            </button>

            {calendar && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-gray-800">Your 30-Day Strategy</h4>
                  <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border-2
                             border-purple-200 hover:border-purple-600 transition-all text-sm font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>

                <div className="bg-white rounded-xl p-6 prose prose-sm max-w-none max-h-[500px] overflow-y-auto">
                  <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {calendar}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContentCalendarGenerator;
