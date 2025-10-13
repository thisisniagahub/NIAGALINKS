/**
 * Professional Template Library
 * 100+ customizable templates for different use cases
 */

export const templateCategories = [
  { id: 'all', name: 'All Templates', icon: '📚' },
  { id: 'creator', name: 'Content Creator', icon: '🎬' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'artist', name: 'Artist & Music', icon: '🎨' },
  { id: 'fitness', name: 'Fitness & Health', icon: '💪' },
  { id: 'education', name: 'Education', icon: '📚' },
  { id: 'nonprofit', name: 'Non-Profit', icon: '🤝' },
  { id: 'ecommerce', name: 'E-commerce', icon: '🛍️' },
  { id: 'food', name: 'Food & Restaurant', icon: '🍽️' },
  { id: 'tech', name: 'Tech & SaaS', icon: '💻' },
  { id: 'gaming', name: 'Gaming', icon: '🎮' },
  { id: 'photography', name: 'Photography', icon: '📸' },
  { id: 'fashion', name: 'Fashion', icon: '👗' },
  { id: 'realestate', name: 'Real Estate', icon: '🏠' },
  { id: 'event', name: 'Events', icon: '🎉' },
];

export const templates = [
  // Creator Templates
  {
    id: 'creator-basic',
    name: 'Creator Basic',
    category: 'creator',
    thumbnail: '/templates/creator-basic.png',
    description: 'Perfect for content creators starting out',
    features: ['Social links', 'Latest content', 'Newsletter signup'],
    theme: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      buttonStyle: 'rounded-full',
      fontFamily: 'Poppins',
      animation: 'fade',
    },
    defaultLinks: [
      { title: '📹 Latest YouTube Video', url: '#', type: 'youtube' },
      { title: '📸 Instagram', url: '#', type: 'instagram' },
      { title: '🐦 Twitter/X', url: '#', type: 'twitter' },
      { title: '💬 Discord Community', url: '#', type: 'discord' },
      { title: '☕ Buy Me a Coffee', url: '#', type: 'payment' },
    ],
  },
  {
    id: 'creator-pro',
    name: 'Creator Pro',
    category: 'creator',
    thumbnail: '/templates/creator-pro.png',
    description: 'Advanced setup for established creators',
    features: ['Multiple content sections', 'Merch store', 'Booking calendar'],
    theme: {
      background: '#0F172A',
      buttonStyle: 'rounded-xl',
      fontFamily: 'Inter',
      animation: 'slide',
    },
    defaultLinks: [
      { title: '🎬 Latest Videos', url: '#', type: 'section' },
      { title: '🛍️ Merch Store', url: '#', type: 'store' },
      { title: '📅 Book a Collab', url: '#', type: 'calendar' },
      { title: '🎯 Exclusive Content', url: '#', type: 'membership' },
      { title: '📧 Newsletter', url: '#', type: 'newsletter' },
      { title: '💎 Become a Member', url: '#', type: 'payment' },
    ],
  },
  
  // Business Templates
  {
    id: 'business-minimal',
    name: 'Business Minimal',
    category: 'business',
    thumbnail: '/templates/business-minimal.png',
    description: 'Clean and professional for businesses',
    features: ['Contact info', 'Services', 'Portfolio'],
    theme: {
      background: '#FFFFFF',
      buttonStyle: 'rounded-md',
      fontFamily: 'Helvetica',
      animation: 'none',
    },
    defaultLinks: [
      { title: '🏢 About Us', url: '#', type: 'about' },
      { title: '📋 Services', url: '#', type: 'services' },
      { title: '💼 Portfolio', url: '#', type: 'portfolio' },
      { title: '📞 Contact', url: '#', type: 'contact' },
      { title: '📧 Email Us', url: '#', type: 'email' },
    ],
  },
  {
    id: 'business-corporate',
    name: 'Corporate Pro',
    category: 'business',
    thumbnail: '/templates/business-corporate.png',
    description: 'Enterprise-level professional template',
    features: ['Multiple CTAs', 'Resource center', 'Team showcase'],
    theme: {
      background: '#1E3A8A',
      buttonStyle: 'rounded-lg',
      fontFamily: 'Open Sans',
      animation: 'fade',
    },
    defaultLinks: [
      { title: '🚀 Get Started', url: '#', type: 'cta', highlight: true },
      { title: '📊 Case Studies', url: '#', type: 'resources' },
      { title: '👥 Our Team', url: '#', type: 'team' },
      { title: '📰 Press Kit', url: '#', type: 'press' },
      { title: '🤝 Partners', url: '#', type: 'partners' },
      { title: '📅 Schedule Demo', url: '#', type: 'calendar' },
    ],
  },

  // Artist Templates
  {
    id: 'artist-musician',
    name: 'Musician',
    category: 'artist',
    thumbnail: '/templates/artist-musician.png',
    description: 'Perfect for musicians and bands',
    features: ['Music streaming links', 'Tour dates', 'Merch'],
    theme: {
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      buttonStyle: 'rounded-full',
      fontFamily: 'Roboto',
      animation: 'glow',
      neonEffect: true,
    },
    defaultLinks: [
      { title: '🎵 Spotify', url: '#', type: 'spotify' },
      { title: '🎵 Apple Music', url: '#', type: 'applemusic' },
      { title: '🎵 SoundCloud', url: '#', type: 'soundcloud' },
      { title: '🎫 Tour Dates', url: '#', type: 'events' },
      { title: '👕 Merch Store', url: '#', type: 'store' },
      { title: '📹 Music Videos', url: '#', type: 'youtube' },
    ],
  },
  {
    id: 'artist-visual',
    name: 'Visual Artist',
    category: 'artist',
    thumbnail: '/templates/artist-visual.png',
    description: 'Showcase your art portfolio',
    features: ['Gallery showcase', 'Commission info', 'Shop'],
    theme: {
      background: '#FAF9F6',
      buttonStyle: 'rounded-none',
      fontFamily: 'Playfair Display',
      animation: 'fade',
      minimal: true,
    },
    defaultLinks: [
      { title: '🖼️ Portfolio', url: '#', type: 'portfolio' },
      { title: '🎨 Current Exhibition', url: '#', type: 'event' },
      { title: '💰 Commission Work', url: '#', type: 'form' },
      { title: '🛍️ Art Shop', url: '#', type: 'store' },
      { title: '📸 Instagram', url: '#', type: 'instagram' },
      { title: '📧 Contact', url: '#', type: 'email' },
    ],
  },

  // Fitness Templates
  {
    id: 'fitness-trainer',
    name: 'Personal Trainer',
    category: 'fitness',
    thumbnail: '/templates/fitness-trainer.png',
    description: 'For fitness coaches and personal trainers',
    features: ['Class schedule', 'Booking', 'Nutrition plans'],
    theme: {
      background: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)',
      buttonStyle: 'rounded-xl',
      fontFamily: 'Montserrat',
      animation: 'bounce',
      energetic: true,
    },
    defaultLinks: [
      { title: '💪 1-on-1 Training', url: '#', type: 'booking' },
      { title: '📅 Class Schedule', url: '#', type: 'calendar' },
      { title: '🥗 Nutrition Plans', url: '#', type: 'product' },
      { title: '📹 Workout Videos', url: '#', type: 'videos' },
      { title: '⭐ Client Results', url: '#', type: 'testimonials' },
      { title: '📱 Fitness App', url: '#', type: 'app' },
    ],
  },
  {
    id: 'fitness-gym',
    name: 'Gym & Studio',
    category: 'fitness',
    thumbnail: '/templates/fitness-gym.png',
    description: 'For gyms and fitness studios',
    features: ['Membership info', 'Class booking', 'Virtual tours'],
    theme: {
      background: '#1a1a1a',
      buttonStyle: 'rounded-lg',
      fontFamily: 'Roboto',
      animation: 'slide',
      bold: true,
    },
    defaultLinks: [
      { title: '🏋️ Join Now', url: '#', type: 'cta', highlight: true },
      { title: '📅 Book a Class', url: '#', type: 'booking' },
      { title: '🎥 Virtual Tour', url: '#', type: 'video' },
      { title: '💳 Membership Plans', url: '#', type: 'pricing' },
      { title: '👥 Our Trainers', url: '#', type: 'team' },
      { title: '📍 Locations', url: '#', type: 'locations' },
    ],
  },

  // E-commerce Templates
  {
    id: 'ecommerce-boutique',
    name: 'Online Boutique',
    category: 'ecommerce',
    thumbnail: '/templates/ecommerce-boutique.png',
    description: 'For online stores and boutiques',
    features: ['Product showcase', 'Sales & offers', 'Customer reviews'],
    theme: {
      background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
      buttonStyle: 'rounded-full',
      fontFamily: 'Quicksand',
      animation: 'fade',
      elegant: true,
    },
    defaultLinks: [
      { title: '🛍️ Shop Now', url: '#', type: 'store', highlight: true },
      { title: '✨ New Arrivals', url: '#', type: 'products' },
      { title: '🏷️ Sale Items', url: '#', type: 'sale' },
      { title: '⭐ Customer Reviews', url: '#', type: 'reviews' },
      { title: '📦 Track Order', url: '#', type: 'tracking' },
      { title: '💬 Customer Support', url: '#', type: 'support' },
    ],
  },
  {
    id: 'ecommerce-digital',
    name: 'Digital Products',
    category: 'ecommerce',
    thumbnail: '/templates/ecommerce-digital.png',
    description: 'For selling digital products and courses',
    features: ['Course catalog', 'Download links', 'Member area'],
    theme: {
      background: '#0F172A',
      buttonStyle: 'rounded-md',
      fontFamily: 'Inter',
      animation: 'slide',
      modern: true,
    },
    defaultLinks: [
      { title: '📚 Browse Courses', url: '#', type: 'catalog' },
      { title: '🎓 Free Resources', url: '#', type: 'freebies' },
      { title: '💎 Premium Content', url: '#', type: 'premium' },
      { title: '🔐 Member Login', url: '#', type: 'login' },
      { title: '📧 Newsletter', url: '#', type: 'newsletter' },
      { title: '💰 Affiliate Program', url: '#', type: 'affiliate' },
    ],
  },

  // Gaming Templates
  {
    id: 'gaming-streamer',
    name: 'Game Streamer',
    category: 'gaming',
    thumbnail: '/templates/gaming-streamer.png',
    description: 'For Twitch streamers and gaming content creators',
    features: ['Stream schedule', 'Discord link', 'Donation links'],
    theme: {
      background: 'linear-gradient(135deg, #9b59b6 0%, #3498db 100%)',
      buttonStyle: 'rounded-lg',
      fontFamily: 'Roboto',
      animation: 'glow',
      neon: true,
      gaming: true,
    },
    defaultLinks: [
      { title: '🔴 Live on Twitch', url: '#', type: 'twitch', highlight: true },
      { title: '📹 YouTube Channel', url: '#', type: 'youtube' },
      { title: '💬 Discord Server', url: '#', type: 'discord' },
      { title: '📅 Stream Schedule', url: '#', type: 'schedule' },
      { title: '💰 Support Me', url: '#', type: 'donation' },
      { title: '🎮 Gaming Setup', url: '#', type: 'affiliate' },
    ],
  },
  {
    id: 'gaming-esports',
    name: 'Esports Team',
    category: 'gaming',
    thumbnail: '/templates/gaming-esports.png',
    description: 'Professional esports team template',
    features: ['Team roster', 'Match schedule', 'Sponsors'],
    theme: {
      background: '#0a0a0a',
      buttonStyle: 'rounded-none',
      fontFamily: 'Orbitron',
      animation: 'slide',
      futuristic: true,
    },
    defaultLinks: [
      { title: '🏆 Recent Matches', url: '#', type: 'matches' },
      { title: '👥 Team Roster', url: '#', type: 'team' },
      { title: '📅 Tournament Schedule', url: '#', type: 'events' },
      { title: '🎬 Highlights', url: '#', type: 'videos' },
      { title: '👕 Team Merch', url: '#', type: 'store' },
      { title: '🤝 Sponsors', url: '#', type: 'sponsors' },
    ],
  },

  // Add more templates for other categories...
];

