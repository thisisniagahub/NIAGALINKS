/**
 * NIAGALINKS Business Templates Library
 * Comprehensive templates for all business types
 */

export const businessTemplates = {
  // ==================== E-COMMERCE ====================
  ecommerce: [
    {
      id: 'ecom-modern-shop',
      name: 'Modern Shop',
      category: 'ecommerce',
      description: 'Perfect for online stores and product sellers',
      industry: 'E-commerce',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Inter, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.2)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '🛍️ Shop Now',
          url: 'https://shop.example.com',
          isSocial: false,
        },
        {
          title: '🎁 New Arrivals',
          url: 'https://shop.example.com/new',
          isSocial: false,
        },
        {
          title: '💳 Special Offers',
          url: 'https://shop.example.com/deals',
          isSocial: false,
        },
        {
          title: '📦 Track Order',
          url: 'https://shop.example.com/tracking',
          isSocial: false,
        },
        {
          title: '📱 Instagram Shop',
          url: 'https://instagram.com/yourshop',
          isSocial: true,
        },
        {
          title: '💬 WhatsApp Support',
          url: 'https://wa.me/1234567890',
          isSocial: true,
        },
      ],
      features: [
        'Product showcase',
        'Order tracking',
        'Social shopping',
        'Customer support',
      ],
      suggestedBio:
        'Quality products delivered to your door 🚚 | Free shipping on orders over $50 💝',
      tags: ['ecommerce', 'shop', 'store', 'products', 'online-shopping'],
    },
    {
      id: 'ecom-boutique',
      name: 'Boutique Elegance',
      category: 'ecommerce',
      description: 'Elegant design for fashion and lifestyle brands',
      industry: 'E-commerce',
      theme: {
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        buttonStyle: 'rounded-full',
        fontFamily: 'Playfair Display, serif',
        buttonColor: '#8b5e3c',
        buttonBg: '#ffffff',
        accentColor: '#8b5e3c',
      },
      defaultLinks: [
        {
          title: '👗 Latest Collection',
          url: 'https://boutique.example.com',
          isSocial: false,
        },
        {
          title: '✨ Featured Items',
          url: 'https://boutique.example.com/featured',
          isSocial: false,
        },
        {
          title: '🎨 Style Guide',
          url: 'https://boutique.example.com/guide',
          isSocial: false,
        },
        {
          title: '📸 Lookbook',
          url: 'https://boutique.example.com/lookbook',
          isSocial: false,
        },
      ],
      features: [
        'Fashion-forward',
        'Lookbook integration',
        'Style guide',
        'Premium feel',
      ],
      suggestedBio:
        'Curated fashion for the modern woman ✨ | Sustainable & Stylish 🌿',
      tags: ['fashion', 'boutique', 'clothing', 'style', 'lifestyle'],
    },
  ],

  // ==================== RESTAURANT & F&B ====================
  restaurant: [
    {
      id: 'rest-modern-dining',
      name: 'Modern Dining',
      category: 'restaurant',
      description: 'Perfect for restaurants, cafes, and food businesses',
      industry: 'Food & Beverage',
      theme: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Poppins, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.25)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '🍽️ View Menu',
          url: 'https://restaurant.example.com/menu',
          isSocial: false,
        },
        {
          title: '📞 Make Reservation',
          url: 'https://restaurant.example.com/reserve',
          isSocial: false,
        },
        {
          title: '🚚 Order Delivery',
          url: 'https://ubereats.com/restaurant',
          isSocial: false,
        },
        {
          title: '📍 Location & Hours',
          url: 'https://maps.google.com',
          isSocial: false,
        },
        {
          title: '⭐ Reviews',
          url: 'https://yelp.com/restaurant',
          isSocial: false,
        },
        {
          title: '📸 Instagram',
          url: 'https://instagram.com/restaurant',
          isSocial: true,
        },
      ],
      features: [
        'Menu showcase',
        'Online ordering',
        'Reservations',
        'Location integration',
      ],
      suggestedBio:
        'Fine dining experience in the heart of the city 🍷 | Open daily 11AM-10PM 🕐',
      tags: ['restaurant', 'food', 'dining', 'menu', 'reservation'],
    },
    {
      id: 'cafe-cozy',
      name: 'Cozy Cafe',
      category: 'restaurant',
      description: 'Warm and inviting for coffee shops and bakeries',
      industry: 'Food & Beverage',
      theme: {
        background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        buttonStyle: 'rounded-2xl',
        fontFamily: 'Quicksand, sans-serif',
        buttonColor: '#5d4037',
        buttonBg: '#ffffff',
        accentColor: '#5d4037',
      },
      defaultLinks: [
        {
          title: '☕ Coffee Menu',
          url: 'https://cafe.example.com/coffee',
          isSocial: false,
        },
        {
          title: '🥐 Pastries & Snacks',
          url: 'https://cafe.example.com/food',
          isSocial: false,
        },
        {
          title: '📱 Order Ahead',
          url: 'https://order.cafe.example.com',
          isSocial: false,
        },
        {
          title: '🎵 Events Calendar',
          url: 'https://cafe.example.com/events',
          isSocial: false,
        },
      ],
      features: [
        'Cozy atmosphere',
        'Menu display',
        'Event promotion',
        'Order ahead',
      ],
      suggestedBio:
        'Your neighborhood coffee spot ☕ | Fresh pastries daily 🥐 | Free WiFi 📶',
      tags: ['cafe', 'coffee', 'bakery', 'pastries', 'breakfast'],
    },
  ],

  // ==================== CONTENT CREATOR / INFLUENCER ====================
  creator: [
    {
      id: 'creator-vibrant',
      name: 'Content Vibrant',
      category: 'creator',
      description: 'Perfect for YouTubers, TikTokers, and content creators',
      industry: 'Content Creation',
      theme: {
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        buttonStyle: 'rounded-full',
        fontFamily: 'Montserrat, sans-serif',
        buttonColor: '#2d3436',
        buttonBg: '#ffffff',
        accentColor: '#2d3436',
      },
      defaultLinks: [
        {
          title: '📺 YouTube Channel',
          url: 'https://youtube.com/@creator',
          isSocial: true,
        },
        {
          title: '🎵 Latest Video',
          url: 'https://youtu.be/video',
          isSocial: false,
        },
        {
          title: '📸 Instagram',
          url: 'https://instagram.com/creator',
          isSocial: true,
        },
        {
          title: '🎭 TikTok',
          url: 'https://tiktok.com/@creator',
          isSocial: true,
        },
        {
          title: '🎁 Support Me',
          url: 'https://patreon.com/creator',
          isSocial: false,
        },
        {
          title: '🛍️ Merch Store',
          url: 'https://shop.example.com',
          isSocial: false,
        },
      ],
      features: [
        'Social media focus',
        'Latest content',
        'Monetization links',
        'Brand deals',
      ],
      suggestedBio:
        'Creating content that makes you smile 😊 | 1M+ subscribers 🎉 | Business: creator@email.com 📧',
      tags: ['creator', 'youtube', 'influencer', 'content', 'social-media'],
    },
    {
      id: 'creator-minimal',
      name: 'Clean Creator',
      category: 'creator',
      description: 'Minimalist design for professional content creators',
      industry: 'Content Creation',
      theme: {
        background: '#ffffff',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Inter, sans-serif',
        buttonColor: '#000000',
        buttonBg: '#f3f4f6',
        accentColor: '#000000',
      },
      defaultLinks: [
        {
          title: 'Latest Content',
          url: 'https://link.example.com',
          isSocial: false,
        },
        {
          title: 'YouTube',
          url: 'https://youtube.com/@creator',
          isSocial: true,
        },
        {
          title: 'Twitter',
          url: 'https://twitter.com/creator',
          isSocial: true,
        },
        {
          title: 'Newsletter',
          url: 'https://newsletter.example.com',
          isSocial: false,
        },
      ],
      features: [
        'Clean aesthetic',
        'Professional',
        'Newsletter integration',
        'Multi-platform',
      ],
      suggestedBio:
        'Digital Creator | Tech & Lifestyle | Building in public 🚀',
      tags: ['minimal', 'creator', 'professional', 'clean', 'modern'],
    },
  ],

  // ==================== MUSICIAN / ARTIST ====================
  musician: [
    {
      id: 'music-neon',
      name: 'Neon Vibes',
      category: 'musician',
      description: 'Bold and energetic for musicians and DJs',
      industry: 'Music & Entertainment',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Bebas Neue, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.15)',
        accentColor: '#00ff88',
      },
      defaultLinks: [
        {
          title: '🎵 Listen on Spotify',
          url: 'https://open.spotify.com/artist',
          isSocial: true,
        },
        {
          title: '🎧 Apple Music',
          url: 'https://music.apple.com/artist',
          isSocial: true,
        },
        {
          title: '🎬 Music Videos',
          url: 'https://youtube.com/artist',
          isSocial: true,
        },
        {
          title: '🎟️ Tour Dates',
          url: 'https://artist.example.com/tour',
          isSocial: false,
        },
        { title: '👕 Merch', url: 'https://shop.example.com', isSocial: false },
        {
          title: '📱 TikTok',
          url: 'https://tiktok.com/@artist',
          isSocial: true,
        },
      ],
      features: [
        'Streaming links',
        'Tour promotion',
        'Merch store',
        'Social presence',
      ],
      suggestedBio:
        'Independent Artist 🎤 | New Album OUT NOW 🔥 | Booking: booking@example.com 📧',
      tags: ['music', 'artist', 'musician', 'dj', 'entertainment'],
    },
    {
      id: 'music-acoustic',
      name: 'Acoustic Soul',
      category: 'musician',
      description: 'Warm and authentic for acoustic and indie artists',
      industry: 'Music & Entertainment',
      theme: {
        background: 'linear-gradient(135deg, #e3ffe7 0%, #d9e7ff 100%)',
        buttonStyle: 'rounded-2xl',
        fontFamily: 'Lora, serif',
        buttonColor: '#3e2723',
        buttonBg: 'rgba(255, 255, 255, 0.9)',
        accentColor: '#3e2723',
      },
      defaultLinks: [
        {
          title: '🎸 Latest Single',
          url: 'https://song.link/latest',
          isSocial: false,
        },
        {
          title: '🎼 All Music Platforms',
          url: 'https://linktr.ee/music',
          isSocial: false,
        },
        {
          title: '📸 Instagram',
          url: 'https://instagram.com/artist',
          isSocial: true,
        },
        {
          title: '☕ Support My Music',
          url: 'https://buymeacoffee.com/artist',
          isSocial: false,
        },
      ],
      features: [
        'Authentic vibe',
        'Multi-platform streaming',
        'Fan support',
        'Storytelling',
      ],
      suggestedBio:
        'Singer-songwriter | Telling stories through music 🎸 | Nashville, TN 🌟',
      tags: ['acoustic', 'indie', 'singer', 'songwriter', 'folk'],
    },
  ],

  // ==================== REAL ESTATE ====================
  realEstate: [
    {
      id: 're-professional',
      name: 'Real Estate Pro',
      category: 'realestate',
      description: 'Professional design for realtors and agencies',
      industry: 'Real Estate',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Roboto, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.2)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '🏠 View Listings',
          url: 'https://realtor.example.com/listings',
          isSocial: false,
        },
        {
          title: '💰 Get Home Valuation',
          url: 'https://realtor.example.com/valuation',
          isSocial: false,
        },
        {
          title: '📅 Schedule Viewing',
          url: 'https://calendly.com/realtor',
          isSocial: false,
        },
        {
          title: '📧 Contact Me',
          url: 'mailto:realtor@example.com',
          isSocial: false,
        },
        {
          title: '⭐ Client Reviews',
          url: 'https://zillow.com/profile',
          isSocial: false,
        },
        {
          title: '📱 Instagram Tours',
          url: 'https://instagram.com/realtor',
          isSocial: true,
        },
      ],
      features: [
        'Listing showcase',
        'Lead generation',
        'Virtual tours',
        'Testimonials',
      ],
      suggestedBio:
        'Helping you find your dream home 🏡 | 15+ years experience | Top 1% Agent 🏆',
      tags: ['realestate', 'realtor', 'property', 'homes', 'agent'],
    },
  ],

  // ==================== FITNESS / COACH ====================
  fitness: [
    {
      id: 'fit-energetic',
      name: 'Fitness Energy',
      category: 'fitness',
      description: 'Dynamic design for fitness coaches and gyms',
      industry: 'Health & Fitness',
      theme: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Oswald, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(0, 0, 0, 0.3)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '💪 Training Programs',
          url: 'https://coach.example.com/programs',
          isSocial: false,
        },
        {
          title: '📱 Free Workout Guide',
          url: 'https://coach.example.com/guide',
          isSocial: false,
        },
        {
          title: '🥗 Meal Plans',
          url: 'https://coach.example.com/nutrition',
          isSocial: false,
        },
        {
          title: '📅 Book Consultation',
          url: 'https://calendly.com/coach',
          isSocial: false,
        },
        {
          title: '📸 Transformation Stories',
          url: 'https://instagram.com/coach',
          isSocial: true,
        },
        {
          title: '🎥 YouTube Workouts',
          url: 'https://youtube.com/@coach',
          isSocial: true,
        },
      ],
      features: [
        'Program showcase',
        'Nutrition guides',
        'Booking system',
        'Success stories',
      ],
      suggestedBio:
        'Certified Personal Trainer 💪 | Transform Your Body & Mind | 1000+ Clients Trained 🔥',
      tags: ['fitness', 'coach', 'gym', 'training', 'health'],
    },
  ],

  // ==================== BEAUTY / SALON ====================
  beauty: [
    {
      id: 'beauty-glam',
      name: 'Beauty Glam',
      category: 'beauty',
      description: 'Elegant design for beauty salons and makeup artists',
      industry: 'Beauty & Wellness',
      theme: {
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        buttonStyle: 'rounded-full',
        fontFamily: 'Playfair Display, serif',
        buttonColor: '#8b5e3c',
        buttonBg: '#ffffff',
        accentColor: '#8b5e3c',
      },
      defaultLinks: [
        {
          title: '💅 Book Appointment',
          url: 'https://booksy.com/salon',
          isSocial: false,
        },
        {
          title: '💄 Services & Pricing',
          url: 'https://salon.example.com/services',
          isSocial: false,
        },
        {
          title: '🎨 Portfolio',
          url: 'https://instagram.com/salon',
          isSocial: true,
        },
        {
          title: '⭐ Client Reviews',
          url: 'https://yelp.com/salon',
          isSocial: false,
        },
        {
          title: '🎁 Gift Cards',
          url: 'https://salon.example.com/giftcards',
          isSocial: false,
        },
        {
          title: '📍 Location',
          url: 'https://maps.google.com',
          isSocial: false,
        },
      ],
      features: [
        'Appointment booking',
        'Service menu',
        'Portfolio gallery',
        'Gift cards',
      ],
      suggestedBio:
        'Luxury Beauty Experience ✨ | Certified Makeup Artist | Walk-ins Welcome 💕',
      tags: ['beauty', 'salon', 'makeup', 'nails', 'spa'],
    },
  ],

  // ==================== TECH / STARTUP ====================
  tech: [
    {
      id: 'tech-modern',
      name: 'Tech Modern',
      category: 'tech',
      description: 'Clean and professional for tech companies and startups',
      industry: 'Technology',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Inter, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.15)',
        accentColor: '#00ff88',
      },
      defaultLinks: [
        {
          title: '🚀 Product Demo',
          url: 'https://product.example.com/demo',
          isSocial: false,
        },
        {
          title: '📱 Download App',
          url: 'https://app.example.com/download',
          isSocial: false,
        },
        {
          title: '📚 Documentation',
          url: 'https://docs.example.com',
          isSocial: false,
        },
        {
          title: '💼 Careers',
          url: 'https://careers.example.com',
          isSocial: false,
        },
        {
          title: '📧 Contact Sales',
          url: 'mailto:sales@example.com',
          isSocial: false,
        },
        {
          title: '🐦 Twitter',
          url: 'https://twitter.com/startup',
          isSocial: true,
        },
      ],
      features: [
        'Product showcase',
        'Documentation',
        'App download',
        'Professional',
      ],
      suggestedBio:
        'Building the future of [industry] 🚀 | Backed by top VCs | Join 10K+ users 💻',
      tags: ['tech', 'startup', 'saas', 'app', 'software'],
    },
  ],

  // ==================== EDUCATION ====================
  education: [
    {
      id: 'edu-academy',
      name: 'Learning Academy',
      category: 'education',
      description:
        'Professional design for teachers and educational institutions',
      industry: 'Education',
      theme: {
        background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Nunito, sans-serif',
        buttonColor: '#2c3e50',
        buttonBg: '#ffffff',
        accentColor: '#2c3e50',
      },
      defaultLinks: [
        {
          title: '📚 Online Courses',
          url: 'https://academy.example.com/courses',
          isSocial: false,
        },
        {
          title: '🎓 Free Resources',
          url: 'https://academy.example.com/resources',
          isSocial: false,
        },
        {
          title: '📅 Live Classes Schedule',
          url: 'https://academy.example.com/schedule',
          isSocial: false,
        },
        {
          title: '💬 Student Community',
          url: 'https://discord.gg/academy',
          isSocial: false,
        },
        {
          title: '📧 Enroll Now',
          url: 'https://academy.example.com/enroll',
          isSocial: false,
        },
        {
          title: '🎬 YouTube Tutorials',
          url: 'https://youtube.com/@academy',
          isSocial: true,
        },
      ],
      features: [
        'Course catalog',
        'Free resources',
        'Community access',
        'Enrollment',
      ],
      suggestedBio:
        'Empowering learners worldwide 📚 | 50K+ students | Expert instructors 🎓',
      tags: ['education', 'learning', 'courses', 'teacher', 'academy'],
    },
  ],

  // ==================== PHOTOGRAPHY ====================
  photography: [
    {
      id: 'photo-portfolio',
      name: 'Photo Portfolio',
      category: 'photography',
      description: 'Stunning design for photographers and visual artists',
      industry: 'Photography',
      theme: {
        background: 'linear-gradient(135deg, #000000 0%, #434343 100%)',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Raleway, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.1)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '📸 Portfolio',
          url: 'https://photographer.example.com/portfolio',
          isSocial: false,
        },
        {
          title: '💍 Wedding Photography',
          url: 'https://photographer.example.com/weddings',
          isSocial: false,
        },
        {
          title: '📅 Book a Session',
          url: 'https://calendly.com/photographer',
          isSocial: false,
        },
        {
          title: '💰 Pricing',
          url: 'https://photographer.example.com/pricing',
          isSocial: false,
        },
        {
          title: '📱 Instagram',
          url: 'https://instagram.com/photographer',
          isSocial: true,
        },
        {
          title: '📧 Contact',
          url: 'mailto:photo@example.com',
          isSocial: false,
        },
      ],
      features: [
        'Portfolio showcase',
        'Booking system',
        'Pricing transparency',
        'Gallery',
      ],
      suggestedBio:
        "Capturing life's precious moments 📸 | Award-winning photographer | Worldwide availability 🌍",
      tags: ['photography', 'photographer', 'portfolio', 'visual', 'art'],
    },
  ],

  // ==================== EVENTS ====================
  events: [
    {
      id: 'event-planner',
      name: 'Event Planner',
      category: 'events',
      description: 'Perfect for event planners and venues',
      industry: 'Events & Entertainment',
      theme: {
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        buttonStyle: 'rounded-2xl',
        fontFamily: 'Poppins, sans-serif',
        buttonColor: '#2d3436',
        buttonBg: '#ffffff',
        accentColor: '#2d3436',
      },
      defaultLinks: [
        {
          title: '🎉 Upcoming Events',
          url: 'https://events.example.com/upcoming',
          isSocial: false,
        },
        {
          title: '🎫 Buy Tickets',
          url: 'https://eventbrite.com/event',
          isSocial: false,
        },
        {
          title: '📅 Private Events',
          url: 'https://events.example.com/private',
          isSocial: false,
        },
        {
          title: '📍 Venue Info',
          url: 'https://events.example.com/venue',
          isSocial: false,
        },
        {
          title: '📸 Event Photos',
          url: 'https://instagram.com/events',
          isSocial: true,
        },
        {
          title: '📧 Plan Your Event',
          url: 'mailto:events@example.com',
          isSocial: false,
        },
      ],
      features: [
        'Event calendar',
        'Ticket sales',
        'Venue info',
        'Photo galleries',
      ],
      suggestedBio:
        "Creating unforgettable experiences 🎉 | 500+ successful events | Let's celebrate! 🎊",
      tags: ['events', 'planner', 'venue', 'entertainment', 'party'],
    },
  ],

  // ==================== GAMING ====================
  gaming: [
    {
      id: 'gaming-stream',
      name: 'Gaming Stream',
      category: 'gaming',
      description: 'Bold design for gamers and streamers',
      industry: 'Gaming & Esports',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Rajdhani, sans-serif',
        buttonColor: '#00ff88',
        buttonBg: 'rgba(0, 0, 0, 0.5)',
        accentColor: '#00ff88',
      },
      defaultLinks: [
        {
          title: '🎮 Twitch Live',
          url: 'https://twitch.tv/gamer',
          isSocial: true,
        },
        {
          title: '📺 YouTube Gaming',
          url: 'https://youtube.com/@gamer',
          isSocial: true,
        },
        {
          title: '🎯 Discord Server',
          url: 'https://discord.gg/gamer',
          isSocial: false,
        },
        {
          title: '💜 Support Me',
          url: 'https://streamlabs.com/gamer',
          isSocial: false,
        },
        {
          title: '🎁 Merch Store',
          url: 'https://shop.example.com',
          isSocial: false,
        },
        {
          title: '🐦 Twitter',
          url: 'https://twitter.com/gamer',
          isSocial: true,
        },
      ],
      features: ['Stream links', 'Community', 'Donations', 'Merchandise'],
      suggestedBio:
        'Professional Gamer 🎮 | Streaming daily | Join the squad! 🔥',
      tags: ['gaming', 'gamer', 'streamer', 'twitch', 'esports'],
    },
  ],

  // ==================== NON-PROFIT ====================
  nonprofit: [
    {
      id: 'nonprofit-cause',
      name: 'Make a Difference',
      category: 'nonprofit',
      description: 'Inspiring design for non-profits and charities',
      industry: 'Non-Profit',
      theme: {
        background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        buttonStyle: 'rounded-xl',
        fontFamily: 'Open Sans, sans-serif',
        buttonColor: '#2c5f2d',
        buttonBg: '#ffffff',
        accentColor: '#2c5f2d',
      },
      defaultLinks: [
        {
          title: '❤️ Donate Now',
          url: 'https://donate.example.org',
          isSocial: false,
        },
        {
          title: '🤝 Volunteer',
          url: 'https://volunteer.example.org',
          isSocial: false,
        },
        {
          title: '📰 Our Mission',
          url: 'https://example.org/mission',
          isSocial: false,
        },
        {
          title: '📊 Impact Report',
          url: 'https://example.org/impact',
          isSocial: false,
        },
        {
          title: '📧 Newsletter',
          url: 'https://example.org/newsletter',
          isSocial: false,
        },
        {
          title: '📱 Follow Us',
          url: 'https://instagram.com/nonprofit',
          isSocial: true,
        },
      ],
      features: [
        'Donation integration',
        'Volunteer signup',
        'Impact stories',
        'Newsletter',
      ],
      suggestedBio:
        'Making the world a better place 🌍 | Join our mission | Every donation counts 💚',
      tags: ['nonprofit', 'charity', 'cause', 'donation', 'volunteer'],
    },
  ],

  // ==================== FASHION ====================
  fashion: [
    {
      id: 'fashion-runway',
      name: 'Fashion Runway',
      category: 'fashion',
      description: 'Chic design for fashion designers and stylists',
      industry: 'Fashion',
      theme: {
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        buttonStyle: 'rounded-full',
        fontFamily: 'Playfair Display, serif',
        buttonColor: '#000000',
        buttonBg: '#ffffff',
        accentColor: '#000000',
      },
      defaultLinks: [
        {
          title: '👗 Latest Collection',
          url: 'https://fashion.example.com/collection',
          isSocial: false,
        },
        {
          title: '🎨 Lookbook 2024',
          url: 'https://fashion.example.com/lookbook',
          isSocial: false,
        },
        {
          title: '🛍️ Shop Online',
          url: 'https://shop.example.com',
          isSocial: false,
        },
        {
          title: '📸 Instagram',
          url: 'https://instagram.com/fashion',
          isSocial: true,
        },
        {
          title: '✨ Book Styling Session',
          url: 'https://calendly.com/stylist',
          isSocial: false,
        },
        {
          title: '💌 Fashion Tips Blog',
          url: 'https://blog.example.com',
          isSocial: false,
        },
      ],
      features: [
        'Collection showcase',
        'Style guides',
        'Online shopping',
        'Personal styling',
      ],
      suggestedBio:
        'Fashion Designer & Stylist ✨ | Sustainable Fashion Advocate | NYC 🗽',
      tags: ['fashion', 'designer', 'style', 'clothing', 'runway'],
    },
  ],

  // ==================== PROFESSIONAL SERVICES ====================
  professional: [
    {
      id: 'prof-consultant',
      name: 'Professional Consultant',
      category: 'professional',
      description: 'Corporate design for consultants and professionals',
      industry: 'Professional Services',
      theme: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonStyle: 'rounded-lg',
        fontFamily: 'Roboto, sans-serif',
        buttonColor: '#ffffff',
        buttonBg: 'rgba(255, 255, 255, 0.2)',
        accentColor: '#ffffff',
      },
      defaultLinks: [
        {
          title: '💼 Services',
          url: 'https://consultant.example.com/services',
          isSocial: false,
        },
        {
          title: '📅 Book Consultation',
          url: 'https://calendly.com/consultant',
          isSocial: false,
        },
        {
          title: '📚 Free Resources',
          url: 'https://consultant.example.com/resources',
          isSocial: false,
        },
        {
          title: '⭐ Client Testimonials',
          url: 'https://consultant.example.com/testimonials',
          isSocial: false,
        },
        {
          title: '💼 LinkedIn',
          url: 'https://linkedin.com/in/consultant',
          isSocial: true,
        },
        {
          title: '📧 Contact',
          url: 'mailto:consultant@example.com',
          isSocial: false,
        },
      ],
      features: [
        'Service showcase',
        'Booking system',
        'Testimonials',
        'Professional network',
      ],
      suggestedBio:
        'Business Consultant | MBA, Harvard | Helping businesses grow 📈 | 20+ years experience',
      tags: ['consultant', 'professional', 'business', 'corporate', 'services'],
    },
  ],
};

