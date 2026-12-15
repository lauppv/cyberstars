import type { LiveRunner } from './liveRun';
import { BuildErrors, SerialMonitor } from './SerialMonitor';
import { useLive } from './useLiveRun';

// Under an embedded lesson's editor, where a code lesson shows its output:
// the compiler's errors when the sketch didn't build, why a run didn't start,
// and otherwise the serial monitor, which sends the run a line while it goes.
// It reads the run itself, so a frame redraws it and not the page.
export function EmbeddedOutput({ runner }: { runner: LiveRunner }) {
  const status = useLive(runner, (s) => s.status);
  const errors = useLive(runner, (s) => s.errors);
  const message = useLive(runner, (s) => s.message);
  const serial = useLive(runner, (s) => s.serial);
  const cut = useLive(runner, (s) => s.serialCut);
  if (status === 'failed') return <BuildErrors errors={errors} />;
  if (status === 'error') {
    return (
      <p role="alert" className="m-0 text-[13px] font-semibold text-[var(--error)]">
        {message}
      </p>
    );
  }
  return (
    <SerialMonitor
      text={serial}
      cut={cut}
      onSend={status === 'running' ? (line) => runner.send(line) : undefined}
    />
  );
}
