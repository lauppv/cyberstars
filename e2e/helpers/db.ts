import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Lets an account skip the first-lesson tour and the question of what it
// wants to learn after it, which would otherwise hold it there, and confirms
// its email, so the banner that asks for it doesn't cover the page's top.
export async function markOnboarded(email: string) {
  const now = new Date();
  await prisma.user.update({
    where: { email },
    data: { onboardedAt: now, interests: ['python'], interestsAt: now, emailConfirmedAt: now },
  });
}

// Marks a course's first lessons completed for an account and returns their
// slugs, in the course's order.
export async function completeLessons(email: string, courseKey: string, count: number) {
  const user = await prisma.user.findUniqueOrThrow({ where: { email } });
  const lessons = await prisma.lesson.findMany({
    where: { courseKey },
    orderBy: { sortOrder: 'asc' },
    take: count,
  });
  const now = new Date();
  await prisma.userLessonProgress.createMany({
    data: lessons.map((l) => ({
      userId: user.id,
      courseKey,
      lessonSlug: l.slug,
      completed: true,
      completedAt: now,
    })),
  });
  return lessons.map((l) => l.slug);
}

// Gives an account planets of Laniakea conquered two days ago, so their first
// recap is open.
export async function conquerPlanets(email: string, slugs: string[]) {
  const user = await prisma.user.findUniqueOrThrow({ where: { email } });
  const passedAt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
  await prisma.laniakeaPlanet.createMany({
    data: slugs.map((lessonSlug) => ({
      userId: user.id,
      courseKey: 'python',
      lessonSlug,
      level: 1,
      passedAt,
    })),
  });
}

// The ids go on from test to test (no RESTART IDENTITY): the server counts a
// user's runs a minute and keeps their sandboxes by id, so a test whose account
// had the last one's id would start with that one's runs already counted
export async function resetDB() {
  await prisma.$executeRawUnsafe(`
    TRUNCATE
      "support_messages", "support_tickets",
      "user_saved_code", "user_lesson_progress", "users"
    CASCADE
  `);
  await prisma.user.create({
    data: { name: 'Sentinel', email: 'sentinel@test.local', password: 'x', role: 'ADMIN' },
  });
}

// A lesson the curriculum doesn't have yet, so the server takes its
// completion and saved code, as for a course still being written
export async function addLesson(courseKey: string, slug: string, title: string) {
  await prisma.lesson.upsert({
    where: { courseKey_slug: { courseKey, slug } },
    create: { courseKey, slug, title, sortOrder: 1 },
    update: {},
  });
}

export async function removeLesson(courseKey: string, slug: string) {
  await prisma.lesson.deleteMany({ where: { courseKey, slug } });
}
