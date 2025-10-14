import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

/**
 * Voice Navigation Component
 * Enables voice-activated link navigation
 */
const VoiceNavigation = ({ links, onLinkClick }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    // Check for browser support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      initializeSpeechRecognition();
    }

    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const initializeSpeechRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      setIsListening(true);
      speak('Voice navigation activated. Say a link name or command.');
    };

    recognition.onresult = (event) => {
      const current = event.resultIndex;
      const transcript = event.results[current][0].transcript.toLowerCase();
      setTranscript(transcript);

      if (event.results[current].isFinal) {
        processCommand(transcript);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      
      if (event.error === 'no-speech') {
        toast.error('No speech detected. Please try again.');
      } else if (event.error === 'not-allowed') {
        toast.error('Microphone permission denied.');
      } else {
        toast.error(`Voice error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      setTranscript('');
    };

    recognitionRef.current = recognition;
  };

  const speak = (text, options = {}) => {
    if (!synthRef.current) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 1;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 0.8;
    
    synthRef.current.speak(utterance);
  };

  const processCommand = (command) => {
    // Remove common words for better matching
    const cleanCommand = command.replace(/^(open|go to|click|navigate to|show me)\s+/i, '');
    
    // Voice commands
    const commands = {
      'help': () => showHelp(),
      'list all': () => listAllLinks(),
      'list links': () => listAllLinks(),
      'stop': () => stopListening(),
      'cancel': () => stopListening(),
      'read bio': () => readBio(),
      'what can you do': () => showCapabilities(),
    };

    // Check for exact commands
    for (const [cmd, action] of Object.entries(commands)) {
      if (cleanCommand.includes(cmd)) {
        action();
        return;
      }
    }

    // Try to match with link titles
    const matchedLink = findBestMatch(cleanCommand, links);
    
    if (matchedLink) {
      navigateToLink(matchedLink);
    } else {
      speak(`Sorry, I couldn't find a link matching "${cleanCommand}". Try saying "list all" to hear available links.`);
    }
  };

  const findBestMatch = (query, links) => {
    const normalizedQuery = query.toLowerCase().trim();
    
    // Exact match
    const exactMatch = links.find(link => 
      link.title.toLowerCase() === normalizedQuery
    );
    if (exactMatch) return exactMatch;

    // Partial match
    const partialMatch = links.find(link =>
      link.title.toLowerCase().includes(normalizedQuery) ||
      normalizedQuery.includes(link.title.toLowerCase())
    );
    if (partialMatch) return partialMatch;

    // Fuzzy match (simple Levenshtein distance)
    const threshold = 3;
    for (const link of links) {
      if (levenshteinDistance(normalizedQuery, link.title.toLowerCase()) <= threshold) {
        return link;
      }
    }

    return null;
  };

  const levenshteinDistance = (str1, str2) => {
    const matrix = [];
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    return matrix[str2.length][str1.length];
  };

  const navigateToLink = (link) => {
    speak(`Opening ${link.title}`);
    setTimeout(() => {
      onLinkClick(link);
      window.open(link.url, '_blank');
    }, 1000);
  };

  const listAllLinks = () => {
    if (links.length === 0) {
      speak('No links available.');
      return;
    }

    const linkNames = links.map(link => link.title).join(', ');
    speak(`Available links are: ${linkNames}. Say a link name to open it.`);
  };

  const showHelp = () => {
    speak('You can say commands like: open followed by a link name, list all links, or stop to cancel. What would you like to do?');
    setShowCommands(true);
  };

  const showCapabilities = () => {
    speak('I can help you navigate links using your voice. Just say the name of any link, or ask me to list all available links. You can also say help for more commands.');
  };

  const readBio = () => {
    const bioElement = document.querySelector('[data-bio]');
    if (bioElement) {
      speak(bioElement.textContent);
    } else {
      speak('No bio available.');
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      speak('Voice navigation deactivated.');
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="fixed bottom-20 right-4 z-50">
      {/* Voice Control Button */}
      <button
        onClick={isListening ? stopListening : startListening}
        className={`
          group relative p-4 rounded-full shadow-lg transition-all duration-300
          ${isListening 
            ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
            : 'bg-blue-500 hover:bg-blue-600'
          }
        `}
        title={isListening ? 'Stop voice navigation' : 'Start voice navigation'}
      >
        {isListening ? (
          <MicOff className="w-6 h-6 text-white" />
        ) : (
          <Mic className="w-6 h-6 text-white" />
        )}
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
            {isListening ? 'Listening...' : 'Voice Navigation'}
          </div>
        </div>
      </button>

      {/* Listening Indicator */}
      {isListening && (
        <div className="absolute bottom-full right-0 mb-4 bg-white rounded-lg shadow-xl p-4 w-64">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Volume2 className="w-4 h-4 text-blue-500 mr-2 animate-pulse" />
              <span className="text-sm font-medium">Listening...</span>
            </div>
            <button
              onClick={stopListening}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {transcript && (
            <div className="text-sm text-gray-600 italic">
              &quot;{transcript}&quot;
            </div>
          )}
          
          <div className="mt-2 text-xs text-gray-500">
            Say &quot;help&quot; for commands
          </div>
        </div>
      )}

      {/* Commands Modal */}
      {showCommands && (
        <div className="absolute bottom-full right-0 mb-4 bg-white rounded-lg shadow-xl p-4 w-80 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Voice Commands</h3>
            <button
              onClick={() => setShowCommands(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-2">
            <div className="border-l-4 border-blue-500 pl-3 py-1">
              <div className="font-medium text-sm">Navigation</div>
              <div className="text-xs text-gray-600">
                &quot;Open [link name]&quot; - Opens specific link<br/>
                &quot;List all links&quot; - Hear all available links<br/>
                &quot;Read bio&quot; - Read the profile bio
              </div>
            </div>
            
            <div className="border-l-4 border-green-500 pl-3 py-1">
              <div className="font-medium text-sm">Control</div>
              <div className="text-xs text-gray-600">
                &quot;Help&quot; - Show available commands<br/>
                &quot;Stop&quot; or &quot;Cancel&quot; - Stop listening<br/>
                &quot;What can you do&quot; - Hear capabilities
              </div>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-3 py-1">
              <div className="font-medium text-sm">Tips</div>
              <div className="text-xs text-gray-600">
                • Speak clearly and naturally<br/>
                • Wait for the beep before speaking<br/>
                • Link names are not case-sensitive
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceNavigation;
