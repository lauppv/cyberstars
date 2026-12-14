// What POST /api/embedded/build answers (#750): the sketch's Intel hex for
// the chip, or the compiler's errors, both a 200.

export interface BuildError {
  // Where in the student's own text, when the compiler said
  line?: number;
  column?: number;
  message: string;
}

export type BuildResult = { hex: string } | { errors: BuildError[] };
