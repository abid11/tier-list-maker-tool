export interface TierItem {
  id: string;
  label: string;
  imageDataUrl?: string;
}

export interface TierRow {
  id: string;
  label: string;
  color: string;
  items: TierItem[];
}

export interface TierListState {
  title: string;
  tiers: TierRow[];
  pool: TierItem[];
}

export type TemplateId = 'movies' | 'games' | 'food';

export const TIER_COLOR_PALETTE = [
  '#EF4444',
  '#F97316',
  '#F59E0B',
  '#EAB308',
  '#84CC16',
  '#10B981',
  '#06B6D4',
  '#3B82F6',
  '#8B5CF6',
  '#64748B',
];

let idCounter = 0;

export function createId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function createDefaultTiers(): TierRow[] {
  return [
    { id: createId('tier'), label: 'S', color: '#EF4444', items: [] },
    { id: createId('tier'), label: 'A', color: '#F97316', items: [] },
    { id: createId('tier'), label: 'B', color: '#F59E0B', items: [] },
    { id: createId('tier'), label: 'C', color: '#84CC16', items: [] },
    { id: createId('tier'), label: 'D', color: '#06B6D4', items: [] },
    { id: createId('tier'), label: 'F', color: '#64748B', items: [] },
  ];
}

export function getContrastingTextColor(hexColor: string): string {
  const clean = hexColor.replace('#', '');
  if (clean.length !== 6 && clean.length !== 3) {
    return '#FFFFFF';
  }
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  // Relative luminance heuristic for crisp WCAG contrast
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0F172A' : '#FFFFFF';
}

export interface TierTemplate {
  id: TemplateId;
  name: string;
  description: string;
  build: () => TierListState;
}

export const TIER_TEMPLATES: TierTemplate[] = [
  {
    id: 'movies',
    name: 'Movies',
    description: 'Classic films ready to rank',
    build: () => {
      const tiers = createDefaultTiers();
      tiers[0].items = [
        { id: createId('item'), label: 'Spirited Away' },
        { id: createId('item'), label: 'The Dark Knight' },
      ];
      tiers[1].items = [
        { id: createId('item'), label: 'Inception' },
        { id: createId('item'), label: 'Parasite' },
      ];
      tiers[2].items = [{ id: createId('item'), label: 'Interstellar' }];
      return {
        title: 'All-Time Favorite Movies',
        tiers,
        pool: [
          { id: createId('item'), label: 'Pulp Fiction' },
          { id: createId('item'), label: 'The Matrix' },
          { id: createId('item'), label: 'Dune: Part Two' },
          { id: createId('item'), label: 'Toy Story' },
          { id: createId('item'), label: 'Whiplash' },
          { id: createId('item'), label: 'Spider-Verse' },
          { id: createId('item'), label: 'Gladiator' },
        ],
      };
    },
  },
  {
    id: 'games',
    name: 'Video Games',
    description: 'Iconic games across genres',
    build: () => {
      const tiers = createDefaultTiers();
      tiers[0].items = [
        { id: createId('item'), label: 'Breath of the Wild' },
        { id: createId('item'), label: 'Minecraft' },
      ];
      tiers[1].items = [
        { id: createId('item'), label: 'Elden Ring' },
        { id: createId('item'), label: 'Hades' },
      ];
      return {
        title: 'Best Video Games Tier List',
        tiers,
        pool: [
          { id: createId('item'), label: 'Portal 2' },
          { id: createId('item'), label: 'Stardew Valley' },
          { id: createId('item'), label: 'Hollow Knight' },
          { id: createId('item'), label: 'Red Dead 2' },
          { id: createId('item'), label: 'Tetris' },
          { id: createId('item'), label: 'Mario Kart 8' },
          { id: createId('item'), label: 'Skyrim' },
          { id: createId('item'), label: 'Baldurs Gate 3' },
        ],
      };
    },
  },
  {
    id: 'food',
    name: 'Food',
    description: 'Everyday favorites to debate',
    build: () => {
      const tiers = createDefaultTiers();
      tiers[0].items = [
        { id: createId('item'), label: 'Ramen' },
        { id: createId('item'), label: 'Tacos' },
      ];
      tiers[1].items = [
        { id: createId('item'), label: 'Wood-Fired Pizza' },
        { id: createId('item'), label: 'Sushi' },
      ];
      return {
        title: 'Comfort Food Tier List',
        tiers,
        pool: [
          { id: createId('item'), label: 'Burgers' },
          { id: createId('item'), label: 'Biryani' },
          { id: createId('item'), label: 'Pasta Carbonara' },
          { id: createId('item'), label: 'Dumplings' },
          { id: createId('item'), label: 'Grilled Cheese' },
          { id: createId('item'), label: 'Pad Thai' },
          { id: createId('item'), label: 'Fish & Chips' },
          { id: createId('item'), label: 'Croissant' },
        ],
      };
    },
  },
];

export function createBlankTierList(): TierListState {
  return {
    title: 'My Tier List',
    tiers: createDefaultTiers(),
    pool: [],
  };
}
