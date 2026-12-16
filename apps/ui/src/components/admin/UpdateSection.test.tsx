import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { AdminUpdateDTO } from '@cyberstars/shared/updates';

let today = '2026-12-16';
const service = {
  getUpdates: vi.fn(),
  createUpdate: vi.fn(),
  changeUpdate: vi.fn(),
  deleteUpdate: vi.fn(),
};
vi.mock('../../services/adminService', () => service);
vi.mock('../updates/updateDay', async (original) => ({
  ...(await original<typeof import('../updates/updateDay')>()),
  updateToday: () => today,
}));

const { UpdateSection } = await import('./UpdateSection');
const { ApiClientError } = await import('../../services/apiClient');

const before = (id: number, status: AdminUpdateDTO['status'] = 'live'): AdminUpdateDTO => ({
  id,
  day: '2026-12-15',
  icon: 'web',
  color: '#EC4899',
  title: { en: `Update ${id}`, ro: `Noutatea ${id}` },
  text: { en: 'Text', ro: 'Textul' },
  status,
});

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const button = (name: string) => screen.getByRole('button', { name });

function fill() {
  type('Title in English', 'More Linux');
  type('Title in Romanian', 'Mai mult Linux');
  type('Text in English', 'Now 87 lessons.');
  type('Text in Romanian', 'Acum 87 de lecții.');
}

beforeEach(() => {
  vi.resetAllMocks();
  today = '2026-12-16';
  service.getUpdates.mockResolvedValue([]);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'confirm',
    vi.fn(() => true),
  );
});

