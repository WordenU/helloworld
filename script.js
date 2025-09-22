// Optimized language data structure
const LANGUAGES = {
    // Major languages
    en: { greeting: "Hello World", name: "English", category: "major" },
    es: { greeting: "Hola Mundo", name: "Spanish", category: "major" },
    fr: { greeting: "Bonjour le Monde", name: "French", category: "major" },
    de: { greeting: "Hallo Welt", name: "German", category: "major" },
    it: { greeting: "Ciao Mondo", name: "Italian", category: "major" },
    pt: { greeting: "Olá Mundo", name: "Portuguese", category: "major" },
    ru: { greeting: "Привет Мир", name: "Russian", category: "major" },
    ja: { greeting: "こんにちは世界", name: "Japanese", category: "major" },
    ko: { greeting: "안녕하세요 세계", name: "Korean", category: "major" },
    zh: { greeting: "你好世界", name: "Chinese", category: "major" },
    ar: { greeting: "مرحبا بالعالم", name: "Arabic", category: "major" },
    hi: { greeting: "नमस्ते दुनिया", name: "Hindi", category: "major" },
    
    // European languages
    nl: { greeting: "Hallo Wereld", name: "Dutch", category: "european" },
    sv: { greeting: "Hej Världen", name: "Swedish", category: "european" },
    no: { greeting: "Hei Verden", name: "Norwegian", category: "european" },
    da: { greeting: "Hej Verden", name: "Danish", category: "european" },
    fi: { greeting: "Hei Maailma", name: "Finnish", category: "european" },
    pl: { greeting: "Cześć Świecie", name: "Polish", category: "european" },
    tr: { greeting: "Merhaba Dünya", name: "Turkish", category: "european" },
    he: { greeting: "שלום עולם", name: "Hebrew", category: "european" },
    uk: { greeting: "Привіт Світ", name: "Ukrainian", category: "european" },
    cs: { greeting: "Ahoj Světe", name: "Czech", category: "european" },
    sk: { greeting: "Ahoj Svet", name: "Slovak", category: "european" },
    hu: { greeting: "Helló Világ", name: "Hungarian", category: "european" },
    ro: { greeting: "Salut Lume", name: "Romanian", category: "european" },
    bg: { greeting: "Здравей Свят", name: "Bulgarian", category: "european" },
    hr: { greeting: "Pozdrav Svijete", name: "Croatian", category: "european" },
    sr: { greeting: "Здраво Свете", name: "Serbian", category: "european" },
    el: { greeting: "Γεια σας Κόσμε", name: "Greek", category: "european" },
    et: { greeting: "Tere Maailm", name: "Estonian", category: "european" },
    lv: { greeting: "Sveika Pasaule", name: "Latvian", category: "european" },
    lt: { greeting: "Labas Pasauli", name: "Lithuanian", category: "european" },
    is: { greeting: "Halló Heimur", name: "Icelandic", category: "european" },
    ga: { greeting: "Dia dhuit a Dhomhain", name: "Irish", category: "european" },
    cy: { greeting: "Helo Byd", name: "Welsh", category: "european" },
    eu: { greeting: "Kaixo Mundua", name: "Basque", category: "european" },
    ca: { greeting: "Hola Món", name: "Catalan", category: "european" },
    sl: { greeting: "Pozdravljen Svet", name: "Slovenian", category: "european" },
    mt: { greeting: "Bonġu Dinja", name: "Maltese", category: "european" },
    mk: { greeting: "Здраво Свету", name: "Macedonian", category: "european" },
    sq: { greeting: "Përshëndetje Botë", name: "Albanian", category: "european" },
    be: { greeting: "Прывітанне Свет", name: "Belarusian", category: "european" },
    
    // Asian languages
    th: { greeting: "สวัสดีชาวโลก", name: "Thai", category: "asian" },
    vi: { greeting: "Xin chào thế giới", name: "Vietnamese", category: "asian" },
    id: { greeting: "Halo Dunia", name: "Indonesian", category: "asian" },
    ms: { greeting: "Halo Dunia", name: "Malay", category: "asian" },
    tl: { greeting: "Kumusta Mundo", name: "Filipino", category: "asian" },
    my: { greeting: "မင်္ဂလာပါ ကမ္ဘာ", name: "Burmese", category: "asian" },
    km: { greeting: "សួស្តី ពិភពលោក", name: "Khmer", category: "asian" },
    lo: { greeting: "ສະບາຍດີ ໂລກ", name: "Lao", category: "asian" },
    mn: { greeting: "Сайн уу Дэлхий", name: "Mongolian", category: "asian" },
    ka: { greeting: "გამარჯობა მსოფლიო", name: "Georgian", category: "asian" },
    am: { greeting: "ሰላም ዓለም", name: "Amharic", category: "asian" },
    
    // South Asian languages
    bn: { greeting: "হ্যালো বিশ্ব", name: "Bengali", category: "south-asian" },
    gu: { greeting: "હેલો વર્લ્ડ", name: "Gujarati", category: "south-asian" },
    ta: { greeting: "வணக்கம் உலகம்", name: "Tamil", category: "south-asian" },
    te: { greeting: "హలో వరల్డ్", name: "Telugu", category: "south-asian" },
    ml: { greeting: "ഹലോ വേൾഡ്", name: "Malayalam", category: "south-asian" },
    kn: { greeting: "ಹಲೋ ವರ್ಲ್ಡ್", name: "Kannada", category: "south-asian" },
    pa: { greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਦੁਨੀਆ", name: "Punjabi", category: "south-asian" },
    ur: { greeting: "ہیلو ورلڈ", name: "Urdu", category: "south-asian" },
    fa: { greeting: "سلام دنیا", name: "Persian", category: "south-asian" },
    ne: { greeting: "नमस्कार संसार", name: "Nepali", category: "south-asian" },
    si: { greeting: "හෙලෝ වර්ල්ඩ්", name: "Sinhala", category: "south-asian" },
    
    // Central Asian languages
    uz: { greeting: "Salom Dunyo", name: "Uzbek", category: "central-asian" },
    kk: { greeting: "Сәлем Әлем", name: "Kazakh", category: "central-asian" },
    ky: { greeting: "Салам Дүйнө", name: "Kyrgyz", category: "central-asian" },
    tg: { greeting: "Салом Ҷаҳон", name: "Tajik", category: "central-asian" },
    az: { greeting: "Salam Dünya", name: "Azerbaijani", category: "central-asian" },
    hy: { greeting: "Բարև Աշխարհ", name: "Armenian", category: "central-asian" },
    
    // African languages
    sw: { greeting: "Hujambo Dunia", name: "Swahili", category: "african" },
    zu: { greeting: "Sawubona Mhlaba", name: "Zulu", category: "african" },
    af: { greeting: "Hallo Wêreld", name: "Afrikaans", category: "african" },
    
    // Regional variants
    'en-GB': { greeting: "Hello World", name: "English (UK)", category: "regional" },
    'en-AU': { greeting: "G'day World", name: "English (Australia)", category: "regional" },
    'en-CA': { greeting: "Hello World", name: "English (Canada)", category: "regional" },
    'en-IN': { greeting: "Namaste World", name: "English (India)", category: "regional" },
    'es-MX': { greeting: "Hola Mundo", name: "Spanish (Mexico)", category: "regional" },
    'es-AR': { greeting: "Hola Mundo", name: "Spanish (Argentina)", category: "regional" },
    'pt-BR': { greeting: "Olá Mundo", name: "Portuguese (Brazil)", category: "regional" },
    'fr-CA': { greeting: "Bonjour le Monde", name: "French (Canada)", category: "regional" },
    'de-AT': { greeting: "Hallo Welt", name: "German (Austria)", category: "regional" },
    'de-CH': { greeting: "Grüezi Welt", name: "German (Switzerland)", category: "regional" },
    'zh-TW': { greeting: "你好世界", name: "Chinese (Traditional)", category: "regional" },
    'zh-HK': { greeting: "你好世界", name: "Chinese (Hong Kong)", category: "regional" },
    'ar-EG': { greeting: "مرحبا بالعالم", name: "Arabic (Egypt)", category: "regional" },
    'ar-AE': { greeting: "مرحبا بالعالم", name: "Arabic (UAE)", category: "regional" }
};

// Optimized DOM element cache
const DOM = {
    // Main app elements
    languageSelect: document.getElementById('languageSelect'),
    greetingText: document.getElementById('greetingText'),
    languageName: document.getElementById('languageName'),
    randomBtn: document.getElementById('randomBtn'),
    greetingsGrid: document.getElementById('greetingsGrid'),
    
    // Speech elements
    speechBtn: document.getElementById('speechBtn'),
    stopSpeechBtn: document.getElementById('stopSpeechBtn'),
    customText: document.getElementById('customText'),
    customSpeechBtn: document.getElementById('customSpeechBtn'),
    customStopSpeechBtn: document.getElementById('customStopSpeechBtn'),
    charCount: document.getElementById('charCount'),
    detectedLang: document.getElementById('detectedLang'),
    
    // TTS Settings elements
    speechRate: document.getElementById('speechRate'),
    speechPitch: document.getElementById('speechPitch'),
    speechVolume: document.getElementById('speechVolume'),
    voiceSelect: document.getElementById('voiceSelect'),
    rateValue: document.getElementById('rateValue'),
    pitchValue: document.getElementById('pitchValue'),
    volumeValue: document.getElementById('volumeValue'),
    
    // Translation elements
    sourceLanguage: document.getElementById('sourceLanguage'),
    targetLanguage: document.getElementById('targetLanguage'),
    swapLanguages: document.getElementById('swapLanguages'),
    translationInput: document.getElementById('translationInput'),
    translateBtn: document.getElementById('translateBtn'),
    clearTranslationBtn: document.getElementById('clearTranslationBtn'),
    translationResult: document.getElementById('translationResult'),
    speakSourceBtn: document.getElementById('speakSourceBtn'),
    speakTargetBtn: document.getElementById('speakTargetBtn'),
    copyTranslationBtn: document.getElementById('copyTranslationBtn')
};

// Speech synthesis
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

// Free TTS API integration (ResponsiveVoice - no API key required)
const TTS_API_ENABLED = true;
const TTS_API_URL = 'https://code.responsivevoice.org/getvoice.php';

// Optimized voice mapping with fallback logic
const VOICE_MAP = {
    // Core language mappings
    'en': 'en-US', 'es': 'es-ES', 'fr': 'fr-FR', 'de': 'de-DE', 'it': 'it-IT', 'pt': 'pt-PT',
    'ru': 'ru-RU', 'ja': 'ja-JP', 'ko': 'ko-KR', 'zh': 'zh-CN', 'ar': 'ar-SA', 'hi': 'hi-IN',
    'nl': 'nl-NL', 'sv': 'sv-SE', 'no': 'nb-NO', 'da': 'da-DK', 'fi': 'fi-FI', 'pl': 'pl-PL',
    'tr': 'tr-TR', 'he': 'he-IL', 'th': 'th-TH', 'vi': 'vi-VN', 'id': 'id-ID', 'ms': 'ms-MY',
    'tl': 'fil-PH', 'uk': 'uk-UA', 'cs': 'cs-CZ', 'sk': 'sk-SK', 'hu': 'hu-HU', 'ro': 'ro-RO',
    'bg': 'bg-BG', 'hr': 'hr-HR', 'sr': 'sr-RS', 'el': 'el-GR', 'et': 'et-EE', 'lv': 'lv-LV',
    'lt': 'lt-LT', 'is': 'is-IS', 'ga': 'ga-IE', 'cy': 'cy-GB', 'eu': 'eu-ES', 'ca': 'ca-ES',
    'sl': 'sl-SI', 'mt': 'mt-MT', 'mk': 'mk-MK', 'sq': 'sq-AL', 'be': 'be-BY', 'ka': 'ka-GE',
    'am': 'am-ET', 'sw': 'sw-KE', 'zu': 'zu-ZA', 'af': 'af-ZA', 'bn': 'bn-BD', 'gu': 'gu-IN',
    'ta': 'ta-IN', 'te': 'te-IN', 'ml': 'ml-IN', 'kn': 'kn-IN', 'pa': 'pa-IN', 'ur': 'ur-PK',
    'fa': 'fa-IR', 'ne': 'ne-NP', 'si': 'si-LK', 'my': 'my-MM', 'km': 'km-KH', 'lo': 'lo-LA',
    'mn': 'mn-MN', 'uz': 'uz-UZ', 'kk': 'kk-KZ', 'ky': 'ky-KG', 'tg': 'tg-TJ', 'az': 'az-AZ',
    'hy': 'hy-AM',
    
    // Regional variants
    'en-GB': 'en-GB', 'en-AU': 'en-AU', 'en-CA': 'en-CA', 'en-IN': 'en-IN',
    'es-MX': 'es-MX', 'es-AR': 'es-AR', 'pt-BR': 'pt-BR', 'fr-CA': 'fr-CA',
    'de-AT': 'de-AT', 'de-CH': 'de-CH', 'zh-TW': 'zh-TW', 'zh-HK': 'zh-HK',
    'ar-EG': 'ar-EG', 'ar-AE': 'ar-AE'
};

// Optimized translation dictionary
const TRANSLATIONS = {
    // Greetings
    'hello': { es: 'hola', fr: 'bonjour', de: 'hallo', it: 'ciao', pt: 'olá', ru: 'привет', ja: 'こんにちは', ko: '안녕하세요', zh: '你好', ar: 'مرحبا', hi: 'नमस्ते' },
    'good morning': { es: 'buenos días', fr: 'bonjour', de: 'guten morgen', it: 'buongiorno', pt: 'bom dia', ru: 'доброе утро', ja: 'おはよう', ko: '좋은 아침', zh: '早上好', ar: 'صباح الخير', hi: 'सुप्रभात' },
    'good afternoon': { es: 'buenas tardes', fr: 'bon après-midi', de: 'guten nachmittag', it: 'buon pomeriggio', pt: 'boa tarde', ru: 'добрый день', ja: 'こんにちは', ko: '좋은 오후', zh: '下午好', ar: 'مساء الخير', hi: 'नमस्कार' },
    'good evening': { es: 'buenas noches', fr: 'bonsoir', de: 'guten abend', it: 'buona sera', pt: 'boa noite', ru: 'добрый вечер', ja: 'こんばんは', ko: '좋은 저녁', zh: '晚上好', ar: 'مساء الخير', hi: 'शुभ संध्या' },
    'good night': { es: 'buenas noches', fr: 'bonne nuit', de: 'gute nacht', it: 'buona notte', pt: 'boa noite', ru: 'спокойной ночи', ja: 'おやすみ', ko: '좋은 밤', zh: '晚安', ar: 'تصبح على خير', hi: 'शुभ रात्रि' },
    
    // Common words
    'world': { es: 'mundo', fr: 'monde', de: 'welt', it: 'mondo', pt: 'mundo', ru: 'мир', ja: '世界', ko: '세계', zh: '世界', ar: 'عالم', hi: 'दुनिया' },
    'thank you': { es: 'gracias', fr: 'merci', de: 'danke', it: 'grazie', pt: 'obrigado', ru: 'спасибо', ja: 'ありがとう', ko: '감사합니다', zh: '谢谢', ar: 'شكرا', hi: 'धन्यवाद' },
    'please': { es: 'por favor', fr: 's\'il vous plaît', de: 'bitte', it: 'per favore', pt: 'por favor', ru: 'пожалуйста', ja: 'お願いします', ko: '제발', zh: '请', ar: 'من فضلك', hi: 'कृपया' },
    'yes': { es: 'sí', fr: 'oui', de: 'ja', it: 'sì', pt: 'sim', ru: 'да', ja: 'はい', ko: '네', zh: '是', ar: 'نعم', hi: 'हाँ' },
    'no': { es: 'no', fr: 'non', de: 'nein', it: 'no', pt: 'não', ru: 'нет', ja: 'いいえ', ko: '아니요', zh: '不', ar: 'لا', hi: 'नहीं' },
    
    // Common phrases
    'how are you': { es: '¿cómo estás?', fr: 'comment allez-vous?', de: 'wie geht es dir?', it: 'come stai?', pt: 'como você está?', ru: 'как дела?', ja: 'お元気ですか？', ko: '어떻게 지내세요?', zh: '你好吗？', ar: 'كيف حالك؟', hi: 'आप कैसे हैं?' },
    'what is your name': { es: '¿cuál es tu nombre?', fr: 'quel est votre nom?', de: 'wie heißt du?', it: 'come ti chiami?', pt: 'qual é o seu nome?', ru: 'как тебя зовут?', ja: 'お名前は何ですか？', ko: '이름이 뭐예요?', zh: '你叫什么名字？', ar: 'ما اسمك؟', hi: 'आपका नाम क्या है?' },
    'where are you from': { es: '¿de dónde eres?', fr: 'd\'où venez-vous?', de: 'woher kommst du?', it: 'da dove vieni?', pt: 'de onde você é?', ru: 'откуда ты?', ja: 'どちらからですか？', ko: '어디서 오셨어요?', zh: '你来自哪里？', ar: 'من أين أنت؟', hi: 'आप कहाँ से हैं?' },
    'nice to meet you': { es: 'mucho gusto', fr: 'ravi de vous rencontrer', de: 'freut mich, sie kennenzulernen', it: 'piacere di conoscerti', pt: 'prazer em conhecê-lo', ru: 'приятно познакомиться', ja: 'はじめまして', ko: '만나서 반갑습니다', zh: '很高兴认识你', ar: 'تشرفنا', hi: 'आपसे मिलकर खुशी हुई' },
    'i love you': { es: 'te amo', fr: 'je t\'aime', de: 'ich liebe dich', it: 'ti amo', pt: 'eu te amo', ru: 'я люблю тебя', ja: '愛してる', ko: '사랑해', zh: '我爱你', ar: 'أحبك', hi: 'मैं तुमसे प्यार करता हूँ' },
    'excuse me': { es: 'disculpe', fr: 'excusez-moi', de: 'entschuldigung', it: 'scusi', pt: 'com licença', ru: 'извините', ja: 'すみません', ko: '실례합니다', zh: '对不起', ar: 'اعذرني', hi: 'माफ करें' },
    'i don\'t understand': { es: 'no entiendo', fr: 'je ne comprends pas', de: 'ich verstehe nicht', it: 'non capisco', pt: 'não entendo', ru: 'я не понимаю', ja: 'わかりません', ko: '이해하지 못합니다', zh: '我不明白', ar: 'لا أفهم', hi: 'मैं नहीं समझता' },
    'can you help me': { es: '¿puedes ayudarme?', fr: 'pouvez-vous m\'aider?', de: 'kannst du mir helfen?', it: 'puoi aiutarmi?', pt: 'você pode me ajudar?', ru: 'можете ли вы мне помочь?', ja: '手伝ってもらえますか？', ko: '도와주실 수 있나요?', zh: '你能帮助我吗？', ar: 'هل يمكنك مساعدتي؟', hi: 'क्या आप मेरी मदद कर सकते हैं?' },
    'how much does it cost': { es: '¿cuánto cuesta?', fr: 'combien ça coûte?', de: 'wie viel kostet es?', it: 'quanto costa?', pt: 'quanto custa?', ru: 'сколько это стоит?', ja: 'いくらですか？', ko: '얼마나 비싸요?', zh: '多少钱？', ar: 'كم يكلف؟', hi: 'इसकी कीमत कितनी है?' },
    'where is the bathroom': { es: '¿dónde está el baño?', fr: 'où sont les toilettes?', de: 'wo ist die toilette?', it: 'dove è il bagno?', pt: 'onde fica o banheiro?', ru: 'где туалет?', ja: 'トイレはどこですか？', ko: '화장실이 어디에 있나요?', zh: '洗手间在哪里？', ar: 'أين الحمام؟', hi: 'शौचालय कहाँ है?' }
};

// Initialize the app
function init() {
    populateGreetingsGrid();
    setupAllEventListeners();
    updateDisplay('en'); // Start with English
    
    // Load voices when they become available
    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }
}

