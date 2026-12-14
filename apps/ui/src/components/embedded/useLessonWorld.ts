import { useCallback, useEffect, useState } from 'react';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { fetchLessonWorld } from '../../services/embeddedService';

// The world an embedded lesson's Run plays in, read with the lesson; an empty
// `courseKey` reads nothing (any other kind of lesson). `failed` until a
// `retry` reads it.
export function useLessonWorld(courseKey: string, lessonSlug: string) {
  const key = courseKey ? `${courseKey}/${lessonSlug}` : '';
  const [read, setRead] = useState<{ key: string; world: Scenario | null; failed: boolean }>({
    key: '',
    world: null,
    failed: false,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!key) return;
    let live = true;
    fetchLessonWorld(courseKey, lessonSlug).then(
      (world) => live && setRead({ key, world, failed: false }),
      () => live && setRead({ key, world: null, failed: true }),
    );
    return () => {
      live = false;
    };
  }, [key, courseKey, lessonSlug, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const current = read.key === key ? read : { world: null, failed: false };
  return { world: current.world, failed: current.failed, retry };
}
