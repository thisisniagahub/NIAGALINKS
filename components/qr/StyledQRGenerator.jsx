/**
 * Styled QR Generator - Main Component
 * Complete QR code customization interface
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRPatternSelector from './QRPatternSelector';
import QRLogoUploader from './QRLogoUploader';
import QRGradientBuilder from './QRGradientBuilder';
import QRPresetSelector from './QRPresetSelector';

const StyledQRGenerator = ({ url, linkId, onGenerate }) => {
  const [activeTab, setActiveTab] = useState('presets');
  const [generating, setGenerating] = useState(false);
  const [qrPreview, setQrPreview] = useState(null);
  const [activePreset, setActivePreset] = useState(null);

  // QR Options State
  const [options, setOptions] = useState({
    width: 300,
    height: 300,
    dotsType: 'rounded',
    dotsColor: '#000000',
    cornersSquareType: 'extra-rounded',
    cornersDotType: 'dot',
    backgroundColor: '#ffffff',
    logo: null,
    logoSize: 0.4,
    gradientEnabled: false,
    gradient: null,
    format: 'png',
  });

  const tabs = [
    { id: 'presets', name: 'Presets', icon: '🎨' },
    { id: 'pattern', name: 'Pattern', icon: '⬛' },
    { id: 'colors', name: 'Colors', icon: '🎨' },
    { id: 'logo', name: 'Logo', icon: '🖼️' },
    { id: 'gradient', name: 'Gradient', icon: '🌈' },
  ];

  // Generate QR preview
  useEffect(() => {
    if (url) {
      generatePreview();
    }
  }, [url, options]);

  const generatePreview = async () => {
    try {
      setGenerating(true);
      
      const requestOptions = {
        ...options,
        dotsGradient: options.gradientEnabled ? options.gradient : null,
      };

      const response = await fetch('/api/qr/generate-styled', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          linkId,
          options: requestOptions,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate QR');

      const data = await response.json();
      setQrPreview(data.qr);
      
      if (onGenerate) {
        onGenerate(data.qr);
      }
    } catch (error) {
      console.error('QR Generation Error:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handlePresetSelect = async (type, presetId) => {
    setActivePreset({ type, id: presetId });
    
    if (type === 'custom') {
      // Reset to custom
      setOptions({
        ...options,
        dotsColor: '#000000',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
        gradientEnabled: false,
      });
      return;
    }

    try {
      const response = await fetch(`/api/qr/presets?type=${type}&preset=${presetId}`);
      const data = await response.json();
      
      if (data.preset) {
        setOptions({
          ...options,
          ...data.preset,
          gradientEnabled: !!data.preset.dotsGradient,
          gradient: data.preset.dotsGradient || options.gradient,
        });
      }
    } catch (error) {
      console.error('Preset load error:', error);
    }
  };

  const handleDownload = async (format) => {
    try {
      const response = await fetch('/api/qr/generate-styled', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          linkId,
          options: { ...options, format },
        }),
      });

      if (!response.ok) throw new Error('Failed to generate QR');

      const data = await response.json();
      
      // Create download link
      const link = document.createElement('a');
      link.href = data.qr.dataUrl;
      link.download = `qr-code-${linkId || 'custom'}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download QR code');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Customization Panel */}
      <div className="space-y-6">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 py-3 text-sm font-medium whitespace-nowrap transition-all
                  ${activeTab === tab.id
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-500 hover:text-gray-700'
                  }
                `}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {activeTab === 'presets' && (
              <QRPresetSelector
                onPresetSelect={handlePresetSelect}
                activePreset={activePreset}
              />
            )}

            {activeTab === 'pattern' && (
              <div className="space-y-6">
                <QRPatternSelector
                  value={options.dotsType}
                  onChange={(value) => setOptions({ ...options, dotsType: value })}
                  type="dots"
                />
                <QRPatternSelector
                  value={options.cornersSquareType}
                  onChange={(value) => setOptions({ ...options, cornersSquareType: value })}
                  type="corners"
                />
              </div>
            )}

            {activeTab === 'colors' && (
              <div className="space-y-6">
                {/* Dots Color */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    QR Code Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={options.dotsColor}
                      onChange={(e) => setOptions({ ...options, dotsColor: e.target.value })}
                      className="w-16 h-16 rounded-lg border-2 border-gray-200 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={options.dotsColor}
                      onChange={(e) => setOptions({ ...options, dotsColor: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="#000000"
                    />
                  </div>
                </div>

                {/* Background Color */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Background Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={options.backgroundColor}
                      onChange={(e) => setOptions({ ...options, backgroundColor: e.target.value })}
                      className="w-16 h-16 rounded-lg border-2 border-gray-200 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={options.backgroundColor}
                      onChange={(e) => setOptions({ ...options, backgroundColor: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="#FFFFFF"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'logo' && (
              <QRLogoUploader
                logo={options.logo}
                onLogoChange={(logo) => setOptions({ ...options, logo })}
                logoSize={options.logoSize}
                onLogoSizeChange={(size) => setOptions({ ...options, logoSize: size })}
              />
            )}

            {activeTab === 'gradient' && (
              <QRGradientBuilder
                gradient={options.gradient}
                onGradientChange={(gradient) => setOptions({ ...options, gradient })}
                enabled={options.gradientEnabled}
                onEnableChange={(enabled) => setOptions({ ...options, gradientEnabled: enabled })}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right: Preview & Export */}
      <div className="space-y-6">
        {/* Preview */}
        <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
          <div className="flex flex-col items-center justify-center">
            <label className="text-sm font-medium text-gray-700 mb-4">Preview</label>
            
            {generating ? (
              <div className="w-64 h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
              </div>
            ) : qrPreview ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white p-4 rounded-lg shadow-lg"
              >
                <img
                  src={qrPreview.dataUrl}
                  alt="QR Code Preview"
                  className="w-64 h-64"
                />
              </motion.div>
            ) : (
              <div className="w-64 h-64 flex items-center justify-center bg-gray-100 rounded-lg">
                <p className="text-gray-400 text-sm">Generate to see preview</p>
              </div>
            )}
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-xl p-6 border-2 border-gray-200 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Export</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDownload('png')}
              disabled={!qrPreview}
              className="px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Download PNG
            </button>
            <button
              onClick={() => handleDownload('svg')}
              disabled={!qrPreview}
              className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Download SVG
            </button>
            <button
              onClick={() => handleDownload('jpeg')}
              disabled={!qrPreview}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Download JPEG
            </button>
            <button
              onClick={() => handleDownload('webp')}
              disabled={!qrPreview}
              className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Download WebP
            </button>
          </div>

          {/* QR Info */}
          {qrPreview && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Size:</span>
                <span className="font-medium">{options.width}x{options.height}px</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span>Pattern:</span>
                <span className="font-medium capitalize">{options.dotsType}</span>
              </div>
              {options.logo && (
                <div className="flex items-center justify-between mt-2">
                  <span>Logo:</span>
                  <span className="font-medium text-green-600">✓ Included</span>
                </div>
              )}
              {options.gradientEnabled && (
                <div className="flex items-center justify-between mt-2">
                  <span>Gradient:</span>
                  <span className="font-medium text-green-600">✓ Enabled</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StyledQRGenerator;