// Load available voices
function loadVoices() {
    const voices = speechSynthesis.getVoices();
    console.log('Available voices:', voices.length);
    
    // Populate voice selector
    populateVoiceSelector(voices);
}

// Populate voice selector with available voices
function populateVoiceSelector(voices) {
    if (!voiceSelect) return;
    
    // Clear existing options except the first one
    voiceSelect.innerHTML = '<option value="auto">Auto (Best for language)</option>';
    
    // Group voices by language
    const voiceGroups = {};
    voices.forEach(voice => {
        const lang = voice.lang.split('-')[0];
        if (!voiceGroups[lang]) {
            voiceGroups[lang] = [];
        }
        voiceGroups[lang].push(voice);
    });
    
    // Add voice options grouped by language
    Object.keys(voiceGroups).sort().forEach(lang => {
        const optgroup = document.createElement('optgroup');
        optgroup.label = `${lang.toUpperCase()} Voices`;
        
        voiceGroups[lang].forEach(voice => {
            const option = document.createElement('option');
            option.value = voice.name;
            option.textContent = `${voice.name} (${voice.lang})`;
            optgroup.appendChild(option);
        });
        
        voiceSelect.appendChild(optgroup);
    });
}

// Removed - functionality moved to setupAllEventListeners()

// Populate the greetings grid with all languages
function populateGreetingsGrid() {
    if (!DOM.greetingsGrid) return;
    
    DOM.greetingsGrid.innerHTML = '';
    
    Object.entries(LANGUAGES).forEach(([code, data]) => {
        const card = document.createElement('div');
        card.className = 'greeting-card';
        card.innerHTML = `
            <div class="greeting">${data.greeting}</div>
            <div class="language">${data.name}</div>
        `;
        
        // Add click event to select this language
        card.addEventListener('click', () => {
            DOM.DOM.languageSelect?.value = code;
            updateDisplay(code);
        });
        
        // Add double-click event to speak the greeting
        card.addEventListener('dblclick', () => {
            DOM.DOM.languageSelect?.value = code;
            updateDisplay(code);
            setTimeout(() => speakText('main'), 100);
        });
        
        DOM.greetingsGrid.appendChild(card);
    });
}

