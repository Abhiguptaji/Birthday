// =====================================================================
//  CENTRALIZED BIRTHDAY PERSONALIZATION CONFIG
//  Edit every date, caption, letter line, reason, gift message & song
//  in this single file.
//
//  REAL DATES PROVIDED BY YOU:
//    - 31 Dec 2022  (Relationship started)
//    - 25 Feb 2023  (We met again)
//    - 2 May        (Creating memories — no year assumed)
//  No real photos, names, or extra memories have been invented.
//  Add your own photos anytime by importing them from src/assets/images/.
// =====================================================================

import ourSong from '../assets/music/our-song.mp3';

// Optional: When you have real photos, put them in src/assets/images/ and
// import them here, e.g.:
// import firstPhoto from '../assets/images/our-photo.jpg';

export interface StoryEntry {
  id: string;
  dateLabel: string;
  dayBig: string;
  monthYear: string;
  title: string;
  note: string;
  /** Optional real photo — displays automatically instead of the date emblem */
  image?: string;
  alt?: string;
  palette: 'rose' | 'lavender' | 'gold' | 'burgundy';
}

export interface MemoryItem {
  id: string;
  /** Optional real photo — leave undefined for a refined heirloom Date Polaroid */
  image?: string;
  alt: string;
  dayBig: string;
  monthYear: string;
  dateLabel: string;
  tag: string;
  title: string;
  caption: string;
  story: string;
  palette: 'rose' | 'lavender' | 'gold' | 'burgundy';
}

export interface ReasonItem {
  id: string;
  title: string;
  detail: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  /** Leave empty ('') to use the gentle built-in Web Audio music-box lullaby */
  audioSrc: string;
}

export interface MusicConfig {
  enabled: boolean;
  defaultTrackId: string;
  volume: number;
  tracks: MusicTrack[];
}

export interface PasscodeConfig {
  enabled: boolean;
  /** Number of digits expected by the keypad */
  length: number;
  /**
   * SHA-256 hex digest of your passcode so it is not stored in plain text
   * inside this config file. Note: a frontend-only gate is a romantic
   * keepsake lock, NOT secure authentication.
   *
   * To generate a new hash in PowerShell:
   *   $h=[Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes("YOURCODE"))
   *   ($h|ForEach-Object{$_.ToString("x2")})-join""
   */
  passcodeHash: string;
  title: string;
  subtitle: string;
  wrongMessage: string;
  emptyMessage: string;
}

export interface BirthdayConfig {
  /** [EDIT] Girlfriend's name or nickname */
  herName: string;
  /** [EDIT] Your name or nickname */
  myName: string;
  passcode: PasscodeConfig;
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
    /** Optional: set e.g. 22 to show her age. Leave null to hide. */
    age: number | null;
    /** Optional ISO date like '2026-12-31' for countdown. Leave null to hide. */
    birthdayDate: string | null;
    cakeNote: string;
    ctaLabel: string;
  };
  story: {
    eyebrow: string;
    title: string;
    subtitle: string;
    entries: StoryEntry[];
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
  hiddenGift: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
    revealTitle: string;
    revealMessage: string;
    /** Optional favorite photo to appear inside the opened gift box */
    favoritePhoto?: string;
    favoritePhotoCaption?: string;
    continueLabel: string;
  };
  finalSurprise: {
    eyebrow: string;
    openingLines: string[];
    loveStatement: string;
    finalWish: string;
    replayLabel: string;
  };
}

