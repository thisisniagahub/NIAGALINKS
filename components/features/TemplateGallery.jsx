import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, Check, Eye, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { 
  templates, 
  templateCategories, 
  getTemplatesByCategory,
  searchTemplates,
  applyTemplate 
} from '@/lib/templates/template-library';

/**
 * Template Gallery Component
 * Browse and apply professional templates
 */
const TemplateGallery = ({ onApplyTemplate, currentTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTemplates, setFilteredTemplates] = useState(templates);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    filterTemplates();
  }, [selectedCategory, searchQuery, filterTemplates]);

  const filterTemplates = () => {
    let filtered = templates;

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
    setIsPreviewMode(true);
  };

  const handleApplyTemplate = async () => {
    if (!selectedTemplate) return;

    setIsApplying(true);
    
    try {
      // Apply template
      const templateData = applyTemplate(selectedTemplate);
      
      // Send to backend
      const response = await axios.post('/api/templates/apply', {
        templateId: selectedTemplate.id,
        templateData,
      });

      if (response.data.success) {
        toast.success(`Applied "${selectedTemplate.name}" template successfully!`);
        if (onApplyTemplate) {
          onApplyTemplate(templateData);
        }
        setIsPreviewMode(false);
      }
    } catch (error) {
      console.error('Failed to apply template:', error);
      toast.error('Failed to apply template. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="template-gallery">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Template Gallery</h2>
        <p className="text-gray-600">
          Choose from 100+ professional templates or start from scratch
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {templateCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors
                ${selectedCategory === category.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
                }
              `}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="group relative"
          >
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              {/* Template Preview */}
              <div 
                className="relative h-48 cursor-pointer"
                onClick={() => handlePreview(template)}
                style={{
                  background: template.theme.background,
                }}
              >
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Current template indicator */}
                {currentTemplate === template.id && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    Current
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs">
                  {templateCategories.find(c => c.id === template.category)?.name}
                </div>
              </div>

              {/* Template Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  {template.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {template.features.slice(0, 3).map((feature, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-100 px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handlePreview(template)}
                    className="flex-1 px-3 py-1.5 text-sm border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Preview
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTemplate(template);
                      handleApplyTemplate();
                    }}
                    className="flex-1 px-3 py-1.5 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Use This
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No templates found matching your criteria</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 text-blue-500 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Preview Modal */}
      <AnimatePresence>
        {isPreviewMode && selectedTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsPreviewMode(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{selectedTemplate.name}</h3>
                    <p className="text-gray-600">{selectedTemplate.description}</p>
                  </div>
                  <button
                    onClick={() => setIsPreviewMode(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Preview */}
                  <div>
                    <h4 className="font-semibold mb-3">Preview</h4>
                    <div 
                      className="rounded-lg p-6 h-96"
                      style={{
                        background: selectedTemplate.theme.background,
                        fontFamily: selectedTemplate.theme.fontFamily,
                      }}
                    >
                      {/* Sample Links */}
                      <div className="space-y-3">
                        {selectedTemplate.defaultLinks.map((link, index) => (
                          <div
                            key={index}
                            className="bg-white/90 backdrop-blur-sm p-3 text-center"
                            style={{
                              borderRadius: selectedTemplate.theme.buttonStyle === 'rounded-full' ? '9999px' :
                                           selectedTemplate.theme.buttonStyle === 'rounded-xl' ? '12px' :
                                           selectedTemplate.theme.buttonStyle === 'rounded-lg' ? '8px' :
                                           selectedTemplate.theme.buttonStyle === 'rounded-md' ? '6px' : '0px',
                            }}
                          >
                            {link.title}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <h4 className="font-semibold mb-3">Features</h4>
                    <ul className="space-y-2 mb-6">
                      {selectedTemplate.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-500 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="font-semibold mb-3">Includes</h4>
                    <p className="text-gray-600">
                      {selectedTemplate.defaultLinks.length} pre-configured links
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t">
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsPreviewMode(false)}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApplyTemplate}
                    disabled={isApplying}
                    className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
                  >
                    {isApplying ? 'Applying...' : 'Apply Template'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TemplateGallery;
