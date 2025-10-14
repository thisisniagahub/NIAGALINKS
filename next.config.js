/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: false, // Enable ESLint during production builds
  },
  output: 'standalone',

  // Bundle optimization
  experimental: {
    optimizeCss: true,
    // Enable SWC minification for better performance
    swcMinify: true,
  },

  // Image optimization
  images: {
    domains: [
      'images.unsplash.com',
      'via.placeholder.com',
      'avatars.githubusercontent.com',
      'lh3.googleusercontent.com',
      's2.svgbox.net', // For social icons in user profile
      ...(process.env.CUSTOM_IMAGE_DOMAINS?.split(',') || []), // Allow additional domains via environment variable
    ],
    formats: ['image/webp', 'image/avif'],
    // Configure image optimization limits
    minimumCacheTTL: 60,
    deviceSizes: [320, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compression
  compress: true,

  // Webpack optimization
  webpack: (config, { dev, isServer, nextRuntime }) => {
    // Bundle analyzer (only in development)
    if (dev && !isServer) {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'disabled',
          openAnalyzer: false,
        })
      );
    }

    // Enable tree shaking and other optimizations
    // Note: usedExports conflicts with cacheUnaffected, so we remove it
    // config.optimization.usedExports = true;
    config.optimization.providedExports = true;
    config.optimization.sideEffects = true;

    // More aggressive code splitting
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          // Separate React and React DOM to their own chunk
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
            name: 'react',
            chunks: 'all',
            priority: 20,
            enforce: true,
          },
          // Separate Next.js related packages
          next: {
            test: /[\\/]node_modules[\\/](@next|next)[\\/]/,
            name: 'next',
            chunks: 'all',
            priority: 19,
            enforce: true,
          },
          // Separate frequently used libraries
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 15,
            minChunks: 2,
          },
          // Separate components that are used across multiple pages
          common: {
            name: 'common',
            minChunks: Math.floor((process.env.PAGES_COUNT || 3) / 2), // At least used in half the pages
            priority: 10,
            reuseExistingChunk: true,
            enforce: true,
          },
          // Default cache group
          default: {
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
          // Large libraries should get their own chunks
          largeLibraries: {
            test: /[\\/]node_modules[\\/](axios|framer-motion|lucide-react|react-query|zustand)[\\/]/,
            name: 'large-libraries',
            chunks: 'all',
            priority: 18,
            enforce: true,
          },
        },
      };

      // Configure minimizers for production
      config.optimization.minimize = true;
    }

    // Enable webpack 5 features
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      fs: false, // Disable fs for client-side bundles
      path: false,
      os: false,
    };

    // Add support for additional file extensions
    config.resolve.extensions = [...config.resolve.extensions, '.ts', '.tsx'];

    return config;
  },

  // Performance configuration
  trailingSlash: false,
  generateBuildId: () => {
    // Generate a unique build ID based on commit hash or timestamp
    return process.env.GITHUB_SHA || Date.now().toString();
  },

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
    ];
  },

  // Configure redirects if needed
  async redirects() {
    return [
      // Add any necessary redirects here
      // Example:
      // {
      //   source: '/old-path',
      //   destination: '/new-path',
      //   permanent: true,
      // },
    ];
  },
};

module.exports = nextConfig;
