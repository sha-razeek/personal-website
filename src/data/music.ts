export interface MusicArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  genre: string;
  tags: string[];
  heroColor: string;
  heroImage?: string;
}

export const musicArticles: MusicArticle[] = [
  {
    slug: 'bongo-flava',
    title: 'Bongo Flava: My Unexpected Soundtrack of the Year',
    excerpt: 'How a year-end YouTube recap revealed a surprising year of Tanzanian Bongo Flava, from Ali Kiba and Diamond Platnumz to Zuchu and Nandy.',
    date: 'December 2026',
    genre: 'Bongo Flava',
    tags: ['Tanzania', 'East Africa', 'Pop', 'Culture'],
    heroColor: 'linear-gradient(135deg, #7BB89A, #ECC661)',
    heroImage: '/images/bongo-flava.webp',
  },
  {
    slug: 'dangdut',
    title: 'Dangdut: The People\'s Music of Indonesia',
    excerpt: 'A personal journey into Indonesia\'s most popular genre, a melting pot of global influences that feels eerily familiar, from its rhythmic core to its surprising linguistic links with Sinhala.',
    date: 'May 2026',
    genre: 'Dangdut',
    tags: ['Indonesia', 'Folk', 'Culture'],
    heroColor: 'linear-gradient(135deg, #F4A261, #E76F51)',
    heroImage: '/images/dangdut.webp',
  },
  {
    slug: 'ruby-llm',
    title: 'Ruby and the Art of Talking to Machines',
    excerpt: 'Why Ruby\'s elegant syntax makes it a surprisingly beautiful language for working with LLMs, and how it compares to the noise elsewhere.',
    date: 'May 2026',
    genre: 'Tech',
    tags: ['Ruby', 'LLM', 'AI', 'Code'],
    heroColor: 'linear-gradient(135deg, #CC342D, #E76F51)',
    heroImage: '/images/ruby-llm.webp',
  },
  {
    slug: 'ai-augmentation',
    title: "AI Won't Replace Developers, But It Will Redefine Them",
    excerpt: 'Why boomerang hiring, code review bottlenecks, and the real productivity equation prove that AI augments developers rather than replacing them.',
    date: 'May 2026',
    genre: 'Tech',
    tags: ['AI', 'Software', 'Productivity'],
    heroColor: 'linear-gradient(135deg, #3D405B, #2A9D8F)',
    heroImage: '/images/ai-augmentation.webp',
  },
  {
    slug: 'enka',
    title: 'Enka: The Soul of Japan',
    excerpt: 'A deep dive into Enka, Japan\'s ballad tradition that blends Western melodies with Japanese pentatonic scales and themes of longing, loss, and love.',
    date: 'May 2026',
    genre: 'Enka',
    tags: ['Japan', 'Traditional', 'Ballad'],
    heroColor: 'linear-gradient(135deg, #264653, #2A9D8F)',
    heroImage: '/images/enka.webp',
  },
  {
    slug: 'city-pop',
    title: 'Neon & Spotlight: City Pop, Idol Pop, and 80s Japan',
    excerpt: 'Exploring 1980s Japan across late-night City Pop highways and prime-time Idol Pop stages, from Tatsuro Yamashita and Mariya Takeuchi to Seiko Matsuda, Akina Nakamori, and Hiromi Iwasaki.',
    date: 'May 2026',
    genre: 'City Pop',
    tags: ['Japan', '1980s', 'City Pop', 'Idol Pop'],
    heroColor: 'linear-gradient(135deg, #E76F51, #E9C46A)',
    heroImage: '/images/city-pop-hero.webp',
  },
];
