import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Rich Media Embed Component
 * Supports video, audio, and interactive content embeds
 */
const RichMediaEmbed = ({ link, className = '' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [embedType, setEmbedType] = useState(null);
  const [embedUrl, setEmbedUrl] = useState(null);

  useEffect(() => {
    detectEmbedType(link.url);
  }, [link.url]);

  const detectEmbedType = (url) => {
    // YouTube
    if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
      const videoId = extractYouTubeId(url);
      setEmbedType('youtube');
      setEmbedUrl(`https://www.youtube.com/embed/${videoId}`);
      return;
    }

    // Vimeo
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1].split('/')[0];
      setEmbedType('vimeo');
      setEmbedUrl(`https://player.vimeo.com/video/${videoId}`);
      return;
    }

    // Spotify
    if (url.includes('spotify.com/')) {
      const parts = url.split('/');
      const type = parts[3]; // track, album, playlist, episode
      const id = parts[4]?.split('?')[0];
      if (type && id) {
        setEmbedType('spotify');
        setEmbedUrl(`https://open.spotify.com/embed/${type}/${id}`);
      }
      return;
    }

    // SoundCloud
    if (url.includes('soundcloud.com/')) {
      setEmbedType('soundcloud');
      // SoundCloud requires API call to get embed URL
      fetchSoundCloudEmbed(url);
      return;
    }

    // Twitch
    if (url.includes('twitch.tv/')) {
      const channel = url.split('twitch.tv/')[1].split('/')[0];
      setEmbedType('twitch');
      setEmbedUrl(`https://player.twitch.tv/?channel=${channel}&parent=${window.location.hostname}`);
      return;
    }

    // TikTok
    if (url.includes('tiktok.com/')) {
      const videoId = url.split('/video/')[1]?.split('?')[0];
      if (videoId) {
        setEmbedType('tiktok');
        setEmbedUrl(`https://www.tiktok.com/embed/v2/${videoId}`);
      }
      return;
    }

    // Twitter/X
    if (url.includes('twitter.com/') || url.includes('x.com/')) {
      setEmbedType('twitter');
      // Twitter embeds require special handling
      return;
    }

    // Direct video/audio files
    if (url.match(/\.(mp4|webm|ogg|mp3|wav|m4a)$/i)) {
      const extension = url.split('.').pop().toLowerCase();
      if (['mp4', 'webm', 'ogg'].includes(extension)) {
        setEmbedType('video');
        setEmbedUrl(url);
      } else {
        setEmbedType('audio');
        setEmbedUrl(url);
      }
      return;
    }

    // Default: no embed
    setEmbedType(null);
    setEmbedUrl(null);
  };

  const extractYouTubeId = (url) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const fetchSoundCloudEmbed = async (url) => {
    try {
      const response = await fetch(`/api/embed/soundcloud?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      if (data.embedUrl) {
        setEmbedUrl(data.embedUrl);
      }
    } catch (error) {
      console.error('Failed to fetch SoundCloud embed:', error);
    }
  };

  const renderEmbed = () => {
    if (!embedType || !embedUrl) return null;

    switch (embedType) {
      case 'youtube':
      case 'vimeo':
        return (
          <div className="relative pb-[56.25%] h-0">
            <iframe
              src={`${embedUrl}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}`}
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        );

      case 'spotify':
        return (
          <iframe
            src={embedUrl}
            className="w-full h-[152px] rounded-lg"
            frameBorder="0"
            allow="encrypted-media"
          />
        );

      case 'soundcloud':
        return (
          <iframe
            src={embedUrl}
            className="w-full h-[166px] rounded-lg"
            frameBorder="0"
            scrolling="no"
          />
        );

      case 'twitch':
        return (
          <div className="relative pb-[56.25%] h-0">
            <iframe
              src={embedUrl}
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        );

      case 'tiktok':
        return (
          <div className="relative pb-[177.78%] h-0 max-w-[325px] mx-auto">
            <iframe
              src={embedUrl}
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        );

      case 'video':
        return (
          <video
            src={embedUrl}
            controls
            className="w-full rounded-lg"
            poster={link.mediaThumbnail}
            autoPlay={link.mediaEmbed?.autoplay}
            muted={isMuted}
            loop={link.mediaEmbed?.loop}
          />
        );

      case 'audio':
        return (
          <audio
            src={embedUrl}
            controls
            className="w-full"
            autoPlay={link.mediaEmbed?.autoplay}
          />
        );

      case 'twitter':
        return (
          <div className="twitter-embed" data-url={link.url}>
            {/* Twitter embed would be handled with Twitter's widget.js */}
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              View on Twitter
            </a>
          </div>
        );

      default:
        return null;
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <motion.div 
      className={`rich-media-embed ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {link.mediaThumbnail && !isPlaying && embedType === 'video' && (
        <div className="relative group cursor-pointer" onClick={togglePlay}>
          <img
            src={link.mediaThumbnail}
            alt={link.title}
            className="w-full rounded-lg"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg group-hover:bg-black/40 transition-colors">
            <Play className="w-16 h-16 text-white" />
          </div>
        </div>
      )}

      {(isPlaying || embedType !== 'video' || !link.mediaThumbnail) && renderEmbed()}

      {/* Custom Controls for certain embeds */}
      {embedType === 'video' && embedUrl && (
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={togglePlay}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button
            onClick={toggleMute}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ml-auto"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      )}
    </motion.div>
  );
};

/**
 * Media Preview Component
 * Shows a preview of the media content
 */
export const MediaPreview = ({ url, type, thumbnail }) => {
  const getPreviewIcon = () => {
    switch (type) {
      case 'video':
      case 'youtube':
      case 'vimeo':
      case 'twitch':
        return <Play className="w-8 h-8 text-white" />;
      case 'audio':
      case 'spotify':
      case 'soundcloud':
        return <Volume2 className="w-8 h-8 text-white" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative group">
      {thumbnail ? (
        <img
          src={thumbnail}
          alt="Media preview"
          className="w-full h-32 object-cover rounded-lg"
        />
      ) : (
        <div className="w-full h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg" />
      )}
      
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors rounded-lg">
        {getPreviewIcon()}
      </div>
      
      {type && (
        <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded">
          {type.toUpperCase()}
        </div>
      )}
    </div>
  );
};

export default RichMediaEmbed;
