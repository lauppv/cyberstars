// Shapes of the almanac's JSON, written by hand in apps/ui/public/almanac/ and
// served as it is from /almanac/*. Consumed by the client only.

// A picture kept in apps/ui/public/almanac/photos/, with what its licence asks
// to be shown beside it: who made it, the licence and the page it comes from
interface AlmanacPhoto {
  src: string;
  alt: string;
  credit: string;
  source: string;
  license: string;
  licenseUrl?: string;
  // The part a card keeps when it crops the picture, a CSS object-position
  focus?: string;
}

export interface AlmanacArticle {
  slug: string;
  // The topic, whose name is in the locales (almanac.categories)
  cat: string;
  // When the story happens
  year?: string;
  title: string;
  excerpt: string;
  fullText: string;
  readTime: string;
  photo?: AlmanacPhoto;
}

// A card in index.json: everything an article has except the heavy body.
export type AlmanacCard = Omit<AlmanacArticle, 'fullText'>;

interface FunFact {
  text: string;
  src: string;
}

interface Quote {
  text: string;
  author: string;
  context?: string;
}

export interface AlmanacExtras {
  funFacts: FunFact[];
  quotes: Quote[];
}
