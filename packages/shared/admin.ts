// Every number on the admin page counts students only: USER accounts that
// aren't our test accounts, never moderators, admins or the founder. The
// users row's Total, its roles and the verified emails are the exception.
export interface AdminUserStats {
  /** All accounts but the moderators: the founder, the admins, the students and our test accounts. */
  total: number;
  /** Accounts per role, USER being the students and BOT our test accounts; they add up to total. */
  byRole: { FOUNDER: number; ADMIN: number; USER: number; BOT: number };
  /** Of the accounts in total, those that confirmed their email. */
  emailVerified: number;
  newLast7Days: number;
  newLast30Days: number;
}

export interface AdminTutorStats {
  promptsLast7Days: number; // messages students sent the tutor: USER accounts only, bots left out
  promptsLast30Days: number;
}

// The tour lesson (TOUR_LESSON) counts nowhere in the progress: every new
// account is held on it.
interface AdminCourseProgress {
  courseKey: string;
  opened: number; // students who opened at least one of its lessons
  learners: number; // of them, those who completed at least one
  completions: number; // lessons of it completed, all students together
}

interface AdminLessonStat {
  courseKey: string;
  lessonSlug: string;
  completions: number;
}

export interface AdminProgressStats {
  totalCompletions: number;
  byCourse: AdminCourseProgress[];
  topLessons: AdminLessonStat[];
}

interface AdminCodeExecStats {
  activeContainers: number;
  maxContainers: number;
  perLanguage: Record<string, number>;
  /** Sandboxes busy right now (editor runs, Run Tests, terminal commands), out of the server's limit. */
  busySlots: number;
  maxBusySlots: number;
}

interface AdminOnline {
  users: number; // students signed in with the app open now
  guests: number; // browsers with the app open and no account
}

export interface AdminStatsDTO {
  tutor: AdminTutorStats;
  users: AdminUserStats;
  progress: AdminProgressStats;
  codeExec: AdminCodeExecStats;
  online: AdminOnline;
  /** ISO time the cached aggregates were computed. */
  generatedAt: string;
}

export interface AnnouncementSentDTO {
  sent: number; // students that got it in their bell
}

export interface AnnouncementDTO {
  id: number;
  text: string;
  authorName: string | null; // null once the author's account is gone
  createdAt: string;
  // Accounts that clicked it in the bell, each once, and accounts that got it.
  // Null on the announcements sent before a click was counted
  opens: { openers: number; recipients: number } | null;
}
