const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Unique questions for each specific quiz
const quizQuestions = {
  'main-character-energy': [
    {
      text: "When you walk into a party, what happens?",
      options: [
        { text: "Everyone notices and gravitates toward me", score: { protagonist: 2 } },
        { text: "I find my best friend and stick with them", score: { sidekick: 2 } },
        { text: "I observe everyone from a strategic corner", score: { villain: 2 } },
        { text: "I make sure everyone feels included", score: { mentor: 2 } }
      ]
    },
    {
      text: "Your group project role:",
      options: [
        { text: "Natural leader who delegates tasks", score: { protagonist: 2 } },
        { text: "Supportive teammate who helps everyone", score: { sidekick: 2 } },
        { text: "Independent worker who does their own thing", score: { villain: 2 } },
        { text: "Wise advisor who guides the vision", score: { mentor: 2 } }
      ]
    },
    {
      text: "How do you handle conflict?",
      options: [
        { text: "Address it directly and take charge", score: { protagonist: 2 } },
        { text: "Help mediate and find compromise", score: { sidekick: 2 } },
        { text: "Use it to my advantage somehow", score: { villain: 2 } },
        { text: "Offer wisdom to help others grow", score: { mentor: 2 } }
      ]
    },
    {
      text: "Your ideal spotlight moment:",
      options: [
        { text: "Giving a speech that inspires everyone", score: { protagonist: 2 } },
        { text: "Being recognized for helping others succeed", score: { sidekick: 2 } },
        { text: "Revealing a plot twist nobody saw coming", score: { villain: 2 } },
        { text: "Sharing wisdom that changes someone's life", score: { mentor: 2 } }
      ]
    },
    {
      text: "People come to you when they need:",
      options: [
        { text: "Someone to take action and make things happen", score: { protagonist: 2 } },
        { text: "Emotional support and encouragement", score: { sidekick: 2 } },
        { text: "Honest truth, even if it's harsh", score: { villain: 2 } },
        { text: "Life advice and perspective", score: { mentor: 2 } }
      ]
    }
  ],

  'viral-tiktok-sound': [
    {
      text: "Your content creation style:",
      options: [
        { text: "Jump on every trend the moment it drops", score: { trending: 2 } },
        { text: "Bring back forgotten classics with a twist", score: { nostalgic: 2 } },
        { text: "Create completely original concepts", score: { original: 2 } },
        { text: "Random chaos that somehow goes viral", score: { chaotic: 2 } }
      ]
    },
    {
      text: "Your For You Page is full of:",
      options: [
        { text: "Whatever's trending right now", score: { trending: 2 } },
        { text: "Throwback songs and vintage vibes", score: { nostalgic: 2 } },
        { text: "Underground artists and unique sounds", score: { original: 2 } },
        { text: "Completely random and unhinged content", score: { chaotic: 2 } }
      ]
    },
    {
      text: "When you hear a new song, you:",
      options: [
        { text: "Immediately check if it's trending", score: { trending: 2 } },
        { text: "Wonder what era it reminds you of", score: { nostalgic: 2 } },
        { text: "Analyze the unique production elements", score: { original: 2 } },
        { text: "Start dancing without thinking", score: { chaotic: 2 } }
      ]
    },
    {
      text: "Your music discovery method:",
      options: [
        { text: "TikTok trending page", score: { trending: 2 } },
        { text: "Spotify's throwback playlists", score: { nostalgic: 2 } },
        { text: "Deep diving through artist recommendations", score: { original: 2 } },
        { text: "Random YouTube rabbit holes at 3am", score: { chaotic: 2 } }
      ]
    },
    {
      text: "Your dream collab would be:",
      options: [
        { text: "The biggest influencer of the moment", score: { trending: 2 } },
        { text: "A legendary artist from the past", score: { nostalgic: 2 } },
        { text: "An unknown genius waiting to be discovered", score: { original: 2 } },
        { text: "Someone completely unexpected and weird", score: { chaotic: 2 } }
      ]
    }
  ],

  'delulu-type': [
    {
      text: "Your biggest delusion right now:",
      options: [
        { text: "My crush is definitely sending me secret signals", score: { romantic: 2 } },
        { text: "I'm going to be famous within the year", score: { career: 2 } },
        { text: "I look like a main character in every outfit", score: { aesthetic: 2 } },
        { text: "Everyone at the coffee shop is watching me", score: { social: 2 } }
      ]
    },
    {
      text: "Your manifestation ritual:",
      options: [
        { text: "Writing love letters to my future soulmate", score: { romantic: 2 } },
        { text: "Practicing my Grammy acceptance speech", score: { career: 2 } },
        { text: "Taking 100 selfies until I get the perfect one", score: { aesthetic: 2 } },
        { text: "Imagining paparazzi following my daily routine", score: { social: 2 } }
      ]
    },
    {
      text: "Your delulu fuel comes from:",
      options: [
        { text: "Romance novels and love songs on repeat", score: { romantic: 2 } },
        { text: "Success stories and motivational podcasts", score: { career: 2 } },
        { text: "Pinterest boards and aesthetic TikToks", score: { aesthetic: 2 } },
        { text: "Celebrity gossip and red carpet coverage", score: { social: 2 } }
      ]
    },
    {
      text: "When reality hits, you:",
      options: [
        { text: "Convince yourself it's just bad timing", score: { romantic: 2 } },
        { text: "See it as motivation to work harder", score: { career: 2 } },
        { text: "Decide you need a new aesthetic era", score: { aesthetic: 2 } },
        { text: "Assume people just don't understand your vision", score: { social: 2 } }
      ]
    },
    {
      text: "Your delulu happy place:",
      options: [
        { text: "A romantic movie montage of my life", score: { romantic: 2 } },
        { text: "Accepting awards for my achievements", score: { career: 2 } },
        { text: "Being photographed for a magazine cover", score: { aesthetic: 2 } },
        { text: "Having my own reality show", score: { social: 2 } }
      ]
    }
  ],

  'y2k-icon-quiz': [
    {
      text: "Your Y2K era power move:",
      options: [
        { text: "Reinventing pop music with every album", score: { britney: 2 } },
        { text: "Making pink and sparkles a lifestyle", score: { paris: 2 } },
        { text: "Pushing boundaries with bold self-expression", score: { christina: 2 } },
        { text: "Mixing punk attitude with pop perfection", score: { gwen: 2 } }
      ]
    },
    {
      text: "Your 2000s scandal would be:",
      options: [
        { text: "Shaving my head as the ultimate rebellion", score: { britney: 2 } },
        { text: "Getting caught on a night vision tape", score: { paris: 2 } },
        { text: "Kissing someone shocking at an award show", score: { christina: 2 } },
        { text: "Dating the lead singer of a rock band", score: { gwen: 2 } }
      ]
    },
    {
      text: "Your Y2K business empire:",
      options: [
        { text: "Pop music dynasty with world tours", score: { britney: 2 } },
        { text: "Luxury lifestyle brand and reality TV", score: { paris: 2 } },
        { text: "Music evolution with multiple reinventions", score: { christina: 2 } },
        { text: "Fashion line mixing street and glam", score: { gwen: 2 } }
      ]
    },
    {
      text: "Your 2000s catchphrase:",
      options: [
        { text: "It's Britney, b****!", score: { britney: 2 } },
        { text: "That's hot!", score: { paris: 2 } },
        { text: "I am beautiful, no matter what they say", score: { christina: 2 } },
        { text: "I'm just a girl!", score: { gwen: 2 } }
      ]
    },
    {
      text: "Your Y2K legacy:",
      options: [
        { text: "Pop princess who influenced a generation", score: { britney: 2 } },
        { text: "Original influencer who invented the game", score: { paris: 2 } },
        { text: "Vocal powerhouse who broke all the rules", score: { christina: 2 } },
        { text: "Style icon who made weird cool", score: { gwen: 2 } }
      ]
    }
  ],

  'villain-era-energy': [
    {
      text: "Your villain origin story:",
      options: [
        { text: "Someone underestimated my intelligence", score: { mastermind: 2 } },
        { text: "I got bored of being predictable", score: { chaotic: 2 } },
        { text: "They said I was 'too much' for them", score: { elegant: 2 } },
        { text: "I was tired of being everyone's free therapist", score: { misunderstood: 2 } }
      ]
    },
    {
      text: "Your evil lair aesthetic:",
      options: [
        { text: "High-tech underground bunker with screens", score: { mastermind: 2 } },
        { text: "Abandoned carnival with broken rides", score: { chaotic: 2 } },
        { text: "Minimalist penthouse with city views", score: { elegant: 2 } },
        { text: "Cozy library tower filled with ancient books", score: { misunderstood: 2 } }
      ]
    },
    {
      text: "Your signature villain move:",
      options: [
        { text: "Elaborate schemes that unfold over months", score: { mastermind: 2 } },
        { text: "Spontaneous chaos that keeps everyone guessing", score: { chaotic: 2 } },
        { text: "Destroying enemies with style and grace", score: { elegant: 2 } },
        { text: "Revealing uncomfortable truths about people", score: { misunderstood: 2 } }
      ]
    },
    {
      text: "Your villain costume:",
      options: [
        { text: "Sleek black suit with hidden tech gadgets", score: { mastermind: 2 } },
        { text: "Colorful chaos with mismatched patterns", score: { chaotic: 2 } },
        { text: "Designer everything in monochrome perfection", score: { elegant: 2 } },
        { text: "Dark academia meets gothic romance", score: { misunderstood: 2 } }
      ]
    },
    {
      text: "Your evil laugh:",
      options: [
        { text: "Calculated and quietly menacing", score: { mastermind: 2 } },
        { text: "Maniacal and completely unhinged", score: { chaotic: 2 } },
        { text: "Sophisticated chuckle with perfect timing", score: { elegant: 2 } },
        { text: "Bitter and sarcastic with hidden pain", score: { misunderstood: 2 } }
      ]
    }
  ],

  'which-core-actually': [
    {
      text: "Your ideal treasure hunt find:",
      options: [
        { text: "Shiny bottle caps and weird coins", score: { goblincore: 2 } },
        { text: "Pressed flowers and rainbow crystals", score: { fairycore: 2 } },
        { text: "Ancient spell books and tarot cards", score: { witchcore: 2 } },
        { text: "Vintage pearls and white feathers", score: { angelcore: 2 } }
      ]
    },
    {
      text: "Your magical dwelling:",
      options: [
        { text: "Underground cave filled with collections", score: { goblincore: 2 } },
        { text: "Mushroom house in an enchanted forest", score: { fairycore: 2 } },
        { text: "Tower library with floating spell books", score: { witchcore: 2 } },
        { text: "Cloud palace with golden light", score: { angelcore: 2 } }
      ]
    },
    {
      text: "Your supernatural ability:",
      options: [
        { text: "Finding lost objects and hidden treasures", score: { goblincore: 2 } },
        { text: "Communicating with woodland creatures", score: { fairycore: 2 } },
        { text: "Seeing glimpses of the future in dreams", score: { witchcore: 2 } },
        { text: "Healing broken hearts and wounded souls", score: { angelcore: 2 } }
      ]
    },
    {
      text: "Your aesthetic color palette:",
      options: [
        { text: "Earth tones with metallic accents", score: { goblincore: 2 } },
        { text: "Soft pastels with iridescent shimmer", score: { fairycore: 2 } },
        { text: "Deep purples and midnight blacks", score: { witchcore: 2 } },
        { text: "Pure whites with golden highlights", score: { angelcore: 2 } }
      ]
    },
    {
      text: "Your core philosophy:",
      options: [
        { text: "One person's trash is another's treasure", score: { goblincore: 2 } },
        { text: "Magic exists in every moment of nature", score: { fairycore: 2 } },
        { text: "Knowledge is the ultimate power", score: { witchcore: 2 } },
        { text: "Love and light can heal anything", score: { angelcore: 2 } }
      ]
    }
  ],

  'toxic-trait-cute': [
    {
      text: "When someone doesn't text back immediately:",
      options: [
        { text: "Analyze every word of our last conversation", score: { overthinking: 2 } },
        { text: "Assume they're mad and create a whole scenario", score: { dramatic: 2 } },
        { text: "Decide they don't deserve my energy anyway", score: { stubborn: 2 } },
        { text: "Check if I said something wrong and plan to fix it", score: { perfectionist: 2 } }
      ]
    },
    {
      text: "Your biggest relationship red flag:",
      options: [
        { text: "I overanalyze every interaction for hidden meaning", score: { overthinking: 2 } },
        { text: "I turn small issues into major emotional events", score: { dramatic: 2 } },
        { text: "I refuse to apologize even when I'm wrong", score: { stubborn: 2 } },
        { text: "I try to fix everything about my partner", score: { perfectionist: 2 } }
      ]
    },
    {
      text: "How you handle making mistakes:",
      options: [
        { text: "Replay it in my head for weeks analyzing what went wrong", score: { overthinking: 2 } },
        { text: "Turn it into a whole story about how unfair life is", score: { dramatic: 2 } },
        { text: "Defend my actions until everyone gives up arguing", score: { stubborn: 2 } },
        { text: "Immediately create a plan to never make that mistake again", score: { perfectionist: 2 } }
      ]
    },
    {
      text: "Your toxic trait in group settings:",
      options: [
        { text: "I read too much into everyone's body language", score: { overthinking: 2 } },
        { text: "I make everything about me somehow", score: { dramatic: 2 } },
        { text: "I refuse to compromise on my ideas", score: { stubborn: 2 } },
        { text: "I judge everyone's choices silently", score: { perfectionist: 2 } }
      ]
    },
    {
      text: "Your toxic trait superpower:",
      options: [
        { text: "I can predict problems before they happen", score: { overthinking: 2 } },
        { text: "I make boring situations entertaining", score: { dramatic: 2 } },
        { text: "I never give up on what I believe in", score: { stubborn: 2 } },
        { text: "I have incredibly high standards", score: { perfectionist: 2 } }
      ]
    }
  ],

  'spotify-playlist-vibe': [
    {
      text: "Your 3am crying song:",
      options: [
        { text: "Phoebe Bridgers - Motion Sickness", score: { sad_girl: 2 } },
        { text: "Doja Cat - Need to Know", score: { hot_girl: 2 } },
        { text: "Clairo - Sofia", score: { indie_kid: 2 } },
        { text: "100 gecs - money machine", score: { hyperpop: 2 } }
      ]
    },
    {
      text: "Your concert outfit vibe:",
      options: [
        { text: "Vintage band tee and mom jeans with docs", score: { sad_girl: 2 } },
        { text: "Crop top, mini skirt, and statement jewelry", score: { hot_girl: 2 } },
        { text: "Thrifted blazer over vintage graphic tee", score: { indie_kid: 2 } },
        { text: "Neon everything with platform boots", score: { hyperpop: 2 } }
      ]
    },
    {
      text: "Your music discovery era:",
      options: [
        { text: "Crying to random songs at 2am", score: { sad_girl: 2 } },
        { text: "TikTok sounds that make me feel powerful", score: { hot_girl: 2 } },
        { text: "Deep diving through Spotify recommendations", score: { indie_kid: 2 } },
        { text: "Weird corners of SoundCloud and Bandcamp", score: { hyperpop: 2 } }
      ]
    },
    {
      text: "Your playlist naming style:",
      options: [
        { text: "Cryptic song lyrics that hit different", score: { sad_girl: 2 } },
        { text: "Confident statements like 'main character energy'", score: { hot_girl: 2 } },
        { text: "Obscure references only true fans understand", score: { indie_kid: 2 } },
        { text: "Random keyboard smashes and emojis", score: { hyperpop: 2 } }
      ]
    },
    {
      text: "Your music taste flex:",
      options: [
        { text: "I feel everything deeply through music", score: { sad_girl: 2 } },
        { text: "My playlist could soundtrack a confidence boost", score: { hot_girl: 2 } },
        { text: "I discovered them before they were cool", score: { indie_kid: 2 } },
        { text: "My music taste is from the future", score: { hyperpop: 2 } }
      ]
    }
  ]
};

async function main() {
  console.log('Creating unique, topic-specific questions for each quiz...');
  
  for (const [slug, questions] of Object.entries(quizQuestions)) {
    const quiz = await prisma.quiz.findUnique({ 
      where: { slug },
      include: { questions: { include: { options: true } }, outcomes: true }
    });
    
    if (!quiz) {
      console.log(`Quiz ${slug} not found, skipping...`);
      continue;
    }
    
    console.log(`Updating quiz: ${quiz.title}`);
    
    // Delete existing questions and options
    await prisma.option.deleteMany({
      where: { question: { quizId: quiz.id } }
    });
    await prisma.question.deleteMany({
      where: { quizId: quiz.id }
    });
    
    // Add new unique questions
    for (let i = 0; i < questions.length; i++) {
      const questionData = questions[i];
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
            scoreJson: JSON.stringify(optionData.score || {}),
          }
        });
      }
    }
    
    console.log(`Updated ${quiz.title} with ${questions.length} unique questions`);
  }
  
  console.log('Unique questions creation complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });