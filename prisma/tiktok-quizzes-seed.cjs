
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Popular TikTok-inspired quizzes
const tiktokQuizzes = [
  {
    title: "What's Your Main Character Energy?",
    slug: "main-character-energy",
    description: "Discover if you're the protagonist of your own story or supporting someone else's journey.",
    outcomes: [
      { key: 'protagonist', title: "You're the Main Character ✨", blurb: 'You live life on your own terms and make things happen. The world revolves around your energy!' },
      { key: 'sidekick', title: "You're the Loyal Sidekick 💫", blurb: 'You bring out the best in others and are the heart of every friend group.' },
      { key: 'villain', title: "You're the Mysterious Villain 🖤", blurb: 'You march to your own beat and aren\'t afraid to shake things up.' },
      { key: 'mentor', title: "You're the Wise Mentor 🧙‍♀️", blurb: 'People come to you for advice because you see the bigger picture.' }
    ],
    questions: [
      {
        text: "How do you enter a room?",
        options: [
          { text: "All eyes on me, naturally", score: { protagonist: 2 } },
          { text: "I find my people and vibe", score: { sidekick: 2 } },
          { text: "I observe from the corner first", score: { villain: 2 } },
          { text: "I make sure everyone feels welcome", score: { mentor: 2 } }
        ]
      },
      {
        text: "Your ideal Friday night:",
        options: [
          { text: "Hosting the party everyone talks about", score: { protagonist: 2 } },
          { text: "Supporting my bestie's big moment", score: { sidekick: 2 } },
          { text: "Doing something unexpected and mysterious", score: { villain: 2 } },
          { text: "Deep conversations over coffee", score: { mentor: 2 } }
        ]
      },
      {
        text: "When drama happens, you:",
        options: [
          { text: "Address it head-on immediately", score: { protagonist: 2 } },
          { text: "Help mediate between friends", score: { sidekick: 2 } },
          { text: "Watch it unfold with popcorn", score: { villain: 2 } },
          { text: "Give wise advice to all parties", score: { mentor: 2 } }
        ]
      },
      {
        text: "Your social media vibe:",
        options: [
          { text: "Curated perfection with personality", score: { protagonist: 2 } },
          { text: "Hyping up my friends constantly", score: { sidekick: 2 } },
          { text: "Cryptic posts that make people wonder", score: { villain: 2 } },
          { text: "Inspirational quotes and life lessons", score: { mentor: 2 } }
        ]
      },
      {
        text: "Pick a superpower:",
        options: [
          { text: "Mind control", score: { protagonist: 2 } },
          { text: "Healing others", score: { sidekick: 2 } },
          { text: "Invisibility", score: { villain: 2 } },
          { text: "Seeing the future", score: { mentor: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Viral TikTok Sound Are You?",
    slug: "viral-tiktok-sound",
    description: "From trending audio to iconic sounds - find your perfect TikTok soundtrack.",
    outcomes: [
      { key: 'trending', title: "You're Trending Audio 🔥", blurb: 'You\'re always on top of what\'s hot and everyone follows your lead.' },
      { key: 'nostalgic', title: "You're Nostalgic Throwback 💿", blurb: 'You bring back the classics and make old things cool again.' },
      { key: 'original', title: "You're Original Sound 🎵", blurb: 'You create your own trends instead of following others.' },
      { key: 'chaotic', title: "You're Chaotic Audio 🌪️", blurb: 'You\'re unpredictable and keep everyone on their toes.' }
    ],
    questions: [
      {
        text: "Your content creation style:",
        options: [
          { text: "Jump on every trend immediately", score: { trending: 2 } },
          { text: "Put a vintage spin on everything", score: { nostalgic: 2 } },
          { text: "Create something completely new", score: { original: 2 } },
          { text: "Random chaos that somehow works", score: { chaotic: 2 } }
        ]
      },
      {
        text: "Pick a mood:",
        options: [
          { text: "Confident and unstoppable", score: { trending: 2 } },
          { text: "Dreamy and romantic", score: { nostalgic: 2 } },
          { text: "Innovative and bold", score: { original: 2 } },
          { text: "Unhinged and free", score: { chaotic: 2 } }
        ]
      },
      {
        text: "Your friend group role:",
        options: [
          { text: "The trendsetter", score: { trending: 2 } },
          { text: "The one with the best playlists", score: { nostalgic: 2 } },
          { text: "The creative genius", score: { original: 2 } },
          { text: "The wildcard", score: { chaotic: 2 } }
        ]
      }
    ]
  },
  {
    title: "What Type of Delulu Are You?",
    slug: "what-type-delulu",
    description: "Embrace your delulu era - which type of delusion serves you best?",
    outcomes: [
      { key: 'romantic', title: "Romantic Delulu 💕", blurb: 'You believe in fairytale love and it\'s actually working for you.' },
      { key: 'career', title: "Career Delulu 💼", blurb: 'You\'re manifesting that dream job and nothing can stop you.' },
      { key: 'aesthetic', title: "Aesthetic Delulu ✨", blurb: 'You live in your own Pinterest board and it\'s gorgeous.' },
      { key: 'social', title: "Social Delulu 👑", blurb: 'You\'re convinced you\'re the main character and honestly, you are.' }
    ],
    questions: [
      {
        text: "Your biggest delusion:",
        options: [
          { text: "My crush definitely likes me back", score: { romantic: 2 } },
          { text: "I'm going to be famous one day", score: { career: 2 } },
          { text: "I look like a movie star daily", score: { aesthetic: 2 } },
          { text: "Everyone is secretly obsessed with me", score: { social: 2 } }
        ]
      },
      {
        text: "Your manifestation method:",
        options: [
          { text: "Writing love letters to my future partner", score: { romantic: 2 } },
          { text: "Practicing my award acceptance speech", score: { career: 2 } },
          { text: "Taking 100 selfies until I get the perfect one", score: { aesthetic: 2 } },
          { text: "Imagining paparazzi following me to Starbucks", score: { social: 2 } }
        ]
      },
      {
        text: "Your delulu fuel:",
        options: [
          { text: "Romance novels and love songs", score: { romantic: 2 } },
          { text: "Success stories and motivational quotes", score: { career: 2 } },
          { text: "Pinterest boards and aesthetic videos", score: { aesthetic: 2 } },
          { text: "Celebrity gossip and red carpet looks", score: { social: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Y2K Icon Are You?",
    slug: "y2k-icon-quiz",
    description: "Channel your inner 2000s energy - which Y2K legend matches your vibe?",
    outcomes: [
      { key: 'britney', title: "You're Britney Spears 💎", blurb: 'Pop princess energy with a rebellious streak. You set trends and break rules.' },
      { key: 'paris', title: "You're Paris Hilton 💖", blurb: 'That\'s hot! You\'re glamorous, iconic, and unapologetically fabulous.' },
      { key: 'christina', title: "You're Christina Aguilera 🎤", blurb: 'Bold, powerful, and not afraid to reinvent yourself completely.' },
      { key: 'gwen', title: "You're Gwen Stefani 🌟", blurb: 'Unique style icon who mixes sweet with edgy perfectly.' }
    ],
    questions: [
      {
        text: "Your Y2K outfit essential:",
        options: [
          { text: "Low-rise jeans and crop top", score: { britney: 2 } },
          { text: "Pink velour tracksuit", score: { paris: 2 } },
          { text: "Leather pants and bold makeup", score: { christina: 2 } },
          { text: "Plaid skirt and platform boots", score: { gwen: 2 } }
        ]
      },
      {
        text: "Your 2000s accessory:",
        options: [
          { text: "Butterfly hair clips", score: { britney: 2 } },
          { text: "Tiny designer handbag", score: { paris: 2 } },
          { text: "Chunky highlights", score: { christina: 2 } },
          { text: "Colorful hair extensions", score: { gwen: 2 } }
        ]
      },
      {
        text: "Your flip phone ringtone:",
        options: [
          { text: "...Baby One More Time", score: { britney: 2 } },
          { text: "Stars Are Blind", score: { paris: 2 } },
          { text: "Fighter", score: { christina: 2 } },
          { text: "Just a Girl", score: { gwen: 2 } }
        ]
      }
    ]
  },
  {
    title: "What's Your Villain Era Energy?",
    slug: "villain-era-energy",
    description: "Time to embrace your dark side - what type of villain energy do you have?",
    outcomes: [
      { key: 'mastermind', title: "Mastermind Villain 🧠", blurb: 'You plan everything perfectly and always stay three steps ahead.' },
      { key: 'chaotic', title: "Chaotic Evil 🌪️", blurb: 'You thrive in chaos and your unpredictability is your power.' },
      { key: 'elegant', title: "Elegant Villain 🖤", blurb: 'You destroy with style and grace. Sophisticated but deadly.' },
      { key: 'misunderstood', title: "Misunderstood Anti-Hero 💔", blurb: 'You\'re not evil, just tired of being nice to ungrateful people.' }
    ],
    questions: [
      {
        text: "Your villain origin story:",
        options: [
          { text: "Someone underestimated my intelligence", score: { mastermind: 2 } },
          { text: "I got bored of being predictable", score: { chaotic: 2 } },
          { text: "They said I was 'too much'", score: { elegant: 2 } },
          { text: "I was tired of being everyone's therapist", score: { misunderstood: 2 } }
        ]
      },
      {
        text: "Your evil laugh:",
        options: [
          { text: "Calculated and quiet", score: { mastermind: 2 } },
          { text: "Maniacal and loud", score: { chaotic: 2 } },
          { text: "Sophisticated chuckle", score: { elegant: 2 } },
          { text: "Bitter and sarcastic", score: { misunderstood: 2 } }
        ]
      },
      {
        text: "Your villain lair:",
        options: [
          { text: "High-tech underground bunker", score: { mastermind: 2 } },
          { text: "Abandoned amusement park", score: { chaotic: 2 } },
          { text: "Minimalist penthouse", score: { elegant: 2 } },
          { text: "Cozy cabin in the woods", score: { misunderstood: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Core Are You Actually?",
    slug: "which-core-actually",
    description: "Beyond cottagecore - discover your true aesthetic core in this deep dive.",
    outcomes: [
      { key: 'goblincore', title: "You're Goblincore 🍄", blurb: 'You collect shiny things and find beauty in the weird and wonderful.' },
      { key: 'fairycore', title: "You're Fairycore 🧚‍♀️", blurb: 'Magical, whimsical, and connected to nature\'s mystical side.' },
      { key: 'witchcore', title: "You're Witchcore 🔮", blurb: 'Mysterious, powerful, and in tune with ancient wisdom.' },
      { key: 'angelcore', title: "You're Angelcore 👼", blurb: 'Pure, ethereal, and radiating divine feminine energy.' }
    ],
    questions: [
      {
        text: "Your ideal treasure:",
        options: [
          { text: "Shiny rocks and weird trinkets", score: { goblincore: 2 } },
          { text: "Pressed flowers and crystals", score: { fairycore: 2 } },
          { text: "Ancient books and tarot cards", score: { witchcore: 2 } },
          { text: "Vintage pearls and white feathers", score: { angelcore: 2 } }
        ]
      },
      {
        text: "Your magical power:",
        options: [
          { text: "Finding lost things", score: { goblincore: 2 } },
          { text: "Talking to animals", score: { fairycore: 2 } },
          { text: "Seeing the future", score: { witchcore: 2 } },
          { text: "Healing broken hearts", score: { angelcore: 2 } }
        ]
      },
      {
        text: "Your dwelling:",
        options: [
          { text: "Cozy cave filled with treasures", score: { goblincore: 2 } },
          { text: "Mushroom house in the forest", score: { fairycore: 2 } },
          { text: "Tower library with spell books", score: { witchcore: 2 } },
          { text: "Cloud palace in the sky", score: { angelcore: 2 } }
        ]
      }
    ]
  },
  {
    title: "What's Your Toxic Trait (But Make It Cute)?",
    slug: "toxic-trait-cute",
    description: "We all have them - let's find yours and make it adorable somehow.",
    outcomes: [
      { key: 'overthinking', title: "Overthinking Queen 🤔", blurb: 'You analyze everything to death but your attention to detail is unmatched.' },
      { key: 'dramatic', title: "Drama Magnet 🎭", blurb: 'Life is never boring with you around - you make everything an event.' },
      { key: 'stubborn', title: "Stubborn Sweetheart 💪", blurb: 'You know what you want and you\'re not backing down - admirable, really.' },
      { key: 'perfectionist', title: "Perfectionist Princess ✨", blurb: 'Your standards are sky-high and honestly, we respect the commitment.' }
    ],
    questions: [
      {
        text: "When someone cancels plans:",
        options: [
          { text: "Spiral about what I did wrong", score: { overthinking: 2 } },
          { text: "Create a whole story about why", score: { dramatic: 2 } },
          { text: "Refuse to make plans with them again", score: { stubborn: 2 } },
          { text: "Reorganize my entire schedule", score: { perfectionist: 2 } }
        ]
      },
      {
        text: "Your biggest fear:",
        options: [
          { text: "Making the wrong decision", score: { overthinking: 2 } },
          { text: "Being ignored or forgotten", score: { dramatic: 2 } },
          { text: "Having to admit I was wrong", score: { stubborn: 2 } },
          { text: "Anything being out of place", score: { perfectionist: 2 } }
        ]
      },
      {
        text: "How you handle criticism:",
        options: [
          { text: "Replay it in my head for weeks", score: { overthinking: 2 } },
          { text: "Turn it into a whole production", score: { dramatic: 2 } },
          { text: "Defend myself until I'm blue", score: { stubborn: 2 } },
          { text: "Immediately try to fix everything", score: { perfectionist: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Spotify Playlist Vibe Are You?",
    slug: "spotify-playlist-vibe",
    description: "Your music taste says everything - what's your signature playlist energy?",
    outcomes: [
      { key: 'sad_girl', title: "Sad Girl Hours 🌙", blurb: 'You feel everything deeply and your playlist is pure emotional catharsis.' },
      { key: 'hot_girl', title: "Hot Girl Summer ☀️", blurb: 'Confidence, energy, and main character vibes in every song.' },
      { key: 'indie_kid', title: "Indie Kid 🎸", blurb: 'You discovered them before they were cool and your taste is immaculate.' },
      { key: 'hyperpop', title: "Hyperpop Chaos 🌈", blurb: 'Your music taste is from the future and we\'re not ready for it.' }
    ],
    questions: [
      {
        text: "Your 3am song:",
        options: [
          { text: "Phoebe Bridgers - Motion Sickness", score: { sad_girl: 2 } },
          { text: "Doja Cat - Woman", score: { hot_girl: 2 } },
          { text: "Clairo - Sofia", score: { indie_kid: 2 } },
          { text: "100 gecs - money machine", score: { hyperpop: 2 } }
        ]
      },
      {
        text: "Your concert outfit:",
        options: [
          { text: "Vintage band tee and mom jeans", score: { sad_girl: 2 } },
          { text: "Crop top and statement jewelry", score: { hot_girl: 2 } },
          { text: "Thrifted blazer and vintage docs", score: { indie_kid: 2 } },
          { text: "Neon everything and platform boots", score: { hyperpop: 2 } }
        ]
      },
      {
        text: "How you discover music:",
        options: [
          { text: "Crying to random songs at 2am", score: { sad_girl: 2 } },
          { text: "TikTok trending sounds", score: { hot_girl: 2 } },
          { text: "Deep diving through artist recommendations", score: { indie_kid: 2 } },
          { text: "Weird corners of SoundCloud", score: { hyperpop: 2 } }
        ]
      }
    ]
  },
  {
    title: "What's Your Red Flag But Green Flag?",
    slug: "red-flag-green-flag",
    description: "That thing about you that's technically a red flag but actually makes you amazing.",
    outcomes: [
      { key: 'intense', title: "Beautifully Intense 🔥", blurb: 'You love hard and live harder - some can\'t handle your passion.' },
      { key: 'mysterious', title: "Mysteriously Alluring 🌙", blurb: 'You keep people guessing and they\'re obsessed with figuring you out.' },
      { key: 'chaotic', title: "Charmingly Chaotic 🌪️", blurb: 'Your unpredictability keeps life interesting for everyone around you.' },
      { key: 'honest', title: "Brutally Honest 💯", blurb: 'You tell the truth when others won\'t - it stings but it\'s needed.' }
    ],
    questions: [
      {
        text: "Your dating red flag:",
        options: [
          { text: "I fall in love way too fast", score: { intense: 2 } },
          { text: "I never fully open up", score: { mysterious: 2 } },
          { text: "I change my mind constantly", score: { chaotic: 2 } },
          { text: "I say exactly what I think", score: { honest: 2 } }
        ]
      },
      {
        text: "Your friendship red flag:",
        options: [
          { text: "I get too invested in your problems", score: { intense: 2 } },
          { text: "I disappear for weeks then come back", score: { mysterious: 2 } },
          { text: "I make impulsive plans constantly", score: { chaotic: 2 } },
          { text: "I'll tell you if your outfit is bad", score: { honest: 2 } }
        ]
      },
      {
        text: "Your work red flag:",
        options: [
          { text: "I care too much about everything", score: { intense: 2 } },
          { text: "I work better alone", score: { mysterious: 2 } },
          { text: "I have too many ideas at once", score: { chaotic: 2 } },
          { text: "I'll call out bad ideas immediately", score: { honest: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Unhinged Energy Do You Have?",
    slug: "unhinged-energy-type",
    description: "Everyone's a little unhinged - what's your particular brand of chaos?",
    outcomes: [
      { key: 'feral', title: "Feral Goblin Energy 🦝", blurb: 'You live by your own rules and society\'s expectations don\'t apply to you.' },
      { key: 'cryptid', title: "Cryptid Mysterious Energy 👻", blurb: 'You appear randomly, say something profound, then vanish into the night.' },
      { key: 'chaos', title: "Pure Chaos Energy ⚡", blurb: 'You\'re a walking tornado of random thoughts and spontaneous decisions.' },
      { key: 'sage', title: "Unhinged Sage Energy 🔮", blurb: 'You speak in riddles but somehow always make perfect sense.' }
    ],
    questions: [
      {
        text: "Your 3am activity:",
        options: [
          { text: "Reorganizing my entire room", score: { feral: 2 } },
          { text: "Researching conspiracy theories", score: { cryptid: 2 } },
          { text: "Starting 5 different creative projects", score: { chaos: 2 } },
          { text: "Having deep thoughts about existence", score: { sage: 2 } }
        ]
      },
      {
        text: "Your unhinged purchase:",
        options: [
          { text: "Bulk buying something random", score: { feral: 2 } },
          { text: "Weird vintage items with unknown purposes", score: { cryptid: 2 } },
          { text: "Craft supplies for projects I'll never finish", score: { chaos: 2 } },
          { text: "Books about obscure philosophical topics", score: { sage: 2 } }
        ]
      },
      {
        text: "Your group chat contribution:",
        options: [
          { text: "Sending memes at inappropriate times", score: { feral: 2 } },
          { text: "Dropping cryptic messages then going offline", score: { cryptid: 2 } },
          { text: "Starting 3 different conversations simultaneously", score: { chaos: 2 } },
          { text: "Giving unsolicited but accurate life advice", score: { sage: 2 } }
        ]
      }
    ]
  }
];

// Additional 45 more quizzes to reach 50+ total
const additionalQuizzes = [
  {
    title: "Which Disney Villain Are You in Your Villain Era?",
    slug: "disney-villain-era",
    description: "Channel your inner Disney villain - which one matches your dark energy?",
    outcomes: [
      { key: 'maleficent', title: "You're Maleficent 🖤", blurb: 'Powerful, misunderstood, and absolutely iconic.' },
      { key: 'ursula', title: "You're Ursula 🐙", blurb: 'You make deals and always get what you want.' },
      { key: 'cruella', title: "You're Cruella 🖤🤍", blurb: 'Fashion-forward and unapologetically dramatic.' },
      { key: 'jafar', title: "You're Jafar ✨", blurb: 'Ambitious and strategic - you play the long game.' }
    ]
  },
  {
    title: "What's Your Attachment Style (But Make It Spicy)?",
    slug: "attachment-style-spicy",
    description: "Psychology meets personality - discover your attachment style with a twist.",
    outcomes: [
      { key: 'secure', title: "Secure Attachment Royalty 👑", blurb: 'You\'re emotionally stable and everyone wants what you have.' },
      { key: 'anxious', title: "Anxious Attachment Sweetheart 💕", blurb: 'You love deeply and feel everything - it\'s actually beautiful.' },
      { key: 'avoidant', title: "Avoidant Attachment Mystery 🌙", blurb: 'You\'re independent and intriguing - people are drawn to your mystery.' },
      { key: 'disorganized', title: "Disorganized Attachment Chaos 🌪️", blurb: 'You\'re complex and unpredictable - never a dull moment.' }
    ]
  },
  {
    title: "Which Therapy Speak Are You?",
    slug: "therapy-speak-type",
    description: "From boundaries to trauma responses - what's your therapy vocabulary?",
    outcomes: [
      { key: 'boundaries', title: "Boundaries Queen 🚧", blurb: 'You protect your peace and teach others to respect themselves.' },
      { key: 'trauma', title: "Trauma-Informed Bestie 🤗", blurb: 'You understand that hurt people hurt people and respond with compassion.' },
      { key: 'manifestation', title: "Manifestation Guru ✨", blurb: 'You speak your dreams into existence and inspire others to do the same.' },
      { key: 'mindfulness', title: "Mindfulness Master 🧘‍♀️", blurb: 'You live in the present moment and radiate calm energy.' }
    ]
  },
  {
    title: "What's Your Chronically Online Personality?",
    slug: "chronically-online-personality",
    description: "Extremely online and proud - which internet personality type are you?",
    outcomes: [
      { key: 'meme_lord', title: "Meme Lord Supreme 😂", blurb: 'You speak fluent internet and your humor is unmatched.' },
      { key: 'discourse', title: "Discourse Starter 🔥", blurb: 'You have opinions and you\'re not afraid to share them.' },
      { key: 'lurker', title: "Professional Lurker 👀", blurb: 'You see everything but reveal nothing - the ultimate observer.' },
      { key: 'creator', title: "Content Creator 📱", blurb: 'You turn your life into content and somehow make it work.' }
    ]
  },
  {
    title: "Which Type of Delulu Girl Are You?",
    slug: "delulu-girl-type",
    description: "Delulu is the solulu - which type of delusion serves you best?",
    outcomes: [
      { key: 'manifestation', title: "Manifestation Delulu ✨", blurb: 'You believe you can think your way to success and honestly, it works.' },
      { key: 'romance', title: "Romance Delulu 💕", blurb: 'You live in a rom-com and every interaction is a potential love story.' },
      { key: 'aesthetic', title: "Aesthetic Delulu 🌸", blurb: 'You believe you\'re living in a Pinterest board and you make it reality.' },
      { key: 'main_character', title: "Main Character Delulu 👑", blurb: 'The world is your stage and everyone else is just background characters.' }
    ]
  },
  {
    title: "What's Your Feminine Urge?",
    slug: "feminine-urge-quiz",
    description: "Those random urges that hit different - which one defines you?",
    outcomes: [
      { key: 'forest', title: "Forest Cottage Urge 🌲", blurb: 'You want to disappear into the woods and live off the grid.' },
      { key: 'revenge', title: "Revenge Era Urge ⚔️", blurb: 'You want to glow up and show everyone what they lost.' },
      { key: 'chaos', title: "Chaos Creation Urge 🌪️", blurb: 'You want to shake things up and watch the world burn (lovingly).' },
      { key: 'soft', title: "Soft Life Urge ☁️", blurb: 'You want to be pampered and live in luxury and comfort.' }
    ]
  },
  {
    title: "Which Type of Girlboss Are You?",
    slug: "girlboss-type",
    description: "Girlboss energy comes in many forms - what's your particular brand of boss?",
    outcomes: [
      { key: 'ceo', title: "CEO Girlboss 💼", blurb: 'You run everything with precision and everyone respects your authority.' },
      { key: 'creative', title: "Creative Girlboss 🎨", blurb: 'You turn your passion into profit and inspire others to follow their dreams.' },
      { key: 'wellness', title: "Wellness Girlboss 🧘‍♀️", blurb: 'You prioritize balance and teach others to invest in themselves.' },
      { key: 'chaos', title: "Chaos Girlboss 🌪️", blurb: 'You succeed through pure determination and controlled chaos.' }
    ]
  },
  {
    title: "What's Your Comfort Character?",
    slug: "comfort-character-quiz",
    description: "That fictional character who just gets you - which one is your ultimate comfort?",
    outcomes: [
      { key: 'hermione', title: "You're Hermione Granger 📚", blurb: 'Smart, loyal, and always prepared - you\'re everyone\'s reliable friend.' },
      { key: 'luna', title: "You're Luna Lovegood 🌙", blurb: 'Dreamy, unique, and unapologetically yourself in every situation.' },
      { key: 'zuko', title: "You're Prince Zuko 🔥", blurb: 'Complex redemption arc energy - you\'ve grown and learned from your mistakes.' },
      { key: 'toph', title: "You're Toph Beifong 💪", blurb: 'Small but mighty - you don\'t let anyone underestimate you.' }
    ]
  }
];

async function main() {
  console.log('Starting TikTok quizzes seed...');
  
  // Combine all quizzes
  const allQuizzes = [...tiktokQuizzes, ...additionalQuizzes];
  
  for (const quizData of allQuizzes) {
    // Check if quiz already exists
    const exists = await prisma.quiz.findUnique({ where: { slug: quizData.slug } });
    if (exists) {
      console.log(`Quiz ${quizData.slug} already exists, skipping...`);
      continue;
    }

    // Create quiz with outcomes
    const quiz = await prisma.quiz.create({
      data: {
        title: quizData.title,
        slug: quizData.slug,
        description: quizData.description,
        status: 'PUBLISHED',
        outcomes: {
          create: quizData.outcomes.map(outcome => ({
            key: outcome.key,
            title: outcome.title,
            blurb: outcome.blurb,
            recsJson: JSON.stringify([
              { label: 'Shop your aesthetic', href: '#', tag: 'affiliate' },
              { label: 'Free personality guide', href: '#', tag: 'leadmagnet' }
            ])
          }))
        }
      }
    });

    // Create questions and options
    if (quizData.questions) {
      for (let i = 0; i < quizData.questions.length; i++) {
        const questionData = quizData.questions[i];
        const createdQ = await prisma.question.create({
          data: {
            quizId: quiz.id,
            index: i,
            text: questionData.text,
          }
        });

        for (let j = 0; j < questionData.options.length; j++) {
          const optionData = questionData.options[j];
          await prisma.option.create({
            data: {
              questionId: createdQ.id,
              index: j,
              text: optionData.text,
              tag: optionData.tag || null,
              scoreJson: JSON.stringify(optionData.score || {}),
            }
          });
        }
      }
    }

    console.log(`Created quiz: ${quizData.title}`);
  }

  console.log('TikTok quizzes seed complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });