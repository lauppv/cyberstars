// Math for a book whose book.json turns it on, a chunk of its own with
// KaTeX's styles and fonts, so no other page loads them
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import type { BookMath } from './BookText';

export const bookMath: BookMath = { remark: remarkMath, rehype: rehypeKatex };
