import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { today } from "@/lib/eclipse/dates";
import { useI18n } from "@/lib/eclipse/i18n";
import {
  BODY_MAX,
  MOODS,
  moodLabel,
  TITLE_MAX,
  validateJournalDraft,
  type JournalDraft,
  type JournalErrors,
} from "@/lib/eclipse/journal";
import type { JournalEntry } from "@/lib/eclipse/schema";

import { Chips, Field, FormDialog, TagInput } from "./ui";

export function JournalEntryDialog({
  entry,
  onClose,
  onSave,
}: {
  /** The entry being edited, or null for a new one. */
  entry: JournalEntry | null;
  onClose: () => void;
  onSave: (draft: JournalDraft) => void;
}) {
  const { tr } = useI18n();
  const [draft, setDraft] = useState<JournalDraft>(() => ({
    title: entry?.title ?? "",
    body: entry?.body ?? "",
    date: entry?.date ?? today(),
    mood: entry?.mood ?? "",
    categories: entry?.categories ?? [],
  }));
  const [errors, setErrors] = useState<JournalErrors>({});
  const set = (patch: Partial<JournalDraft>) => setDraft((d) => ({ ...d, ...patch }));

  // Keep a tag saved on an entry selectable even when it is not one of the built-in ones.
  const moodOptions = [
    { value: "", label: tr("بدون", "None") },
    ...MOODS.map((m) => ({ value: m.value as string, label: tr(m.ar, m.en) })),
    ...(draft.mood && !MOODS.some((m) => m.value === draft.mood)
      ? [{ value: draft.mood, label: moodLabel(draft.mood, tr) }]
      : []),
  ];

  const submit = () => {
    const found = validateJournalDraft(draft);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSave({ ...draft, title: draft.title.trim(), body: draft.body.trim() });
  };

  const bodyError =
    errors.body === "required"
      ? tr("اكتب شي بالتدوينة قبل الحفظ.", "Write something before saving.")
      : errors.body === "long"
        ? tr(
            "النص طويل هواي. قسّمه على أكثر من تدوينة.",
            "This text is too long. Split it into more entries.",
          )
        : undefined;

  return (
    <FormDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={entry ? tr("تعديل التدوينة", "Edit entry") : tr("تدوينة جديدة", "New entry")}
      description={tr(
        "تنحفظ على هذا الجهاز فقط وما تنرسل لأي مكان.",
        "Saved on this device only and never sent anywhere.",
      )}
      submitLabel={entry ? tr("حفظ التعديلات", "Save changes") : tr("حفظ التدوينة", "Save entry")}
      onSubmit={submit}
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
        <Field
          label={tr("العنوان (اختياري)", "Title (optional)")}
          htmlFor="journal-title"
          error={
            errors.title
              ? tr(
                  `العنوان لازم يكون ${TITLE_MAX} حرف أو أقل.`,
                  `Keep the title to ${TITLE_MAX} characters or fewer.`,
                )
              : undefined
          }
        >
          <Input
            id="journal-title"
            value={draft.title}
            maxLength={TITLE_MAX + 40}
            onChange={(e) => set({ title: e.target.value })}
            placeholder={tr("مثلاً: يوم هادئ", "e.g. A quiet day")}
            aria-invalid={Boolean(errors.title)}
          />
        </Field>
        <Field
          label={tr("التاريخ", "Date")}
          htmlFor="journal-date"
          error={errors.date ? tr("اختار تاريخ صحيح.", "Pick a valid date.") : undefined}
        >
          <Input
            id="journal-date"
            type="date"
            required
            value={draft.date}
            onChange={(e) => set({ date: e.target.value })}
            aria-invalid={Boolean(errors.date)}
            className="scheme-dark"
          />
        </Field>
      </div>

      <Field label={tr("التدوينة", "Entry")} htmlFor="journal-body" error={bodyError}>
        <Textarea
          id="journal-body"
          rows={7}
          required
          value={draft.body}
          maxLength={BODY_MAX + 2000}
          onChange={(e) => set({ body: e.target.value })}
          placeholder={tr("شنو صار اليوم؟ شنو ببالك؟", "What happened today? What's on your mind?")}
          aria-invalid={Boolean(errors.body)}
          className="min-h-40 leading-relaxed"
        />
      </Field>

      <div className="grid gap-1.5">
        <p className="text-sm font-medium">{tr("وسم الشعور (اختياري)", "Mood tag (optional)")}</p>
        <Chips
          label={tr("وسم الشعور", "Mood tag")}
          options={moodOptions}
          value={draft.mood}
          onChange={(mood) => set({ mood })}
        />
        <p className="text-xs text-muted-foreground">
          {tr(
            "وسم شخصي يساعدك تتذكر اليوم، مو تقييم ولا تشخيص.",
            "A personal label to help you remember the day, not an assessment or diagnosis.",
          )}
        </p>
      </div>

      <Field
        label={tr("التصنيفات (اختياري)", "Categories (optional)")}
        htmlFor="journal-categories"
        hint={tr("اكتب تصنيف واضغط Enter أو فاصلة.", "Type a category and press Enter or a comma.")}
      >
        <TagInput
          id="journal-categories"
          value={draft.categories}
          onChange={(categories) => set({ categories })}
          placeholder={tr("مثلاً: دراسة، أفكار", "e.g. study, ideas")}
        />
      </Field>
    </FormDialog>
  );
}
