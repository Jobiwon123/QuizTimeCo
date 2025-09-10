
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const slug = 'which-aesthetic-are-you';
  const exists = await prisma.quiz.findUnique({ where: { slug } });
  if (exists) return;

  const quiz = await prisma.quiz.create({
    data: {
      title: 'Which Aesthetic Are You?',
      slug,
      description: '10 quick questions to find your vibe. No email required.',
      status: 'PUBLISHED',
      outcomes: {
        create: [
          { key: 'cottagecore', title: "You're Cottagecore 🌼", blurb: 'Soft, romantic, nature-coded. You thrive on cozy rituals, picnics, and analog charm.', recsJson: JSON.stringify([{ label: 'Shop floral phone cases', href: '#', tag: 'affiliate' }, { label: 'Free vintage wallpaper pack', href: '#', tag: 'leadmagnet' }]) },
          { key: 'clean', title: "You're Clean Girl ✨", blurb: "Minimal, glowy, and put-together. Wellness, neutrals, and a curated closet are your lane.", recsJson: JSON.stringify([{ label: 'See capsule wardrobe picks', href: '#', tag: 'affiliate' }, { label: 'Free habit tracker (Notion)', href: '#', tag: 'leadmagnet' }]) },
          { key: 'dark', title: "You're Dark Academia 📚", blurb: 'Moody intellect with candlelit aesthetics. You love craftsmanship, lore, and layered textures.', recsJson: JSON.stringify([{ label: 'Antique-style desk finds', href: '#', tag: 'affiliate' }, { label: 'Free study playlist', href: '#', tag: 'leadmagnet' }]) },
          { key: 'y2k', title: "You're Y2K ⚡", blurb: 'Bold, playful, and neon-tinted. Nostalgia and maximalism? Say less.', recsJson: JSON.stringify([{ label: 'Shop glitter accessories', href: '#', tag: 'affiliate' }, { label: 'Free sticker pack (PNG)', href: '#', tag: 'leadmagnet' }]) },
        ]
      }
    }
  });

  const q = [
    {
      text: 'Pick a Saturday vibe:',
      options: [
        { text: 'Thrifting + film photos', tag: 'vintage', scoreJson: JSON.stringify({ cottagecore: 1 }) },
        { text: 'Matcha + pilates', tag: 'wellness', scoreJson: JSON.stringify({ clean: 1 }) },
        { text: 'Night museum date', tag: 'moody', scoreJson: JSON.stringify({ dark: 1 }) },
        { text: 'Neon bowling + bubble tea', tag: 'play', scoreJson: JSON.stringify({ y2k: 1 }) },
      ],
    },
    { text: 'Choose a color palette:', options: [
      { text: 'Sage / cream / blush', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'White / beige / soft gold', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Black / espresso / oxblood', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Hot pink / chrome / lime', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Pick a soundtrack:', options: [
      { text: 'Phoebe Bridgers acoustic', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Laufey / jazz pop', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Hozier / Florence (cathedral vibes)', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Hyperpop throwbacks (2000s)', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Phone wallpaper:', options: [
      { text: 'Wildflowers + picnic basket', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Minimal gradient', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Marble bust / classical statue', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Glitter stickers + checkerboard', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Go-to shoe:', options: [
      { text: 'Mary Janes', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Sleek white sneakers', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Doc boots', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Platform slides', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Pick a study space:', options: [
      { text: 'Sunlit bay window', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Glass desk / tidy setup', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Candlelit library', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Pink acrylic desk', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Snack time:', options: [
      { text: 'Strawberries w/ cream', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Matcha protein bites', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Dark chocolate + espresso', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Sour gummies + bubble tea', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Pick a mantra:', options: [
      { text: 'Romanticize the little things', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Less, but better', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Seek depth, not noise', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Main character energy', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Room decor must-have:', options: [
      { text: 'Dried florals', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Acrylic organizer', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Vintage books stack', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'LED color strips', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
    { text: 'Pick a city break:', options: [
      { text: 'Edinburgh in spring', scoreJson: JSON.stringify({ cottagecore: 1 }) },
      { text: 'Copenhagen minimalism tour', scoreJson: JSON.stringify({ clean: 1 }) },
      { text: 'Prague at dusk', scoreJson: JSON.stringify({ dark: 1 }) },
      { text: 'Tokyo arcade crawl', scoreJson: JSON.stringify({ y2k: 1 }) },
    ]},
  ];

  for (let i = 0; i < q.length; i++) {
    const createdQ = await prisma.question.create({
      data: {
        quizId: quiz.id,
        index: i,
        text: q[i].text,
      }
    });
    for (let j = 0; j < q[i].options.length; j++) {
      const opt = q[i].options[j];
      await prisma.option.create({
        data: {
          questionId: createdQ.id,
          index: j,
          text: opt.text,
          tag: opt.tag || null,
          scoreJson: opt.scoreJson,
        }
      })
    }
  }

  console.log('Seed complete.');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