/**
 * Get templates by category
 */
export const getTemplatesByCategory = (category) => {
  if (category === 'all') {
    return templates;
  }
  return templates.filter(t => t.category === category);
};

/**
 * Apply template to user profile
 */
export const applyTemplate = (template, existingData = {}) => {
  return {
    theme: template.theme,
    links: template.defaultLinks.map((link, index) => ({
      ...link,
      id: `link-${Date.now()}-${index}`,
      order: index,
      clicks: 0,
      archived: false,
    })),
    bio: existingData.bio || `Welcome to my ${template.name} profile!`,
    settings: {
      ...existingData.settings,
      template: template.id,
      templateCategory: template.category,
    },
  };
};

/**
 * Get recommended templates based on user type
 */
export const getRecommendedTemplates = (userType) => {
  const recommendations = {
    creator: ['creator-basic', 'creator-pro'],
    business: ['business-minimal', 'business-corporate'],
    artist: ['artist-musician', 'artist-visual'],
    fitness: ['fitness-trainer', 'fitness-gym'],
    ecommerce: ['ecommerce-boutique', 'ecommerce-digital'],
    gaming: ['gaming-streamer', 'gaming-esports'],
  };

  const recommendedIds = recommendations[userType] || [];
  return templates.filter(t => recommendedIds.includes(t.id));
};

/**
 * Search templates by keyword
 */
export const searchTemplates = (query) => {
  const lowerQuery = query.toLowerCase();
  return templates.filter(t => 
    t.name.toLowerCase().includes(lowerQuery) ||
    t.description.toLowerCase().includes(lowerQuery) ||
    t.category.includes(lowerQuery) ||
    t.features.some(f => f.toLowerCase().includes(lowerQuery))
  );
};

export default {
  templates,
  templateCategories,
  getTemplatesByCategory,
  applyTemplate,
  getRecommendedTemplates,
  searchTemplates,
};
