// =====================================================================
//  CENTRALIZED BIRTHDAY PERSONALIZATION CONFIG
//  Edit the values below to personalize every word, photo, and song!
//  No real names, dates, or memories have been invented — everything
//  marked [EDIT] is a friendly placeholder ready for your personal touch.
// =====================================================================

import memoryBouquet from '../assets/images/memory-1-bouquet.jpg';
import memorySunset from '../assets/images/memory-2-sunset.jpg';
import memoryLights from '../assets/images/memory-3-lights.jpg';
import memoryCoffee from '../assets/images/memory-4-coffee.jpg';
import memoryStars from '../assets/images/memory-5-stars.jpg';
import memorySparklers from '../assets/images/memory-6-sparklers.jpg';

// Optional: To use your own background song, place an MP3 in src/assets/music/,
// uncomment the line below, and set `audioSrc: ourSong` inside `music`.
// import ourSong from '../assets/music/our-song.mp3';

export interface MemoryItem {
  id: string;
  image: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
  story: string;
  aspect: 'portrait' | 'landscape';
}

export interface ReasonItem {
  id: string;
  title: string;
  detail: string;
}

export interface MusicConfig {
  enabled: boolean;
  /** Leave empty ('') to use the gentle built-in music-box lullaby. */
  audioSrc: string;
  title: string;
  volume: number;
}

export interface PasscodeConfig {
  enabled: boolean;
  /** 4-digit secret code (DDMM format) */
  code: string;
  title: string;
  subtitle: string;
  wrongMessage: string;
}

export interface BirthdayConfig {
  /** [EDIT] Girlfriend's name or nickname */
  herName: string;
  /** [EDIT] Your name or nickname */
  myName: string;
  /** Optional secret passcode gate before the surprise opens */
  passcode: PasscodeConfig;
  /** Optional custom accent colors (reflected as CSS variables) */
  colors: {
    primary: string;
    roseDeep: string;
    blush: string;
    lavender: string;
    cream: string;
    gold: string;
  };
  music: MusicConfig;
  welcome: {
    headline: string;
    subtitle: string;
    buttonLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineAccent: string;
    leadLine: string;
    description: string;
    /** Optional: set to e.g. 22 to display her age. Leave null to hide. */
    age: number | null;
    /** Optional ISO date like '2026-12-30' for a live birthday countdown. Leave null to hide. */
    birthdayDate: string | null;
    cakeNote: string;
    ctaLabel: string;
  };
  memories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: MemoryItem[];
  };
  reasons: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ReasonItem[];
  };
  letter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openButtonLabel: string;
    paragraphs: string[];
    signOff: string;
  };
  cake: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
    wishGrantedMessage: string;
  };
  finalSurprise: {
    eyebrow: string;
    openingLines: string[];
    buttonLabel: string;
    loveStatement: string;
    giftMessage: string;
  };
}

