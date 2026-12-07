import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { OFF_FEATURES } from '@cyberstars/shared/features';

let auth: { user: object | null; isLoading: boolean } = { user: null, isLoading: false };

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => auth,
}));

import { GuestGate } from './GuestGate';

function SignIn() {
  const state = useLocation().state as { from?: string } | null;
  return <span>sign in from {state?.from}</span>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <GuestGate>
        <Routes>
          <Route path="/getstarted" element={<SignIn />} />
          <Route path="/courses" element={<span>courses</span>} />
          <Route path="/algorithms/:lang" element={<span>algorithms</span>} />
          <Route path="/lesson/:category/:lesson" element={<span>lesson</span>} />
          <Route path="/almanac" element={<span>almanac</span>} />
          <Route path="/projects" element={<span>projects</span>} />
          <Route path="/projects/:language/:slug" element={<span>project</span>} />
          <Route path="/messages" element={<span>messages</span>} />
          <Route path="*" element={<span>not found</span>} />
          <Route path="/confirm-email" element={<span>confirm email</span>} />
        </Routes>
      </GuestGate>
    </MemoryRouter>,
  );
}

describe('GuestGate', () => {
  it.each([
    ['/courses', 'courses'],
    ['/algorithms/python', 'algorithms'],
    ['/lesson/python/print', 'lesson'],
    ['/almanac', 'almanac'],
    ['/projects', 'projects'],
    ['/projects/python/library-desk', 'project'],
    ['/confirm-email?token=x', 'confirm email'],
  ])('lets a guest open %s', (path, text) => {
    auth = { user: null, isLoading: false };
    renderAt(path);
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('sends a guest from any other page to sign-in, remembering where they were', () => {
    auth = { user: null, isLoading: false };
    renderAt('/messages?with=2');
    expect(screen.queryByText('messages')).not.toBeInTheDocument();
    expect(screen.getByText('sign in from /messages?with=2')).toBeInTheDocument();
  });

  it('shows nothing on such a page until it knows who is signed in', () => {
    auth = { user: null, isLoading: true };
    const { container } = renderAt('/messages');
    expect(container).toBeEmptyDOMElement();
  });

  it('opens a guest page while it is still checking', () => {
    auth = { user: null, isLoading: true };
    renderAt('/courses');
    expect(screen.getByText('courses')).toBeInTheDocument();
  });

  it('lets a signed-in student open any page', () => {
    auth = { user: {}, isLoading: false };
    renderAt('/messages');
    expect(screen.getByText('messages')).toBeInTheDocument();
  });

  it('shows a guest the not-found page of the forum while it is switched off', () => {
    expect(OFF_FEATURES.forum).toBe(true);
    auth = { user: null, isLoading: false };
    renderAt('/forum/t/7');
    expect(screen.getByText('not found')).toBeInTheDocument();
  });

  it('asks a guest to sign in for the forum while it is on', () => {
    OFF_FEATURES.forum = false;
    try {
      auth = { user: null, isLoading: false };
      renderAt('/forum/t/7');
      expect(screen.getByText('sign in from /forum/t/7')).toBeInTheDocument();
    } finally {
      OFF_FEATURES.forum = true;
    }
  });
});
