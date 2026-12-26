export interface Quote {
  text: string;
  /** The day you noted it down, YYYY-MM-DD. */
  date: string;
  author?: string;
  /** Book, chapter, talk, etc. */
  source?: string;
}

// Add quotes anywhere: the page sorts them newest first.
export const QUOTES: Quote[] = [
  { text: 'An empty bag cannot stand upright.', author: 'Benjamin Franklin', source: "Poor Richard's Almanack", date: '2026-12-26' },
];
