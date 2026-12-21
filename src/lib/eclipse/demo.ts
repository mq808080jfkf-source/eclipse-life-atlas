import { shiftDay, today } from "./dates";
import type { EclipseData } from "./schema";

/** A handful of clearly flagged examples shown on first launch. Every item has demo: true. */
export function demoContent(): Omit<EclipseData, "settings" | "solvedPuzzles"> {
  const now = new Date().toISOString();
  const t = today();
  const b = (id: string) => ({ id: `demo-${id}`, createdAt: now, updatedAt: now, demo: true });
  return {
    journal: [
      {
        ...b("j1"),
        title: "أول صفحة",
        body: "هذا مثال على تدوينة. اكتب هنا شنو صار بيومك، شنو تعلمت، أو أي فكرة تريد تحتفظ بيها لنفسك.",
        date: t,
        mood: "calm",
        categories: ["أفكار"],
      },
    ],
    archive: [
      {
        ...b("a1"),
        kind: "quote",
        title: "",
        text: "ما لا يُدرك كلّه لا يُترك جلّه.",
        author: "قول مأثور",
        tags: ["حكمة"],
        favorite: true,
      },
      {
        ...b("a2"),
        kind: "writing",
        title: "مسودة",
        text: "مثال على كتابة شخصية: سطرين أو ثلاثة تحفظهم هنا وترجع تكملهم بعدين.",
        author: "",
        tags: ["مسودات"],
        favorite: false,
      },
    ],
    ratings: [
      { ...b("r1"), date: shiftDay(t, -28), rating: 1180, note: "" },
      { ...b("r2"), date: shiftDay(t, -14), rating: 1215, note: "" },
      { ...b("r3"), date: t, rating: 1240, note: "Rapid" },
    ],
    games: [
      {
        ...b("g1"),
        date: shiftDay(t, -2),
        opponent: "خصم تجريبي",
        color: "white",
        result: "win",
        opening: "Italian Game",
        notes: "مثال: سيطرت على الوسط بدري، بس تأخرت بالتبييت. لازم أنتبه للوقت بالنهايات.",
      },
    ],
    chessGoals: [{ ...b("cg1"), text: "أحل 5 ألغاز تكتيكية كل يوم", done: false }],
    collection: [
      {
        ...b("m1"),
        title: "عنوان تجريبي — أنمي",
        type: "anime",
        status: "watching",
        rating: 8,
        genre: "خيال علمي",
        notes: "مثال: بدّل هذا العنوان بشي تتابعه فعلاً.",
      },
      {
        ...b("m2"),
        title: "عنوان تجريبي — فيلم",
        type: "film",
        status: "planned",
        rating: 0,
        genre: "دراما",
        notes: "",
      },
    ],
    goals: [
      {
        ...b("e1"),
        title: "أخلّص فصل من المادة هذا الأسبوع",
        area: "study",
        note: "مثال على هدف دراسي.",
        targetDate: shiftDay(t, 7),
        tasks: [
          { id: "demo-t1", text: "أقرأ الملخص", done: true, doneAt: shiftDay(t, -1) },
          { id: "demo-t2", text: "أحل تمارين الفصل", done: false, doneAt: "" },
          { id: "demo-t3", text: "أراجع الأخطاء", done: false, doneAt: "" },
        ],
        milestones: [{ id: "demo-ms1", text: "أكمل نص الفصل", done: false }],
      },
    ],
  };
}
