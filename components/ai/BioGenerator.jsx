import { useState } from 'react';
import { Sparkles, Copy, Check, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const BioGenerator = ({ currentBio, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [formData, setFormData] = useState({
    occupation: '',
    interests: '',
    tone: 'professional',
  });

  const tones = [
    { value: 'professional', label: 'Professional', emoji: '💼' },
    { value: 'casual', label: 'Casual', emoji: '😊' },
    { value: 'creative', label: 'Creative', emoji: '🎨' },
    { value: 'witty', label: 'Witty', emoji: '😄' },
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    setSuggestions([]);
    
    try {
      const response = await axios.post('/api/ai/generate-bio', formData);
      
      if (response.data.success && response.data.bios) {
        setSuggestions(response.data.bios);
        toast.success('Bio suggestions generated!');
      } else {
        toast.error('Failed to generate bio suggestions');
      }
    } catch (error) {
      console.error('Bio generation error:', error);
      toast.error(error.response?.data?.error || 'Failed to generate bios');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (bio, index) => {
    navigator.clipboard.writeText(bio);
    setCopiedIndex(index);
    toast.success('Copied to clipboard!');
    
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const handleUseBio = (bio) => {
    if (onSelect) {
      onSelect(bio);
      setIsOpen(false);
      toast.success('Bio applied!');
    }
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 
                 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
      >
        <Sparkles className="w-4 h-4" />
        AI Bio Generator
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-gray-800">Generate AI Bio</h3>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation / Role
                  </label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    placeholder="e.g., Software Developer, Content Creator"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Interests / Passions
                  </label>
                  <input
                    type="text"
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    placeholder="e.g., Technology, Photography, Travel"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tone
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {tones.map((tone) => (
                      <button
                        key={tone.value}
                        onClick={() => setFormData({ ...formData, tone: tone.value })}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          formData.tone === tone.value
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="mr-2">{tone.emoji}</span>
                        {tone.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white 
                           py-3 rounded-lg font-medium hover:shadow-lg transition-all 
                           disabled:opacity-50 disabled:cursor-not-allowed flex items-center 
                           justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Bios
                    </>
                  )}
                </button>
              </div>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-medium text-gray-700">Suggestions:</h4>
                  {suggestions.map((bio, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 p-4 rounded-lg border border-gray-200 group 
                               hover:border-blue-300 transition-all"
                    >
                      <p className="text-gray-800 text-sm mb-3">{bio}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleCopy(bio, index)}
                          className="flex items-center gap-1 text-xs text-gray-600 
                                   hover:text-blue-600 transition-colors"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleUseBio(bio)}
                          className="flex items-center gap-1 text-xs text-blue-600 
                                   hover:text-blue-700 font-medium transition-colors"
                        >
                          Use this bio
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {currentBio && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-600 font-medium mb-1">Current Bio:</p>
                  <p className="text-sm text-gray-700">{currentBio}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BioGenerator;
