/**
 * QR Studio - Professional QR Code Generator
 * Full-featured QR customization interface
 */

import { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with canvas/DOM
const StyledQRGenerator = dynamic(
  () => import('../components/qr/StyledQRGenerator'),
  { ssr: false }
);

export default function QRStudio() {
  const [url, setUrl] = useState('https://librelinks.app');
  const [generatedQR, setGeneratedQR] = useState(null);

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleGenerate = (qr) => {
    setGeneratedQR(qr);
  };

  return (
    <>
      <Head>
        <title>QR Studio - Professional QR Code Generator | LibreLinks</title>
        <meta name="description" content="Create beautiful, customizable QR codes with logos, gradients, and patterns" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  🎨 QR Studio
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Create professional QR codes with advanced styling
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  ✨ NEW!
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* URL Input */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter URL to Generate QR Code
              </label>
              <div className="flex gap-3">
                <input
                  type="url"
                  value={url}
                  onChange={handleUrlChange}
                  placeholder="https://example.com"
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
                />
                <button
                  onClick={() => handleGenerate(generatedQR)}
                  className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold shadow-md"
                >
                  Generate
                </button>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                💡 Tip: Shorter URLs work better for QR codes
              </p>
            </div>
          </motion.div>

          {/* QR Generator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-8 border-2 border-gray-200"
          >
            <StyledQRGenerator
              url={url}
              linkId="demo"
              onGenerate={handleGenerate}
            />
          </motion.div>

          {/* Features Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 border-2 border-indigo-200">
              <div className="text-3xl mb-3">🎨</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Custom Patterns
              </h3>
              <p className="text-sm text-gray-600">
                Choose from 6 different patterns: rounded, dots, classy, and more
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200">
              <div className="text-3xl mb-3">🖼️</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Logo Integration
              </h3>
              <p className="text-sm text-gray-600">
                Add your logo to the center of QR codes for brand recognition
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-6 border-2 border-pink-200">
              <div className="text-3xl mb-3">🌈</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Gradient Colors
              </h3>
              <p className="text-sm text-gray-600">
                Apply beautiful gradients with preset or custom colors
              </p>
            </div>
          </motion.div>

          {/* Usage Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              📚 How to Use QR Studio
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Quick Start:</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
                  <li>Enter your URL above</li>
                  <li>Choose a preset or customize manually</li>
                  <li>Preview updates automatically</li>
                  <li>Download in your preferred format</li>
                </ol>
              </div>
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Pro Tips:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-blue-700">
                  <li>Use high error correction for logos</li>
                  <li>Keep logos 30-40% of QR size</li>
                  <li>Test QR codes before printing</li>
                  <li>Use SVG for scalable quality</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Export Formats Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              📥 Export Formats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">🖼️</div>
                <h4 className="font-medium text-gray-900 mb-1">PNG</h4>
                <p className="text-xs text-gray-600">Best for web & digital use</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">📐</div>
                <h4 className="font-medium text-gray-900 mb-1">SVG</h4>
                <p className="text-xs text-gray-600">Scalable vector format</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">📷</div>
                <h4 className="font-medium text-gray-900 mb-1">JPEG</h4>
                <p className="text-xs text-gray-600">Smaller file size</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">🌐</div>
                <h4 className="font-medium text-gray-900 mb-1">WebP</h4>
                <p className="text-xs text-gray-600">Modern web format</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
