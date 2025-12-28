
export interface JammyCharacter {
  id: string;
  name: string;
  image: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  author: string;
  authorImage: string;
  bannerImage: string;
  isNew?: boolean;
}

export interface SocialLink {
  icon: string;
  url: string;
  color: string;
  label: string;
}

export interface NFTItem {
  id: string;
  title: string;
  collection: string;
  price: number;
  usdPrice: string;
  image: string;
  timeLeft?: string;
  isAuction?: boolean;
  highestBid?: number;
}
