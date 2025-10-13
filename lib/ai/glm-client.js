import axios from 'axios';
import logger from '../logger.js';

class GLMClient {
  constructor() {
    this.apiKey = process.env.GLM_API_KEY;
    this.baseURL =
      process.env.GLM_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4';

    if (!this.apiKey) {
      logger.warn('GLM_API_KEY not found in environment variables');
    }
  }

  async chatAssistant(message, conversationHistory = [], userContext = {}) {
    try {
      if (!this.apiKey) {
        throw new Error('GLM API key not configured');
      }

      // Build conversation messages
      const messages = [
        {
          role: 'system',
          content: this.buildSystemPrompt(userContext),
        },
        ...conversationHistory,
        {
          role: 'user',
          content: message,
        },
      ];

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: 'glm-4',
          messages,
          temperature: 0.7,
          max_tokens: 1000,
          stream: false,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000, // 30 seconds timeout
        }
      );

      if (response.data && response.data.choices && response.data.choices[0]) {
        return response.data.choices[0].message.content;
      } else {
        throw new Error('Invalid response format from GLM API');
      }
    } catch (error) {
      logger.error({
        message: 'GLM API Error',
        error: error.message,
        response: error.response?.data,
      });

      // Fallback response if API fails
      return this.getFallbackResponse(message, userContext);
    }
  }

  buildSystemPrompt(userContext) {
    const { name, handle, linksCount, totalViews } = userContext;

    return `You are an AI assistant for Librelinks, a link-in-bio platform. You help users optimize their profiles, manage links, and improve their online presence.

User Context:
- Name: ${name || 'User'}
- Handle: @${handle || 'user'}
- Active Links: ${linksCount || 0}
- Total Profile Views: ${totalViews || 0}

You can help with:
1. Link optimization and suggestions
2. Profile customization advice
3. Analytics insights and improvements
4. SEO best practices for link-in-bio
5. Content strategy recommendations
6. Technical questions about the platform

Keep responses helpful, concise, and actionable. Focus on practical advice that users can implement immediately.`;
  }

  getFallbackResponse(message, userContext) {
    const { linksCount, totalViews } = userContext;

    // Simple keyword-based fallback responses
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('improve') || lowerMessage.includes('optimize')) {
      return `Here are some ways to improve your Librelinks profile:

1. **Link Organization**: Arrange your most important links at the top
2. **Descriptive Titles**: Use clear, action-oriented titles for your links
3. **Visual Appeal**: Choose a theme that matches your brand
4. **Regular Updates**: Keep your links fresh and relevant

You currently have ${linksCount || 0} active links and ${
        totalViews || 0
      } total views. Consider adding more engaging content to increase engagement!`;
    }

    if (lowerMessage.includes('analytics') || lowerMessage.includes('stats')) {
      return `Your current analytics show:
- Active Links: ${linksCount || 0}
- Total Profile Views: ${totalViews || 0}

To improve your analytics:
1. Share your profile link on social media
2. Add it to your email signature
3. Include it in your bio across platforms
4. Create engaging link titles that encourage clicks`;
    }

    if (lowerMessage.includes('theme') || lowerMessage.includes('customize')) {
      return `To customize your Librelinks profile:

1. **Color Palette**: Choose colors that represent your brand
2. **Button Style**: Select from rounded, square, or custom styles
3. **Layout**: Arrange links in the most logical order
4. **Social Links**: Add your social media profiles

Would you like specific advice on any of these customization options?`;
    }

    return `I'm here to help you optimize your Librelinks profile! You currently have ${
      linksCount || 0
    } active links and ${totalViews || 0} total views.

I can help you with:
- Link optimization strategies
- Profile customization tips
- Analytics insights
- Content recommendations

What specific aspect would you like to improve?`;
  }

  async generateBio(userContext) {
    try {
      const { name, linksCount, totalViews } = userContext;

      const prompt = `Generate a compelling bio for a link-in-bio profile. 
      User: ${name}
      Links: ${linksCount}
      Views: ${totalViews}
      
      Make it professional, engaging, and under 160 characters.`;

      return await this.chatAssistant(prompt, [], userContext);
    } catch (error) {
      logger.error('Error generating bio:', error);
      return `Welcome to my Librelinks profile! Check out my links below.`;
    }
  }

  async suggestLinkTitle(url, description = '') {
    try {
      const prompt = `Suggest a compelling title for this link: ${url}
      Description: ${description}
      
      Make it engaging, clear, and under 50 characters.`;

      return await this.chatAssistant(prompt, [], {});
    } catch (error) {
      logger.error('Error suggesting link title:', error);
      return 'Check this out!';
    }
  }
}

// Singleton instance
let glmClient = null;

export function getGLMClient() {
  if (!glmClient) {
    glmClient = new GLMClient();
  }
  return glmClient;
}

export default GLMClient;
