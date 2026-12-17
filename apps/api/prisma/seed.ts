import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { courses, lessons } from '@cyberstars/content/curriculum';
import { ENV_FILE } from '../src/config/paths.js';

// The client only looks for a .env next to the API, and ours sits at the repo root
dotenv.config({ path: ENV_FILE });

const prisma = new PrismaClient();

async function main() {
  for (const course of courses) {
    const { key: _key, ...courseFields } = course;
    await prisma.curriculum.upsert({
      where: { key: course.key },
      create: course,
      update: courseFields,
    });
  }

  for (const lesson of lessons) {
    const { courseKey: _courseKey, slug: _slug, ...lessonFields } = lesson;
    await prisma.lesson.upsert({
      where: { courseKey_slug: { courseKey: lesson.courseKey, slug: lesson.slug } },
      create: lesson,
      update: lessonFields,
    });
  }

  await prisma.lesson.deleteMany({ where: { courseKey: 'algo' } });
  await prisma.curriculum.deleteMany({ where: { key: 'algo' } });

  console.log(`Seeded ${courses.length} courses and ${lessons.length} lessons.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