export const birthdayConfig: BirthdayConfig = {
  // [EDIT] Replace with her name & your name
  herName: 'My Love',
  myName: 'Your Name',

  passcode: {
    enabled: true,
    length: 4,
    // SHA-256 hash for your chosen DDMM code (not stored in plain text)
    passcodeHash: '5ad4fca71d720f79036d7ba27b999f6a423d69b57877558d43e5d6bdd7b7a8a9',
    title: 'Unlock Your Surprise',
    subtitle: 'Password is when we start our journey DDMM (datemonth)',
    wrongMessage: "Not quite, my love — try the date & month we started our journey 💕",
    emptyMessage: 'Enter all 4 digits to unlock your surprise.',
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
    defaultTrackId: 'our-song',
    volume: 0.65,
    tracks: [
      {
        id: 'our-song',
        title: 'Our Song',
        artist: 'Selected for you',
        audioSrc: ourSong,
      },
      {
        id: 'music-box',
        title: 'Music Box Lullaby',
        artist: 'Soft instrumental',
        audioSrc: '',
      },
    ],
  },

  welcome: {
    headline: 'I made something special for you...',
    subtitle:
      'A quiet little corner of the internet filled with our dates, warmth, and everything I want you to feel today.',
    buttonLabel: 'Open Your Surprise ❤️',
  },

  hero: {
    eyebrow: 'A Birthday Keepsake',
    headlineTop: 'Happy Birthday,',
    headlineAccent: 'My Love ❤️',
    leadLine: 'You make my world more beautiful just by being in it.',
    description:
      'Today is all about you, your smile, your happiness, and all the beautiful things that make you special.',
    age: null,
    birthdayDate: null,
    cakeNote: 'Just for you, today & always',
    ctaLabel: 'Walk Through Our Story ✨',
  },

  story: {
    eyebrow: 'Chapter One · Our Story',
    title: 'The Dates That Changed Everything',
    subtitle:
      'A few dates that live softly in my heart — with room ready for every new chapter and photo we add.',
    entries: [
      {
        id: 'story-start',
        dateLabel: '31 Dec 2022',
        dayBig: '31',
        monthYear: 'DEC 2022',
        title: 'Our Journey Began',
        note: 'The date our story officially started — the very beginning of everything we share today.',
        palette: 'burgundy',
      },
      {
        id: 'story-reunion',
        dateLabel: '25 Feb 2023',
        dayBig: '25',
        monthYear: 'FEB 2023',
        title: 'We Met Again',
        note: 'The day we came back together — a moment I will always hold close.',
        palette: 'rose',
      },
      {
        id: 'story-memories',
        dateLabel: '2 May',
        dayBig: '02',
        monthYear: 'MAY',
        title: 'Creating Memories',
        note: 'Turning ordinary moments into keepsakes I never want to forget.',
        palette: 'lavender',
      },
      {
        id: 'story-today',
        dateLabel: 'Today',
        dayBig: '♥',
        monthYear: 'YOUR DAY',
        title: 'Today, Celebrating You',
        note: 'Honoring your smile, your heart, and every beautiful chapter still waiting for us.',
        palette: 'gold',
      },
    ],
  },

  memories: {
    eyebrow: 'Chapter Two · Date Keepsakes',
    title: 'Our Polaroid Scrapbook',
    subtitle:
      'No stock photos here — just our real meaningful dates saved in keepsake frames. Tap any card to open it up close, swipe on your phone, or drop in real photos whenever you like.',
    items: [
      {
        id: 'mem-31-dec',
        alt: 'Keepsake date card for 31 December 2022',
        dayBig: '31',
        monthYear: 'DECEMBER 2022',
        dateLabel: '31 Dec 2022',
        tag: 'Beginning',
        title: 'The Day We Started',
        caption: 'Where our story quietly turned into us.',
        story:
          'This frame is kept just for 31 Dec 2022 — the day our journey began. Whenever you have a photo from this chapter, drop it into src/assets/images/ and it will slip right inside this Polaroid.',
        palette: 'burgundy',
      },
      {
        id: 'mem-25-feb',
        alt: 'Keepsake date card for 25 February 2023',
        dayBig: '25',
        monthYear: 'FEBRUARY 2023',
        dateLabel: '25 Feb 2023',
        tag: 'Together Again',
        title: 'When We Met Again',
        caption: 'A date worth framing forever.',
        story:
          'Reserved for 25 Feb 2023 — the day we met again. You can add a personal sentence or favorite photo whenever you are ready.',
        palette: 'rose',
      },
      {
        id: 'mem-2-may',
        alt: 'Keepsake date card for 2 May',
        dayBig: '02',
        monthYear: 'MAY',
        dateLabel: '2 May',
        tag: 'Memories',
        title: 'Creating Memories',
        caption: 'Little moments that mean the most.',
        story:
          'Saved for 2 May and the memories we created together. Add the year, a favorite photo, or a personal note anytime inside birthdayConfig.ts.',
        palette: 'lavender',
      },
      {
        id: 'mem-today',
        alt: 'Keepsake date card celebrating your birthday',
        dayBig: '∞',
        monthYear: 'STILL TO COME',
        dateLabel: 'Today & Always',
        tag: 'Birthday',
        title: 'Today, Celebrating You',
        caption: 'Holding space for every photo ahead.',
        story:
          'Some of our best memories have not even happened yet. Here is to filling this scrapbook together — one smile, one date, and one frame at a time.',
        palette: 'gold',
      },
    ],
  },

  reasons: {
    eyebrow: 'Chapter Three · From the Heart',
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
        detail: 'Even the simplest moment becomes a memory when you are beside me.',
      },
      {
        id: 'r12',
        title: 'Simply because you are you',
        detail: 'No checklist could ever fit all the reasons you mean the world to me.',
      },
    ],
  },

  letter: {
    eyebrow: 'Chapter Four · Sealed With Love',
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
    eyebrow: 'Chapter Five · Make a Wish',
    title: 'Your Birthday Cake',
    subtitle:
      'Every glowing candle holds a wish for your happiness, your dreams, and the year ahead.',
    buttonLabel: 'Make a Wish ✨',
    wishGrantedMessage: 'May all your wishes come true, my love ❤️',
  },

  hiddenGift: {
    eyebrow: 'Chapter Six · A Hidden Surprise',
    title: 'One Gift Waiting For You',
    subtitle: 'There is something tucked softly inside — tap the ribbon to open it.',
    buttonLabel: 'Open Your Gift Box 🎁',
    revealTitle: 'My Favorite Place Is With You',
    revealMessage:
      'From 31 Dec 2022 to 25 Feb 2023, to 2 May, and every quiet day in between — thank you for filling my life with warmth, laughter, and meaning. You are truly one of a kind.',
    // Optional: set `favoritePhoto` to an imported image to reveal a photo inside the gift!
    // favoritePhoto: myFavPhoto,
    favoritePhotoCaption: 'A keepsake note, always yours',
    continueLabel: 'Step Into the Finale ✨',
  },

  finalSurprise: {
    eyebrow: 'Final Scene · Always & Forever',
    openingLines: [
      'If I could give you one thing in this world, it would be the ability to see yourself through my eyes.',
      'Then you would know how beautiful, precious, and special you truly are to me.',
    ],
    loveStatement: 'I Love You ❤️',
    finalWish: 'May every dream you carry bloom softly into reality. Happy Birthday, My Love.',
    replayLabel: 'Replay Our Story',
  },
};
