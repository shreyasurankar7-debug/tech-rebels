import { QuizQuestion } from '../types';

const generateQuestions = (stream: string): QuizQuestion[] => {
  const questions: QuizQuestion[] = [];
  for (let i = 1; i <= 25; i++) {
    questions.push({
      id: i,
      question: `Question ${i} for ${stream}: How much do you enjoy ${stream}-related activities?`,
      options: [
        { text: 'Very Much! 😍', score: 1.0 },
        { text: 'Somewhat 😊', score: 0.7 },
        { text: 'Not really 😐', score: 0.3 },
        { text: 'Not at all 😴', score: 0.0 }
      ]
    });
  }
  return questions;
};

// In a real app, these would be unique questions. 
// For this demo, I'll provide a few unique ones and then fill the rest.
const scienceQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you enjoy solving complex mathematical puzzles? 🧩",
    options: [
      { text: "Love it! 😍", score: 1.0 },
      { text: "It's okay 😊", score: 0.6 },
      { text: "I find it hard 😐", score: 0.3 },
      { text: "I hate it 😴", score: 0.0 }
    ]
  },
  {
    id: 2,
    question: "Are you curious about how the universe works? 🌌",
    options: [
      { text: "Extremely! 🔭", score: 1.0 },
      { text: "A little bit 🌍", score: 0.6 },
      { text: "Not really 🌑", score: 0.2 },
      { text: "No interest 🚫", score: 0.0 }
    ]
  },
  // ... more unique ones can be added
  ...generateQuestions('Science').slice(2)
];

const commerceQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you like managing money and understanding budgets? 💰",
    options: [
      { text: "Yes, very much! 💵", score: 1.0 },
      { text: "Sometimes 🪙", score: 0.6 },
      { text: "Not my thing 💸", score: 0.2 },
      { text: "I find it boring 😴", score: 0.0 }
    ]
  },
  {
    id: 2,
    question: "Are you interested in how businesses grow and operate? 🏢",
    options: [
      { text: "Absolutely! 📈", score: 1.0 },
      { text: "Vaguely 📉", score: 0.5 },
      { text: "Not really 🏚️", score: 0.2 },
      { text: "No 🚫", score: 0.0 }
    ]
  },
  ...generateQuestions('Commerce').slice(2)
];

const artsQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you enjoy expressing yourself through creative mediums? 🎨",
    options: [
      { text: "Always! 🎭", score: 1.0 },
      { text: "Often 🖌️", score: 0.7 },
      { text: "Rarely 🧱", score: 0.3 },
      { text: "Never 🌑", score: 0.0 }
    ]
  },
  {
    id: 2,
    question: "Are you interested in history, literature, or social issues? 📚",
    options: [
      { text: "Very much! 🏛️", score: 1.0 },
      { text: "Somewhat 📖", score: 0.6 },
      { text: "A little 📝", score: 0.3 },
      { text: "Not at all 🚫", score: 0.0 }
    ]
  },
  ...generateQuestions('Arts').slice(2)
];

