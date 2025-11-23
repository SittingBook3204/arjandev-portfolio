export interface Artwork {
  id: string;
  title: string;
  price: string;
  image: string;
  dimensions: string;
  year: string;
  category: 'Abstract' | 'Modern Pop' | 'Expressionist';
}

export interface NavItem {
  label: string;
  href: string;
}