// Template categories
export const templateCategories = [
  { id: 'all', name: 'All Templates', icon: '🎨', count: 0 },
  { id: 'ecommerce', name: 'E-commerce', icon: '🛍️', count: 0 },
  { id: 'restaurant', name: 'Food & Beverage', icon: '🍽️', count: 0 },
  { id: 'creator', name: 'Content Creator', icon: '📺', count: 0 },
  { id: 'musician', name: 'Music & Artist', icon: '🎵', count: 0 },
  { id: 'realestate', name: 'Real Estate', icon: '🏠', count: 0 },
  { id: 'fitness', name: 'Fitness & Health', icon: '💪', count: 0 },
  { id: 'beauty', name: 'Beauty & Wellness', icon: '💄', count: 0 },
  { id: 'tech', name: 'Tech & Startup', icon: '🚀', count: 0 },
  { id: 'education', name: 'Education', icon: '📚', count: 0 },
  { id: 'photography', name: 'Photography', icon: '📸', count: 0 },
  { id: 'events', name: 'Events', icon: '🎉', count: 0 },
  { id: 'gaming', name: 'Gaming', icon: '🎮', count: 0 },
  { id: 'nonprofit', name: 'Non-Profit', icon: '❤️', count: 0 },
  { id: 'fashion', name: 'Fashion', icon: '👗', count: 0 },
  { id: 'professional', name: 'Professional', icon: '💼', count: 0 },
];

