import { lessons } from '@cyberstars/content/curriculum';
import { LANIAKEA_COURSE, planetLessons } from '@cyberstars/shared/laniakea';

// The game's planets in their lessons' order, each with the lessons it covers:
// First steps, whose lessons open the game, then one for each lesson.
export const PLANET_LIST = planetLessons(
  lessons
    .filter((l) => l.courseKey === LANIAKEA_COURSE)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => l.slug),
);