// Consolidated event listener setup
function setupAllEventListeners() {
    // Main app listeners
    DOM.languageSelect?.addEventListener('change', (e) => updateDisplay(e.target.value));
    DOM.randomBtn?.addEventListener('click', selectRandomLanguage);
    
    // Speech listeners
    DOM.speechBtn?.addEventListener('click', () => speakText('main'));
    DOM.stopSpeechBtn?.addEventListener('click', stopSpeech);
    DOM.customSpeechBtn?.addEventListener('click', () => speakText('custom'));
    DOM.customStopSpeechBtn?.addEventListener('click', stopCustomSpeech);
    
    // TTS Settings listeners
    DOM.speechRate?.addEventListener('input', (e) => DOM.rateValue && (DOM.rateValue.textContent = e.target.value));
    DOM.speechPitch?.addEventListener('input', (e) => DOM.pitchValue && (DOM.pitchValue.textContent = e.target.value));
    DOM.speechVolume?.addEventListener('input', (e) => DOM.volumeValue && (DOM.volumeValue.textContent = e.target.value));
    
    // Translation listeners
    DOM.translateBtn?.addEventListener('click', translateText);
    DOM.clearTranslationBtn?.addEventListener('click', clearTranslation);
    DOM.swapLanguages?.addEventListener('click', swapLanguageSelection);
    DOM.speakSourceBtn?.addEventListener('click', () => speakTranslationText('source'));
    DOM.speakTargetBtn?.addEventListener('click', () => speakTranslationText('target'));
    DOM.copyTranslationBtn?.addEventListener('click', copyTranslation);
    
    // Input listeners
    DOM.customText?.addEventListener('input', updateTextInfo);
    DOM.translationInput?.addEventListener('keydown', handleTranslationKeydown);
    DOM.translationInput?.addEventListener('input', handleTranslationInput);
}

