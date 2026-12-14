// One playground runs at a time on the page, as on the server (which closes
// an owner's other playground when one starts): starting one stops the one
// that ran before, so its terminal doesn't stay open on a closed sandbox.

type Stop = () => void;

let running: { id: string; stop: Stop } | null = null;

export function startOnly(id: string, stop: Stop): void {
  if (running && running.id !== id) running.stop();
  running = { id, stop };
}

export function stopped(id: string): void {
  if (running?.id === id) running = null;
}
