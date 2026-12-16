import { isClosedCourse } from './constants.js';

// What a new student can say they want to learn, on the screen right after
// the tour (CYB-69). The tutor picks its suggestions and its advice by them.
export const INTERESTS = [
  'python',
  'c',
  'java',
  'linux',
  'git',
  'web-dev',
  'embedded',
  'algorithms',
] as const;

export type Interest = (typeof INTERESTS)[number];

// The courses each one stands for
export const INTEREST_COURSES: Record<Interest, readonly string[]> = {
  python: ['python'],
  c: ['c'],
  java: ['java'],
  linux: ['linux'],
  git: ['git'],
  'web-dev': ['web-dev'],
  embedded: ['embedded'],
  algorithms: ['algo-python', 'algo-java', 'algo-c'],
};

// An interest is offered while one of its courses is open: a closed course's
// (isClosedCourse) shows up by itself the day it opens.
export function isOpenInterest(interest: Interest): boolean {
  return INTEREST_COURSES[interest].some((course) => !isClosedCourse(course));
}