// Helper functions for event handlers
function selectRandomLanguage() {
    const languageCodes = Object.keys(LANGUAGES);
    const randomCode = languageCodes[Math.floor(Math.random() * languageCodes.length)];
    DOM.DOM.languageSelect?.value = randomCode;
    updateDisplay(randomCode);
}

function handleTranslationKeydown(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        translateText();
    }
}

function handleTranslationInput() {
    if (DOM.sourceLanguage?.value === 'auto') {
        clearTimeout(window.detectionTimeout);
        window.detectionTimeout = setTimeout(() => {
            const text = DOM.translationInput.value.trim();
            if (text.length > 5 && text.includes(' ')) {
                const detectedLang = detectLanguageFromText(text);
                if (detectedLang && detectedLang !== 'auto') {
                    showLanguageDetectionHint(detectedLang);
                }
            }
        }, 2000);
    }
}

// Update the main display
function updateDisplay(languageCode) {
    const languageData = LANGUAGES[languageCode];
    if (languageData) {
        DOM.DOM.greetingText?.textContent = languageData.greeting;
        DOM.languageName.textContent = languageData.name;
        
        // Add a subtle animation effect
        DOM.DOM.greetingText?.style.transform = 'scale(1.1)';
        setTimeout(() => {
            DOM.DOM.greetingText?.style.transform = 'scale(1)';
        }, 200);
        
        // Stop any current speech when changing language
        stopSpeech();
    }
}

// Consolidated speech function
function speakText(type = 'main') {
    const text = type === 'main' ? DOM.greetingText?.textContent : DOM.customText?.value;
    const languageCode = type === 'main' ? DOM.languageSelect?.value : detectLanguageFromText(text) || DOM.languageSelect?.value;
    
    if (!text?.trim()) {
        alert('No text to speak.');
        return;
    }
    
    // Stop any current speech
    stopSpeech();
    
    // Try free TTS API first, then fallback to Web Speech API
    if (TTS_API_ENABLED) {
        speakWithFreeAPI(text, languageCode, type);
    } else {
        speakWithWebAPI(text, languageCode, type);
    }
}

// Free TTS API function using ResponsiveVoice
function speakWithFreeAPI(text, languageCode) {
    try {
        // Update UI to show speech is starting
        DOM.speechBtn?.style.display = 'none';
        DOM.stopSpeechBtn?.style.display = 'flex';
        DOM.speechBtn?.disabled = true;
        
        // Use ResponsiveVoice API (free, no API key required)
        if (typeof responsiveVoice !== 'undefined') {
            const voiceLang = VOICE_MAP[languageCode] || 'en-US';
            responsiveVoice.speak(text, voiceLang, {
                rate: parseFloat(speechRate?.value || 0.8),
                pitch: parseFloat(speechPitch?.value || 1.0),
                volume: parseFloat(speechVolume?.value || 1.0),
                onstart: () => {
                    console.log('Free TTS API: Speech started');
                },
                onend: () => {
                    DOM.speechBtn?.style.display = 'flex';
                    DOM.stopSpeechBtn?.style.display = 'none';
                    DOM.speechBtn?.disabled = false;
                },
                onerror: (error) => {
                    console.error('Free TTS API error:', error);
                    // Fallback to Web Speech API
                    speakWithWebAPI(text, languageCode);
                }
            });
        } else {
            // Load ResponsiveVoice script if not available
            loadResponsiveVoice().then(() => {
                speakWithFreeAPI(text, languageCode);
            }).catch(() => {
                // Fallback to Web Speech API
                speakWithWebAPI(text, languageCode);
            });
        }
    } catch (error) {
        console.error('Free TTS API error:', error);
        // Fallback to Web Speech API
        speakWithWebAPI(text, languageCode);
    }
}

