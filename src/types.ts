export type Category =
  | 'Todas'
  | 'Notícias'
  | 'Mercado da Bola'
  | 'Bastidores'
  | 'Análises'
  | 'Opinião';

export interface Article {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  category: string;
  content: string;
  image_url: string | null;
  author: string;
  video_url: string | null;
  featured: boolean;
  breaking: boolean;
  views: number;
  likes: number;
  created_at: string;
  updated_at: string;
}

export interface Poll {
  id: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string | null;
  votes_a: number;
  votes_b: number;
  votes_c: number;
  active: boolean;
  created_at: string;
}

export interface FanComment {
  id: string;
  article_id: string | null;
  author_name: string;
  city: string;
  message: string;
  likes: number;
  created_at: string;
}

export interface Editor {
  id: string;
  name: string;
  created_at: string;
}
