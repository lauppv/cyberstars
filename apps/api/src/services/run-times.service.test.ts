import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockRepo = { save: vi.fn(), deleteBefore: vi.fn(), totals: vi.fn() };
vi.mock('../repositories/run-times.repository.js', () => mockRepo);
const isPerson = vi.fn();
vi.mock('../repositories/user.repository.js', () => ({
  isPerson: (...a: unknown[]) => isPerson(...a),
}));

const { noteRun, readsInput, report } = await import('./run-times.service.js');

const row = { kind: 'run', language: 'java', waitMs: 4.6, compileMs: 900.2, runMs: null } as const;
const settle = () => new Promise((r) => setImmediate(r));

beforeEach(() => {
  vi.clearAllMocks();
  mockRepo.save.mockResolvedValue(undefined);
  isPerson.mockResolvedValue(true);
});

describe('readsInput', () => {
  it.each([
    'name = input("Name? ")',
    'for line in sys.stdin: pass',
    'Scanner in = new Scanner(System.in);',
    'new BufferedReader(new InputStreamReader(System.in))',
    'scanf("%d", &n);',
    'fgets(name, 20, stdin);',
    'int c = getchar();',
    'while ((n = read(0, buf, sizeof(buf))) > 0)',
    'lines = open(0).read()',
  ])('sees %s', (code) => expect(readsInput(code)).toBe(true));

  it.each([
    'print("input")',
    'int inputs = 3;',
    'sscanf(text, "%d", &n);',
    'while True: pass',
    'read(fd, buf, sizeof(buf));',
    'open("notes.txt")',
  ])('leaves %s', (code) => expect(readsInput(code)).toBe(false));
});

describe('noteRun', () => {
  it("saves a student's run in whole milliseconds, with nothing of whose it was", async () => {
    noteRun({ userId: 7, lesson: { courseKey: 'java', lessonSlug: 'loops' } }, row);
    await settle();
    expect(isPerson).toHaveBeenCalledWith(7);
    expect(mockRepo.save.mock.calls).toEqual([
      [{ kind: 'run', language: 'java', waitMs: 5, compileMs: 900, runMs: null }],
    ]);
  });

  it("saves a guest's without asking for an account", async () => {
    noteRun({ userId: null }, row);
    await settle();
    expect(isPerson).not.toHaveBeenCalled();
    expect(mockRepo.save).toHaveBeenCalledTimes(1);
  });

  it("leaves out an admin's or a test account's, and the tour lesson's", async () => {
    isPerson.mockResolvedValue(false);
    noteRun({ userId: 1 }, row);
    noteRun({ userId: null, lesson: { courseKey: 'python', lessonSlug: 'print' } }, row);
    await settle();
    expect(mockRepo.save).not.toHaveBeenCalled();
  });

  it('only logs a failed save', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockRepo.save.mockRejectedValue(new Error('db down'));
    noteRun({ userId: null }, row);
    await settle();
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });
});

describe('report', () => {
  it('splits Run from Run Tests and gives no time where no run has one', async () => {
    const totals = { waitAvg: 10.4, waitP95: 30, compileAvg: null, compileP95: null };
    mockRepo.totals.mockResolvedValue([
      { kind: 'run', language: null, count: 3, ...totals, runAvg: null, runP95: null },
      { kind: 'tests', language: null, count: 2, ...totals, runAvg: 1500.5, runP95: 2000 },
    ]);
    const now = Date.UTC(2027, 0, 2);
    const wait = { avg: 10, p95: 30 };
    expect(await report(24, now)).toEqual({
      range: 24,
      runs: [{ language: null, count: 3, wait, compile: null, run: null }],
      tests: [{ language: null, count: 2, wait, compile: null, run: { avg: 1501, p95: 2000 } }],
    });
    expect(mockRepo.totals).toHaveBeenCalledWith(new Date(Date.UTC(2027, 0, 1)));
  });
});
