
export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  image: string;
  publishedAt: string;
  author: string;
  tags: string[];
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export enum Category {
  HOME = 'होम',
  NATION = 'देश',
  STATE = 'शहर और राज्य',
  BUSINESS = 'कारोबार',
  ENTERTAINMENT = 'मनोरंजन',
  CRICKET = 'क्रिकेट',
  TECH = 'टेक',
}
