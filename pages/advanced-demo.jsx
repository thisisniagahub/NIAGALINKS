import { useState } from 'react';
import { 
  TrendingUp, Calendar, QrCode, Clock, Target, 
  Zap, Globe, Smartphone, Shield 
} from 'lucide-react';
import Head from 'next/head';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdvancedFeaturesDemo = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const features = [
    {
      id: 'analytics',
      icon: TrendingUp,
      title: 'AI Analytics Insights',
      description: 'Get AI-powered insights from your analytics data',
      color: 'from-green-600 to-emerald-600',
      status: '✅ Implemented',
    },
    {
      id: 'calendar',
      icon: Calendar,
      title: 'Content Calendar',
      description: '30-day AI-generated content strategy',
      color: 'from-purple-600 to-pink-600',
      status: '✅ Implemented',
    },
    {
      id: 'qr',
      icon: QrCode,
      title: 'Smart QR Codes',
      description: 'Generate & track custom QR codes for each link',
      color: 'from-blue-600 to-cyan-600',
      status: '✅ Implemented',
    },
    {
      id: 'scheduling',
      icon: Clock,
      title: 'Link Scheduling',
      description: 'Schedule links to appear/disappear automatically',
      color: 'from-orange-600 to-red-600',
      status: '✅ Implemented',
    },
    {
      id: 'geo',
      icon: Globe,
      title: 'Geo-Targeting',
      description: 'Show different links based on user location',
      color: 'from-indigo-600 to-purple-600',
      status: '✅ Implemented',
    },
    {
      id: 'device',
      icon: Smartphone,
      title: 'Device Targeting',
      description: 'Target links to mobile, desktop, or tablet users',
      color: 'from-pink-600 to-rose-600',
      status: '✅ Implemented',
    },
    {
      id: 'limits',
      icon: Target,
      title: 'Click Limits',
      description: 'Set maximum clicks per link',
      color: 'from-yellow-600 to-orange-600',
      status: '✅ Implemented',
    },
    {
      id: 'password',
      icon: Shield,
      title: 'Password Protection',
      description: 'Protect links with passwords',
      color: 'from-red-600 to-pink-600',
      status: '✅ Implemented',
    },
  ];

  return (
    <>
      <Head>
        <title>Advanced Features - LibreLinks</title>
      </Head>
      <Toaster position="top-center" />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <div className="bg-white shadow-md border-b">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  🚀 Phase 1: Advanced Features
                </h1>
                <p className="text-gray-600 text-lg">
                  Premium features now available - Powered by AI & Advanced Technologies
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                  ALL IMPLEMENTED ✓
                </div>
                <span className="text-sm text-gray-500">8 Advanced Features</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-blue-200"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-green-600">{feature.status}</span>
                    <Zap className="w-4 h-4 text-yellow-500" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Details Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 Implementation Details</h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-green-500 pl-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">✅ Database Schema Updated</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• Added scheduling fields (startDate, endDate, isScheduled)</li>
                  <li>• Added smart rules (geoTargeting, deviceTargeting, clickLimit)</li>
                  <li>• Added QR code support (qrCodeData, qrScans)</li>
                  <li>• Added ClickEvent model for detailed tracking</li>
                  <li>• Added analytics fields (uniqueClicks, qrScans)</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">✅ AI Services Enhanced</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• Analytics Insights Generation (AI-powered)</li>
                  <li>• 30-Day Content Calendar Generator</li>
                  <li>• A/B Testing Variations Generator</li>
                  <li>• Best Posting Times Predictor</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">✅ New Services Created</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• QRCodeService - Generate & style QR codes</li>
                  <li>• SchedulingService - Handle link scheduling logic</li>
                  <li>• SmartRulesService - Geo/device targeting & rules</li>
                </ul>
              </div>

              <div className="border-l-4 border-orange-500 pl-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">✅ API Endpoints Created</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• POST /api/ai/analytics-insights</li>
                  <li>• POST /api/ai/content-calendar</li>
                  <li>• POST /api/qr/generate</li>
                  <li>• POST /api/links/schedule</li>
                  <li>• GET /api/links/schedule</li>
                </ul>
              </div>

              <div className="border-l-4 border-pink-500 pl-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">✅ UI Components</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• AnalyticsInsights - AI-powered dashboard</li>
                  <li>• ContentCalendarGenerator - 30-day planner</li>
                  <li>• More components ready for integration</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-sm opacity-90">Features Implemented</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-sm opacity-90">AI Models Added</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="text-sm opacity-90">New API Routes</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">3</div>
              <div className="text-sm opacity-90">Service Classes</div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">🎯 What&apos;s Next?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">Phase 2</h3>
                <ul className="space-y-1 text-sm opacity-90">
                  <li>• Advanced Theme System</li>
                  <li>• Custom Fonts & Branding</li>
                  <li>• Email Capture System</li>
                  <li>• UTM Builder & Tracking</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2">Phase 3</h3>
                <ul className="space-y-1 text-sm opacity-90">
                  <li>• Public REST API</li>
                  <li>• Webhooks System</li>
                  <li>• Social Media Auto-Post</li>
                  <li>• Team Collaboration</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2">Phase 4</h3>
                <ul className="space-y-1 text-sm opacity-90">
                  <li>• E-commerce Integration</li>
                  <li>• White Label Solution</li>
                  <li>• Custom Domain Support</li>
                  <li>• Advanced Analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvancedFeaturesDemo;
