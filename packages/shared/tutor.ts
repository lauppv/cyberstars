// Tutor chat contract shared by client and server.
import type { CodeLanguage } from './constants.js';

// The same cap as a direct message, checked before any model call.
export const TUTOR_MESSAGE_MAX_LENGTH = 2000;

// How an answer ended: in full, cut by the length limit, or blocked by the
// model's safety rules.
export type TutorFinish = 'complete' | 'cut' | 'blocked';

// What the tutor is looking up before its first words: searching the lessons,
// reading one or a project (by its title), going through the app's pages or
// through the projects.
export type TutorLookup = 'search' | 'read' | 'pages' | 'projects';

// The answer streams as server-sent events, each `data:` line one of these:
// a `status` for each lookup before the first words, the next words, then
// `done`, or `error` when it broke off. A `restart` voids every word so far: a
// stray word in another script made the tutor start the answer again. A
// failure before any event is a plain error response instead; an `error` with
// no words before it saved nothing. `done` and `error` name the conversation
// the exchange was saved to, so a new one learns its id; they leave it out
// when the save failed.
export type TutorStreamEvent =
  | { type: 'status'; lookup: TutorLookup; title?: string }
  | { type: 'restart' }
  | { type: 'text'; text: string }
  | { type: 'done'; finish: TutorFinish; conversationId?: number }
  | { type: 'error'; message: string; conversationId?: number };

// How a saved answer ended: as its stream said, or `interrupted` when an error
// or the student leaving broke it off after some words.
export type TutorAnswerEnd = TutorFinish | 'interrupted';

// The lesson or algorithm challenge a conversation is about. A conversation
// without one is a general one.
export interface TutorLessonRef {
  courseKey: string;
  lessonSlug: string;
}

// The end of the last Run's output that goes with a lesson message.
export const TUTOR_RUN_OUTPUT_MAX_LENGTH = 4000;

// A check of the last Run Tests on a Linux lesson, as the student reads it.
export interface TutorTerminalCheck {
  passed: boolean;
  text: string;
}

// What the last Run of an Embedded Programming lesson did. The simulation runs
// in the student's browser, so the page says it, as it says the run's output.
export interface TutorEmbeddedRun {
  // `failed`: it didn't compile; `error`: it couldn't be built or read. The
  // run output says why.
  status: 'building' | 'running' | 'paused' | 'done' | 'stopped' | 'failed' | 'error';
  // The code in the editor is no longer the code that ran.
  changed: boolean;
  // How the run stands at its last frame; left out before the first one.
  at?: {
    // Simulated seconds it has reached.
    seconds: number;
    // Metres, and degrees as the simulation counts them: 0 faces +z, 90 faces
    // +x, and a full turn to the right adds 360. `left` and `right` are each
    // side's speed in metres a second, negative backwards.
    rover: {
      x: number;
      z: number;
      heading: number;
      left: number;
      right: number;
      crashed: boolean;
      tipped: boolean;
      // Its bumper is pressed against a rock.
      bumping: boolean;
    };
    // The battery's charge, 0 to 1, in a lesson where it runs down.
    battery?: number;
  };
}

// The student's work on the lesson as it is when they send a message. The
// verdict is only named: the server reads the stored attempt itself.
export interface TutorLessonWork {
  code: string;
  // The end of the output of their last Run, empty when they haven't run it.
  // On a Linux lesson, which has no code, the end of the terminal session: the
  // commands they typed and what each printed.
  runOutput: string;
  // The judge attempt whose verdict is on screen, if any.
  submissionId?: number;
  // On a Linux lesson: the checks of the last Run Tests on screen, if any.
  checks?: TutorTerminalCheck[];
  // On a terminal lesson: its session. The server reads from it what the
  // tutor gets besides: a Git lesson's repository, the file panel's file.
  sessionId?: string;
  // On a lesson with the file panel: the file open in it, and whether the
  // editor holds changes not saved yet. The server reads the file itself.
  openFile?: { path: string; unsaved: boolean };
  // On an Embedded Programming lesson: the last Run, if there was one.
  run?: TutorEmbeddedRun;
  // On a course taught in Python, Java and C: the language on screen.
  language?: CodeLanguage;
}

export interface TutorMessage {
  id: number;
  role: 'student' | 'tutor';
  text: string;
  // How an answer ended; null on the student's own messages.
  finish: TutorAnswerEnd | null;
  createdAt: string;
}

// A conversation as the history lists it, the newest first.
export interface TutorConversationSummary {
  id: number;
  // The start of its first question.
  title: string;
  // What it is about; null for a general conversation.
  lesson: TutorLessonRef | null;
  // When its last exchange was saved.
  updatedAt: string;
}

// One page of a conversation, newest first; `hasMore` when older messages remain.
export interface TutorConversationPage {
  messages: TutorMessage[];
  hasMore: boolean;
}