describe('UpdateSection', () => {
  it('publishes only once both languages and the day are filled in', async () => {
    render(<UpdateSection />);
    expect(await screen.findByText('No update has been written yet.')).toBeInTheDocument();
    expect(button('Publish')).toBeDisabled();
    fill();
    expect(button('Publish')).toBeEnabled();
    type('Text in Romanian', '   ');
    expect(button('Publish')).toBeDisabled();
    type('Text in Romanian', 'Acum 87 de lecții.');
    type('Shows from', '');
    expect(button('Publish')).toBeDisabled();
  });

  it('shows the card in both languages once something is written', () => {
    render(<UpdateSection />);
    expect(screen.queryByText('How students see it')).toBeNull();
    fill();
    // In its box and in the card
    expect(screen.getAllByText('Now 87 lessons.')).toHaveLength(2);
    expect(screen.getAllByText('Acum 87 de lecții.')).toHaveLength(2);
    expect(screen.getByText('16 dec.')).toBeInTheDocument();
  });

  it('publishes with the icon, the colour and the day picked, then empties the form', async () => {
    render(<UpdateSection />);
    fill();
    fireEvent.click(screen.getByRole('radio', { name: 'Terminal' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Colour 7' }));
    type('Shows from', '2026-12-20');
    fireEvent.click(button('Publish'));
    expect(await screen.findByRole('status')).toHaveTextContent('Published');
    expect(service.createUpdate).toHaveBeenCalledWith({
      day: '2026-12-20',
      icon: 'terminal',
      color: '#FCC624',
      title: { en: 'More Linux', ro: 'Mai mult Linux' },
      text: { en: 'Now 87 lessons.', ro: 'Acum 87 de lecții.' },
    });
    expect(screen.getByLabelText('Title in English')).toHaveValue('');
    expect(screen.getByLabelText('Shows from')).toHaveValue('2026-12-16');
    expect(service.getUpdates).toHaveBeenCalledTimes(2);
  });

  it('publishes with the day it is by then when the page was left open and none was picked', async () => {
    render(<UpdateSection />);
    fill();
    today = '2026-12-19';
    fireEvent.click(button('Publish'));
    await screen.findByRole('status');
    expect(service.createUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ day: '2026-12-19' }),
    );
  });

  it('keeps what was written when it cannot be saved', async () => {
    service.createUpdate.mockRejectedValue(new Error('down'));
    render(<UpdateSection />);
    fill();
    fireEvent.click(button('Publish'));
    expect(await screen.findByRole('alert')).toHaveTextContent("It couldn't be saved. Try again.");
    expect(screen.getByLabelText('Title in English')).toHaveValue('More Linux');
    expect(button('Publish')).toBeEnabled();
  });

  it('changes one written before, and brings back the new one half written', async () => {
    service.getUpdates.mockResolvedValue([before(2, 'scheduled'), before(1, 'over')]);
    render(<UpdateSection />);
    expect(await screen.findByText('15 Dec · Scheduled')).toBeInTheDocument();
    expect(screen.getByText('15 Dec · Past its 14 days')).toBeInTheDocument();
    type('Title in English', 'Half written');

    fireEvent.click(button('Edit Update 2'));
    expect(screen.getByLabelText('Title in English')).toHaveValue('Update 2');
    expect(screen.getByLabelText('Title in English')).toHaveFocus();
    expect(button('Edit Update 1')).toBeDisabled();
    expect(button('Delete Update 2')).toBeDisabled();
    type('Title in English', 'Fixed');
    fireEvent.click(button('Save'));
    expect(await screen.findByRole('status')).toHaveTextContent('Saved');
    const { id, status: _status, ...rest } = before(2);
    expect(service.changeUpdate).toHaveBeenCalledWith(id, {
      ...rest,
      title: { en: 'Fixed', ro: 'Noutatea 2' },
    });
    expect(screen.getByLabelText('Title in English')).toHaveValue('Half written');

    fireEvent.click(button('Edit Update 1'));
    fireEvent.click(button('Cancel'));
    expect(screen.getByLabelText('Title in English')).toHaveValue('Half written');
    expect(service.changeUpdate).toHaveBeenCalledTimes(1);
  });

  it('deletes one only after asking, and says when it could not', async () => {
    service.getUpdates.mockResolvedValue([before(1)]);
    render(<UpdateSection />);
    await screen.findByText('15 Dec · On the dashboard');
    vi.mocked(window.confirm).mockReturnValueOnce(false);
    fireEvent.click(button('Delete Update 1'));
    expect(service.deleteUpdate).not.toHaveBeenCalled();

    service.deleteUpdate.mockRejectedValueOnce(new Error('down'));
    fireEvent.click(button('Delete Update 1'));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "It couldn't be deleted. Try again.",
    );

    await waitFor(() => expect(button('Delete Update 1')).toBeEnabled());
    service.getUpdates.mockResolvedValue([]);
    fireEvent.click(button('Delete Update 1'));
    await waitFor(() => expect(screen.queryByText('Update 1')).toBeNull());
    expect(service.deleteUpdate).toHaveBeenCalledWith(1);
  });

  it('lets no row be touched while one is being deleted', async () => {
    service.getUpdates.mockResolvedValue([before(2), before(1)]);
    let finish = () => {};
    service.deleteUpdate.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)));
    render(<UpdateSection />);
    await screen.findByText('Update 1');
    fireEvent.click(button('Delete Update 1'));
    expect(button('Delete Update 1')).toBeDisabled();
    expect(button('Edit Update 1')).toBeDisabled();

    service.getUpdates.mockResolvedValue([before(2)]);
    finish();
    await waitFor(() => expect(screen.queryByText('Update 1')).toBeNull());
    await waitFor(() => expect(button('Edit Update 2')).toBeEnabled());
  });

  it('takes one another admin already deleted off the list, without an error', async () => {
    service.getUpdates.mockResolvedValueOnce([before(1)]);
    service.deleteUpdate.mockRejectedValue(new ApiClientError(404, 'Update not found'));
    render(<UpdateSection />);
    await screen.findByText('Update 1');
    fireEvent.click(button('Delete Update 1'));
    await waitFor(() => expect(screen.queryByText('Update 1')).toBeNull());
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('says when the one being changed was deleted, and keeps what was written', async () => {
    service.getUpdates.mockResolvedValueOnce([before(1)]);
    service.changeUpdate.mockRejectedValue(new ApiClientError(404, 'Update not found'));
    render(<UpdateSection />);
    await screen.findByText('Update 1');
    fireEvent.click(button('Edit Update 1'));
    type('Title in English', 'Fixed');
    fireEvent.click(button('Save'));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "It can't be saved: this update has been deleted in the meantime.",
    );
    expect(await screen.findByText('No update has been written yet.')).toBeInTheDocument();
    expect(screen.getByLabelText('Title in English')).toHaveValue('Fixed');
  });

  it('lists the newest 5 until asked for more, and says when the list fails', async () => {
    service.getUpdates.mockResolvedValue([7, 6, 5, 4, 3, 2].map((id) => before(id)));
    const { unmount } = render(<UpdateSection />);
    expect(await screen.findByText('Update 3')).toBeInTheDocument();
    expect(screen.queryByText('Update 2')).toBeNull();
    fireEvent.click(button('Show more'));
    expect(screen.getByText('Update 2')).toBeInTheDocument();
    unmount();

    service.getUpdates.mockRejectedValue(new Error('down'));
    render(<UpdateSection />);
    expect(
      await screen.findByText("The updates written before couldn't be loaded."),
    ).toBeInTheDocument();
  });
});
