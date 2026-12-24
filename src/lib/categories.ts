export interface Category {
  name: string;
  slug: string;
  emoji: string;
  description: string;
}

export const categories: Category[] = [
  {
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    emoji: '🤖',
    description: 'How AI tools work in practice: neural networks explained, AI text detectors such as Turnitin and Grammarly, and the limits of AI apps.'
  },
  {
    name: 'Cloud Computing',
    slug: 'cloud-computing',
    emoji: '☁️',
    description: 'Remote access and online services: securing Windows Remote Desktop, setting up Chrome Remote Desktop, and related cloud topics.'
  },
  {
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    emoji: '🛡️',
    description: 'Security basics for people and small teams: malware types and protection, safe remote access, and federal security control standards.'
  },
  {
    name: 'Software Engineering',
    slug: 'software-engineering',
    emoji: '💻',
    description: 'Programming ideas explained clearly, from what an algorithm is and how Big-O works to practical software topics.'
  },
  {
    name: 'Hardware & Semiconductors',
    slug: 'hardware-semiconductors',
    emoji: '⚡',
    description: 'Computer hardware explained: RAM, storage caching, modems and routers, Mac shortcuts, circuit board assembly and computing history.'
  },
  {
    name: 'Future Tech',
    slug: 'future-tech',
    emoji: '🚀',
    description: 'Emerging technology such as quantum computing and new battery chemistry, described without the hype.'
  },
  {
    name: 'Web Development',
    slug: 'web-development',
    emoji: '🌐',
    description: 'Building and running websites: choosing tools and the basics of how sites are made.'
  },
];
