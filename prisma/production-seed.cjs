const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// High-quality, manually crafted quizzes for production
const productionQuizzes = [
  {
    title: "Which Disney Princess Are You?",
    slug: "which-disney-princess-are-you",
    description: "Find out which Disney Princess matches your personality, dreams, and style!",
    outcomes: [
      { key: 'belle', title: "You're Belle! 📚", blurb: 'Intelligent, independent, and always ready for adventure. You see beauty in the unexpected and love learning new things!' },
      { key: 'ariel', title: "You're Ariel! 🧜‍♀️", blurb: 'Curious, brave, and always dreaming of new worlds. You follow your heart wherever it leads and aren\'t afraid to take risks!' },
      { key: 'mulan', title: "You're Mulan! ⚔️", blurb: 'Strong, determined, and fiercely loyal. You break barriers and fight for what\'s right, no matter the cost!' },
      { key: 'elsa', title: "You're Elsa! ❄️", blurb: 'Powerful, graceful, and learning to embrace who you are. You create your own magic and inspire others to be themselves!' }
    ],
    questions: [
      {
        text: "What's your ideal way to spend a day?",
        options: [
          { text: "Reading in a cozy library", score: { belle: 2, ariel: 0, mulan: 0, elsa: 1 } },
          { text: "Exploring underwater caves", score: { belle: 0, ariel: 2, mulan: 1, elsa: 0 } },
          { text: "Training and practicing skills", score: { belle: 1, ariel: 0, mulan: 2, elsa: 0 } },
          { text: "Creating something beautiful", score: { belle: 0, ariel: 1, mulan: 0, elsa: 2 } }
        ]
      },
      {
        text: "What's your greatest strength?",
        options: [
          { text: "My intelligence and curiosity", score: { belle: 2, ariel: 1, mulan: 0, elsa: 0 } },
          { text: "My adventurous spirit", score: { belle: 0, ariel: 2, mulan: 1, elsa: 0 } },
          { text: "My determination and courage", score: { belle: 0, ariel: 0, mulan: 2, elsa: 1 } },
          { text: "My creativity and independence", score: { belle: 1, ariel: 0, mulan: 0, elsa: 2 } }
        ]
      },
      {
        text: "Pick a color palette:",
        options: [
          { text: "Warm golds and rich browns", score: { belle: 2, ariel: 0, mulan: 0, elsa: 0 } },
          { text: "Ocean blues and seafoam greens", score: { belle: 0, ariel: 2, mulan: 0, elsa: 1 } },
          { text: "Bold reds and warrior blacks", score: { belle: 0, ariel: 0, mulan: 2, elsa: 0 } },
          { text: "Icy blues and pristine whites", score: { belle: 0, ariel: 1, mulan: 0, elsa: 2 } }
        ]
      },
      {
        text: "Your dream home would be:",
        options: [
          { text: "A castle with a massive library", score: { belle: 2, ariel: 0, mulan: 0, elsa: 1 } },
          { text: "An underwater palace", score: { belle: 0, ariel: 2, mulan: 0, elsa: 0 } },
          { text: "A mountain fortress", score: { belle: 0, ariel: 0, mulan: 2, elsa: 1 } },
          { text: "An ice palace in the clouds", score: { belle: 0, ariel: 0, mulan: 0, elsa: 2 } }
        ]
      },
      {
        text: "When facing a challenge, you:",
        options: [
          { text: "Research and find the best solution", score: { belle: 2, ariel: 0, mulan: 1, elsa: 0 } },
          { text: "Dive in headfirst with enthusiasm", score: { belle: 0, ariel: 2, mulan: 1, elsa: 0 } },
          { text: "Stand your ground and fight", score: { belle: 0, ariel: 0, mulan: 2, elsa: 1 } },
          { text: "Take time to understand yourself first", score: { belle: 1, ariel: 0, mulan: 0, elsa: 2 } }
        ]
      }
    ]
  },
  {
    title: "What Type of Coffee Matches Your Personality?",
    slug: "what-coffee-matches-your-personality",
    description: "Discover if you're an espresso, latte, cappuccino, or cold brew person!",
    outcomes: [
      { key: 'espresso', title: "You're Espresso! ☕", blurb: 'Bold, intense, and straight to the point. You have strong opinions and the energy to back them up!' },
      { key: 'latte', title: "You're a Latte! 🥛", blurb: 'Smooth, comforting, and perfectly balanced. You bring warmth and harmony to every situation!' },
      { key: 'cappuccino', title: "You're Cappuccino! ☁️", blurb: 'Sophisticated, layered, and full of surprises. You have depth and complexity that people love to discover!' },
      { key: 'coldbrew', title: "You're Cold Brew! 🧊", blurb: 'Cool, smooth, and effortlessly trendy. You take your time but always deliver amazing results!' }
    ],
    questions: [
      {
        text: "How do you start your morning?",
        options: [
          { text: "Quick and efficient - let's go!", score: { espresso: 2, latte: 0, cappuccino: 0, coldbrew: 1 } },
          { text: "Slow and cozy with a good routine", score: { espresso: 0, latte: 2, cappuccino: 1, coldbrew: 0 } },
          { text: "With style and attention to detail", score: { espresso: 0, latte: 1, cappuccino: 2, coldbrew: 0 } },
          { text: "Chill and relaxed, no rush", score: { espresso: 0, latte: 0, cappuccino: 0, coldbrew: 2 } }
        ]
      },
      {
        text: "Your ideal work environment:",
        options: [
          { text: "Fast-paced and high-energy", score: { espresso: 2, latte: 0, cappuccino: 1, coldbrew: 0 } },
          { text: "Collaborative and supportive", score: { espresso: 0, latte: 2, cappuccino: 0, coldbrew: 1 } },
          { text: "Creative and sophisticated", score: { espresso: 1, latte: 0, cappuccino: 2, coldbrew: 0 } },
          { text: "Flexible and laid-back", score: { espresso: 0, latte: 1, cappuccino: 0, coldbrew: 2 } }
        ]
      },
      {
        text: "How do you handle stress?",
        options: [
          { text: "Face it head-on immediately", score: { espresso: 2, latte: 0, cappuccino: 0, coldbrew: 1 } },
          { text: "Talk it through with friends", score: { espresso: 0, latte: 2, cappuccino: 1, coldbrew: 0 } },
          { text: "Find a creative outlet", score: { espresso: 0, latte: 1, cappuccino: 2, coldbrew: 0 } },
          { text: "Take time to process calmly", score: { espresso: 0, latte: 0, cappuccino: 0, coldbrew: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Harry Potter House Do You Belong In?",
    slug: "which-harry-potter-house",
    description: "Take the ultimate sorting quiz to find your Hogwarts house!",
    outcomes: [
      { key: 'gryffindor', title: "Gryffindor! 🦁", blurb: 'Brave, daring, and chivalrous! You stand up for what\'s right and aren\'t afraid to take risks for others.' },
      { key: 'hufflepuff', title: "Hufflepuff! 🦡", blurb: 'Loyal, patient, and hardworking! You value friendship and fairness above all else.' },
      { key: 'ravenclaw', title: "Ravenclaw! 🦅", blurb: 'Wise, witty, and love learning! You seek knowledge and value intelligence and creativity.' },
      { key: 'slytherin', title: "Slytherin! 🐍", blurb: 'Ambitious, cunning, and resourceful! You\'re determined to achieve your goals and aren\'t afraid to be strategic.' }
    ],
    questions: [
      {
        text: "What quality do you value most?",
        options: [
          { text: "Courage", score: { gryffindor: 2, hufflepuff: 0, ravenclaw: 1, slytherin: 0 } },
          { text: "Loyalty", score: { gryffindor: 0, hufflepuff: 2, ravenclaw: 0, slytherin: 1 } },
          { text: "Wisdom", score: { gryffindor: 1, hufflepuff: 0, ravenclaw: 2, slytherin: 0 } },
          { text: "Ambition", score: { gryffindor: 0, hufflepuff: 1, ravenclaw: 0, slytherin: 2 } }
        ]
      },
      {
        text: "How would you want to be remembered?",
        options: [
          { text: "As a hero who saved others", score: { gryffindor: 2, hufflepuff: 1, ravenclaw: 0, slytherin: 0 } },
          { text: "As someone who was always there for friends", score: { gryffindor: 0, hufflepuff: 2, ravenclaw: 0, slytherin: 1 } },
          { text: "As a brilliant mind who made discoveries", score: { gryffindor: 0, hufflepuff: 0, ravenclaw: 2, slytherin: 1 } },
          { text: "As someone who achieved great things", score: { gryffindor: 1, hufflepuff: 0, ravenclaw: 0, slytherin: 2 } }
        ]
      },
      {
        text: "Pick a magical creature:",
        options: [
          { text: "Phoenix", score: { gryffindor: 2, hufflepuff: 0, ravenclaw: 1, slytherin: 0 } },
          { text: "Niffler", score: { gryffindor: 0, hufflepuff: 2, ravenclaw: 0, slytherin: 1 } },
          { text: "Owl", score: { gryffindor: 1, hufflepuff: 0, ravenclaw: 2, slytherin: 0 } },
          { text: "Snake", score: { gryffindor: 0, hufflepuff: 1, ravenclaw: 0, slytherin: 2 } }
        ]
      }
    ]
  },
  {
    title: "What's Your Ideal Vacation Destination?",
    slug: "whats-your-ideal-vacation",
    description: "Find out if you're a beach, mountain, city, or adventure traveler!",
    outcomes: [
      { key: 'beach', title: "Beach Paradise! 🏖️", blurb: 'You love relaxation, sunshine, and the sound of waves. You recharge by taking it easy and enjoying simple pleasures!' },
      { key: 'mountain', title: "Mountain Adventure! 🏔️", blurb: 'You crave fresh air, stunning views, and outdoor challenges. Nature is where you feel most alive and inspired!' },
      { key: 'city', title: "City Explorer! 🏙️", blurb: 'You thrive on culture, nightlife, and urban energy. You love discovering new restaurants, museums, and experiences!' },
      { key: 'adventure', title: "Adventure Seeker! 🗺️", blurb: 'You want unique experiences and off-the-beaten-path destinations. You collect stories, not souvenirs!' }
    ],
    questions: [
      {
        text: "Your perfect day includes:",
        options: [
          { text: "Lounging by the water with a good book", score: { beach: 2, mountain: 0, city: 0, adventure: 1 } },
          { text: "Hiking to a scenic viewpoint", score: { beach: 0, mountain: 2, city: 0, adventure: 1 } },
          { text: "Exploring museums and cafes", score: { beach: 0, mountain: 0, city: 2, adventure: 1 } },
          { text: "Trying something I've never done before", score: { beach: 1, mountain: 1, city: 0, adventure: 2 } }
        ]
      },
      {
        text: "When you travel, you prefer:",
        options: [
          { text: "All-inclusive resorts with everything provided", score: { beach: 2, mountain: 0, city: 1, adventure: 0 } },
          { text: "Cozy cabins and outdoor activities", score: { beach: 0, mountain: 2, city: 0, adventure: 1 } },
          { text: "Boutique hotels in the heart of the action", score: { beach: 1, mountain: 0, city: 2, adventure: 0 } },
          { text: "Unique accommodations and local experiences", score: { beach: 0, mountain: 1, city: 0, adventure: 2 } }
        ]
      }
    ]
  },
  {
    title: "Which Season Matches Your Personality?",
    slug: "which-season-matches-you",
    description: "Discover if you're spring, summer, fall, or winter vibes!",
    outcomes: [
      { key: 'spring', title: "You're Spring! 🌸", blurb: 'Fresh, optimistic, and full of new beginnings! You bring growth and renewal wherever you go.' },
      { key: 'summer', title: "You're Summer! ☀️", blurb: 'Warm, energetic, and the life of the party! You radiate joy and make everything more fun.' },
      { key: 'fall', title: "You're Fall! 🍂", blurb: 'Cozy, thoughtful, and beautifully complex! You appreciate depth and find beauty in change.' },
      { key: 'winter', title: "You're Winter! ❄️", blurb: 'Calm, elegant, and quietly powerful! You have a peaceful strength that others find comforting.' }
    ],
    questions: [
      {
        text: "Your ideal weekend activity:",
        options: [
          { text: "Planting a garden or starting a new project", score: { spring: 2, summer: 0, fall: 1, winter: 0 } },
          { text: "Beach day or outdoor festival", score: { spring: 1, summer: 2, fall: 0, winter: 0 } },
          { text: "Cozy reading with hot chocolate", score: { spring: 0, summer: 0, fall: 2, winter: 1 } },
          { text: "Peaceful meditation or spa day", score: { spring: 0, summer: 0, fall: 1, winter: 2 } }
        ]
      },
      {
        text: "Your color palette:",
        options: [
          { text: "Soft pastels and fresh greens", score: { spring: 2, summer: 1, fall: 0, winter: 0 } },
          { text: "Bright yellows and ocean blues", score: { spring: 1, summer: 2, fall: 0, winter: 0 } },
          { text: "Warm oranges and deep reds", score: { spring: 0, summer: 0, fall: 2, winter: 1 } },
          { text: "Cool whites and icy blues", score: { spring: 0, summer: 0, fall: 1, winter: 2 } }
        ]
      }
    ]
  }
];

async function main() {
  console.log('🌟 Starting production quiz seed...');
  
  let successCount = 0;
  
  for (const quizData of productionQuizzes) {
    try {
      // Check if quiz already exists
      const exists = await prisma.quiz.findUnique({ where: { slug: quizData.slug } });
      if (exists) {
        console.log(`Quiz "${quizData.title}" already exists, skipping...`);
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
                { label: 'Shop your style', href: '#', tag: 'affiliate' },
                { label: 'Free personality guide', href: '#', tag: 'leadmagnet' }
              ])
            }))
          }
        }
      });

      // Create questions and options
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
              scoreJson: JSON.stringify(optionData.score || {}),
            }
          });
        }
      }

      successCount++;
      console.log(`✅ Created quiz: "${quizData.title}"`);
      
    } catch (error) {
      console.error(`❌ Error creating quiz "${quizData.title}":`, error);
    }
  }
  
  console.log(`\n🎉 Production seed complete!`);
  console.log(`✅ Successfully created: ${successCount} quizzes`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });