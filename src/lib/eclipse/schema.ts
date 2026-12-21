import { z } from "zod";

const base = {
  id: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
  demo: z.boolean(),
};
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const journalSchema = z.object({
  ...base,
  title: z.string(),
  body: z.string(),
  date: day,
  mood: z.string(),
  categories: z.array(z.string()),
});

export const archiveSchema = z.object({
  ...base,
  kind: z.enum(["quote", "poem", "writing"]),
  title: z.string(),
  text: z.string(),
  author: z.string(),
  tags: z.array(z.string()),
  favorite: z.boolean(),
});

export const ratingSchema = z.object({
  ...base,
  date: day,
  rating: z.number().int().min(0).max(4000),
  note: z.string(),
});

export const gameSchema = z.object({
  ...base,
  date: day,
  opponent: z.string(),
  color: z.enum(["white", "black"]),
  result: z.enum(["win", "loss", "draw"]),
  opening: z.string(),
  notes: z.string(),
});

export const chessGoalSchema = z.object({ ...base, text: z.string(), done: z.boolean() });

export const mediaSchema = z.object({
  ...base,
  title: z.string(),
  type: z.enum(["anime", "film", "series"]),
  status: z.enum(["planned", "watching", "completed", "paused"]),
  rating: z.number().int().min(0).max(10),
  genre: z.string(),
  notes: z.string(),
});

export const goalSchema = z.object({
  ...base,
  title: z.string(),
  area: z.enum(["study", "personal"]),
  note: z.string(),
  targetDate: z.union([day, z.literal("")]),
  tasks: z.array(
    z.object({ id: z.string(), text: z.string(), done: z.boolean(), doneAt: z.string() }),
  ),
  milestones: z.array(z.object({ id: z.string(), text: z.string(), done: z.boolean() })),
});

export const settingsSchema = z.object({
  nickname: z.string().max(40),
  lang: z.enum(["ar", "en"]),
  accent: z.enum(["blue", "violet", "cyan"]),
  reduceMotion: z.boolean(),
});

export const dataSchema = z.object({
  settings: settingsSchema,
  journal: z.array(journalSchema),
  archive: z.array(archiveSchema),
  ratings: z.array(ratingSchema),
  games: z.array(gameSchema),
  chessGoals: z.array(chessGoalSchema),
  collection: z.array(mediaSchema),
  goals: z.array(goalSchema),
  solvedPuzzles: z.array(z.string()),
});

export const backupSchema = z.object({
  app: z.literal("eclipse"),
  version: z.literal(1),
  exportedAt: z.string(),
  data: dataSchema,
});

export type JournalEntry = z.infer<typeof journalSchema>;
export type ArchiveItem = z.infer<typeof archiveSchema>;
export type RatingPoint = z.infer<typeof ratingSchema>;
export type GameNote = z.infer<typeof gameSchema>;
export type ChessGoal = z.infer<typeof chessGoalSchema>;
export type MediaItem = z.infer<typeof mediaSchema>;
export type Goal = z.infer<typeof goalSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type EclipseData = z.infer<typeof dataSchema>;
export type Lang = Settings["lang"];
export type Accent = Settings["accent"];

export const EMPTY_DATA: EclipseData = {
  settings: { nickname: "", lang: "ar", accent: "blue", reduceMotion: false },
  journal: [],
  archive: [],
  ratings: [],
  games: [],
  chessGoals: [],
  collection: [],
  goals: [],
  solvedPuzzles: [],
};
