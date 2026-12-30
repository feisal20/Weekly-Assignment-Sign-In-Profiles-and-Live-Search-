export interface Community {
  id: string;
  name: string;
  category: string;
  description: string;
  members: number;
  location: string;
  accent: string;
}

export const communities: Community[] = [
  { id: 'design-circle', name: 'Design Circle', category: 'Design & Creativity', description: 'A welcoming space for designers to share work, exchange feedback, and grow their craft.', members: 1280, location: 'Global', accent: '#e9d5ff' },
  { id: 'builders-lab', name: 'Builders Lab', category: 'Technology', description: 'For curious makers building useful products, experimenting with ideas, and learning together.', members: 864, location: 'Global', accent: '#bfdbfe' },
  { id: 'green-futures', name: 'Green Futures', category: 'Environment', description: 'Local action and practical conversations for a more sustainable future.', members: 542, location: 'Nairobi, Kenya', accent: '#bbf7d0' },
  { id: 'writers-room', name: 'Writers Room', category: 'Writing', description: 'Prompts, thoughtful critique, and encouragement for people who love words.', members: 397, location: 'Global', accent: '#fed7aa' },
];