export const CAREER_DISCOVERY_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you enjoy solving complex logical puzzles or mathematical problems? 🧩",
    options: [
      { text: "Love it! 😍", score: 1.0, category: "Science" },
      { text: "It's okay 😊", score: 0.6, category: "Science" },
      { text: "I find it hard 😐", score: 0.3, category: "Arts" },
      { text: "I hate it 😴", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 2,
    question: "Are you curious about how the human body works and healing others? 🩺",
    options: [
      { text: "Extremely! 🧬", score: 1.0, category: "Medical" },
      { text: "A little bit 🏥", score: 0.6, category: "Medical" },
      { text: "Not really 🌑", score: 0.2, category: "Science" },
      { text: "No interest 🚫", score: 0.0, category: "Commerce" }
    ]
  },
  {
    id: 3,
    question: "Do you like managing money, budgets, or understanding the stock market? 💰",
    options: [
      { text: "Yes, very much! 💵", score: 1.0, category: "Commerce" },
      { text: "Sometimes 🪙", score: 0.6, category: "Commerce" },
      { text: "Not my thing 💸", score: 0.2, category: "Arts" },
      { text: "I find it boring 😴", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 4,
    question: "Do you enjoy expressing yourself through art, music, or writing? 🎨",
    options: [
      { text: "Always! 🎭", score: 1.0, category: "Creative" },
      { text: "Often 🖌️", score: 0.7, category: "Creative" },
      { text: "Rarely 🧱", score: 0.3, category: "Science" },
      { text: "Never 🌑", score: 0.0, category: "Commerce" }
    ]
  },
  {
    id: 5,
    question: "Are you fascinated by how machines, gadgets, or software work? 💻",
    options: [
      { text: "Absolutely! 🚀", score: 1.0, category: "Tech" },
      { text: "Vaguely 📱", score: 0.5, category: "Tech" },
      { text: "Not really 🏚️", score: 0.2, category: "Arts" },
      { text: "No 🚫", score: 0.0, category: "Medical" }
    ]
  },
  {
    id: 6,
    question: "Do you like leading teams or organizing events? 📢",
    options: [
      { text: "I'm a natural leader! 👑", score: 1.0, category: "Commerce" },
      { text: "I enjoy it 😊", score: 0.7, category: "Commerce" },
      { text: "I prefer following 🤝", score: 0.3, category: "Science" },
      { text: "I avoid it 🚶", score: 0.0, category: "Creative" }
    ]
  },
  {
    id: 7,
    question: "Are you interested in history, social issues, or human behavior? 📚",
    options: [
      { text: "Very much! 🏛️", score: 1.0, category: "Arts" },
      { text: "Somewhat 📖", score: 0.6, category: "Arts" },
      { text: "A little 📝", score: 0.3, category: "Science" },
      { text: "Not at all 🚫", score: 0.0, category: "Tech" }
    ]
  },
  {
    id: 8,
    question: "Do you enjoy working in labs or conducting experiments? 🧪",
    options: [
      { text: "Love it! 🥽", score: 1.0, category: "Science" },
      { text: "It's interesting 🔬", score: 0.7, category: "Science" },
      { text: "A bit messy 🧼", score: 0.3, category: "Commerce" },
      { text: "Not for me 🚫", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 9,
    question: "Are you interested in law, justice, and debating? ⚖️",
    options: [
      { text: "I love a good debate! 🗣️", score: 1.0, category: "Arts" },
      { text: "I'm interested 📜", score: 0.7, category: "Arts" },
      { text: "Sometimes 🤝", score: 0.4, category: "Commerce" },
      { text: "No interest 🚫", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 10,
    question: "Do you like building things with your hands or tools? 🛠️",
    options: [
      { text: "Yes, I'm very handy! 🏗️", score: 1.0, category: "Tech" },
      { text: "Occasionally 🔨", score: 0.6, category: "Tech" },
      { text: "Not really 🧱", score: 0.3, category: "Arts" },
      { text: "I'm clumsy 😅", score: 0.0, category: "Medical" }
    ]
  },
  {
    id: 11,
    question: "Are you interested in plants, animals, or the environment? 🌿",
    options: [
      { text: "Very much! 🐾", score: 1.0, category: "Medical" },
      { text: "Somewhat 🌲", score: 0.7, category: "Medical" },
      { text: "A little 🌻", score: 0.3, category: "Science" },
      { text: "No 🚫", score: 0.0, category: "Commerce" }
    ]
  },
  {
    id: 12,
    question: "Do you enjoy writing stories, blogs, or news articles? ✍️",
    options: [
      { text: "Always! 📝", score: 1.0, category: "Creative" },
      { text: "Often 📖", score: 0.7, category: "Creative" },
      { text: "Rarely 🧱", score: 0.3, category: "Tech" },
      { text: "Never 🌑", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 13,
    question: "Are you interested in how the global economy works? 🌍",
    options: [
      { text: "Fascinated! 📈", score: 1.0, category: "Commerce" },
      { text: "Interested 📉", score: 0.7, category: "Commerce" },
      { text: "A bit 📊", score: 0.4, category: "Science" },
      { text: "Not at all 🚫", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 14,
    question: "Do you like helping people with their personal problems? 🤝",
    options: [
      { text: "Yes, I'm a good listener! 👂", score: 1.0, category: "Arts" },
      { text: "I try to help 😊", score: 0.7, category: "Arts" },
      { text: "Sometimes 🧱", score: 0.3, category: "Science" },
      { text: "I prefer logic 🤖", score: 0.0, category: "Tech" }
    ]
  },
  {
    id: 15,
    question: "Are you interested in space, stars, and the universe? 🌌",
    options: [
      { text: "Extremely! 🔭", score: 1.0, category: "Science" },
      { text: "A little bit 🌍", score: 0.6, category: "Science" },
      { text: "Not really 🌑", score: 0.2, category: "Commerce" },
      { text: "No interest 🚫", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 16,
    question: "Do you enjoy designing clothes, rooms, or products? 👗",
    options: [
      { text: "Love it! 🛋️", score: 1.0, category: "Creative" },
      { text: "It's fun 🎨", score: 0.7, category: "Creative" },
      { text: "A little 🧱", score: 0.3, category: "Tech" },
      { text: "Not at all 🚫", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 17,
    question: "Are you interested in how software apps are built? 📱",
    options: [
      { text: "Absolutely! 💻", score: 1.0, category: "Tech" },
      { text: "Vaguely 🖥️", score: 0.6, category: "Tech" },
      { text: "Not really 🏚️", score: 0.2, category: "Arts" },
      { text: "No 🚫", score: 0.0, category: "Medical" }
    ]
  },
  {
    id: 18,
    question: "Do you like analyzing data and finding patterns? 📊",
    options: [
      { text: "Yes, it's satisfying! 📈", score: 1.0, category: "Science" },
      { text: "Sometimes 📉", score: 0.7, category: "Science" },
      { text: "A bit tedious 😴", score: 0.3, category: "Creative" },
      { text: "I hate it 🚫", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 19,
    question: "Are you interested in public speaking or performing? 🎤",
    options: [
      { text: "I love the spotlight! 🌟", score: 1.0, category: "Creative" },
      { text: "I'm okay with it 😊", score: 0.7, category: "Creative" },
      { text: "I'm shy 🧱", score: 0.3, category: "Science" },
      { text: "I avoid it 🌑", score: 0.0, category: "Tech" }
    ]
  },
  {
    id: 20,
    question: "Do you like learning about different cultures and languages? 🗺️",
    options: [
      { text: "Very much! 🌍", score: 1.0, category: "Arts" },
      { text: "Somewhat 📖", score: 0.7, category: "Arts" },
      { text: "A little 📝", score: 0.3, category: "Commerce" },
      { text: "Not at all 🚫", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 21,
    question: "Are you interested in how the brain works? 🧠",
    options: [
      { text: "Fascinated! 🧬", score: 1.0, category: "Medical" },
      { text: "Interested 🔬", score: 0.7, category: "Medical" },
      { text: "A bit 🧪", score: 0.4, category: "Science" },
      { text: "No 🚫", score: 0.0, category: "Commerce" }
    ]
  },
  {
    id: 22,
    question: "Do you enjoy solving crimes or forensic mysteries? 🕵️",
    options: [
      { text: "Love it! 🔍", score: 1.0, category: "Medical" },
      { text: "It's cool 🔦", score: 0.7, category: "Medical" },
      { text: "A bit 🧱", score: 0.3, category: "Science" },
      { text: "Not for me 🚫", score: 0.0, category: "Arts" }
    ]
  },
  {
    id: 23,
    question: "Are you interested in stock trading or investments? 📈",
    options: [
      { text: "Yes, very much! 💹", score: 1.0, category: "Commerce" },
      { text: "Sometimes 📊", score: 0.7, category: "Commerce" },
      { text: "Not really 💸", score: 0.3, category: "Arts" },
      { text: "No interest 🚫", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 24,
    question: "Do you enjoy taking photos or making videos? 📸",
    options: [
      { text: "Always! 🎥", score: 1.0, category: "Creative" },
      { text: "Often 🎞️", score: 0.7, category: "Creative" },
      { text: "Rarely 🧱", score: 0.3, category: "Tech" },
      { text: "Never 🌑", score: 0.0, category: "Science" }
    ]
  },
  {
    id: 25,
    question: "Are you interested in how the government works? 🏛️",
    options: [
      { text: "Very much! 📜", score: 1.0, category: "Arts" },
      { text: "Somewhat 📖", score: 0.7, category: "Arts" },
      { text: "A little 📝", score: 0.3, category: "Commerce" },
      { text: "Not at all 🚫", score: 0.0, category: "Science" }
    ]
  }
];

export const QUIZ_DATA: Record<string, QuizQuestion[]> = {
  science: scienceQuestions,
  commerce: commerceQuestions,
  arts: artsQuestions
};
