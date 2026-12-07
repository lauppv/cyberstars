import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';

let mockUser: { showEmoji: boolean } | null = null;
const refreshUser = vi.fn();

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: mockUser, refreshUser }),
}));
vi.mock('../services/profileService', () => ({
  saveShowEmoji: vi.fn(),
}));

const profileService = await import('../services/profileService');
const saveShowEmoji = vi.mocked(profileService.saveShowEmoji);
const { useShowEmoji } = await import('./useShowEmoji');

beforeEach(() => {
  vi.clearAllMocks();
  mockUser = { showEmoji: true };
  saveShowEmoji.mockResolvedValue(undefined);
});

describe('useShowEmoji', () => {
  it("follows the account's choice", () => {
    expect(renderHook(() => useShowEmoji()).result.current[0]).toBe(true);
    mockUser = { showEmoji: false };
    expect(renderHook(() => useShowEmoji()).result.current[0]).toBe(false);
  });

  it('switches at once and saves the choice on the account', async () => {
    const { result } = renderHook(() => useShowEmoji());
    act(() => result.current[1](false));
    expect(result.current[0]).toBe(false);
    expect(saveShowEmoji).toHaveBeenCalledWith(false);
    await waitFor(() => expect(refreshUser).toHaveBeenCalled());
  });

  it("goes back to the account's choice when the save fails", async () => {
    saveShowEmoji.mockRejectedValueOnce(new Error('offline'));
    const { result } = renderHook(() => useShowEmoji());
    act(() => result.current[1](false));
    await waitFor(() => expect(result.current[0]).toBe(true));
    expect(refreshUser).not.toHaveBeenCalled();
  });
});
