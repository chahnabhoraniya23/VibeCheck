import type { Language, Question } from '../types';

// ─── Question Bank (8 questions per language) ──────────────────────────────
// Scoring map: answerIndex 0 or 2 → first letter; 1 or 3 → second letter
// Q0,Q1 = E/I  │  Q2,Q3 = S/N  │  Q4,Q5 = T/F  │  Q6,Q7 = J/P

export const QUESTIONS: Record<Language, Question[]> = {
  en: [
    {
      question: 'At a party, you usually...',
      options: [
        'Talk to lots of new people all night',
        'Stick close to the friends you came with',
        'Mix of both — depends on the vibe',
        'Observe from the sidelines and take it all in',
      ],
    },
    {
      question: 'When you have free time with no plans, you...',
      options: [
        'Call up friends and make something happen',
        'Recharge quietly at home — alone',
        'Do something solo, then maybe meet people later',
        'Enjoy your own company fully',
      ],
    },
    {
      question: 'When solving a problem, you tend to...',
      options: [
        'Stick to what has proven to work before',
        'Brainstorm creative new solutions',
        'Gather all the details and facts first',
        'Zoom out and think about the big picture',
      ],
    },
    {
      question: 'In your free reading time, you prefer...',
      options: [
        'Practical how-to guides and tutorials',
        'Fiction, myths, or imaginative worlds',
        'News, biographies, or factual reporting',
        'Philosophy, theories, or abstract ideas',
      ],
    },
    {
      question: 'When a friend comes to you with a problem, you first...',
      options: [
        'Give them practical steps to fix it',
        'Just listen and make them feel heard',
        'Help them think through it logically',
        'Crack a joke or cheer them up',
      ],
    },
    {
      question: 'When making a major decision, you rely on...',
      options: [
        'Cold logic and objective analysis',
        'Your gut feeling and heart',
        'A thorough pros-and-cons evaluation',
        'How the decision feels emotionally',
      ],
    },
    {
      question: 'Your living or workspace is usually...',
      options: [
        'Organized — everything has a designated place',
        'Organized chaos — you know where things are',
        'You build systems and follow them strictly',
        'Flexible and adapts to what you need',
      ],
    },
    {
      question: 'On weekends, you prefer to...',
      options: [
        'Plan everything in advance and stick to it',
        'Be totally spontaneous and see what unfolds',
        'Have a rough idea but stay open to changes',
        'Go wherever the day takes you',
      ],
    },
  ],

  hi: [
    {
      question: 'किसी पार्टी में, आप आमतौर पर...',
      options: [
        'रात भर नए लोगों से बात करते हैं',
        'जिन दोस्तों के साथ आए, उनके पास रहते हैं',
        'दोनों का मिश्रण — माहौल पर निर्भर करता है',
        'किनारे से सब देखते और समझते हैं',
      ],
    },
    {
      question: 'जब कोई plan नहीं होता, तो आप...',
      options: [
        'दोस्तों को call करते हैं और कुछ plan बनाते हैं',
        'घर पर अकेले शांत होकर recharge करते हैं',
        'अकेले कुछ करते हैं, फिर शायद किसी से मिलते हैं',
        'अपनी company में पूरी तरह enjoy करते हैं',
      ],
    },
    {
      question: 'कोई समस्या आने पर, आप...',
      options: [
        'जो पहले काम कर चुका हो वही करते हैं',
        'नए creative solutions सोचते हैं',
        'पहले सभी facts इकट्ठा करते हैं',
        'बड़ी तस्वीर देखने की कोशिश करते हैं',
      ],
    },
    {
      question: 'खाली समय में आप क्या पढ़ना पसंद करते हैं?',
      options: [
        'Practical how-to गाइड',
        'Fantasy या कल्पनाशील कहानियां',
        'समाचार और factual जानकारी',
        'दर्शन और abstract विचार',
      ],
    },
    {
      question: 'जब कोई दोस्त समस्या लेकर आता है, आप पहले...',
      options: [
        'उसे ठीक करने के practical steps बताते हैं',
        'सुनते हैं और उसे समझ देते हैं कि आप care करते हैं',
        'उसे logically सोचने में मदद करते हैं',
        'मजाक करते हैं या खुश करने की कोशिश करते हैं',
      ],
    },
    {
      question: 'बड़े फैसले लेते समय आप किस पर भरोसा करते हैं?',
      options: [
        'ठंडे दिमाग और objective analysis पर',
        'दिल की आवाज़ और अंदर की feeling पर',
        'फायदे-नुकसान की पूरी list पर',
        'इस फैसले से कैसा feel होता है, उस पर',
      ],
    },
    {
      question: 'आपकी जगह (घर/workspace) आमतौर पर...',
      options: [
        'बिल्कुल organized — हर चीज़ की जगह तय है',
        'Organized chaos — आपको पता है सब कहाँ है',
        'आप systems बनाते हैं और उनका पालन करते हैं',
        'Flexible — जरूरत के हिसाब से बदलती रहती है',
      ],
    },
    {
      question: 'Weekends पर, आप prefer करते हैं...',
      options: [
        'पहले से सब plan करना और उसी पर टिके रहना',
        'पूरी तरह spontaneous होना',
        'एक मोटा outline, लेकिन flexible',
        'जहाँ दिन ले जाए, वहाँ जाना',
      ],
    },
  ],

  gu: [
    {
      question: 'કોઈ party માં, તમે સામાન્ય રીતે...',
      options: [
        'આખી રાત નવા લોકો સાથે વાત કરો',
        'જે મિત્રો સાથે આવ્યા, તેમની સાથે જ રહો',
        'બંને — mood ઉપર depend',
        'બાજુ પર ઊભા રહી સૌને observe કરો',
      ],
    },
    {
      question: 'ખાલી સમયમાં, plans ન હોય ત્યારે...',
      options: [
        'Friends ને call કરો અને plans બનાવો',
        'ઘરે અકેલા quiet recharge',
        'Solo activity, later maybe meet people',
        'Fully enjoy your own company',
      ],
    },
    {
      question: 'કોઈ problem solve કરતી વખતે, તમે...',
      options: [
        'જે પહેલા काम कर्यु होय त्याना पर stick रहे',
        'Creative new solutions brainstorm करे',
        'पहले facts अने details इकठ्ठा करे',
        'Big picture जुओ',
      ],
    },
    {
      question: 'ખાલી સમયમાં, તમે શું વાંચવાનું prefer કરો?',
      options: [
        'Practical how-to guides',
        'Fiction કે imaginative stories',
        'News અને factual reporting',
        'Philosophy અને abstract ideas',
      ],
    },
    {
      question: 'જ્યારે friend problem લઈ આવે, ત્યારે તમે...',
      options: [
        'Practical steps આપો problem fix કરવા',
        'Listen karo ane feel supported karavo',
        'Logically think karvama madad karo',
        'Joke karo ke cheer up karo',
      ],
    },
    {
      question: 'Major decision લેતી વખતે, તમે... ઉપર rely કરો',
      options: [
        'Logic અને objective analysis',
        'Heart feeling અને gut',
        'Pros-cons list',
        'Emotional feel of the decision',
      ],
    },
    {
      question: 'Workspace / ઘર સામાન્ય રીતે...',
      options: [
        'Organized — every thing has its place',
        'Organized chaos — know where things are',
        'Systems build karine follow karo',
        'Flexible, needs anusar change thay',
      ],
    },
    {
      question: 'Weekends પર, તમે prefer કરો...',
      options: [
        'Plan everything in advance',
        'Totally spontaneous',
        'Rough outline, but stay flexible',
        'Go wherever the day takes you',
      ],
    },
  ],
};

