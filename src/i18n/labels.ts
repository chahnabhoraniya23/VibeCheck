import type { Language } from '../types';

export const LABELS = {
  en: {
    // ── Header ──────────────────────────────────────────────────────────────
    tagline: 'discover your type. decode others.',

    // ── Welcome card ────────────────────────────────────────────────────────
    welcomeTitle: 'Welcome to TypeTribe',
    welcomeDesc:
      'Find your personality type, decode the people around you, and see if your vibes match — all powered by AI.',
    step1: 'Take a short 8-question quiz to discover your MBTI personality type',
    step2: 'Describe someone you recently met or interact with regularly',
    step3: 'Get your Vibe Score + actionable tips for dealing with them',
    apiKeyLabel: 'Your Anthropic API Key',
    apiKeyPlaceholder: 'sk-ant-...',
    apiKeyHint: 'Get your free key at ',
    apiKeyHintLink: 'console.anthropic.com',
    apiKeyHintSuffix: ' — no credit card needed.',
    startBtn: 'Start my personality quiz →',
    startingBtn: 'Starting…',

    // ── Quiz screen ──────────────────────────────────────────────────────────
    sectionTitle: 'WHO ARE YOU?',
    questionOf: (c: number, t: number) => `Question ${c} of ${t}`,
    backBtn: '← Back',

    // ── Loading states ───────────────────────────────────────────────────────
    generatingTitle: 'Generating your questions...',
    generatingSub: 'Personalizing your quiz ✨',
    analyzingTitle: 'Analyzing your answers...',
    analyzingSub: 'Reading between the lines ✨',
    decodingTitle: 'Decoding their personality...',
    decodingSub: 'Connecting the dots ✨',

    // ── My-result screen ─────────────────────────────────────────────────────
    yourTypeLabel: 'Your Personality Type',
    decodeNextBtn: 'Decode Someone →',

    // ── Decode screen ─────────────────────────────────────────────────────────
    decodeSectionTitle: 'DECODE SOMEONE',
    decodeTitle: 'Who do you want to decode?',
    decodeDesc:
      'Describe someone you recently met or interact with regularly. The more detail, the better.',
    describePlaceholder:
      'He always interrupts in conversations, very confident, hates being told what to do, takes charge in group settings but gets defensive when challenged...',
    analyzeBtn: 'Analyze This Person →',
    analyzingPersonBtn: 'Analyzing…',
    followUpSectionTitle: 'A FEW MORE CLUES',
    followUpTitle: 'Help the AI understand better',
    followUpSubtitle:
      'Answer these 2 follow-up questions to get a more accurate read.',
    followUpPlaceholder: 'Your answer...',
    submitFollowUpBtn: 'Reveal Their Type →',
    submittingFollowUpBtn: 'Working on it…',

    // ── Vibe Check screen ─────────────────────────────────────────────────────
    vibeCheckSectionTitle: 'VIBE CHECK',
    vibeCheckTitle: 'Your Compatibility',
    youLabel: 'YOU',
    themLabel: 'THEM',
    vsLabel: 'VS',
    highVibeLabel: 'High Vibe ✓',
    mediumVibeLabel: 'Medium Vibe',
    lowVibeLabel: 'Low Vibe',
    highVibeDesc: 'Great chemistry — you naturally click!',
    mediumVibeDesc: "It's complicated — but manageable.",
    lowVibeDesc: 'Fundamental clashes — tread carefully.',
    whyTitle: 'Why You Match (or Clash)',
    tipsTitle: '3 Tips for Dealing With Them',
    startOverBtn: '← Start Over',
  },

  hi: {
    tagline: 'अपना व्यक्तित्व जानें। दूसरों को समझें।',

    welcomeTitle: 'TypeTribe में आपका स्वागत है',
    welcomeDesc:
      'अपना व्यक्तित्व प्रकार जानें, आस-पास के लोगों को समझें, और देखें कि vibes मिलते हैं — AI की मदद से।',
    step1: '8 सवालों की quiz लें और अपना MBTI personality type जानें',
    step2: 'किसी ऐसे व्यक्ति के बारे में बताएं जिससे आप मिले हों',
    step3: 'Vibe Score + actionable tips पाएं',
    apiKeyLabel: 'आपकी Anthropic API Key',
    apiKeyPlaceholder: 'sk-ant-...',
    apiKeyHint: 'मुफ़्त key यहाँ से पाएं: ',
    apiKeyHintLink: 'console.anthropic.com',
    apiKeyHintSuffix: ' — कोई क्रेडिट कार्ड नहीं।',
    startBtn: 'व्यक्तित्व परीक्षण शुरू करें →',
    startingBtn: 'शुरू हो रहा है…',

    sectionTitle: 'आप कौन हैं?',
    questionOf: (c: number, t: number) => `प्रश्न ${c} / ${t}`,
    backBtn: '← वापस',

    generatingTitle: 'प्रश्न तैयार हो रहे हैं...',
    generatingSub: 'आपके लिए quiz बना रहे हैं ✨',
    analyzingTitle: 'आपके उत्तरों का विश्लेषण...',
    analyzingSub: 'गहराई से समझ रहे हैं ✨',
    decodingTitle: 'उनके व्यक्तित्व को समझ रहे हैं...',
    decodingSub: 'सब जोड़ रहे हैं ✨',

    yourTypeLabel: 'आपका व्यक्तित्व प्रकार',
    decodeNextBtn: 'किसी को Decode करें →',

    decodeSectionTitle: 'किसी को DECODE करें',
    decodeTitle: 'आप किसे समझना चाहते हैं?',
    decodeDesc: 'किसी ऐसे व्यक्ति के बारे में बताएं जिससे आप हाल ही में मिले हों।',
    describePlaceholder:
      'वो बातचीत में हमेशा बीच में बोलता है, बहुत आत्मविश्वासी है...',
    analyzeBtn: 'इस व्यक्ति का विश्लेषण करें →',
    analyzingPersonBtn: 'विश्लेषण हो रहा है…',
    followUpSectionTitle: 'कुछ और सुराग',
    followUpTitle: 'AI को बेहतर समझने में मदद करें',
    followUpSubtitle:
      'इन 2 सवालों के जवाब दें ताकि हम सटीक परिणाम दे सकें।',
    followUpPlaceholder: 'आपका जवाब...',
    submitFollowUpBtn: 'उनका Type जानें →',
    submittingFollowUpBtn: 'प्रयास हो रहा है…',

    vibeCheckSectionTitle: 'VIBE CHECK',
    vibeCheckTitle: 'आपकी अनुकूलता',
    youLabel: 'आप',
    themLabel: 'वो',
    vsLabel: 'बनाम',
    highVibeLabel: 'High Vibe ✓',
    mediumVibeLabel: 'Medium Vibe',
    lowVibeLabel: 'Low Vibe',
    highVibeDesc: 'शानदार तालमेल — आप स्वाभाविक रूप से एक-दूसरे से जुड़ते हैं!',
    mediumVibeDesc: 'यह जटिल है — लेकिन संभालने योग्य।',
    lowVibeDesc: 'मूलभूत मतभेद — सावधानी से चलें।',
    whyTitle: 'आप क्यों मिलते या टकराते हैं',
    tipsTitle: 'उनसे deal करने के 3 tips',
    startOverBtn: '← फिर से शुरू करें',
  },

  gu: {
    tagline: 'તમારો પ્રકાર જાણો. બીજાઓને સમજો.',

    welcomeTitle: 'TypeTribe માં આપનું સ્વાગત છે',
    welcomeDesc:
      'તમારો personality type જાણો, આજુ-બાજુના લોકોને સમજો, અને vibes check કરો — AI ની મદદથી।',
    step1: '8 પ્રશ્નોની ક્વિઝ લો અને MBTI type જાણો',
    step2: 'જેને recently met કર્યા હોય તેના વિશે જણાવો',
    step3: 'Vibe Score + practical tips મેળવો',
    apiKeyLabel: 'તમારી Anthropic API Key',
    apiKeyPlaceholder: 'sk-ant-...',
    apiKeyHint: 'મફત key અહીંથી: ',
    apiKeyHintLink: 'console.anthropic.com',
    apiKeyHintSuffix: ' — ક્રેડિટ કાર્ડ જરૂરી નથી.',
    startBtn: 'વ્યક્તિત્વ ક્વિઝ શરૂ કરો →',
    startingBtn: 'શરૂ થઈ રહ્યું છે…',

    sectionTitle: 'તમે કોણ છો?',
    questionOf: (c: number, t: number) => `પ્રશ્ન ${c} / ${t}`,
    backBtn: '← પાછળ',

    generatingTitle: 'પ્રશ્નો તૈयार થઈ રહ્યા છે...',
    generatingSub: 'ક્વિઝ બનાવી રહ્યા છીએ ✨',
    analyzingTitle: 'તમારા જવાબોનું વિશ્લેષણ...',
    analyzingSub: 'ઊંડાણથી સમજી રહ્યા છીએ ✨',
    decodingTitle: 'તેમનું વ્યક્તિત્વ decode થઈ રહ્યું છે...',
    decodingSub: 'બધું જોડી રહ્યા છીએ ✨',

    yourTypeLabel: 'તમારો Personality Type',
    decodeNextBtn: 'કોઈને Decode કરો →',

    decodeSectionTitle: 'કોઈને DECODE કરો',
    decodeTitle: 'તમે કોને સમજવા માગો છો?',
    decodeDesc: 'જેને recently met કર્યા હોય તેના વિશે વિગત આપો।',
    describePlaceholder:
      'તે વાતચીતમાં હંમેશા વચ્ચે બોલે છે, ખૂબ confident છે...',
    analyzeBtn: 'આ વ્યક્તિનું વિશ્લેષણ કરો →',
    analyzingPersonBtn: 'વિશ્લેષણ ચાલુ છે…',
    followUpSectionTitle: 'થોડા વધુ સૂત્ર',
    followUpTitle: 'AI ને વધુ સારી રીતે સમજવા મદદ કરો',
    followUpSubtitle: 'ચોક્કસ પરિણામ માટે આ 2 પ્રશ્નોના જવાબ આપો।',
    followUpPlaceholder: 'તમારો જવાબ...',
    submitFollowUpBtn: 'તેમનો Type જાણો →',
    submittingFollowUpBtn: 'ગણતરી ચાલુ છે…',

    vibeCheckSectionTitle: 'VIBE CHECK',
    vibeCheckTitle: 'તમારી compatibility',
    youLabel: 'તમે',
    themLabel: 'તેઓ',
    vsLabel: 'VS',
    highVibeLabel: 'High Vibe ✓',
    mediumVibeLabel: 'Medium Vibe',
    lowVibeLabel: 'Low Vibe',
    highVibeDesc: 'ઉત્કૃષ્ટ chemistry — તમે naturally connect કરો છો!',
    mediumVibeDesc: 'Complicated — પણ manageable.',
    lowVibeDesc: 'Fundamental ટકરાવ — સાવધાનીથી ચાલો.',
    whyTitle: 'તમે કેમ match (અથવા clash) કરો છો',
    tipsTitle: 'તેમની સાથે deal કરવાના 3 tips',
    startOverBtn: '← ફરી શરૂ કરો',
  },
} as const;

export type Labels = (typeof LABELS)['en'];

export function getLabels(language: Language): Labels {
  return LABELS[language] as Labels;
}
