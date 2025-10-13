import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Loader, Copy, Check, TrendingUp, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import Head from 'next/head';

const AIDemoPage = () => {
  // Chat state
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Welcome to AI Demo! 👋 Ask me anything about profile optimization, link management, or SEO tips. This is a demo mode - no login required!',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Bio Generator state
  const [bioForm, setBioForm] = useState({
    occupation: '',
    interests: '',
    tone: 'professional',
  });
  const [bioSuggestions, setBioSuggestions] = useState([]);
  const [isBioLoading, setIsBioLoading] = useState(false);
  const [copiedBioIndex, setCopiedBioIndex] = useState(null);

  // Title Suggester state
  const [titleForm, setTitleForm] = useState({
    url: '',
    currentTitle: '',
  });
  const [titleSuggestion, setTitleSuggestion] = useState(null);
  const [isTitleLoading, setIsTitleLoading] = useState(false);

  // Profile Analyzer state
  const [analysis, setAnalysis] = useState(null);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);

  // Active tab
  const [activeTab, setActiveTab] = useState('chat');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Chat functions
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isChatLoading) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsChatLoading(true);

    try {
      const conversationHistory = messages.slice(-5).map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await axios.post('/api/demo/chat', {
        message: inputMessage,
        conversationHistory,
      });

      const aiMessage = {
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      toast.success('Response received!');
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get AI response');
      
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Bio Generator functions
  const handleGenerateBio = async () => {
    setIsBioLoading(true);
    setBioSuggestions([]);
    
    try {
      const response = await axios.post('/api/demo/generate-bio', bioForm);
      
      if (response.data.success && response.data.bios) {
        setBioSuggestions(response.data.bios);
        toast.success('Bio suggestions generated!');
      }
    } catch (error) {
      console.error('Bio generation error:', error);
      toast.error('Failed to generate bios');
    } finally {
      setIsBioLoading(false);
    }
  };

  const handleCopyBio = (bio, index) => {
    navigator.clipboard.writeText(bio);
    setCopiedBioIndex(index);
    toast.success('Copied to clipboard!');
    
    setTimeout(() => {
      setCopiedBioIndex(null);
    }, 2000);
  };

  // Title Suggester functions
  const handleSuggestTitle = async () => {
    if (!titleForm.url) {
      toast.error('Please enter a URL');
      return;
    }

    setIsTitleLoading(true);
    setTitleSuggestion(null);

    try {
      const response = await axios.post('/api/demo/suggest-title', titleForm);

      if (response.data.success) {
        setTitleSuggestion({
          title: response.data.title,
          description: response.data.description,
        });
        toast.success('Title suggestions ready!');
      }
    } catch (error) {
      console.error('Title suggestion error:', error);
      toast.error('Failed to generate title');
    } finally {
      setIsTitleLoading(false);
    }
  };

  // Profile Analyzer functions
  const handleAnalyze = async () => {
    setIsAnalysisLoading(true);
    setAnalysis(null);

    try {
      const response = await axios.post('/api/demo/analyze-profile');

      if (response.data.success) {
        setAnalysis(response.data.analysis);
        toast.success('Analysis complete!');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze profile');
    } finally {
      setIsAnalysisLoading(false);
    }
  };

  const tones = [
    { value: 'professional', label: 'Professional', emoji: '💼' },
    { value: 'casual', label: 'Casual', emoji: '😊' },
    { value: 'creative', label: 'Creative', emoji: '🎨' },
    { value: 'witty', label: 'Witty', emoji: '😄' },
  ];

  const tabs = [
    { id: 'chat', label: 'AI Chat', icon: MessageCircle },
    { id: 'bio', label: 'Bio Generator', icon: Sparkles },
    { id: 'title', label: 'Title Suggester', icon: Sparkles },
    { id: 'analyzer', label: 'Profile Analyzer', icon: TrendingUp },
  ];

  return (
    <>
      <Head>
        <title>AI Demo - LibreLinks</title>
      </Head>
      <Toaster position="top-center" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  🤖 AI Features Demo
                </h1>
                <p className="text-gray-600 mt-1">Test all AI features without login - Powered by GLM-4.6</p>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Demo Mode
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Chat Tab */}
            {activeTab === 'chat' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-800">AI Chat Assistant</h2>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 h-[500px] overflow-y-auto space-y-4 border">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.role === 'user'
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                            : 'bg-white text-gray-800 shadow-sm border'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isChatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border">
                        <div className="flex items-center gap-2">
                          <Loader className="w-4 h-4 animate-spin text-blue-600" />
                          <span className="text-sm text-gray-600">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="flex gap-2">
                  <input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything..."
                    className="flex-1 border-2 border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isChatLoading}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl px-6 py-3 hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Bio Generator Tab */}
            {activeTab === 'bio' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-800">AI Bio Generator</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Occupation / Role
                    </label>
                    <input
                      type="text"
                      value={bioForm.occupation}
                      onChange={(e) => setBioForm({ ...bioForm, occupation: e.target.value })}
                      placeholder="e.g., Software Developer, Content Creator"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Interests / Passions
                    </label>
                    <input
                      type="text"
                      value={bioForm.interests}
                      onChange={(e) => setBioForm({ ...bioForm, interests: e.target.value })}
                      placeholder="e.g., Technology, Photography, Travel"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tone
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {tones.map((tone) => (
                        <button
                          key={tone.value}
                          onClick={() => setBioForm({ ...bioForm, tone: tone.value })}
                          className={`px-4 py-3 rounded-xl border-2 transition-all ${
                            bioForm.tone === tone.value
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
                    onClick={handleGenerateBio}
                    disabled={isBioLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isBioLoading ? (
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

                {bioSuggestions.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h4 className="font-semibold text-gray-700">Suggestions:</h4>
                    {bioSuggestions.map((bio, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border-2 border-blue-200"
                      >
                        <p className="text-gray-800 mb-3">{bio}</p>
                        <button
                          onClick={() => handleCopyBio(bio, index)}
                          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          {copiedBioIndex === index ? (
                            <>
                              <Check className="w-4 h-4" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy
                            </>
                          )}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Title Suggester Tab */}
            {activeTab === 'title' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-800">Link Title Suggester</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL
                    </label>
                    <input
                      type="url"
                      value={titleForm.url}
                      onChange={(e) => setTitleForm({ ...titleForm, url: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Title (optional)
                    </label>
                    <input
                      type="text"
                      value={titleForm.currentTitle}
                      onChange={(e) => setTitleForm({ ...titleForm, currentTitle: e.target.value })}
                      placeholder="My awesome link"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <button
                    onClick={handleSuggestTitle}
                    disabled={isTitleLoading || !titleForm.url}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isTitleLoading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Get AI Suggestions
                      </>
                    )}
                  </button>
                </div>

                {titleSuggestion && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-200"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold text-gray-800">AI Suggestion</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Suggested Title:</p>
                        <p className="text-lg font-semibold text-gray-900">{titleSuggestion.title}</p>
                      </div>
                      {titleSuggestion.description && (
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Description:</p>
                          <p className="text-sm text-gray-700">{titleSuggestion.description}</p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(titleSuggestion.title);
                        toast.success('Title copied!');
                      }}
                      className="mt-4 flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <Copy className="w-4 h-4" />
                      Copy Title
                    </button>
                  </motion.div>
                )}
              </div>
            )}

            {/* Profile Analyzer Tab */}
            {activeTab === 'analyzer' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-800">Profile Analyzer</h2>
                </div>

                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
                  <p className="text-sm text-gray-700">
                    This will analyze a demo profile with sample data and provide recommendations.
                  </p>
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={isAnalysisLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isAnalysisLoading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-5 h-5" />
                      Analyze Demo Profile
                    </>
                  )}
                </button>

                {analysis && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        <h3 className="font-semibold text-gray-800">AI Analysis Results</h3>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(analysis);
                          toast.success('Analysis copied!');
                        }}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Copy
                      </button>
                    </div>

                    <div className="bg-white rounded-lg p-4 text-gray-700 whitespace-pre-wrap text-sm">
                      {analysis}
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <p className="text-gray-600 mb-2">
              🎉 Like what you see? These AI features are available in LibreLinks!
            </p>
            <p className="text-sm text-gray-500">
              Powered by GLM-4.6 (Zhipu AI) • Demo Mode • No Authentication Required
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIDemoPage;