export const birthdayConfig: BirthdayConfig = {
  // [EDIT] Replace with her name & your name
  herName: 'My Love',
  myName: 'Yours Always',

  passcode: {
    enabled: true,
    code: '3112', // [EDIT] 4-digit password in DDMM format
    title: 'Unlock Your Surprise',
    subtitle: 'Password is when we start our journey DDMM (datemonth)',
    wrongMessage: "Not quite, my love — try the date & month we started our journey 💕",
  },

  colors: {
    primary: '#c74166',
    roseDeep: '#8f2240',
    blush: '#f4c7d4',
    lavender: '#d8c7ee',
    cream: '#fdf8f5',
    gold: '#e5c38a',
  },

  music: {
    enabled: true,
    audioSrc: '', // [EDIT] Set to imported MP3 (e.g. `ourSong`) to replace built-in lullaby
    title: 'Music Box Lullaby',
    volume: 0.45,
  },

  welcome: {
    headline: 'I made something special for you...',
    subtitle:
      'A quiet little corner of the internet filled with warmth, gratitude, and everything I want you to feel today.',
    buttonLabel: 'Open Your Surprise ❤️',
  },

  hero: {
    eyebrow: 'A Birthday Keepsake',
    headlineTop: 'Happy Birthday,',
    headlineAccent: 'My Love ❤️',
    leadLine: 'You make my world more beautiful just by being in it.',
    description:
      'Today is all about you, your smile, your happiness, and all the beautiful things that make you special.',
    age: null, // [EDIT] Optional: e.g. 23
    birthdayDate: null, // [EDIT] Optional: e.g. '2026-12-25'
    cakeNote: 'Just for you, today & always',
    ctaLabel: "There's More for You ✨",
  },

  memories: {
    eyebrow: 'Chapter One · Keepsakes',
    title: 'Our Beautiful Memories',
    subtitle:
      'Every frame below is waiting to hold our favorite real moments — tap any photo to view it up close.',
    items: [
      {
        id: 'memory-1',
        image: memoryBouquet,
        alt: 'Blush garden roses and lavender wrapped in cream silk ribbon',
        tag: 'Placeholder · Frame 01',
        title: 'Little Gestures & Soft Mornings',
        caption: '[Replace with your caption for this favorite photo]',
        story:
          'Add the story behind one of your favorite moments together — where you were, what made you laugh, or what you remember most vividly.',
        aspect: 'portrait',
      },
      {
        id: 'memory-2',
        image: memorySunset,
        alt: 'Golden hour picnic overlooking pastel pink and lavender sunset clouds',
        tag: 'Placeholder · Frame 02',
        title: 'Golden Hour Skies',
        caption: '[Replace with a sweet memory from a sunset or trip together]',
        story:
          'Whether it was a long walk, a spontaneous outing, or simply watching the sky change colors together, write a line that brings her right back.',
        aspect: 'landscape',
      },
      {
        id: 'memory-3',
        image: memoryLights,
        alt: 'Evening terrace lit with warm fairy lights under a twilight lavender sky',
        tag: 'Placeholder · Frame 03',
        title: 'Evenings That Glowed',
        caption: '[Replace with a memory from a special evening out]',
        story:
          'Replace this note with a moment when time seemed to slow down — a dinner, a celebration, or just talking under warm lights.',
        aspect: 'portrait',
      },
      {
        id: 'memory-4',
        image: memoryCoffee,
        alt: 'Two latte cups with foam hearts beside a cream envelope sealed with red wax',
        tag: 'Placeholder · Frame 04',
        title: 'Quiet Coffee & Conversations',
        caption: '[Replace with a caption about your everyday favorite moments]',
        story:
          'Sometimes the best memories are the simplest ones — laughing over coffee, sharing music, and talking about everything and nothing.',
        aspect: 'landscape',
      },
      {
        id: 'memory-5',
        image: memoryStars,
        alt: 'Calm coastal twilight horizon shimmering beneath a canopy of twinkling stars',
        tag: 'Placeholder · Frame 05',
        title: 'Under the Quiet Stars',
        caption: '[Replace with a memory or dream you both share]',
        story:
          'Add a note about a late-night talk, a wish you made together, or an adventure you cannot wait to take next.',
        aspect: 'landscape',
      },
      {
        id: 'memory-6',
        image: memorySparklers,
        alt: 'Glowing golden sparklers and floating rose petals against a warm twilight backdrop',
        tag: 'Placeholder · Frame 06',
        title: 'To Every Year Ahead',
        caption: '[Replace with a birthday toast or favorite recent photo]',
        story:
          'Here is to all the photos we have not taken yet, the places waiting for us, and all the smiles still to come.',
        aspect: 'portrait',
      },
    ],
  },

  reasons: {
    eyebrow: 'Chapter Two · From the Heart',
    title: '100 Little Reasons Why I Love You ❤️',
    subtitle:
      'Tap any card to flip it open, or draw a random reason from the deck. Every entry is easy to personalize with your own words.',
    items: [
      {
        id: 'r1',
        title: 'Your beautiful smile',
        detail: 'The way it instantly softens even the longest, busiest day.',
      },
      {
        id: 'r2',
        title: 'The way you make me happy',
        detail: 'You bring a calm, gentle joy into every space we share.',
      },
      {
        id: 'r3',
        title: 'Your adorable expressions',
        detail: 'Every tiny reaction of yours is my favorite thing to notice.',
      },
      {
        id: 'r4',
        title: 'The way you care about me',
        detail: 'Thoughtful in the quiet ways that matter more than words.',
      },
      {
        id: 'r5',
        title: 'The happiness I feel when I talk to you',
        detail: 'Whether it is a quick hello or hours of conversation.',
      },
      {
        id: 'r6',
        title: 'The little things that make you uniquely you',
        detail: 'Your habits, your warmth, your heart — I would not change a thing.',
      },
      {
        id: 'r7',
        title: 'Your kindness to everyone around you',
        detail: 'You leave people feeling lighter just from having known you.',
      },
      {
        id: 'r8',
        title: 'How safe it feels to be myself with you',
        detail: 'With you, I never have to pretend to be anything other than who I am.',
      },
      {
        id: 'r9',
        title: 'The sound of your laugh',
        detail: 'Still my absolute favorite sound in the entire world.',
      },
      {
        id: 'r10',
        title: 'How deeply you feel and dream',
        detail: 'Watching you care about the things you love inspires me every day.',
      },
      {
        id: 'r11',
        title: 'The way ordinary days feel special',
        detail: 'Even the simplest errand becomes a memory when you are beside me.',
      },
      {
        id: 'r12',
        title: 'Simply because you are you',
        detail: 'No checklist could ever fit all the reasons you mean the world to me.',
      },
    ],
  },

  letter: {
    eyebrow: 'Chapter Three · Sealed With Love',
    title: 'A Personal Love Letter',
    subtitle: 'Tap the wax seal to unfold the letter written just for your birthday.',
    openButtonLabel: 'Open My Heart 💌',
    paragraphs: [
      'Hey, my love ❤️',
      'Today is your special day, but honestly, every day feels special because I have you in my life.',
      'I wish I could put into words how much you mean to me. Your smile, your little habits, your beautiful heart, and all the tiny things that make you who you are mean more to me than you know.',
      'I hope this new year of your life brings you endless happiness, beautiful memories, success, laughter, and all the love you deserve.',
      'No matter how many birthdays come and go, I hope I always get the chance to make you smile on your special day.',
      'Happy Birthday, my favorite person.',
      'I love you so much. ❤️',
    ],
    signOff: 'Forever grateful for you,',
  },

  cake: {
    eyebrow: 'Chapter Four · Make a Wish',
    title: 'Your Birthday Cake',
    subtitle:
      'Every glowing candle holds a wish for your happiness, your dreams, and the year ahead.',
    buttonLabel: 'Make a Wish ✨',
    wishGrantedMessage: 'May all your wishes come true, my love ❤️',
  },

  finalSurprise: {
    eyebrow: 'Final Chapter · Just One More Thing',
    openingLines: [
      'If I could give you one thing in this world, it would be the ability to see yourself through my eyes.',
      'Then you would know how beautiful, precious, and special you truly are to me.',
      'Happy Birthday, My Love ❤️',
    ],
    buttonLabel: 'Open Your Final Gift',
    loveStatement: 'I Love You ❤️',
    giftMessage:
      'Thank you for being my favorite person, my softest calm, and my brightest joy. May this next chapter of your life be overflowing with love, laughter, and everything your heart hopes for.',
  },
};