// Load ResponsiveVoice script dynamically
function loadResponsiveVoice() {
    return new Promise((resolve, reject) => {
        if (typeof responsiveVoice !== 'undefined') {
            resolve();
            return;
        }
        
        const script = document.createElement('script');
        script.src = 'https://code.responsivevoice.org/responsivevoice.js?key=free';
        script.onload = () => {
            // Wait a bit for ResponsiveVoice to initialize
            setTimeout(resolve, 100);
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// Web Speech API function (fallback)
function speakWithWebAPI(text, languageCode) {
    // Check if speech synthesis is supported
    if (!speechSynthesis) {
        alert('Speech synthesis is not supported in this browser.');
        DOM.speechBtn?.style.display = 'flex';
        DOM.stopSpeechBtn?.style.display = 'none';
        DOM.speechBtn?.disabled = false;
        return;
    }
    
    // Create new utterance
    currentUtterance = new SpeechSynthesisUtterance(text);
    
    // Set voice based on language
    const voiceLang = VOICE_MAP[languageCode] || 'en-US';
    const voices = speechSynthesis.getVoices();
    let selectedVoice = voices.find(voice => voice.lang === voiceLang);
    
    // Fallback to any voice with the same language family
    if (!selectedVoice) {
        const langFamily = languageCode.split('-')[0];
        selectedVoice = voices.find(voice => voice.lang.startsWith(langFamily));
    }
    
    // Final fallback to default voice
    if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.default) || voices[0];
    }
    
    if (selectedVoice) {
        currentUtterance.voice = selectedVoice;
    }
    
    // Configure speech settings from user preferences
    currentUtterance.rate = parseFloat(speechRate?.value || 0.8);
    currentUtterance.pitch = parseFloat(speechPitch?.value || 1.0);
    currentUtterance.volume = parseFloat(speechVolume?.value || 1.0);
    
    // Event handlers
    currentUtterance.onstart = () => {
        DOM.speechBtn?.style.display = 'none';
        DOM.stopSpeechBtn?.style.display = 'flex';
        DOM.speechBtn?.disabled = true;
    };
    
    currentUtterance.onend = () => {
        DOM.speechBtn?.style.display = 'flex';
        DOM.stopSpeechBtn?.style.display = 'none';
        DOM.speechBtn?.disabled = false;
        currentUtterance = null;
    };
    
    currentUtterance.onerror = (event) => {
        console.error('Web Speech API error:', event.error);
        DOM.speechBtn?.style.display = 'flex';
        DOM.stopSpeechBtn?.style.display = 'none';
        DOM.speechBtn?.disabled = false;
        currentUtterance = null;
    };
    
    // Speak the text
    speechSynthesis.speak(currentUtterance);
}

function stopSpeech() {
    // Stop Web Speech API
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    // Stop ResponsiveVoice API
    if (typeof responsiveVoice !== 'undefined') {
        responsiveVoice.cancel();
    }
    
    DOM.speechBtn?.style.display = 'flex';
    DOM.stopSpeechBtn?.style.display = 'none';
    DOM.speechBtn?.disabled = false;
    currentUtterance = null;
}

// Custom text speech functions
function speakCustomText() {
    const text = customText.value.trim();
    
    if (!text) {
        alert('Please enter some text to speak.');
        return;
    }
    
    // Stop any current speech
    stopCustomSpeech();
    
    // Try free TTS API first, then fallback to Web Speech API
    if (TTS_API_ENABLED) {
        speakCustomTextWithFreeAPI(text);
    } else {
        speakCustomTextWithWebAPI(text);
    }
}

// Custom text with free TTS API
function speakCustomTextWithFreeAPI(text) {
    try {
        // Update UI to show speech is starting
        DOM.customSpeechBtn?.style.display = 'none';
        DOM.customStopSpeechBtn?.style.display = 'flex';
        DOM.customSpeechBtn?.disabled = true;
        
        // Use ResponsiveVoice API (free, no API key required)
        if (typeof responsiveVoice !== 'undefined') {
            // Try to detect language from text or use selected language
            const detectedLang = detectLanguageFromText() || DOM.languageSelect?.value;
            const voiceLang = VOICE_MAP[detectedLang] || 'en-US';
            
            // Adjust speech rate based on text length for better sentence handling
            const textLength = text.length;
            let baseRate = parseFloat(speechRate?.value || 0.8);
            let adjustedRate = baseRate;
            if (textLength > 100) adjustedRate = baseRate * 0.9; // Slightly slower for longer sentences
            if (textLength > 300) adjustedRate = baseRate * 0.8; // Even slower for very long text
            
            responsiveVoice.speak(text, voiceLang, {
                rate: adjustedRate,
                pitch: parseFloat(speechPitch?.value || 1.0),
                volume: parseFloat(speechVolume?.value || 1.0),
                onstart: () => {
                    console.log('Custom text TTS: Speech started for', textLength, 'characters');
                },
                onend: () => {
                    DOM.customSpeechBtn?.style.display = 'flex';
                    DOM.customStopSpeechBtn?.style.display = 'none';
                    DOM.customSpeechBtn?.disabled = false;
                },
                onerror: (error) => {
                    console.error('Custom text TTS error:', error);
                    // Fallback to Web Speech API
                    speakCustomTextWithWebAPI(text);
                }
            });
        } else {
            // Load ResponsiveVoice script if not available
            loadResponsiveVoice().then(() => {
                speakCustomTextWithFreeAPI(text);
            }).catch(() => {
                // Fallback to Web Speech API
                speakCustomTextWithWebAPI(text);
            });
        }
    } catch (error) {
        console.error('Custom text TTS error:', error);
        // Fallback to Web Speech API
        speakCustomTextWithWebAPI(text);
    }
}

// Custom text with Web Speech API (fallback)
function speakCustomTextWithWebAPI(text) {
    // Check if speech synthesis is supported
    if (!speechSynthesis) {
        alert('Speech synthesis is not supported in this browser.');
        DOM.customSpeechBtn?.style.display = 'flex';
        DOM.customStopSpeechBtn?.style.display = 'none';
        DOM.customSpeechBtn?.disabled = false;
        return;
    }
    
    // Create new utterance
    currentUtterance = new SpeechSynthesisUtterance(text);
    
    // Try to detect language from text or use selected language
    const detectedLang = detectLanguageFromText() || DOM.languageSelect?.value;
    const voiceLang = VOICE_MAP[detectedLang] || 'en-US';
    const voices = speechSynthesis.getVoices();
    let selectedVoice = voices.find(voice => voice.lang === voiceLang);
    
    // Fallback to any voice with the same language family
    if (!selectedVoice) {
        const langFamily = detectedLang.split('-')[0];
        selectedVoice = voices.find(voice => voice.lang.startsWith(langFamily));
    }
    
    // Final fallback to default voice
    if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.default) || voices[0];
    }
    
    if (selectedVoice) {
        currentUtterance.voice = selectedVoice;
    }
    
    // Adjust speech rate based on text length for better sentence handling
    const textLength = text.length;
    let baseRate = parseFloat(speechRate?.value || 0.8);
    let adjustedRate = baseRate;
    if (textLength > 100) adjustedRate = baseRate * 0.9; // Slightly slower for longer sentences
    if (textLength > 300) adjustedRate = baseRate * 0.8; // Even slower for very long text
    
    // Configure speech settings from user preferences
    currentUtterance.rate = adjustedRate;
    currentUtterance.pitch = parseFloat(speechPitch?.value || 1.0);
    currentUtterance.volume = parseFloat(speechVolume?.value || 1.0);
    
    // Event handlers
    currentUtterance.onstart = () => {
        DOM.customSpeechBtn?.style.display = 'none';
        DOM.customStopSpeechBtn?.style.display = 'flex';
        DOM.customSpeechBtn?.disabled = true;
    };
    
    currentUtterance.onend = () => {
        DOM.customSpeechBtn?.style.display = 'flex';
        DOM.customStopSpeechBtn?.style.display = 'none';
        DOM.customSpeechBtn?.disabled = false;
        currentUtterance = null;
    };
    
    currentUtterance.onerror = (event) => {
        console.error('Custom text Web Speech API error:', event.error);
        DOM.customSpeechBtn?.style.display = 'flex';
        DOM.customStopSpeechBtn?.style.display = 'none';
        DOM.customSpeechBtn?.disabled = false;
        currentUtterance = null;
    };
    
    // Speak the text
    speechSynthesis.speak(currentUtterance);
}

