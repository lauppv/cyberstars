import { describe, it, expect, vi } from 'vitest';
import type { Request, Response } from 'express';

const mockBuildSketch = vi.fn();
vi.mock('../services/embedded-build.js', () => ({
  buildSketch: (...a: unknown[]) => mockBuildSketch(...a),
}));
const mockNoteRun = vi.fn();
vi.mock('../services/run-times.service.js', () => ({
  noteRun: (...a: unknown[]) => mockNoteRun(...a),
}));
vi.mock('./tests.controller.js', () => ({ resolveOwnerKey: () => 'user:7' }));
vi.mock('./terminal.controller.js', () => ({ guestIpOf: () => undefined }));

const { build } = await import('./embedded.controller.js');

describe('build', () => {
  it('answers the build and notes its compile, with no run time', async () => {
    mockBuildSketch.mockImplementation(async (...args: unknown[]) => {
      (args.at(-1) as (times: object) => void)({ waitMs: 3, compileMs: 70 });
      return { hex: ':00' };
    });
    const req = {
      user: { id: 7 },
      cookies: {},
      get: () => undefined,
      body: { code: 'void setup() {}' },
    } as unknown as Request;
    const res = { json: vi.fn() } as unknown as Response;
    await build(req, res, vi.fn());
    expect(res.json).toHaveBeenCalledWith({ hex: ':00' });
    expect(mockNoteRun).toHaveBeenCalledWith(
      { userId: 7 },
      { kind: 'run', language: 'embedded', waitMs: 3, compileMs: 70, runMs: null },
    );
  });
});
