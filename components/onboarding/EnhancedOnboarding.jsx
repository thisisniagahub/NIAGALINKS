import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  User, 
  Link as LinkIcon, 
  Eye, 
  Rocket,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useRouter } from 'next/router';
import Confetti from 'react-dom-confetti';
import { templates } from '@/lib/templates/template-library';

/**
 * Enhanced 5-Step Onboarding Wizard
 * Guides new users through complete profile setup
 */
const EnhancedOnboarding = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    handle: '',
    name: '',
    bio: '',
    image: null,
    selectedTemplate: null,
    links: [
      { title: '', url: '', isSocial: false },
      { title: '', url: '', isSocial: false },
      { title: '', url: '', isSocial: false }
    ]
  });

  const [errors, setErrors] = useState({});

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const confettiConfig = {
    angle: 90,
    spread: 360,
    startVelocity: 40,
    elementCount: 100,
    dragFriction: 0.12,
    duration: 3000,
    stagger: 3,
    width: '10px',
    height: '10px',
    colors: ['#a864fd', '#29cdff', '#78ff44', '#ff718d', '#fdff6a']
  };

  // Handle input changes
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  // Handle link changes
  const handleLinkChange = (index, field, value) => {
    const newLinks = [...formData.links];
    newLinks[index][field] = value;
    setFormData(prev => ({ ...prev, links: newLinks }));
  };

  // Validate current step
  const validateStep = () => {
    const newErrors = {};
    
    switch(currentStep) {
      case 1:
        if (!formData.handle || formData.handle.trim() === '') {
          newErrors.handle = 'Handle is required';
        } else if (!/^[a-zA-Z0-9_-]+$/.test(formData.handle)) {
          newErrors.handle = 'Handle can only contain letters, numbers, - and _';
        }
        break;
      
      case 3:
        if (!formData.name || formData.name.trim() === '') {
          newErrors.name = 'Name is required';
        }
        break;
      
      case 4:
        const validLinks = formData.links.filter(link => link.url);
        if (validLinks.length === 0) {
          newErrors.links = 'Add at least one link';
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Next step
  const nextStep = async () => {
    if (!validateStep()) return;
    
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  // Previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  // Check if handle is available
  const checkHandleAvailability = async (handle) => {
    try {
      const response = await axios.get(`/api/users/${handle}`);
      if (response.data) {
        setErrors({ handle: 'Handle is already taken' });
        return false;
      }
      return true;
    } catch (error) {
      // Handle not found = available
      return true;
    }
  };

  // Complete onboarding
  const completeOnboarding = async () => {
    setIsLoading(true);
    
    try {
      // 1. Check handle availability
      const isAvailable = await checkHandleAvailability(formData.handle);
      if (!isAvailable) {
        setIsLoading(false);
        setCurrentStep(1);
        return;
      }

      // 2. Update profile
      await axios.patch('/api/edit', {
        handle: formData.handle,
        name: formData.name,
        bio: formData.bio,
        image: formData.image
      });

      // 3. Apply template if selected
      if (formData.selectedTemplate) {
        await axios.post('/api/templates/apply', {
          templateId: formData.selectedTemplate.id
        });
      }

      // 4. Add links
      const validLinks = formData.links.filter(link => link.url);
      for (let i = 0; i < validLinks.length; i++) {
        await axios.post('/api/links', {
          ...validLinks[i],
          order: i
        });
      }

      // Success!
      setShowConfetti(true);
      toast.success('Profile created successfully! 🎉');
      
      setTimeout(() => {
        router.push('/admin');
      }, 2000);
      
    } catch (error) {
      console.error('Onboarding error:', error);
      toast.error(error.response?.data?.message || 'Failed to complete onboarding');
    } finally {
      setIsLoading(false);
    }
  };

  // Popular templates for step 2
  const popularTemplates = templates.slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            {/* Step 1: Handle */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Welcome to NIAGALINKS! 🎉</h2>
                  <p className="text-gray-600">
                    Let&apos;s create your unique link in bio page in just 5 simple steps
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Choose your unique handle
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">niagalinks.me/</span>
                    <input
                      type="text"
                      value={formData.handle}
                      onChange={(e) => handleChange('handle', e.target.value.toLowerCase())}
                      placeholder="yourname"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  {errors.handle && (
                    <p className="text-red-500 text-sm mt-2">{errors.handle}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    This will be your permanent URL. Choose wisely!
                  </p>
                </div>

                {/* Sample handles */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Need inspiration? Try these:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['johndoe', 'creative_designer', 'tech_guru', 'music_lover'].map(handle => (
                      <button
                        key={handle}
                        onClick={() => handleChange('handle', handle)}
                        className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm hover:border-purple-500 transition-colors"
                      >
                        {handle}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Choose Template */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Choose a Template</h2>
                  <p className="text-gray-600">
                    Start with a professionally designed template (you can customize later)
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Blank Option */}
                  <button
                    onClick={() => handleChange('selectedTemplate', null)}
                    className={`
                      p-4 border-2 rounded-lg transition-all
                      ${!formData.selectedTemplate
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="font-medium text-center">Start Blank</p>
                  </button>

                  {/* Templates */}
                  {popularTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => handleChange('selectedTemplate', template)}
                      className={`
                        p-4 border-2 rounded-lg transition-all
                        ${formData.selectedTemplate?.id === template.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <div 
                        className="aspect-[3/4] rounded-lg mb-3"
                        style={{ background: template.theme.background }}
                      />
                      <p className="font-medium text-center text-sm">{template.name}</p>
                      {formData.selectedTemplate?.id === template.id && (
                        <Check className="w-5 h-5 text-purple-500 mx-auto mt-2" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Profile Setup */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <User className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Setup Your Profile</h2>
                  <p className="text-gray-600">
                    Add your basic information
                  </p>
                </div>

                {/* Profile Image */}
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                      {formData.image ? (
                        <img src={formData.image} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-gray-400" />
                      )}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600">
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Display Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-2">{errors.name}</p>
                  )}
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio (Optional)
                  </label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    placeholder="Tell people about yourself..."
                    rows={3}
                    maxLength={150}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.bio.length}/150 characters
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Add Links */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <LinkIcon className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Add Your First Links</h2>
                  <p className="text-gray-600">
                    Add at least one link to get started (you can add more later)
                  </p>
                </div>

                {formData.links.map((link, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        Link {index + 1} {index === 0 && '*'}
                      </span>
                    </div>
                    
                    <input
                      type="text"
                      value={link.title}
                      onChange={(e) => handleLinkChange(index, 'title', e.target.value)}
                      placeholder="Link Title"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                ))}

                {errors.links && (
                  <p className="text-red-500 text-sm">{errors.links}</p>
                )}
              </div>
            )}

            {/* Step 5: Preview & Launch */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Rocket className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2">Ready to Launch! 🚀</h2>
                  <p className="text-gray-600">
                    Here&apos;s a preview of your profile
                  </p>
                </div>

                {/* Preview */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl p-8 text-white">
                  <div className="max-w-md mx-auto text-center space-y-4">
                    {/* Profile Image */}
                    <div className="w-20 h-20 bg-white/20 rounded-full mx-auto" />
                    
                    {/* Name & Bio */}
                    <div>
                      <h3 className="text-xl font-bold">{formData.name || 'Your Name'}</h3>
                      {formData.bio && (
                        <p className="text-sm text-white/80 mt-1">{formData.bio}</p>
                      )}
                    </div>

                    {/* Links */}
                    <div className="space-y-2 mt-6">
                      {formData.links.filter(l => l.url).map((link, index) => (
                        <div
                          key={index}
                          className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg"
                        >
                          {link.title || 'Link ' + (index + 1)}
                        </div>
                      ))}
                    </div>

                    {/* URL */}
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <p className="text-sm text-white/60">Your URL:</p>
                      <p className="font-mono text-purple-300">
                        niagalinks.me/{formData.handle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>🎉 You&apos;re all set!</strong> Click &quot;Launch Profile&quot; to go live.
                    You can customize everything later in your dashboard.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <button
                  onClick={prevStep}
                  className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
              )}

              <div className="flex-1" />

              {currentStep === 1 && (
                <button
                  onClick={() => router.push('/admin')}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Skip for now
                </button>
              )}

              {currentStep < totalSteps ? (
                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Next
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={completeOnboarding}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {isLoading ? (
                    'Creating...'
                  ) : (
                    <>
                      Launch Profile
                      <Rocket className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Confetti */}
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <Confetti active={showConfetti} config={confettiConfig} />
        </div>
      </div>
    </div>
  );
};

export default EnhancedOnboarding;
