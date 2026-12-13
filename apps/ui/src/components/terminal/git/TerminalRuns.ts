import { createContext } from 'react';

// The commands the student ran in the lesson's terminal, oldest first, kept
// across a Reset and dropped for another lesson, so a guess (#702) knows when
// its command ran. Null on a page without a terminal
export const TerminalRuns = createContext<readonly string[] | null>(null);
