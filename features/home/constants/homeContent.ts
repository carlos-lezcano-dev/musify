export type QuickAccessItem = {
  id: string;
  title: string;
  image: string;
};

export type FeaturedPlaylist = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
};

export type MixCard = {
  id: string;
  title: string;
  image: string;
};

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [

  
  { id: 'q1', title: 'Tus me gusta', image: 'https://cdn-images.dzcdn.net/images/cover/f6e01a6f919522847f29a747b96a2e86/1000x1000-000000-80-0-0.jpg' },
  { id: 'q2', title: 'DJ', image: 'https://cdn-images.dzcdn.net/images/cover/d0d8fa0d1fc73fa9a95facfa53f39222/1000x1000-000000-80-0-0.jpg' },
  { id: 'q3', title: 'Mix diario 1', image: 'https://cdn-images.dzcdn.net/images/cover/7c094e1c400965fe7863120df30656d0/1000x1000-000000-80-0-0.jpg' },
  { id: 'q4', title: 'Better Late Than Never', image: 'https://cdn-images.dzcdn.net/images/cover/4fa4486790013698c966ed7789f8a2aa/1000x1000-000000-80-0-0.jpg' },
  { id: 'q5', title: 'Morat Mix', image: 'https://cdn-images.dzcdn.net/images/cover/f6e01a6f919522847f29a747b96a2e86/1000x1000-000000-80-0-0.jpg' },
  { id: 'q6', title: 'Romeo Santos Mix', image: 'https://cdn-images.dzcdn.net/images/cover/d0d8fa0d1fc73fa9a95facfa53f39222/1000x1000-000000-80-0-0.jpg' },
];

export const FEATURED_PLAYLISTS: FeaturedPlaylist[] = [
  { id: 'p1', title: 'Mix diario 2', subtitle: 'Piso 21, Bad Bunny, Sebastian Yatra', image: 'https://cdn-images.dzcdn.net/images/cover/d98eaccfbb945bdf68241d6de7fe6a49/1000x1000-000000-80-0-0.jpg' },
  { id: 'p2', title: 'Mix diario 6', subtitle: 'Wisin, Luis Fonsi, Morat y mas', image: 'https://cdn-images.dzcdn.net/images/cover/df8d7784578aedef1ff654313eab1a85/1000x1000-000000-80-0-0.jpg' },
  { id: 'p3', title: 'Radar de Novedades', subtitle: 'Escucha lo ultimo de tus artistas', image: 'https://cdn-images.dzcdn.net/images/cover/7985ef4ccd9e66af2fc3c18d629689aa/1000x1000-000000-80-0-0.jpg' },
  { id: 'p4', title: 'Bachata Pop', subtitle: 'Romeo Santos, Prince Royce, Aventura', image: 'https://cdn-images.dzcdn.net/images/cover/405d81d3a277b0c7d066afbf1e5a60d9/1000x1000-000000-80-0-0.jpg' },
];

export const MIX_CARDS: MixCard[] = [
  { id: 'm1', title: 'Mix de chill', image: 'https://cdn-images.dzcdn.net/images/cover/7c094e1c400965fe7863120df30656d0/1000x1000-000000-80-0-0.jpg' },
  { id: 'm2', title: 'Mix de pop latino', image: 'https://cdn-images.dzcdn.net/images/cover/7985ef4ccd9e66af2fc3c18d629689aa/1000x1000-000000-80-0-0.jpg' },
  { id: 'm3', title: 'Mix bachata', image: 'https://cdn-images.dzcdn.net/images/cover/4fa4486790013698c966ed7789f8a2aa/1000x1000-000000-80-0-0.jpg' },
  { id: 'm4', title: 'Mix reggaeton', image: 'https://cdn-images.dzcdn.net/images/cover/d98eaccfbb945bdf68241d6de7fe6a49/1000x1000-000000-80-0-0.jpg' },
];
