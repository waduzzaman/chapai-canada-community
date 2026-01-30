export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'Event' | 'Culture' | 'Landscape';
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
}