import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';

const h = vi.hoisted(() => ({
  close: vi.fn(),
  load: vi.fn(),
}));

vi.mock('../../context/TutorContext', () => ({ useTutor: () => ({ close: h.close }) }));
vi.mock('./tutorPanelCode', () => ({
  loadedTutorPanel: () => null,
  loadTutorPanel: h.load,
}));

import { TutorPanelSlot } from './TutorPanelSlot';

const Panel = () => <p>the panel</p>;

async function open() {
  await act(async () => {
    render(
      <>
        <textarea aria-label="code" defaultValue="unsaved work" />
        <TutorPanelSlot />
      </>,
    );
  });
}

beforeEach(() => {
  h.close.mockClear();
  h.load.mockReset();
});

describe('TutorPanelSlot', () => {
  it('shows the panel once its code is here', async () => {
    h.load.mockResolvedValue(Panel);
    await open();
    expect(screen.getByText('the panel')).toBeInTheDocument();
  });

  it('says in its place that the panel could not be loaded, and leaves the page up', async () => {
    h.load.mockRejectedValue(new Error('Failed to fetch'));
    await open();
    expect(screen.getByRole('alert')).toHaveTextContent(
      "The tutor couldn't be loaded. Save your work, then reload the page.",
    );
    expect(screen.getByLabelText('code')).toHaveValue('unsaved work');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(h.close).toHaveBeenCalledTimes(1);
  });
});
