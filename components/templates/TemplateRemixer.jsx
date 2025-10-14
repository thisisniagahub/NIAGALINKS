import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  X, 
  Check, 
  Eye, 
  Sparkles,
  Palette,
  Type,
  Layout,
  Zap,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import * as Dialog from '@radix-ui/react-dialog';
import { 
  allTemplates, 
  templateCategories, 
  getTemplatesByCategory,
  searchTemplates,
  getTemplateById,
  getFeaturedTemplates
} from '@/lib/templates/business-templates';

/**
 * Template Remixer Component
 * Browse, preview, and customize templates for any business type
 */
const TemplateRemixer = ({ currentUser, onApplyTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTemplates, setFilteredTemplates] = useState(allTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isRemixing, setIsRemixing] = useState(false);
  const [remixSettings, setRemixSettings] = useState(null);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    filterTemplates();
  }, [selectedCategory, searchQuery, filterTemplates]);

  const filterTemplates = () => {
    let filtered = allTemplates;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = getTemplatesByCategory(selectedCategory);
    }

    // Filter by search
    if (searchQuery) {
      filtered = searchTemplates(searchQuery);
    }

    setFilteredTemplates(filtered);
  };

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setRemixSettings({
      ...template.theme,
      name: currentUser?.name || 'Your Name',
      bio: currentUser?.bio || template.suggestedBio,
      links: template.defaultLinks
    });
  };

  const handleStartRemix = () => {
    setIsRemixing(true);
  };

  const handleApplyTemplate = async () => {
    if (!selectedTemplate) return;

    setIsApplying(true);
    
    try {
      // Apply template with remix settings
      const response = await axios.post('/api/templates/apply', {
        templateId: selectedTemplate.id,
        theme: remixSettings,
        bio: remixSettings.bio,
        links: remixSettings.links
      });

      if (response.data.success) {
        toast.success(`Applied "${selectedTemplate.name}" template! 🎉`);
        if (onApplyTemplate) {
          onApplyTemplate(response.data);
        }
        setSelectedTemplate(null);
        setIsRemixing(false);
      }
    } catch (error) {
      console.error('Failed to apply template:', error);
      toast.error('Failed to apply template. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="template-remixer min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Template Remixer</span>
            </div>
            <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
              Choose Your Perfect Template
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {allTemplates.length}+ professional templates for every business type • Fully customizable
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search templates by industry, style, or feature..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {/* Category Filter Badge */}
            {selectedCategory !== 'all' && (
              <button
                onClick={() => setSelectedCategory('all')}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50"
              >
                <span>
                  {templateCategories.find(c => c.id === selectedCategory)?.icon}{' '}
                  {templateCategories.find(c => c.id === selectedCategory)?.name}
                </span>
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Categories Carousel */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {templateCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all
                  ${selectedCategory === category.id
                    ? 'bg-purple-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                  }
                `}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
                <span className="text-xs opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-20">
            <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No templates found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 text-purple-500 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={() => handlePreview(template)}
                onQuickApply={() => {
                  handlePreview(template);
                  setTimeout(() => handleApplyTemplate(), 100);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Preview & Remix Modal */}
      <AnimatePresence>
        {selectedTemplate && (
          <TemplatePreviewModal
            template={selectedTemplate}
            remixSettings={remixSettings}
            setRemixSettings={setRemixSettings}
            isRemixing={isRemixing}
            setIsRemixing={setIsRemixing}
            isApplying={isApplying}
            onClose={() => {
              setSelectedTemplate(null);
              setIsRemixing(false);
            }}
            onApply={handleApplyTemplate}
            onStartRemix={handleStartRemix}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Template Card Component
 */
const TemplateCard = ({ template, onPreview, onQuickApply }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden border border-gray-200 dark:border-gray-700">
        {/* Template Preview */}
        <div 
          className="relative h-64 cursor-pointer overflow-hidden"
          onClick={onPreview}
          style={{
            background: template.theme.background,
          }}
        >
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: isHovered ? 1 : 0,
                scale: isHovered ? 1 : 0.8
              }}
              className="flex flex-col gap-2"
            >
              <button className="px-6 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <Eye className="w-4 h-4 inline mr-2" />
                Preview & Remix
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickApply();
                }}
                className="px-6 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors"
              >
                <Zap className="w-4 h-4 inline mr-2" />
                Quick Apply
              </button>
            </motion.div>
          </div>

          {/* Category badge */}
          <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full text-xs font-medium">
            {templateCategories.find(c => c.id === template.category)?.icon}{' '}
            {template.industry}
          </div>

          {/* Sample Links Preview */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pointer-events-none">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4" />
            <div className="space-y-2 w-full max-w-[200px]">
              {template.defaultLinks.slice(0, 3).map((link, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm px-4 py-2 text-center text-white text-sm"
                  style={{
                    borderRadius: template.theme.buttonStyle === 'rounded-full' ? '9999px' :
                                 template.theme.buttonStyle === 'rounded-2xl' ? '16px' :
                                 template.theme.buttonStyle === 'rounded-xl' ? '12px' :
                                 template.theme.buttonStyle === 'rounded-lg' ? '8px' : '6px',
                  }}
                >
                  {link.title}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Template Info */}
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1 text-gray-900 dark:text-white">
            {template.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {template.description}
          </p>

          {/* Features Pills */}
          <div className="flex flex-wrap gap-1 mb-3">
            {template.features.slice(0, 2).map((feature, index) => (
              <span 
                key={index}
                className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-2 py-1 rounded"
              >
                {feature}
              </span>
            ))}
            {template.features.length > 2 && (
              <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                +{template.features.length - 2} more
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
            <span>{template.defaultLinks.length} links included</span>
            <span className="text-purple-500">Free</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Template Preview & Remix Modal
 */
const TemplatePreviewModal = ({ 
  template, 
  remixSettings,
  setRemixSettings,
  isRemixing, 
  setIsRemixing,
  isApplying,
  onClose, 
  onApply,
  onStartRemix
}) => {
  const [activeTab, setActiveTab] = useState('preview');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {template.name}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {template.industry} • {template.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'preview'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4 inline mr-2" />
            Preview
          </button>
          <button
            onClick={() => {
              setActiveTab('remix');
              onStartRemix();
            }}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'remix'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4 inline mr-2" />
            Customize
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'details'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Layout className="w-4 h-4 inline mr-2" />
            Details
          </button>
        </div>

        {/* Modal Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
          {activeTab === 'preview' && (
            <PreviewTab template={template} remixSettings={remixSettings} />
          )}
          {activeTab === 'remix' && (
            <RemixTab 
              template={template} 
              remixSettings={remixSettings}
              setRemixSettings={setRemixSettings}
            />
          )}
          {activeTab === 'details' && (
            <DetailsTab template={template} />
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <button
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-colors"
          >
            Cancel
          </button>
          <div className="flex gap-3">
            {activeTab !== 'remix' && (
              <button
                onClick={() => {
                  setActiveTab('remix');
                  onStartRemix();
                }}
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 font-medium transition-colors"
              >
                Customize First
              </button>
            )}
            <button
              onClick={onApply}
              disabled={isApplying}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isApplying ? 'Applying...' : 'Apply Template 🚀'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Preview Tab
 */
const PreviewTab = ({ template, remixSettings }) => {
  const settings = remixSettings || template.theme;
  
  return (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Live Preview */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">Live Preview</h3>
          <div 
            className="rounded-xl p-8 min-h-[500px]"
            style={{
              background: settings.background,
              fontFamily: settings.fontFamily
            }}
          >
            {/* Profile Preview */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full" />
              <h2 className="text-xl font-bold" style={{ color: settings.accentColor }}>
                {remixSettings?.name || 'Your Name'}
              </h2>
              <p className="text-sm opacity-90" style={{ color: settings.accentColor }}>
                {remixSettings?.bio || template.suggestedBio}
              </p>

              {/* Links Preview */}
              <div className="space-y-3 w-full max-w-md mt-6">
                {(remixSettings?.links || template.defaultLinks).map((link, index) => (
                  <div
                    key={index}
                    className="backdrop-blur-sm px-4 py-3 text-center font-medium transition-transform hover:scale-105"
                    style={{
                      backgroundColor: settings.buttonBg,
                      color: settings.buttonColor,
                      borderRadius: settings.buttonStyle === 'rounded-full' ? '9999px' :
                                   settings.buttonStyle === 'rounded-2xl' ? '16px' :
                                   settings.buttonStyle === 'rounded-xl' ? '12px' :
                                   settings.buttonStyle === 'rounded-lg' ? '8px' : '6px',
                    }}
                  >
                    {link.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">What&apos;s Included</h3>
          <div className="space-y-3">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-gray-900 dark:text-white">✨ Features</h4>
              <ul className="space-y-2">
                {template.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Check className="w-4 h-4 text-green-500 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium mb-2 text-gray-900 dark:text-white">🔗 Pre-configured Links</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {template.defaultLinks.length} links ready to use
              </p>
              <ul className="space-y-1">
                {template.defaultLinks.map((link, index) => (
                  <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                    • {link.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
              <p className="text-sm text-purple-800 dark:text-purple-300">
                <strong>💡 Tip:</strong> You can customize everything after applying the template!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Remix Tab - Customization
 */
const RemixTab = ({ template, remixSettings, setRemixSettings }) => {
  const colorPresets = [
    { name: 'Original', value: template.theme.background },
    { name: 'Purple Dream', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Sunset', value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { name: 'Ocean', value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { name: 'Forest', value: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)' },
    { name: 'Peach', value: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' }
  ];

  const buttonStylePresets = [
    { name: 'Rounded', value: 'rounded-md' },
    { name: 'More Round', value: 'rounded-lg' },
    { name: 'Extra Round', value: 'rounded-xl' },
    { name: 'Super Round', value: 'rounded-2xl' },
    { name: 'Pill', value: 'rounded-full' }
  ];

  return (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Customization Options */}
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              🎨 Color Scheme
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setRemixSettings({...remixSettings, background: preset.value})}
                  className={`
                    relative h-20 rounded-lg overflow-hidden border-2 transition-all
                    ${remixSettings.background === preset.value 
                      ? 'border-purple-500 ring-2 ring-purple-200' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }
                  `}
                  style={{ background: preset.value }}
                >
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white text-xs font-medium drop-shadow">
                      {preset.name}
                    </span>
                  </div>
                  {remixSettings.background === preset.value && (
                    <div className="absolute top-1 right-1 bg-purple-500 text-white rounded-full p-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              🔘 Button Style
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {buttonStylePresets.map((style) => (
                <button
                  key={style.name}
                  onClick={() => setRemixSettings({...remixSettings, buttonStyle: style.value})}
                  className={`
                    px-4 py-3 text-sm font-medium transition-all
                    ${remixSettings.buttonStyle === style.value
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }
                    ${style.value}
                  `}
                >
                  {style.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              ✏️ Profile Info
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                  Display Name
                </label>
                <input
                  type="text"
                  value={remixSettings.name}
                  onChange={(e) => setRemixSettings({...remixSettings, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                  Bio
                </label>
                <textarea
                  value={remixSettings.bio}
                  onChange={(e) => setRemixSettings({...remixSettings, bio: e.target.value})}
                  rows={3}
                  maxLength={150}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {remixSettings.bio.length}/150 characters
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
            👁️ Live Preview
          </h3>
          <div 
            className="rounded-xl p-8 min-h-[500px] sticky top-4"
            style={{
              background: remixSettings.background,
              fontFamily: remixSettings.fontFamily
            }}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full" />
              <h2 className="text-xl font-bold" style={{ color: remixSettings.accentColor }}>
                {remixSettings.name}
              </h2>
              <p className="text-sm opacity-90" style={{ color: remixSettings.accentColor }}>
                {remixSettings.bio}
              </p>

              <div className="space-y-3 w-full max-w-md mt-6">
                {remixSettings.links.slice(0, 4).map((link, index) => (
                  <div
                    key={index}
                    className="backdrop-blur-sm px-4 py-3 text-center font-medium"
                    style={{
                      backgroundColor: remixSettings.buttonBg,
                      color: remixSettings.buttonColor,
                      borderRadius: remixSettings.buttonStyle === 'rounded-full' ? '9999px' :
                                   remixSettings.buttonStyle === 'rounded-2xl' ? '16px' :
                                   remixSettings.buttonStyle === 'rounded-xl' ? '12px' :
                                   remixSettings.buttonStyle === 'rounded-lg' ? '8px' : '6px',
                    }}
                  >
                    {link.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Details Tab
 */
const DetailsTab = ({ template }) => {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
          {template.name}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          {template.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {template.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
          <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
            Perfect For
          </h4>
          <p className="text-gray-700 dark:text-gray-300">
            This template is ideal for {template.industry.toLowerCase()} businesses and professionals
            looking for a {template.description.toLowerCase()}.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
          <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
            Suggested Bio
          </h4>
          <p className="text-gray-700 dark:text-gray-300 italic">
            &quot;{template.suggestedBio}&quot;
          </p>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
        <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
          What You&apos;ll Get
        </h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Features</h5>
            <ul className="space-y-2">
              {template.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Included Links</h5>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {template.defaultLinks.length} pre-configured links
            </p>
            <ul className="space-y-1">
              {template.defaultLinks.map((link, index) => (
                <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                  {link.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateRemixer;
