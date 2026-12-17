import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { Course } from '@cyberstars/shared/lesson';
import type { CourseProgress } from '@cyberstars/shared/progress';
import { LessonContents } from './LessonContents';

const python: Course = {
  key: 'python',
  title: 'Python',
  description: '',
  lessons: [
    { slug: 'print', title: 'Print', sortOrder: 1, hasTests: true },
    { slug: 'variables', title: 'Variables', sortOrder: 2, hasTests: true },
    { slug: 'loops', title: 'Loops', sortOrder: 3, hasTests: true },
  ],
};

const challenges: Course = {
  key: 'algo-python',
  title: 'Python Algorithms',
  description: '',
  lessons: [
    { slug: 'reverse', title: 'Easy · Reverse a String', sortOrder: 1, hasTests: true },
    { slug: 'caesar', title: 'Medium · Caesar Cipher', sortOrder: 2, hasTests: true },
  ],
};

const progress: CourseProgress = {
  courseKey: 'python',
  completed: 1,
  total: 3,
  earnedXp: 0,
  totalXp: 0,
  lessons: [
    { slug: 'print', title: 'Print', completed: true, completedAt: null, lastAccessedAt: null },
  ],
};

function show(course: Course, current: string, courseProgress?: CourseProgress) {
  const onClose = vi.fn();
  render(
    <MemoryRouter>
      <LessonContents
        course={course}
        progress={courseProgress}
        current={current}
        onClose={onClose}
      />
    </MemoryRouter>,
  );
  return onClose;
}

describe('LessonContents', () => {
  it("opens a course's chapters with the lesson it was opened on shaded", () => {
    show(python, 'variables', progress);
    expect(screen.getByRole('dialog', { name: 'Python' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Chapters' })).toBeInTheDocument();
    const current = screen.getByRole('link', { current: 'page' });
    expect(current).toHaveTextContent('Variables');
    expect(current).toHaveAttribute('href', '/lesson/python/variables');
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it("opens a challenge set's challenges, with the difficulty filters, on a challenge", () => {
    show(challenges, 'caesar');
    expect(screen.getByRole('heading', { name: 'Challenges' })).toBeInTheDocument();
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('Caesar Cipher');
    expect(screen.getByRole('button', { name: /Medium/ })).toBeInTheDocument();
  });

  it('closes from its X', () => {
    const onClose = show(python, 'print');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });
});
