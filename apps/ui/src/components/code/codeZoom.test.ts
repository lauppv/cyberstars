import { describe, it, expect } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { CODE_FONT_DEFAULT, setCodeFontSize, useCodeFontSize } from './codeZoom';

describe('the editor zoom', () => {
  it('starts at the default, keeps the size in this browser and stays within its bounds', () => {
    const { result } = renderHook(() => useCodeFontSize());
    expect(result.current).toBe(CODE_FONT_DEFAULT);
    act(() => setCodeFontSize(17));
    expect(result.current).toBe(17);
    expect(localStorage.getItem('cyberstars.codeFontSize')).toBe('17');
    act(() => setCodeFontSize(40));
    expect(result.current).toBe(22);
    act(() => setCodeFontSize(2));
    expect(result.current).toBe(11);
  });
});
