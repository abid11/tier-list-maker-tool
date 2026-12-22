export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    detail: string;
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: 'Guides' | 'Ideas' | 'Design' | 'Teams';
  publishedDate: string;
  readTime: string;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
  relatedSlugs: string[];
}

export const BLOG_CATEGORIES = ['All', 'Guides', 'Ideas', 'Design', 'Teams'] as const;

export type BlogCategoryFilter = (typeof BLOG_CATEGORIES)[number];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'what-is-a-tier-list',
    title: 'What Is a Tier List? A Complete Beginner’s Guide to S–F Rankings',
    metaDescription:
      'Learn how tier lists work, what each rank from S to F means, and why grouped rankings beat traditional 1–10 numbered lists.',
    category: 'Guides',
    publishedDate: 'December 20, 2026',
    readTime: '5 min read',
    excerpt:
      'Tier lists let you group favorites into clear quality bands instead of forcing awkward ties or arbitrary decimal scores.',
    intro: [
      'A tier list is a visual chart that organizes items into horizontal rows—usually labeled S, A, B, C, D, and F—from strongest to weakest. Unlike a top-ten numbered list, a tier list lets multiple items share the same level when they belong in roughly the same class.',
      'Originally popularized in competitive fighting games, tier lists now show up everywhere: movie marathons, restaurant debates, fantasy sports drafts, and product prioritization workshops.',
    ],
    sections: [
      {
        heading: 'Why Grouped Tiers Beat Numbered Lists',
        paragraphs: [
          'Ask a group of friends whether Movie X is #4 or #5 and you can debate for twenty minutes. Put both movies inside A Tier and everyone immediately recognizes they sit in the same neighborhood—excellent, worth rewatching, and just a notch below all-time favorites.',
          'Grouped ranking also makes gaps visible. You can see instantly whether a category has five standout classics in S Tier and a steep drop-off into C Tier, or whether everything clusters comfortably in the middle.',
        ],
      },
      {
        heading: 'What Each Default Rank Means',
        paragraphs: [
          'S Tier marks the rare best-in-class standouts. A Tier covers strong favorites with minor flaws. B Tier holds solid, reliable picks you happily recommend. C Tier represents average, middle-of-the-road choices. D Tier covers underwhelming options, and F Tier is reserved for clear misses.',
          'You never have to stick strictly to letters—in our creator you can rename any row to fit your topic, such as "Must Watch," "Rewatch," or "Skip."',
        ],
        callout: {
          label: 'Quick rule of thumb',
          detail: 'If more than half of your items land in S Tier, tighten your standard so the top row truly stands out.',
        },
      },
    ],
    relatedSlugs: [
      'why-s-tier-comes-first',
      'how-to-make-a-fair-tier-list',
      'movie-tier-list-ideas',
    ],
  },
  {
    slug: 'why-s-tier-comes-first',
    title: 'Why Does S Tier Come Before A Tier in Every Ranking Chart?',
    metaDescription:
      'Discover the fascinating Japanese academic and arcade gaming history behind the letter S sitting above A in modern tier lists.',
    category: 'Guides',
    publishedDate: 'December 18, 2026',
    readTime: '4 min read',
    excerpt:
      'Every ranking system follows A, B, C, D, F—until S jumps straight to the front. Here is where that tradition started and why it stuck.',
    intro: [
      'If you grew up with standard letter grades, seeing S perched above A looks delightfully backwards the first time you open a tier list. Why not A+ or AAA? The answer traces directly back to Japanese grading systems and 1990s arcade games.',
      'Across Japan, "S" stands for the word "shu" (meaning exemplary or superb)—a distinction awarded to performance that rises beyond a normal A.',
    ],
    sections: [
      {
        heading: 'From Classroom Grades to Fighting Games',
        paragraphs: [
          'Early Japanese arcade and console games—especially rhythm, racing, and fighting games like Street Fighter, Devil May Cry, and Sonic Adventure—borrowed the S rank to celebrate near-flawless runs. Players instantly understood that earning an S felt rarer and more exciting than a plain A.',
          'When competitive gaming forums began ranking playable characters on visual charts in the late 1990s and 2000s, S Tier naturally became the label for dominant top-level picks.',
        ],
      },
      {
        heading: 'Why S Tier Still Works Today',
        paragraphs: [
          'Keeping S above A creates instant psychological clarity. A represents something genuinely great, while S signals an outlier that defines its category. That single distinction stops grade inflation and sparks far better conversations when you share your finished chart.',
        ],
      },
    ],
    relatedSlugs: [
      'what-is-a-tier-list',
      'tier-list-colors-and-design',
      'video-game-tier-list-guide',
    ],
  },
  {
    slug: 'how-to-make-a-fair-tier-list',
    title: 'How to Make a Fair Tier List Without Putting Everything in S Tier',
    metaDescription:
      'Practical tips for choosing clear judging criteria, preventing bias, ordering rows cleanly, and building balanced tier lists that earn real discussion.',
    category: 'Guides',
    publishedDate: 'December 15, 2026',
    readTime: '5 min read',
    excerpt:
      'Nothing drains the fun out of a tier list faster than a bloated S row. Use these four steps to build a chart people actually debate.',
    intro: [
      'A memorable tier list is balanced enough to feel defensible and bold enough to spark conversation. Before you drag your first item out of the unranked pool, spend thirty seconds defining the exact criteria you are judging.',
      'Whether you are ranking classic sci-fi films, espresso drinks, or board games, a little structure turns random gut reactions into a crisp, satisfying chart.',
    ],
    sections: [
      {
        heading: '1. Define One Clear Question',
        paragraphs: [
          'Are you ranking movies by artistic craft or pure rewatch comfort? Are you ranking food by taste alone or weekday convenience? Mixing two criteria halfway through guarantees inconsistent placements.',
          'Put your exact theme in the tier list title so anyone viewing your downloaded PNG understands the ground rules immediately.',
        ],
      },
      {
        heading: '2. Place Anchor Items First',
        paragraphs: [
          'Start by placing your undeniable S-Tier benchmark, one clear middle-of-the-pack C-Tier reference, and one honest lower-tier example. Once those anchors sit on screen, judging every remaining item in the unranked pool gets twice as fast.',
        ],
      },
      {
        heading: '3. Audit Your Distribution at the End',
        paragraphs: [
          'When the pool is empty, step back and read the silhouette of the entire board. If S Tier contains ten items and C Tier is empty, move a few favorites down to A and B. A healthy bell curve makes your absolute top picks shine.',
        ],
      },
    ],
    relatedSlugs: [
      'what-is-a-tier-list',
      'tier-lists-for-team-decisions',
      'sharing-tier-lists-on-social-media',
    ],
  },
  {
    slug: 'movie-tier-list-ideas',
    title: '12 Fun Movie Tier List Ideas for Your Next Watch-Party Debate',
    metaDescription:
      'Creative movie ranking themes—from animated classics and plot twists to summer blockbusters and directors—to try with friends.',
    category: 'Ideas',
    publishedDate: 'December 12, 2026',
    readTime: '5 min read',
    excerpt:
      'Looking beyond a generic "best movies ever" chart? Narrow themes make movie tier lists way more surprising and fun to share.',
    intro: [
      'Trying to rank every movie you have ever seen is overwhelming. Tightening the scope to one franchise, decade, or mood creates an instant conversation piece that everyone in the room can finish in ten minutes.',
      'Start with our built-in Movies template on the home page, or clear the pool and type your own list of nominees.',
    ],
    sections: [
      {
        heading: 'Franchise and Studio Showdowns',
        paragraphs: [
          'Try ranking every Pixar release, every Studio Ghibli film, every Batman live-action movie, or a single director’s entire filmography. Because every entry shares a similar audience and ambition, disagreements over S versus A Tier get delightfully sharp.',
        ],
      },
      {
        heading: 'Mood and Era Brackets',
        paragraphs: [
          'Themed lists like "Best Rainy-Sunday Comfort Movies," "Greatest Plot Twists," "2000s Sci-Fi Classics," or "Movies Where the Sequel Beat the Original" invite personal nostalgia—and export cleanly as PNG images to drop straight into group chats.',
        ],
        callout: {
          label: 'Tip for image lists',
          detail: 'Upload clean poster crops with matching aspect ratios so every card aligns neatly on your exported PNG.',
        },
      },
    ],
    relatedSlugs: [
      'video-game-tier-list-guide',
      'food-ranking-tier-lists',
      'image-sizing-for-tier-list-pngs',
    ],
  },
  {
    slug: 'video-game-tier-list-guide',
    title: 'How to Build a Video Game Tier List People Actually Enjoy Reading',
    metaDescription:
      'Tips for organizing gaming tier lists by genre, replayability, story, or meta strength—with clean visual formatting and honest labels.',
    category: 'Ideas',
    publishedDate: 'December 10, 2026',
    readTime: '5 min read',
    excerpt:
      'Gaming tier lists work best when players know whether you are judging competitive balance, personal nostalgia, or sheer replay value.',
    intro: [
      'Video games are where tier lists truly grew up. Yet gaming charts still trigger misunderstandings when readers assume a "favorites" list is claiming to be an objective competitive strength chart.',
      'A clear title and thoughtful row labels eliminate confusion before anyone leaves a single comment.',
    ],
    sections: [
      {
        heading: 'Separate Competitive Meta from Personal Enjoyment',
        paragraphs: [
          'If you are ranking fighting game characters, weapons, or strategies for ranked play, mention the patch or season right in your title. For single-player classics, indie gems, or party favorites, frame the tiers around how fun they are to replay today.',
        ],
      },
      {
        heading: 'Keep Your Item Count Focused',
        paragraphs: [
          'A crisp 12- to 25-game chart looks great on both desktop monitors and phone screens. Load our Video Games template to test how titles flow across rows, add your own screenshots or box art via image upload, and export a sharp PNG when every card feels right.',
        ],
      },
    ],
    relatedSlugs: [
      'why-s-tier-comes-first',
      'movie-tier-list-ideas',
      'sharing-tier-lists-on-social-media',
    ],
  },
  {
    slug: 'food-ranking-tier-lists',
    title: 'Food Tier Lists: Why Comfort Food Debates Never Get Old',
    metaDescription:
      'Fun ideas for food and snack tier lists—fast food, breakfast classics, desserts, and street food—plus how to label rows creatively.',
    category: 'Ideas',
    publishedDate: 'December 8, 2026',
    readTime: '4 min read',
    excerpt:
      'Nothing unites—or politely divides—a dinner table faster than placing pizza, ramen, or tacos in B Tier.',
    intro: [
      'Everyone has strong opinions about food, which makes culinary rankings some of the most shared charts online. Unlike movies or books that take hours to catch up on, every friend at the table has tried grilled cheese, fries, and ice cream.',
      'Open the Food template in our Tier List Maker to get a head start, then add your own regional favorites or restaurant picks.',
    ],
    sections: [
      {
        heading: 'Niche Categories Spark Better Debates',
        paragraphs: [
          'Instead of ranking every cuisine on earth together, compare apples to apples: French fry cuts, coffee shop drinks, late-night street foods, breakfast staples, or pizza toppings. Smaller pools make every placement meaningful.',
        ],
      },
      {
        heading: 'Play With Custom Tier Labels',
        paragraphs: [
          'Try replacing default letters with playful labels like "Crave Daily," "Always Good," "Solid Backup," "Only Free," and "Hard Pass." Clicking any tier badge lets you edit its text immediately.',
        ],
      },
    ],
    relatedSlugs: [
      'movie-tier-list-ideas',
      'what-is-a-tier-list',
      'tier-list-colors-and-design',
    ],
  },
  {
    slug: 'tier-list-colors-and-design',
    title: 'Choosing Tier List Colors That Look Clean and Stay Readable',
    metaDescription:
      'Learn how to pick high-contrast tier row colors, build accessible custom palettes, and make exported PNG charts effortless to read.',
    category: 'Design',
    publishedDate: 'December 5, 2026',
    readTime: '5 min read',
    excerpt:
      'Default neon rainbows can strain eyes fast. Here is how to build a balanced, readable palette for every row of your chart.',
    intro: [
      'Color tells the story of a tier list before a reader even finishes the title. Warm reds and oranges naturally draw attention to S and A Tiers, while cooler greens, blues, and slate tones settle calmly toward the bottom rows.',
      'Thoughtful color contrast also guarantees your tier labels stay legible on bright laptop screens, dark social feeds, and compressed messaging previews.',
    ],
    sections: [
      {
        heading: 'Mind Text Contrast Inside Tier Badges',
        paragraphs: [
          'Bright yellows, limes, and light pastels need dark ink inside the label box, while deep reds, blues, and slate tones read best with crisp white text. Our color picker automatically switches each row’s text between dark and white based on luminance so your labels stay sharp.',
        ],
      },
      {
        heading: 'Try Theme-Matched Palettes',
        paragraphs: [
          'Not every chart needs the classic red-to-green spectrum. A movie list might use deep indigo and warm gold tones; a minimalist team prioritization board can stick to calm monochrome shades with a single bright accent for the top priority row.',
        ],
      },
    ],
    relatedSlugs: [
      'image-sizing-for-tier-list-pngs',
      'why-s-tier-comes-first',
      'tier-lists-for-team-decisions',
    ],
  },
  {
    slug: 'tier-lists-for-team-decisions',
    title: 'Using Tier Lists for Team Prioritization and Workshop Decisions',
    metaDescription:
      'Turn boring spreadsheet rankings into collaborative tier list sessions for product roadmaps, feature triage, and creative brainstorms.',
    category: 'Teams',
    publishedDate: 'December 2, 2026',
    readTime: '5 min read',
    excerpt:
      'Tier lists aren’t only for pop culture—they give small teams a fast, visual way to align on priorities in under fifteen minutes.',
    intro: [
      'When a team stares at a twenty-row spreadsheet during a planning meeting, every item starts looking equally urgent. Dropping those exact same ideas into a simple visual tier board makes trade-offs obvious right away.',
      'Because our tool runs completely inside your browser with zero logins, you can screen-share a live prioritization session and export a clean PNG summary the moment the call wraps up.',
    ],
    sections: [
      {
        heading: 'Rename Tiers to Match Decisions',
        paragraphs: [
          'Replace S–F with concrete buckets like "Now," "Next," "Later," and "Not Doing." Clear action words prevent endless arguments about whether a feature feels like a B or a B-plus.',
        ],
      },
      {
        heading: 'Export Both PNG and Plain Text',
        paragraphs: [
          'Save the PNG chart for slide decks and retrospectives, and use Copy Text to paste a neat row-by-row summary directly into meeting notes, chat threads, or project tickets.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-make-a-fair-tier-list',
      'tier-list-colors-and-design',
      'sharing-tier-lists-on-social-media',
    ],
  },
  {
    slug: 'image-sizing-for-tier-list-pngs',
    title: 'Best Image Sizes and Aspect Ratios for Sharp Tier List PNG Exports',
    metaDescription:
      'Get crisp, well-cropped thumbnails in your exported tier list PNGs by picking square images, readable text, and balanced card counts.',
    category: 'Design',
    publishedDate: 'November 28, 2026',
    readTime: '4 min read',
    excerpt:
      'A few simple image choices prevent awkward cropping and keep every exported chart crisp on both desktop and mobile screens.',
    intro: [
      'Uploaded images bring a tier list to life instantly—whether you are using album covers, movie posters, logos, or favorite product photos. Because cards inside a tier row sit neatly side by side, aspect ratio plays a huge role in how polished the final PNG looks.',
      'Here are the easiest ways to make sure your image cards look sharp every time you hit Download PNG.',
    ],
    sections: [
      {
        heading: 'Square 1:1 Images Crop Most Cleanly',
        paragraphs: [
          'Our canvas exporter fits uploaded photos cleanly into square cards so rows stay tidy and aligned. Starting with square or near-square images (around 300×300 to 600×600 pixels) ensures subjects stay centered without losing edges.',
        ],
      },
      {
        heading: 'Keep File Uploads Lightweight',
        paragraphs: [
          'Because images are processed locally via FileReader in your browser, nothing is uploaded to a remote server. Using reasonably sized JPG, PNG, or WebP files keeps dragging smooth and makes PNG generation practically instantaneous.',
        ],
      },
    ],
    relatedSlugs: [
      'tier-list-colors-and-design',
      'movie-tier-list-ideas',
      'sharing-tier-lists-on-social-media',
    ],
  },
  {
    slug: 'sharing-tier-lists-on-social-media',
    title: 'How to Share Tier Lists on Social Media and Group Chats',
    metaDescription:
      'Compare PNG downloads, plain-text summaries, and share links so your tier list looks great on Discord, X, Reddit, and messaging apps.',
    category: 'Guides',
    publishedDate: 'November 25, 2026',
    readTime: '4 min read',
    excerpt:
      'Different platforms favor different formats. Pick the right export method so your rankings stay sharp and spark real conversation.',
    intro: [
      'Building a tier list is only half the fun—the real payoff comes when friends look at your choices and immediately reply with their own take. Picking the right export option makes your chart easy to read wherever you post it.',
      'Every ranking in Tier List Maker includes three instant ways to share: Download PNG, Copy Text, and Copy Link (plus native mobile sharing when supported).',
    ],
    sections: [
      {
        heading: 'Use PNG Exports for Visual Feeds',
        paragraphs: [
          'High-resolution PNG images work everywhere—group chats, Discord servers, forums, X, and slide decks. Because the exporter draws crisp 2× retina graphics with your custom title, colors, and clean dark framing, every label remains readable even on small mobile previews.',
        ],
      },
      {
        heading: 'Use Copy Link or Copy Text for Quick Replies',
        paragraphs: [
          'For text-only lists, Copy Link encodes your title, tier labels, colors, and items into a clean link so a friend can open your exact board and remix it right away. Copy Text produces a tidy plain-text breakdown that drops effortlessly into emails, comment sections, and notes.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-make-a-fair-tier-list',
      'image-sizing-for-tier-list-pngs',
      'tier-lists-for-team-decisions',
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
