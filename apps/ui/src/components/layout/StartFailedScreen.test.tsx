import { describe, it, expect, vi, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { StartFailedScreen } from './StartFailedScreen';

afterEach(() => vi.unstubAllGlobals());

describe('StartFailedScreen', () => {
  it('says what happened in both languages and reloads when asked', () => {
    const reload = vi.fn();
    vi.stubGlobal('location', { ...window.location, reload });
    render(<StartFailedScreen />);
    const notice = screen.getByRole('alertdialog', { name: "The page couldn't be loaded" });
    expect(notice).toHaveTextContent('Pagina nu s-a putut încărca');
    fireEvent.click(screen.getByRole('button', { name: /Reload/ }));
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
