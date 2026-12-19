import { createContext } from 'react';

// The book a live example's pictures are files of, and whether it is drawn
// live: the page counter draws it still, at its size, with no editor or page
export const BookDemoContext = createContext<{ book: string; live: boolean }>({
  book: '',
  live: true,
});
