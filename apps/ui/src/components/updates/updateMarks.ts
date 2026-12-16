import {
  BookOpen,
  CircleUserRound,
  FolderCode,
  Globe,
  MessageCircle,
  Newspaper,
  Orbit,
  Palette,
  Puzzle,
  Search,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { UpdateIcon } from '@cyberstars/shared/updates';
import { TutorFace } from '../tutor/TutorFace';

// The drawing behind each mark an update can have
export const UPDATE_MARKS: Record<UpdateIcon, LucideIcon> = {
  star: Sparkles,
  course: BookOpen,
  challenge: Puzzle,
  project: FolderCode,
  terminal: Terminal,
  web: Globe,
  planet: Orbit,
  story: Newspaper,
  tutor: TutorFace,
  message: MessageCircle,
  search: Search,
  look: Palette,
  trophy: Trophy,
  account: CircleUserRound,
  fix: Wrench,
};
