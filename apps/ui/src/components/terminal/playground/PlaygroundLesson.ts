import { createContext } from 'react';

// The lesson whose text holds a ```playground fence, so the playground can
// ask the server for that lesson's setup. Null outside a terminal lesson's
// page (a solution, a tutor answer), where a playground only says where it works
export const PlaygroundLesson = createContext<{ courseKey: string; lessonSlug: string } | null>(
  null,
);
