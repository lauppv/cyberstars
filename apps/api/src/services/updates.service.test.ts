import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { UpdateInput } from '@cyberstars/shared/updates';

const mockRepo = {
  listBetween: vi.fn(),
  listLatest: vi.fn(),
  create: vi.fn(),
  change: vi.fn(),
  remove: vi.fn(),
};
vi.mock('../repositories/updates.repository.js', () => mockRepo);

const service = await import('./updates.service.js');

const date = (day: string) => new Date(`${day}T00:00:00Z`);

const input: UpdateInput = {
  day: '2026-12-16',
  icon: 'terminal',
  color: '#FCC624',
  title: { en: 'More Linux', ro: 'Mai mult Linux' },
  text: { en: 'Now 87 lessons.', ro: 'Acum 87 de lecții.' },
};
const stored = {
  day: date('2026-12-16'),
  icon: 'terminal',
  color: '#FCC624',
  titleEn: 'More Linux',
  titleRo: 'Mai mult Linux',
  textEn: 'Now 87 lessons.',
  textRo: 'Acum 87 de lecții.',
};
const row = (id: number, day: string) => ({
  ...stored,
  id,
  day: date(day),
  createdAt: new Date(),
});

beforeEach(() => vi.clearAllMocks());

describe('listLive', () => {
  it('asks for today and the 13 days before, and gives each one in both languages', async () => {
    mockRepo.listBetween.mockResolvedValue([row(3, '2026-12-16')]);
    const list = await service.listLive(new Date('2026-12-16T10:00:00Z'));
    expect(mockRepo.listBetween).toHaveBeenCalledWith(date('2026-12-03'), date('2026-12-16'));
    expect(list).toEqual([{ id: 3, ...input }]);
  });

  it('turns the day at midnight in Romania, not in UTC', async () => {
    mockRepo.listBetween.mockResolvedValue([]);
    await service.listLive(new Date('2026-12-16T21:59:00Z'));
    expect(mockRepo.listBetween).toHaveBeenLastCalledWith(date('2026-12-03'), date('2026-12-16'));
    await service.listLive(new Date('2026-12-16T22:00:00Z'));
    expect(mockRepo.listBetween).toHaveBeenLastCalledWith(date('2026-12-04'), date('2026-12-17'));
  });
});

describe('listForAdmin', () => {
  it('says which are still to come, showing now and past their days', async () => {
    mockRepo.listLatest.mockResolvedValue([
      row(4, '2026-12-17'),
      row(3, '2026-12-16'),
      row(2, '2026-12-03'),
      row(1, '2026-12-02'),
    ]);
    const list = await service.listForAdmin(new Date('2026-12-16T10:00:00Z'));
    expect(mockRepo.listLatest).toHaveBeenCalledWith(50);
    expect(list.map((u) => [u.id, u.status])).toEqual([
      [4, 'scheduled'],
      [3, 'live'],
      [2, 'live'],
      [1, 'over'],
    ]);
  });
});

describe('writing', () => {
  it('stores a new one', async () => {
    await service.create(input);
    expect(mockRepo.create).toHaveBeenCalledWith(stored);
  });

  it('changes and deletes one, with a 404 when it is gone', async () => {
    mockRepo.change.mockResolvedValue(true);
    mockRepo.remove.mockResolvedValue(true);
    await service.change(3, input);
    expect(mockRepo.change).toHaveBeenCalledWith(3, stored);
    await service.remove(3);
    expect(mockRepo.remove).toHaveBeenCalledWith(3);

    mockRepo.change.mockResolvedValue(false);
    mockRepo.remove.mockResolvedValue(false);
    const gone = { statusCode: 404, message: 'Update not found' };
    await expect(service.change(3, input)).rejects.toMatchObject(gone);
    await expect(service.remove(3)).rejects.toMatchObject(gone);
  });
});
