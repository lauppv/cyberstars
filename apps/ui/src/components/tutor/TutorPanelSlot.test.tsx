import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';

const h = vi.hoisted(() => ({
  close: vi.fn(),
  load: vi.fn(),
  panel: null as null | (() => React.ReactNode),
}));

vi.mock('../../context/TutorContext', () => ({ useTutor: () => ({ close: h.close }) }));
vi.mock('./tutorPanelCode', () => ({
  loadedTutorPanel: () => h.panel,
  loadTutorPanel: h.load,
}));

import { TutorPanelSlot } from './TutorPanelSlot';

const Panel = () => <p>the panel</p>;

function arrives() {
  h.load.mockImplementation(async () => (h.panel = Panel));
}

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
  h.panel = null;
  h.close.mockClear();
  h.load.mockReset();
});

describe('TutorPanelSlot', () => {
  it('shows the panel once its code is here', async () => {
    arrives();
    await open();
    expect(screen.getByText('the panel')).toBeInTheDocument();
  });

  it('says in its place that the panel could not be loaded, and leaves the page up', async () => {
    h.load.mockRejectedValue(new Error('Failed to fetch'));
    await open();
    expect(screen.getByRole('alert')).toHaveTextContent("The tutor couldn't be loaded.");
    expect(screen.getByLabelText('code')).toHaveValue('unsaved work');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(h.close).toHaveBeenCalledTimes(1);
  });

  it('tries again when asked', async () => {
    h.load.mockRejectedValue(new Error('Failed to fetch'));
    await open();
    arrives();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Try again' })));
    expect(screen.getByText('the panel')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