// ─── MBTI personality data ─────────────────────────────────────────────────

export const MBTI_DATA: Record<
  string,
  { nickname: string; description: string[] }
> = {
  INTJ: {
    nickname: 'The Architect',
    description: [
      'You are a strategic visionary who sees the future clearly and plans accordingly.',
      'Independent and determined, you have a rare talent for creating and improving complex systems.',
      'You hold yourself to very high standards and expect the same level of competence from others.',
    ],
  },
  INTP: {
    nickname: 'The Logician',
    description: [
      'You are a curious, analytical thinker who loves diving into complex theories and ideas.',
      'Logic is your north star — you enjoy dissecting problems to find the most elegant solution.',
      'Creative and knowledge-driven, you are at your best when given freedom to think deeply.',
    ],
  },
  INFJ: {
    nickname: 'The Advocate',
    description: [
      'You are a rare idealist with deep insight into people and a powerful drive to help.',
      'You balance empathy with vision, and often sense things about others that they have not yet grasped themselves.',
      'Deeply private yet genuinely caring, you live with a strong sense of purpose.',
    ],
  },
  INFP: {
    nickname: 'The Mediator',
    description: [
      'You are a deeply empathetic dreamer guided by values rather than rules.',
      'Creative and introspective, you seek authenticity in yourself and in your relationships.',
      'Though quiet on the outside, you have a rich inner world and a fierce passion for what you believe in.',
    ],
  },
  ISTJ: {
    nickname: 'The Logistician',
    description: [
      'You are dependable, thorough, and grounded in fact — a person people can truly count on.',
      'You respect tradition and proven methods, and you take your responsibilities very seriously.',
      'Practical and organized, you prefer clear expectations and deliver on your commitments without fail.',
    ],
  },
  ISFJ: {
    nickname: 'The Defender',
    description: [
      'You are warm, loyal, and quietly devoted to the people and causes you care about.',
      'Detail-oriented and practical, you express care through actions rather than words.',
      'Your reliability and compassion make you one of the most valued people in any room.',
    ],
  },
  ISTP: {
    nickname: 'The Virtuoso',
    description: [
      'You are a hands-on problem solver who thrives when exploring how things work.',
      'Calm under pressure and quick to act, you are at your best in real-world situations that need fast thinking.',
      'Independent and observant, you prefer to experience life directly rather than theorize about it.',
    ],
  },
  ISFP: {
    nickname: 'The Adventurer',
    description: [
      'You are a gentle, spontaneous soul who lives fully in the present moment.',
      'Artistic and sensitive, you express yourself through action and creativity more than words.',
      'You value personal freedom and dislike conflict, always seeking beauty and harmony around you.',
    ],
  },
  ENTJ: {
    nickname: 'The Commander',
    description: [
      'You are a bold, strategic leader who naturally takes charge and rallies people around a vision.',
      'Efficient and decisive, you identify inefficiencies fast and have little patience for hesitation.',
      'Ambitious and confident, you thrive on challenge and expect excellence from yourself and your team.',
    ],
  },
  ENTP: {
    nickname: 'The Debater',
    description: [
      'You are a quick-witted innovator who loves exploring ideas, challenging assumptions, and sparking debate.',
      'Energized by intellectual discourse, you rarely take anything at face value and love playing devil\'s advocate.',
      'Creative and strategic, you see connections others miss and excel at turning abstract ideas into reality.',
    ],
  },
  ENFJ: {
    nickname: 'The Protagonist',
    description: [
      'You are a charismatic and empathetic leader who inspires others to grow and succeed.',
      'Deeply attuned to people\'s needs, you naturally motivate others and bring out their best qualities.',
      'Idealistic and organized, you channel your passion into meaningful change for your community.',
    ],
  },
  ENFP: {
    nickname: 'The Campaigner',
    description: [
      'You are an enthusiastic, creative free spirit who sees life as full of exciting possibilities.',
      'Deeply empathetic and socially gifted, you make others feel genuinely seen and valued.',
      'Driven by big ideas and authentic connections, you thrive when you can follow your curiosity wherever it leads.',
    ],
  },
  ESTJ: {
    nickname: 'The Executive',
    description: [
      'You are organized, outspoken, and dedicated to upholding structure and tradition.',
      'You lead by example, take your duties seriously, and believe in clear rules that everyone plays by.',
      'Practical and assertive, you are the person others turn to when something actually needs to get done.',
    ],
  },
  ESFJ: {
    nickname: 'The Consul',
    description: [
      'You are warm, caring, and deeply invested in maintaining harmony and supporting those around you.',
      'Attuned to others\' emotions, you go out of your way to make sure everyone feels included and appreciated.',
      'Loyal and practical, you find joy in being useful and in building strong, lasting relationships.',
    ],
  },
  ESTP: {
    nickname: 'The Entrepreneur',
    description: [
      'You are a bold, action-oriented risk-taker who thrives in fast-paced, unpredictable situations.',
      'Charismatic and observant, you read a room instantly and adapt on the fly with impressive ease.',
      'Practical and direct, you prefer learning by doing and get restless when things move too slowly.',
    ],
  },
  ESFP: {
    nickname: 'The Entertainer',
    description: [
      'You are a vibrant, playful personality who brings energy and fun wherever you go.',
      'Spontaneous and enthusiastic, you live fully in the present moment and make every experience memorable.',
      'Warm and generous, you genuinely love people and have a natural gift for bringing joy to any group.',
    ],
  },
};

