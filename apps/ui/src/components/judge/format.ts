import i18next, { type TFunction } from 'i18next';
import type { InjectValue, StructureFailure, TestCaseResult } from '@cyberstars/shared/tests';

// The most precise text first: a loop of one statement, the function that has
// to recurse, or a rule without a name ("a function of your own", "a module")
// where its kind has such a text, then the kind alone, then a general one for a
// kind without a text yet, so the student never sees a raw key.
export function structureMessage(failure: StructureFailure, t: TFunction): string {
  const { kind, type, name } = failure.rule;
  const base = `tests.structure.${failure.type}`;
  const specific =
    kind === 'loop' && type
      ? `${base}.loop_${type}`
      : kind === 'recursion' && name
        ? `${base}.recursion_named`
        : !name
          ? `${base}.${kind}_any`
          : null;
  const keys = [specific, `${base}.${kind}`, `${base}.other`].filter((k) => k !== null);
  return t(keys, {
    name: failure.rule.name,
    values: failure.rule.values?.join(', '),
    contains: failure.rule.contains,
  });
}

// Booleans render as Python literals, since that's what the student would type.
export function formatValue(value: InjectValue): string {
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (value !== null && typeof value === 'object' && '$list' in value) {
    return `[${value.$list.map(formatValue).join(', ')}]`;
  }
  if (value !== null && typeof value === 'object' && '$dict' in value) {
    const pairs = Object.entries(value.$dict).map(
      ([k, v]) => `${JSON.stringify(k)}: ${formatValue(v)}`,
    );
    return `{${pairs.join(', ')}}`;
  }
  return JSON.stringify(value);
}

// Short runs keep a decimal so 0.4 ms and 0.9 ms don't both read as 1 ms.
// Three significant digits below 100 ms (code alone often runs in well under a
// millisecond: 0.042), whole milliseconds above.
export function formatMs(ms: number, locale: string): string {
  if (ms === 0 || ms >= 100) return Math.round(ms).toLocaleString(locale);
  return ms.toLocaleString(locale, { maximumSignificantDigits: 3 });
}

type Verdict =
  | 'accepted'
  | 'syntaxError'
  | 'wrongAnswer'
  | 'runtimeError'
  | 'timeLimit'
  | 'memoryLimit'
  | 'pageMismatch'
  | 'checksFailed'
  | 'failed';

// What stopped the run, in the order a student has to fix things: code that
// doesn't parse, then the first failing test, then the code checks.
export function verdictOf(run: {
  status: 'passed' | 'failed';
  syntaxError?: string | null;
  structureFailures: StructureFailure[];
  failedCase: TestCaseResult | null;
}): Verdict {
  if (run.status === 'passed') return 'accepted';
  if (run.syntaxError) return 'syntaxError';
  const failed = run.failedCase;
  if (failed) {
    if (failed.error === 'timeout') return 'timeLimit';
    // A web lesson's page, checked in a browser rather than by its output
    if (failed.web) return failed.web.kind === 'memory' ? 'memoryLimit' : 'pageMismatch';
    // An embedded lesson's run, checked on what its pins and rover did
    if (failed.embedded) return 'pageMismatch';
    if (failed.error) return 'runtimeError';
    return 'wrongAnswer';
  }
  if (run.structureFailures.length > 0) return 'checksFailed';
  return 'failed';
}

export function timeAgo(iso: string, t: TFunction): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return t('forum.time.justNow');
  if (mins < 60) return t('forum.time.minAgo', { count: mins });
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return t('forum.time.hourAgo', { count: hrs });
  const days = Math.floor(hrs / 24);
  if (days < 30) return t('forum.time.dayAgo', { count: days });
  return new Date(iso).toLocaleDateString(i18next.language);
}

// "Test 3", or "Test 3 (hidden)" for a case the student can't see in the lesson.
// A web lesson's case says what it looks at: "Test 2: The tab is named Station Log".
export function caseLabel(result: TestCaseResult, t: TFunction): string {
  const note = result.load ? t('tests.loadTest') : result.visible ? null : t('tests.hidden');
  const name = result.name ? `: ${result.name}` : '';
  return `${t('tests.caseN', { n: result.index + 1 })}${name}${note ? ` (${note})` : ''}`;
}
