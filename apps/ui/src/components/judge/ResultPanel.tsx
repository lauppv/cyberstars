import type { ReactNode } from 'react';
import type { RunTestsResponse } from '@cyberstars/shared/tests';
import { Verdict } from './Verdict';
import { FailedCase } from './FailedCase';
import { PassedCases } from './PassedCases';
import { Runtime } from './Runtime';

// The latest Run Tests verdict, shown in the lesson panel's Result tab. The
// judge stops at the first failing test, so that test is the one to show.
// `showRuntime`: only algorithm lessons are about speed; a course lesson only
// has to work, so it gets no timings. `next` leads on to the next lesson, shown
// under a pass only: a student who just passed most likely wants to move on.
// `embedded`: an Embedded Programming lesson's verdict (see FailedCase).
export function ResultPanel({
  results,
  showRuntime,
  next,
  embedded,
}: {
  results: RunTestsResponse;
  showRuntime: boolean;
  next?: ReactNode;
  embedded?: boolean;
}) {
  const failedCase = results.cases.find((c) => !c.passed) ?? null;

  return (
    <div className="px-6 py-6 flex flex-col gap-7">
      <Verdict
        status={results.status}
        syntaxError={results.syntaxError}
        structureFailures={results.structureFailures}
        failedCase={failedCase}
        passedCount={results.passedCount}
        total={results.total}
      />
      {results.status === 'passed' && next}
      {failedCase && (
        <FailedCase result={failedCase} comparator={results.comparator} embedded={embedded} />
      )}
      <PassedCases cases={results.cases} />
      {showRuntime && <Runtime runtimeMs={results.runtimeMs} referenceMs={results.referenceMs} />}
    </div>
  );
}
