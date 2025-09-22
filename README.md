# Hello World in Multiple Languages 🌍

A beautiful, interactive web application that displays "Hello World" in over 100 languages with text-to-speech functionality, translation features, and custom text input capabilities.

## ✨ Features

### 🌐 Multilingual Support
- **100+ Languages**: Support for major world languages including English, Spanish, French, German, Chinese, Japanese, Arabic, Hindi, and many more
- **Regional Variants**: Includes regional language variants (e.g., British English, Canadian French, Brazilian Portuguese)
- **Language Categories**: Organized by Major Languages, European, Asian, South Asian, Central Asian, African, and Regional Variants

### 🔊 Text-to-Speech (TTS)
- **Dual TTS Engine**: Uses both ResponsiveVoice API (free) and Web Speech API as fallback
- **Customizable Speech Settings**: Adjustable speech rate, pitch, and volume
- **Voice Selection**: Auto-selects best voice for each language or manual voice selection
- **Smart Language Detection**: Automatically detects language from text input

### 🔄 Translation Features
- **Real-time Translation**: Translate text between different languages
- **Multiple Translation Services**: LibreTranslate and MyMemory API integration with fallback to word mapping
- **Language Auto-detection**: Automatically detects source language
- **Translation Examples**: Quick-start examples for common phrases
- **Audio Playback**: Listen to both source and translated text

### ✍️ Custom Text Input
- **Free-form Text**: Enter any text in any language
- **Character Counter**: Real-time character count display
- **Language Detection**: Shows detected language for your input
- **Example Sentences**: Pre-loaded examples in multiple languages

### 🎨 Interactive UI
- **Modern Design**: Beautiful gradient backgrounds and glass-morphism effects
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Accessibility**: Keyboard navigation and high contrast mode support

## 🚀 Quick Start

### Prerequisites
- Modern web browser with JavaScript enabled
- Internet connection (for TTS and translation APIs)

### Installation

1. **Clone or download** this repository
2. **Open** `index.html` in your web browser
3. **That's it!** No build process or dependencies required

### Development Setup

If you want to run a local development server:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or use the simple HTTP server
npm run serve
```

## 🎯 Usage

### Basic Usage
1. **Select a Language**: Choose from the dropdown menu or click "Random Language"
2. **Listen to Pronunciation**: Click the "Listen" button to hear the greeting
3. **Explore All Languages**: Scroll through the grid of all available greetings

### Translation Features
1. **Enter Text**: Type or paste text in the translation input field
2. **Select Languages**: Choose source and target languages (or use auto-detect)
3. **Translate**: Click "Translate" or press Ctrl+Enter
4. **Listen**: Use the audio buttons to hear source and translated text
5. **Copy**: Copy translations to clipboard

### Custom Text
1. **Enter Any Text**: Type sentences, paragraphs, or any text in any language
2. **Auto-detection**: The app will detect the language automatically
3. **Listen**: Click "Speak Custom Text" to hear your text
4. **Examples**: Click example buttons for quick text insertion

### Speech Settings
- **Rate**: Adjust speech speed (0.5x to 2x)
- **Pitch**: Modify voice pitch (0.5x to 2x)
- **Volume**: Control audio volume (0 to 1)
- **Voice**: Select specific voices or use auto-selection

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern features
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Web APIs**: Speech Synthesis API, Clipboard API
- **External APIs**: ResponsiveVoice TTS, LibreTranslate, MyMemory

### Browser Support
- Chrome 33+
- Firefox 49+
- Safari 7+
- Edge 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Features
- **Optimized DOM**: Cached DOM elements for better performance
- **Lazy Loading**: Voices loaded when available
- **Error Handling**: Graceful fallbacks for API failures
- **Memory Management**: Proper cleanup of speech synthesis

## 📁 Project Structure

```
helloworld/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── package.json        # NPM configuration and scripts
└── README.md          # This file
```

## 🎨 Customization

### Adding New Languages
Edit the `LANGUAGES` object in `script.js`:

```javascript
const LANGUAGES = {
    // Add your language
    'xx': { 
        greeting: "Your Greeting", 
        name: "Language Name", 
        category: "category" 
    }
};
```

### Styling
- Modify `styles.css` for visual customization
- All colors use CSS custom properties for easy theming
- Responsive breakpoints can be adjusted in the media queries

### TTS Configuration
- Adjust voice mappings in the `VOICE_MAP` object
- Modify speech settings ranges in the HTML
- Add new TTS providers by extending the speech functions

## 🔧 Available Scripts

```bash
# Development server with live reload
npm run dev

# Simple HTTP server
npm run serve

# Code formatting
npm run format

# Linting
npm run lint

# HTML validation
npm run validate
```

## 🌟 Key Features Explained

### Language Detection Algorithm
The app uses a sophisticated language detection system:
1. **Script Detection**: Identifies writing systems (Latin, Cyrillic, Arabic, etc.)
2. **Word Frequency**: Analyzes common words in different languages
3. **Regional Variants**: Distinguishes between language variants (e.g., British vs American English)

### TTS Fallback System
1. **Primary**: ResponsiveVoice API (free, no API key required)
2. **Fallback**: Web Speech API (browser native)
3. **Voice Selection**: Smart voice matching based on language codes
4. **Error Handling**: Graceful degradation if TTS fails

### Translation Pipeline
1. **LibreTranslate**: Free, open-source translation service
2. **MyMemory**: Backup translation API
3. **Word Mapping**: Local dictionary for common phrases
4. **Error Recovery**: Multiple fallback strategies

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Add Languages**: Contribute translations for missing languages
2. **Improve Detection**: Enhance the language detection algorithm
3. **UI/UX**: Suggest design improvements or accessibility enhancements
4. **Bug Reports**: Report issues or unexpected behavior
5. **Documentation**: Improve this README or add code comments

### Adding a New Language
1. Add the language to the `LANGUAGES` object in `script.js`
2. Add the language to both HTML select elements
3. Update the `VOICE_MAP` if needed
4. Test the TTS functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ResponsiveVoice**: Free TTS API service
- **LibreTranslate**: Open-source translation service
- **MyMemory**: Translation API service
- **Web Speech API**: Browser-native speech synthesis
- **Language Data**: Compiled from various linguistic sources

## 🐛 Known Issues

- Some languages may not have available TTS voices in all browsers
- Translation accuracy depends on the external API services
- Very long text may have reduced TTS quality
- Some regional language variants may not be perfectly distinguished

## 🔮 Future Enhancements

- [ ] Offline mode with service worker
- [ ] More TTS providers and voice options
- [ ] Language learning features (pronunciation practice)
- [ ] Export functionality (audio files, translations)
- [ ] User preferences and settings persistence
- [ ] More translation services integration
- [ ] Advanced language detection with machine learning
- [ ] Social features (share greetings, translations)

## 📞 Support

If you encounter any issues or have questions:

1. Check the browser console for error messages
2. Ensure you have a stable internet connection
3. Try refreshing the page
4. Test in a different browser
5. Check if JavaScript is enabled

---

**Made with ❤️ for language learners and global communication**

*"Hello World" - the first program we all write, now in 100+ languages!*