function stopCustomSpeech() {
    // Stop Web Speech API
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    // Stop ResponsiveVoice API
    if (typeof responsiveVoice !== 'undefined') {
        responsiveVoice.cancel();
    }
    
    DOM.customSpeechBtn?.style.display = 'flex';
    DOM.customStopSpeechBtn?.style.display = 'none';
    DOM.customSpeechBtn?.disabled = false;
    currentUtterance = null;
}

// Enhanced language detection from text
function detectLanguageFromText(inputText = null) {
    const text = inputText || DOM.customText?.value.trim();
    if (!text) return null;
    
    // Simple character-based language detection
    const char = text.charAt(0);
    
    // Check for different scripts
    if (/[\u4e00-\u9fff]/.test(text)) {
        // Distinguish between Simplified and Traditional Chinese
        if (/[\u4e00-\u9fff]/.test(text) && /[\u7e41\u9ad4]/.test(text)) {
            return 'zh-TW'; // Traditional Chinese
        }
        return 'zh'; // Simplified Chinese
    }
    if (/[\u3040-\u309f\u30a0-\u30ff]/.test(text)) return 'ja'; // Japanese
    if (/[\uac00-\ud7af]/.test(text)) return 'ko'; // Korean
    if (/[\u0600-\u06ff]/.test(text)) {
        // Try to distinguish Arabic variants
        if (/[\u0627\u0644\u0644\u0647]/.test(text)) return 'ar-SA'; // Saudi Arabic
        return 'ar'; // Default Arabic
    }
    if (/[\u0590-\u05ff]/.test(text)) return 'he'; // Hebrew
    if (/[\u0400-\u04ff]/.test(text)) {
        // Distinguish Cyrillic languages
        if (/[\u0430-\u044f\u0410-\u042f]/.test(text)) {
            if (/[\u0456\u0457]/.test(text)) return 'uk'; // Ukrainian
            if (/[\u0452\u0458\u0459\u045a\u045b\u045f]/.test(text)) return 'sr'; // Serbian
            if (/[\u0453\u0455]/.test(text)) return 'mk'; // Macedonian
            return 'ru'; // Default to Russian
        }
        return 'bg'; // Bulgarian
    }
    if (/[\u0370-\u03ff]/.test(text)) return 'el'; // Greek
    if (/[\u0e00-\u0e7f]/.test(text)) return 'th'; // Thai
    if (/[\u0b80-\u0bff]/.test(text)) return 'ta'; // Tamil
    if (/[\u0a80-\u0aff]/.test(text)) return 'gu'; // Gujarati
    if (/[\u0980-\u09ff]/.test(text)) return 'bn'; // Bengali
    if (/[\u0900-\u097f]/.test(text)) return 'hi'; // Hindi
    if (/[\u0c80-\u0cff]/.test(text)) return 'kn'; // Kannada
    if (/[\u0d00-\u0d7f]/.test(text)) return 'ml'; // Malayalam
    if (/[\u0c00-\u0c7f]/.test(text)) return 'te'; // Telugu
    
    // For Latin scripts, try to detect based on common words and phrases
    const lowerText = text.toLowerCase();
    
    // English words and phrases (including regional variants)
    const englishWords = ['hello', 'world', 'the', 'and', 'is', 'are', 'was', 'were', 'have', 'has', 'had', 'will', 'would', 'could', 'should', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'colour', 'favour', 'centre', 'theatre', 'realise', 'organise', 'analyse', 'g\'day', 'mate', 'cheers', 'lovely', 'brilliant', 'proper', 'bloody', 'bloke', 'bonza', 'crikey', 'fair dinkum'];
    const englishCount = englishWords.filter(word => lowerText.includes(word)).length;
    
    // British English specific words
    const britishWords = ['colour', 'favour', 'centre', 'theatre', 'realise', 'organise', 'analyse', 'lovely', 'brilliant', 'proper', 'bloody', 'bloke', 'cheers', 'mate'];
    const britishCount = britishWords.filter(word => lowerText.includes(word)).length;
    
    // Australian English specific words
    const australianWords = ['g\'day', 'mate', 'bonza', 'crikey', 'fair dinkum', 'arvo', 'barbie', 'brekkie', 'servo', 'ute'];
    const australianCount = australianWords.filter(word => lowerText.includes(word)).length;
    
    // Spanish words and phrases
    const spanishWords = ['hola', 'mundo', 'el', 'la', 'de', 'que', 'y', 'a', 'en', 'un', 'es', 'se', 'no', 'te', 'lo', 'le', 'da', 'su', 'por', 'son', 'con', 'para', 'al', 'del', 'los', 'las', 'una', 'como', 'más', 'pero', 'sus', 'yo', 'tú', 'él', 'ella', 'nosotros', 'ellos'];
    const spanishCount = spanishWords.filter(word => lowerText.includes(word)).length;
    
    // French words and phrases
    const frenchWords = ['bonjour', 'monde', 'le', 'la', 'de', 'et', 'à', 'un', 'une', 'est', 'que', 'pour', 'dans', 'ce', 'il', 'elle', 'nous', 'vous', 'ils', 'elles', 'avec', 'sur', 'par', 'du', 'des', 'les', 'je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'];
    const frenchCount = frenchWords.filter(word => lowerText.includes(word)).length;
    
    // German words and phrases
    const germanWords = ['hallo', 'welt', 'der', 'die', 'das', 'und', 'in', 'zu', 'den', 'von', 'mit', 'ist', 'sind', 'war', 'waren', 'haben', 'hat', 'hatte', 'wird', 'würde', 'könnte', 'sollte', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie'];
    const germanCount = germanWords.filter(word => lowerText.includes(word)).length;
    
    // Italian words and phrases
    const italianWords = ['ciao', 'mondo', 'il', 'la', 'di', 'e', 'a', 'da', 'in', 'con', 'su', 'per', 'tra', 'fra', 'è', 'sono', 'era', 'erano', 'ha', 'hanno', 'aveva', 'sarà', 'sarebbe', 'potrebbe', 'dovrebbe', 'io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'];
    const italianCount = italianWords.filter(word => lowerText.includes(word)).length;
    
    // Portuguese words and phrases
    const portugueseWords = ['olá', 'mundo', 'o', 'a', 'de', 'e', 'em', 'para', 'com', 'por', 'sobre', 'entre', 'é', 'são', 'era', 'eram', 'tem', 'têm', 'tinha', 'será', 'seria', 'poderia', 'deveria', 'eu', 'tu', 'ele', 'ela', 'nós', 'vocês', 'eles'];
    const portugueseCount = portugueseWords.filter(word => lowerText.includes(word)).length;
    
    // Count matches and return the language with the highest count
    const languageCounts = {
        'en': englishCount,
        'en-GB': britishCount,
        'en-AU': australianCount,
        'es': spanishCount,
        'fr': frenchCount,
        'de': germanCount,
        'it': italianCount,
        'pt': portugueseCount
    };
    
    // Find the language with the highest word count
    const detectedLang = Object.keys(languageCounts).reduce((a, b) => 
        languageCounts[a] > languageCounts[b] ? a : b
    );
    
    // Only return detected language if it has at least 2 word matches
    if (languageCounts[detectedLang] >= 2) {
        return detectedLang;
    }
    
    // Default to English if no specific language detected
    return 'en';
}

// Update text information (character count and detected language)
function updateTextInfo() {
    const text = DOM.customText?.value || '';
    const textLength = text.length;
    
    // Update character count
    if (DOM.charCount) DOM.charCount.textContent = `${textLength} character${textLength !== 1 ? 's' : ''}`;
    
    // Update detected language
    if (textLength > 0) {
        const detectedLanguage = detectLanguageFromText();
        const languageData = LANGUAGES[detectedLanguage];
        
        if (languageData && DOM.detectedLang) {
            DOM.detectedLang.textContent = `Detected: ${languageData.name}`;
            DOM.detectedLang.classList.add('show');
        } else if (DOM.detectedLang) {
            DOM.detectedLang.classList.remove('show');
        }
    } else if (DOM.detectedLang) {
        DOM.detectedLang.classList.remove('show');
    }
}

// Fill example text when user clicks on example buttons
function fillExample(text) {
    if (DOM.customText) {
        DOM.customText.value = text;
    updateTextInfo();
        DOM.customText.focus();
    }
}

// Fill translation example when user clicks on example buttons
function fillTranslationExample(text) {
    if (DOM.translationInput) {
        DOM.translationInput.value = text;
        DOM.translationInput.focus();
        
        // Auto-detect language if source is set to auto
        if (DOM.sourceLanguage?.value === 'auto') {
            const detectedLang = detectLanguageFromText(text);
            if (detectedLang && detectedLang !== 'auto') {
                console.log('Detected language for example:', detectedLang);
            }
        }
    }
}

// Show a subtle hint about detected language
function showLanguageDetectionHint(detectedLang) {
    const languageData = LANGUAGES[detectedLang];
    if (languageData && DOM.translationInput) {
        // Create or update a subtle hint element
        let hint = document.getElementById('languageDetectionHint');
        if (!hint) {
            hint = document.createElement('div');
            hint.id = 'languageDetectionHint';
            hint.style.cssText = `
                position: absolute;
                top: -25px;
                right: 10px;
                background: rgba(76, 175, 80, 0.9);
                color: white;
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 0.8rem;
                font-weight: 500;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s ease;
                pointer-events: none;
            `;
            DOM.translationInput.parentElement.style.position = 'relative';
            DOM.translationInput.parentElement.appendChild(hint);
        }
        
        hint.textContent = `Detected: ${languageData.name}`;
        hint.style.opacity = '1';
        
        // Hide the hint after 3 seconds
        setTimeout(() => {
            if (hint) {
                hint.style.opacity = '0';
            }
        }, 3000);
    }
}

// Translation functions
async function translateText() {
    const text = DOM.translationInput?.value.trim();
    if (!text) {
        alert('Please enter text to translate.');
        return;
    }
    
    const sourceLang = DOM.sourceLanguage?.value;
    const targetLang = DOM.targetLanguage?.value;
    
    if (sourceLang === targetLang) {
        alert('Source and target languages cannot be the same.');
        return;
    }
    
    // Show loading state
    if (DOM.translateBtn) {
        DOM.translateBtn.disabled = true;
        DOM.translateBtn.innerHTML = '<span class="translate-icon">⏳</span><span class="translate-text">Translating...</span>';
    }
    
    try {
        // Try multiple translation services
        let translation = await translateWithLibreTranslate(text, sourceLang, targetLang);
        
        if (!translation) {
            translation = await translateWithMyMemory(text, sourceLang, targetLang);
        }
        
        if (!translation) {
            // Fallback to simple word mapping for common phrases
            translation = translateWithWordMapping(text, sourceLang, targetLang);
        }
        
        if (translation) {
            displayTranslation(translation);
        } else {
            throw new Error('Translation failed');
        }
    } catch (error) {
        console.error('Translation error:', error);
        if (DOM.translationResult) {
            DOM.translationResult.innerHTML = '<div class="error-message">Translation failed. Please try again or check your internet connection.</div>';
            DOM.translationResult.classList.add('has-content');
        }
    } finally {
        // Reset button state
        if (DOM.translateBtn) {
            DOM.translateBtn.disabled = false;
            DOM.translateBtn.innerHTML = '<span class="translate-icon">🌐</span><span class="translate-text">Translate</span>';
        }
    }
}

// Translate using LibreTranslate (free API)
async function translateWithLibreTranslate(text, sourceLang, targetLang) {
    try {
        const response = await fetch('https://libretranslate.de/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                q: text,
                source: sourceLang === 'auto' ? 'auto' : sourceLang,
                target: targetLang,
                format: 'text'
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            return data.translatedText;
        }
    } catch (error) {
        console.log('LibreTranslate failed:', error);
    }
    return null;
}

// Translate using MyMemory API (free with limits)
async function translateWithMyMemory(text, sourceLang, targetLang) {
    try {
        const sourceCode = sourceLang === 'auto' ? 'auto' : sourceLang;
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceCode}|${targetLang}`;
        
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            if (data.responseStatus === 200) {
                return data.responseData.translatedText;
            }
        }
    } catch (error) {
        console.log('MyMemory API failed:', error);
    }
    return null;
}

// Optimized translation function using consolidated dictionary
function translateWithWordMapping(text, sourceLang, targetLang) {
    const lowerText = text.toLowerCase().trim();
    
    // Check for exact matches first
    if (TRANSLATIONS[lowerText]?.[targetLang]) {
        return TRANSLATIONS[lowerText][targetLang];
    }
    
    // Check for partial matches with better sentence handling
    for (const [phrase, translations] of Object.entries(TRANSLATIONS)) {
        if (lowerText.includes(phrase) && translations[targetLang]) {
            const regex = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
            return text.replace(regex, (match) => {
                // Preserve original capitalization pattern
                if (match === match.toUpperCase()) {
                    return translations[targetLang].toUpperCase();
                } else if (match[0] === match[0].toUpperCase()) {
                    return translations[targetLang][0].toUpperCase() + translations[targetLang].slice(1);
                } else {
                    return translations[targetLang].toLowerCase();
                }
            });
        }
    }
    
    // Try to translate individual words if no phrase matches
    const words = text.split(/\s+/);
    const translatedWords = words.map(word => {
        const cleanWord = word.replace(/[^\w]/g, '').toLowerCase();
        if (TRANSLATIONS[cleanWord]?.[targetLang]) {
            const translation = TRANSLATIONS[cleanWord][targetLang];
            const punctuation = word.replace(/[\w]/g, '');
            const isCapitalized = word[0] === word[0].toUpperCase();
            
            return isCapitalized 
                ? translation[0].toUpperCase() + translation.slice(1) + punctuation
                : translation + punctuation;
        }
        return word;
    });
    
    // Return result if any words were translated
    return translatedWords.some((word, index) => word !== words[index]) 
        ? translatedWords.join(' ') 
        : null;
}

// Display translation result
function displayTranslation(translation) {
    if (DOM.translationResult) {
        DOM.translationResult.innerHTML = translation;
        DOM.translationResult.classList.add('has-content');
    }
    
    // Show action buttons
    if (DOM.speakSourceBtn) DOM.speakSourceBtn.style.display = 'flex';
    if (DOM.speakTargetBtn) DOM.speakTargetBtn.style.display = 'flex';
    if (DOM.copyTranslationBtn) DOM.copyTranslationBtn.style.display = 'flex';
}

// Clear translation
function clearTranslation() {
    if (DOM.translationInput) DOM.translationInput.value = '';
    if (DOM.translationResult) {
        DOM.translationResult.innerHTML = '<div class="result-placeholder">Translation will appear here...</div>';
        DOM.translationResult.classList.remove('has-content');
    }
    
    // Hide action buttons
    if (DOM.speakSourceBtn) DOM.speakSourceBtn.style.display = 'none';
    if (DOM.speakTargetBtn) DOM.speakTargetBtn.style.display = 'none';
    if (DOM.copyTranslationBtn) DOM.copyTranslationBtn.style.display = 'none';
    
    // Clear any language detection hints
    const hint = document.getElementById('languageDetectionHint');
    if (hint) {
        hint.style.opacity = '0';
    }
    
    // Clear any pending detection timeouts
    if (typeof window.detectionTimeout !== 'undefined') {
        clearTimeout(window.detectionTimeout);
    }
}

// Swap language selection
function swapLanguageSelection() {
    const sourceValue = DOM.sourceLanguage?.value;
    const targetValue = DOM.targetLanguage?.value;
    
    // Don't swap if source is auto-detect
    if (sourceValue === 'auto') {
        alert('Cannot swap when source language is set to auto-detect.');
        return;
    }
    
    if (DOM.sourceLanguage) DOM.sourceLanguage.value = targetValue;
    if (DOM.targetLanguage) DOM.targetLanguage.value = sourceValue;
    
    // Also swap the text if there's a translation
    if (DOM.translationResult?.classList.contains('has-content')) {
        const sourceText = DOM.translationInput?.value;
        const targetText = DOM.translationResult?.textContent;
        
        if (DOM.translationInput) DOM.translationInput.value = targetText;
        if (DOM.translationResult) DOM.translationResult.innerHTML = sourceText;
    }
}

// Speak translation text
function speakTranslationText(type) {
    const text = type === 'source' ? DOM.translationInput?.value : DOM.translationResult?.textContent;
    const language = type === 'source' ? DOM.sourceLanguage?.value : DOM.targetLanguage?.value;
    
    if (!text?.trim()) {
        alert(`No ${type} text to speak.`);
        return;
    }
    
    // Use the existing TTS functionality
    if (TTS_API_ENABLED) {
        speakWithFreeAPI(text, language);
    } else {
        speakWithWebAPI(text, language);
    }
}

// Copy translation to clipboard
function copyTranslation() {
    const text = DOM.translationResult?.textContent;
    if (!text || text === 'Translation will appear here...') {
        alert('No translation to copy.');
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        // Show feedback
        if (DOM.copyTranslationBtn) {
            const originalText = DOM.copyTranslationBtn.innerHTML;
            DOM.copyTranslationBtn.innerHTML = '<span class="copy-icon">✓</span><span class="copy-text">Copied!</span>';
            DOM.copyTranslationBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            
            setTimeout(() => {
                DOM.copyTranslationBtn.innerHTML = originalText;
                DOM.copyTranslationBtn.style.background = 'linear-gradient(45deg, #2196F3, #1976D2)';
            }, 2000);
        }
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy translation to clipboard.');
    });
}

// Add some fun animations and effects
function addAnimations() {
    // Animate greeting cards on load
    const cards = document.querySelectorAll('.greeting-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Add keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Don't interfere with text input in the custom text area
        if (e.target === customText) {
            return;
        }
        
        if (e.key === ' ') {
            e.preventDefault();
            DOM.randomBtn?.click();
        } else if (e.key >= '1' && e.key <= '9') {
            const languageCodes = Object.keys(languages);
            const index = parseInt(e.key) - 1;
            if (index < languageCodes.length) {
                DOM.languageSelect?.value = languageCodes[index];
                updateDisplay(languageCodes[index]);
            }
        }
    });
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add hover effects to the main greeting
    DOM.greetingText?.addEventListener('mouseenter', () => {
        DOM.greetingText?.style.transform = 'scale(1.05)';
        DOM.greetingText?.style.transition = 'transform 0.3s ease';
    });
    
    DOM.greetingText?.addEventListener('mouseleave', () => {
        DOM.greetingText?.style.transform = 'scale(1)';
    });
    
    // Add click to copy functionality
    DOM.greetingText?.addEventListener('click', () => {
        navigator.clipboard.writeText(DOM.greetingText?.textContent).then(() => {
            // Show a temporary message
            const originalText = DOM.greetingText?.textContent;
            DOM.greetingText?.textContent = 'Copied!';
            DOM.greetingText?.style.color = '#4CAF50';
            
            setTimeout(() => {
                DOM.greetingText?.textContent = originalText;
                DOM.greetingText?.style.color = '#667eea';
            }, 1000);
        });
    });
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', () => {
    init();
    setTimeout(addAnimations, 100);
    setupKeyboardNavigation();
    addInteractiveFeatures();
    
    // Add a welcome message
    console.log('🌍 Hello World in Multiple Languages App Loaded!');
    console.log('💡 Try pressing SPACE for a random language or numbers 1-9 for quick selection!');
    console.log('🔊 Click the Listen button to hear pronunciations, or double-click any greeting card!');
    console.log('✍️ Use the Custom Text field to enter any text in any language and have it spoken!');
    console.log('🎯 The app automatically detects the language from your text input!');
});
