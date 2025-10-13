# 🤖 AI Features Documentation

LibreLinks now includes powerful AI features powered by **GLM-4.6** (Zhipu AI) to help users optimize their profiles and links.

## 🌟 Features Overview

### 1. **AI Chat Assistant** 🗨️

A floating chat widget that provides real-time assistance to users.

**Location:** Available on all admin pages (floating bottom-right)

**Capabilities:**

- Profile optimization tips
- Link management advice
- Analytics interpretation
- SEO recommendations
- General questions about the platform

**How to use:**

1. Click the AI sparkle button (bottom-right)
2. Type your question or use quick prompts
3. Get instant AI-powered responses

---

### 2. **AI Bio Generator** ✍️

Generates creative and engaging bio suggestions based on user information.

**Location:** Settings page, below the bio textarea

**Features:**

- 3 different bio suggestions per generation
- Multiple tone options (Professional, Casual, Creative, Witty)
- Character count optimization (<150 chars)
- One-click apply to profile

**How to use:**

1. Go to Settings page
2. Click "AI Bio Generator" button
3. Fill in occupation and interests (optional)
4. Select desired tone
5. Click "Generate Bios"
6. Choose and apply your favorite suggestion

---

### 3. **Link Title Optimizer** 🎯

Suggests better, more engaging titles for your links using AI.

**Location:** Add Link & Edit Link modals

**Features:**

- Action-oriented title suggestions
- SEO-optimized recommendations
- Includes short description suggestions
- Based on URL analysis

**How to use:**

1. Enter the URL first
2. Click "Get AI title suggestions"
3. Review the suggested title and description
4. Click "Use this title" to apply

---

### 4. **Profile Analyzer** 📊

Comprehensive AI analysis of your entire profile with actionable recommendations.

**Location:** Admin dashboard (top of page)

**Provides:**

- Profile strength score (0-100)
- 3-5 specific, actionable recommendations
- Missing elements identification
- Engagement improvement tips

**How to use:**

1. Click "AI Profile Analysis" button
2. Wait for AI to analyze your profile
3. Review recommendations
4. Copy analysis for reference if needed

---

## 🔧 Technical Details

### API Configuration

Add these environment variables to your `.env` file:

```env
GLM_API_KEY=your_api_key_here
GLM_API_BASE_URL=https://open.bigmodel.cn/api/paas/v4
```

Get your API key from: https://open.bigmodel.cn/

### API Endpoints

All AI endpoints are protected and require authentication:

- `POST /api/ai/chat` - Chat assistant
- `POST /api/ai/generate-bio` - Bio generation
- `POST /api/ai/suggest-title` - Link title suggestions
- `POST /api/ai/analyze-profile` - Profile analysis

### File Structure

```
lib/
  └── ai/
      └── glm-client.js         # GLM-4.6 API client

pages/api/
  └── ai/
      ├── chat.js               # Chat assistant endpoint
      ├── generate-bio.js       # Bio generation endpoint
      ├── suggest-title.js      # Title suggestions endpoint
      └── analyze-profile.js    # Profile analysis endpoint

components/
  └── ai/
      ├── AIChatWidget.jsx      # Floating chat widget
      ├── BioGenerator.jsx      # Bio generation UI
      ├── LinkTitleSuggester.jsx # Link title suggestions UI
      └── ProfileAnalyzer.jsx   # Profile analysis UI
```

---

## 🎨 UI/UX Details

### Design Principles

- **Non-intrusive**: Floating widgets that don't block content
- **Contextual**: AI features appear where they're most useful
- **Fast**: Quick response times with loading indicators
- **Clear**: Easy-to-understand suggestions and recommendations

### Color Scheme

- Primary gradient: Blue (#2563EB) to Purple (#9333EA)
- Uses existing LibreLinks design system
- Consistent with Framer Motion animations

---

## 🔒 Security & Privacy

- All AI requests require user authentication
- API key is stored server-side only (never exposed to client)
- User data is sent to Zhipu AI for processing
- No conversation history is stored permanently
- Rate limiting should be implemented in production

---

## 📈 Future Enhancements

Potential features to add:

1. **Content Ideas Generator**

   - Generate content ideas based on user's niche
   - Suggest trending topics

2. **Smart Link Suggestions**

   - Analyze profile and suggest missing platforms
   - Recommend optimal link ordering

3. **Analytics Insights**

   - AI-powered analytics interpretation
   - Automated performance reports
   - Trend predictions

4. **A/B Testing Suggestions**

   - Test different titles
   - Suggest best performing variations

5. **Multi-language Support**

   - Generate bios in different languages
   - Localized recommendations

6. **SEO Optimization**

   - Keyword suggestions
   - Meta description generation
   - OG image recommendations

7. **Voice Input**
   - Voice-to-text for chat
   - Hands-free profile editing

---

## 🐛 Troubleshooting

### Common Issues

**AI features not working:**

- Check if `GLM_API_KEY` is set in `.env`
- Verify API key is valid
- Check console for error messages

**Slow responses:**

- GLM-4.6 API might be experiencing high load
- Check your internet connection
- Consider implementing caching

**Error messages:**

- "Unauthorized" - User not logged in
- "Failed to communicate with AI service" - API key issue or network problem
- "Failed to generate suggestions" - Invalid input or API error

### Debug Mode

To enable debug logging, add to your API routes:

```javascript
console.log('AI Request:', { message, context });
console.log('AI Response:', response.data);
```

---

## 📚 Resources

- [GLM-4.6 Documentation](https://open.bigmodel.cn/dev/api)
- [Zhipu AI Platform](https://open.bigmodel.cn/)
- [LibreLinks Repository](https://github.com/urdadx/librelinks)

---

## 🤝 Contributing

To add new AI features:

1. Create a new method in `lib/ai/glm-client.js`
2. Add a corresponding API endpoint in `pages/api/ai/`
3. Create UI component in `components/ai/`
4. Integrate into relevant pages
5. Update this documentation

---

## 📝 License

AI features are part of LibreLinks and follow the same MIT license.

---

**Made with ❤️ and AI by the LibreLinks community**