// ─── Follow-up questions ────────────────────────────────────────────────────

export const FOLLOW_UP_QUESTIONS: Record<Language, string[]> = {
  en: [
    'When things don\'t go their way, how do they typically react — do they push back, go quiet, or adapt quickly?',
    'In group settings, do they usually prefer to lead and direct, or observe and support from behind?',
  ],
  hi: [
    'जब चीज़ें उनके हिसाब से नहीं होती, तो वो कैसे react करते हैं — वापस लड़ते हैं, चुप हो जाते हैं, या जल्दी adapt कर लेते हैं?',
    'Group settings में, क्या वो lead करना और direct करना पसंद करते हैं, या observe करना और support देना?',
  ],
  gu: [
    'જ્યારે things their way ન જાય, ત્યારે તેઓ kem react kare che — push back kare, quiet thay, ke quickly adapt thay?',
    'Group situations ma, teo lead karvanu pasand kare ke observe karva ane support aapvanu?',
  ],
};

// ─── Vibe templates ────────────────────────────────────────────────────────

type VibeTier = { explanation: string[][]; tips: string[][] };

export const VIBE_TEMPLATES: Record<'high' | 'medium' | 'low', VibeTier> = {
  high: {
    explanation: [
      [
        'Your core values and energy naturally align, making interaction feel effortless.',
        'You both tend to process the world in similar ways, creating an intuitive understanding.',
        'There is a natural rhythm to how you communicate that rarely needs translation.',
      ],
      [
        'You share a complementary approach to decision-making that avoids most friction.',
        'Both of you value authenticity, which creates space for genuine, open conversations.',
        'Your different strengths fill each other\'s gaps in a surprisingly productive way.',
      ],
    ],
    tips: [
      [
        'Lean into your similarities — use them to build trust early in the relationship.',
        'Share your thought process openly; this person will genuinely appreciate your perspective.',
        'When conflict arises, come back to what you agree on — your common ground is solid.',
      ],
      [
        'Value the depth this connection can offer — don\'t let it stay surface-level.',
        'Be the one to initiate meaningful conversations; they\'ll match your energy.',
        'Growth happens when you challenge each other — don\'t be afraid to respectfully push back.',
      ],
    ],
  },
  medium: {
    explanation: [
      [
        'You share some common ground, but your approaches to life can diverge in key moments.',
        'Your differences can be a strength if you approach them with curiosity rather than frustration.',
        'Miscommunication can happen — not from bad intent, but from genuinely different wiring.',
      ],
      [
        'You likely see eye-to-eye on some things while clashing on others — that is perfectly normal.',
        'The relationship has real potential, but it requires deliberate communication to work well.',
        'Your contrasting perspectives can actually lead to better decisions if you let each other finish.',
      ],
    ],
    tips: [
      [
        'Ask clarifying questions before assuming you know what they mean.',
        'Acknowledge your differences directly — pretending they don\'t exist creates more friction.',
        'Find the shared goal behind any disagreement; you usually want the same outcome.',
      ],
      [
        'Slow down before reacting — what feels like an attack is often just a different style.',
        'Appreciate what they bring that you personally lack — it\'s often more valuable than it looks.',
        'Build small moments of trust through consistency before tackling the big conversations.',
      ],
    ],
  },
  low: {
    explanation: [
      [
        'Your fundamental operating styles are quite different, which can create friction without awareness.',
        'You tend to prioritize different things — what matters most to one may be low priority for the other.',
        'Communication can feel draining because you each need something different from the interaction.',
      ],
      [
        'Your contrasting energy levels and decision-making styles can lead to repeated misunderstandings.',
        'One of you likely needs more structure while the other needs more flexibility — this creates tension.',
        'Emotional and logical processing styles can clash, making it harder to reach common ground.',
      ],
    ],
    tips: [
      [
        'Set clear expectations upfront — ambiguity will cause the most problems between you two.',
        'Respect their need to process things differently than you do, even if it feels inefficient.',
        'Don\'t mistake directness for hostility, or sensitivity for weakness — both are just styles.',
      ],
      [
        'Find the one thing you genuinely agree on and build from there, however small it seems.',
        'Create space to decompress after intense interactions — both of you will need it.',
        'If this is important, consider being the one who adapts first — it often breaks the cycle.',
      ],
    ],
  },
};