// Flatten all templates into single array
export const allTemplates = Object.values(businessTemplates).flat();

// Update category counts
templateCategories.forEach((cat) => {
  if (cat.id === 'all') {
    cat.count = allTemplates.length;
  } else {
    cat.count = allTemplates.filter((t) => t.category === cat.id).length;
  }
});

// Helper functions
export const getTemplatesByCategory = (categoryId) => {
  if (categoryId === 'all') return allTemplates;
  return allTemplates.filter((template) => template.category === categoryId);
};

export const getTemplateById = (templateId) => {
  return allTemplates.find((template) => template.id === templateId);
};

export const searchTemplates = (query) => {
  const lowerQuery = query.toLowerCase();
  return allTemplates.filter(
    (template) =>
      template.name.toLowerCase().includes(lowerQuery) ||
      template.description.toLowerCase().includes(lowerQuery) ||
      template.industry.toLowerCase().includes(lowerQuery) ||
      template.tags.some((tag) => tag.includes(lowerQuery))
  );
};

export const getFeaturedTemplates = (limit = 6) => {
  // Return diverse templates from different categories
  const featured = [];
  const categories = Object.keys(businessTemplates);

  categories.forEach((cat) => {
    if (businessTemplates[cat].length > 0) {
      featured.push(businessTemplates[cat][0]);
    }
  });

  return featured.slice(0, limit);
};
