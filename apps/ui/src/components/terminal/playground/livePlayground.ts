// One playground runs at a time on the page, as on the server (which closes
// an owner's other playground when one starts): starting one stops the one
// that ran before, so its terminal doesn't stay open on a closed sandbox.
// That one's unsaved file changes go with it, so the student is asked first
// (a playground's id is its file panel's name to the leave guard).

import { confirmLeave } from '../files/leaveGuard';

type Stop = () => void;

let running: { id: string; stop: Stop } | null = null;

// Whether it starts: false when the student keeps the running one's changes
export function startOnly(id: string, stop: Stop): boolean {
  if (running && running.id !== id) {
    if (!confirmLeave(running.id)) return false;
    running.stop();
  }
  running = { id, stop };
  return true;
}

export function stopped(id: string): void {
  if (running?.id === id) running = null;
}
