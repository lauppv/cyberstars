import { prisma } from '../config/db.js';

export type RunKind = 'run' | 'tests';

export interface CodeRunRow {
  kind: RunKind;
  language: string;
  waitMs: number;
  compileMs: number | null;
  runMs: number | null;
}

export async function save(row: CodeRunRow): Promise<void> {
  await prisma.codeRun.create({ data: row });
}

export function deleteBefore(before: Date) {
  return prisma.codeRun.deleteMany({ where: { createdAt: { lt: before } } });
}

interface TotalsRow {
  kind: RunKind;
  language: string | null;
  count: number;
  waitAvg: number;
  waitP95: number;
  compileAvg: number | null;
  compileP95: number | null;
  runAvg: number | null;
  runP95: number | null;
}

// The runs since `from` of each kind, all languages together (language null)
// and then each, the most used first. A null time counts in neither its
// average nor its 95%.
export function totals(from: Date): Promise<TotalsRow[]> {
  return prisma.$queryRaw<TotalsRow[]>`
    SELECT kind, language, count(*)::int AS count,
           avg(wait_ms)::float AS "waitAvg",
           percentile_cont(0.95) WITHIN GROUP (ORDER BY wait_ms) AS "waitP95",
           avg(compile_ms)::float AS "compileAvg",
           percentile_cont(0.95) WITHIN GROUP (ORDER BY compile_ms) AS "compileP95",
           avg(run_ms)::float AS "runAvg",
           percentile_cont(0.95) WITHIN GROUP (ORDER BY run_ms) AS "runP95"
    FROM code_runs
    WHERE created_at >= ${from}
    GROUP BY GROUPING SETS ((kind), (kind, language))
    ORDER BY grouping(language) DESC, count(*) DESC, language
  `;
}
