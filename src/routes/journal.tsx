import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { BookHeart, Lock, Plus, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { JournalEntryDialog } from "@/components/eclipse/JournalEntryDialog";
import {
  Chips,
  ConfirmDialog,
  DemoBadge,
  EmptyState,
  Field,
  PageHeader,
  Panel,
  RowActions,
  SearchField,
  Tag,
} from "@/components/eclipse/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/eclipse/i18n";
import {
  countActiveFilters,
  filterJournal,
  isDay,
  journalCategories,
  journalMoods,
  moodLabel,
  type JournalDraft,
  type JournalFilters,
} from "@/lib/eclipse/journal";
import type { JournalEntry } from "@/lib/eclipse/schema";
import { newBase, stamp, update, upsert, useData, without } from "@/lib/eclipse/store";

const searchDefaults = { q: "", mood: "", cat: "", from: "", to: "" };
const searchSchema = z.object({
  q: z.string().default("").catch(""),
  mood: z.string().default("").catch(""),
  cat: z.string().default("").catch(""),
  from: z.string().default("").catch(""),
  to: z.string().default("").catch(""),
});

export const Route = createFileRoute("/journal")({
  validateSearch: searchSchema,
  search: { middlewares: [stripSearchParams(searchDefaults)] },
  head: () => ({
    meta: [
      { title: "Inner World — ECLIPSE" },
      { name: "description", content: "يومياتك الخاصة" },
      { property: "og:title", content: "Inner World — ECLIPSE" },
      { property: "og:description", content: "يومياتك الخاصة" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

type Editor = { entry: JournalEntry | null; key: number };

function Page() {
  const { tr } = useI18n();
  const entries = useData().journal;
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const filters: JournalFilters = {
    q: search.q,
    mood: search.mood,
    category: search.cat,
    from: isDay(search.from) ? search.from : "",
    to: isDay(search.to) ? search.to : "",
  };
  const activeCount = countActiveFilters(filters);
  const anyFilter = activeCount > 0 || filters.q.trim() !== "";

  // The box keeps its own text so typing stays smooth while the address updates.
  const [query, setQuery] = useState(search.q);
  const [filtersOpen, setFiltersOpen] = useState(activeCount > 0);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [deleting, setDeleting] = useState<JournalEntry | null>(null);

  const setSearch = (patch: Partial<typeof searchDefaults>) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });
  const clearFilters = () => {
    setQuery("");
    void navigate({ to: ".", search: searchDefaults, replace: true });
  };

  const { q, mood, category, from, to } = filters;
  const visible = useMemo(
    () => filterJournal(entries, { q, mood, category, from, to }),
    [entries, q, mood, category, from, to],
  );
  const moods = useMemo(() => journalMoods(entries), [entries]);
  const categories = useMemo(() => journalCategories(entries), [entries]);
  // A filter picked from the address stays visible even when no entry uses it any more.
  const moodOptions = [...new Set([...moods, ...(mood ? [mood] : [])])];
  const categoryOptions = [...new Set([...categories, ...(category ? [category] : [])])];

  const openNew = () => setEditor({ entry: null, key: Date.now() });
  const storageFull = () =>
    toast.error(
      tr(
        "ما انحفظ التغيير: مساحة التخزين بالمتصفح ممتلئة.",
        "The change was not saved: this browser's storage is full.",
      ),
    );

  const save = (draft: JournalDraft) => {
    const editing = editor?.entry ?? null;
    const next: JournalEntry = editing
      ? { ...editing, ...draft, updatedAt: stamp(), demo: false }
      : { ...newBase(), ...draft };
    const ok = update((d) => ({ ...d, journal: upsert(d.journal, next) }));
    setEditor(null);
    if (!ok) {
      storageFull();
      return;
    }
    toast.success(
      editing ? tr("انحفظت التعديلات", "Changes saved") : tr("انحفظت التدوينة", "Entry saved"),
    );
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const ok = update((d) => ({ ...d, journal: without(d.journal, deleting.id) }));
    setDeleting(null);
    if (!ok) {
      storageFull();
      return;
    }
    toast.success(tr("انحذفت التدوينة", "Entry deleted"));
  };

  const newButton = (
    <Button size="lg" className="px-4" onClick={openNew}>
      <Plus />
      {tr("تدوينة جديدة", "New entry")}
    </Button>
  );

  return (
    <>
      <PageHeader
        code="01 // JOURNAL"
        title="Inner World"
        subtitle={tr("يومياتك الخاصة", "Your private journal")}
        action={newButton}
      />

      <p className="mb-4 flex items-start gap-2 text-xs text-muted-foreground">
        <Lock className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
        {tr(
          "كل اللي تكتبه يبقى على هذا الجهاز فقط. إذا انمسحت بيانات المتصفح تروح التدوينات، فخذ نسخة احتياطية من الإعدادات.",
          "Everything you write stays on this device only. Clearing browser data removes it, so keep a backup from Settings.",
        )}
      </p>

      {entries.length === 0 ? (
        <EmptyState
          icon={<BookHeart />}
          title={tr("ماكو تدوينات بعد", "No entries yet")}
          hint={tr(
            "اكتب أول صفحة: شنو صار اليوم أو شنو ببالك.",
            "Write your first page: what happened today, or what's on your mind.",
          )}
          action={newButton}
        />
      ) : (
        <>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <SearchField
              value={query}
              onChange={(value) => {
                setQuery(value);
                setSearch({ q: value });
              }}
              label={tr("ابحث بالتدوينات", "Search entries")}
            />
            <Button
              variant="outline"
              className="h-11 bg-card px-3"
              aria-expanded={filtersOpen}
              aria-controls="journal-filters"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal />
              {tr("فلاتر", "Filters")}
              {activeCount ? (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
                  {activeCount}
                </span>
              ) : null}
            </Button>
          </div>

          {filtersOpen ? (
            <Panel className="mt-3 grid gap-4 overflow-hidden">
              <div id="journal-filters" className="grid gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <Field label={tr("من تاريخ", "From")} htmlFor="journal-from">
                    <Input
                      id="journal-from"
                      type="date"
                      value={from}
                      onChange={(e) => setSearch({ from: e.target.value })}
                      className="scheme-dark"
                    />
                  </Field>
                  <Field label={tr("إلى تاريخ", "To")} htmlFor="journal-to">
                    <Input
                      id="journal-to"
                      type="date"
                      value={to}
                      onChange={(e) => setSearch({ to: e.target.value })}
                      className="scheme-dark"
                    />
                  </Field>
                </div>
                {moodOptions.length ? (
                  <div className="grid gap-1.5">
                    <p className="text-sm font-medium">{tr("وسم الشعور", "Mood tag")}</p>
                    <Chips
                      label={tr("فلتر وسم الشعور", "Filter by mood tag")}
                      options={[
                        { value: "", label: tr("الكل", "All") },
                        ...moodOptions.map((m) => ({ value: m, label: moodLabel(m, tr) })),
                      ]}
                      value={mood}
                      onChange={(value) => setSearch({ mood: value })}
                    />
                  </div>
                ) : null}
                {categoryOptions.length ? (
                  <div className="grid gap-1.5">
                    <p className="text-sm font-medium">{tr("التصنيف", "Category")}</p>
                    <Chips
                      label={tr("فلتر التصنيف", "Filter by category")}
                      options={[
                        { value: "", label: tr("الكل", "All") },
                        ...categoryOptions.map((c) => ({ value: c, label: c })),
                      ]}
                      value={category}
                      onChange={(value) => setSearch({ cat: value })}
                    />
                  </div>
                ) : null}
              </div>
            </Panel>
          ) : null}

          <div className="mt-4 mb-2 flex min-h-9 items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {anyFilter
                ? tr(
                    `${visible.length} من ${entries.length} تدوينة`,
                    `${visible.length} of ${entries.length} entries`,
                  )
                : tr(
                    `${entries.length} تدوينة`,
                    entries.length === 1 ? "1 entry" : `${entries.length} entries`,
                  )}
            </p>
            {anyFilter ? (
              <Button variant="ghost" className="shrink-0 px-2 text-primary" onClick={clearFilters}>
                <X />
                {tr("مسح الفلاتر", "Clear filters")}
              </Button>
            ) : null}
          </div>

          {visible.length === 0 ? (
            <EmptyState
              icon={<SearchX />}
              title={tr("ماكو نتائج", "No matching entries")}
              hint={tr(
                "جرّب كلمة ثانية أو غيّر الفلاتر.",
                "Try another word or change the filters.",
              )}
              action={
                <Button variant="outline" size="lg" onClick={clearFilters}>
                  {tr("مسح الفلاتر", "Clear filters")}
                </Button>
              }
            />
          ) : (
            <ul className="grid gap-3">
              {visible.map((entry) => (
                <li key={entry.id}>
                  <EntryCard
                    entry={entry}
                    onEdit={() => setEditor({ entry, key: Date.now() })}
                    onDelete={() => setDeleting(entry)}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {editor ? (
        <JournalEntryDialog
          key={editor.key}
          entry={editor.entry}
          onClose={() => setEditor(null)}
          onSave={save}
        />
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={tr("تحذف هذي التدوينة؟", "Delete this entry?")}
        description={tr(
          "راح تنحذف نهائياً من هذا الجهاز وما تكدر ترجعها.",
          "It will be permanently removed from this device and cannot be restored.",
        )}
        confirmLabel={tr("حذف", "Delete")}
        onConfirm={confirmDelete}
      />
    </>
  );
}

function EntryCard({
  entry,
  onEdit,
  onDelete,
}: {
  entry: JournalEntry;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { tr, fmtDay } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const long = entry.body.length > 280 || entry.body.split("\n").length > 5;
  const name = entry.title || fmtDay(entry.date);

  return (
    <article className="panel p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            <time dateTime={entry.date}>
              {fmtDay(entry.date, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {entry.title ? (
              <h2 className="min-w-0 text-base font-semibold break-words">{entry.title}</h2>
            ) : null}
            {entry.demo ? <DemoBadge /> : null}
          </div>
        </div>
        <RowActions name={name} onEdit={onEdit} onDelete={onDelete} />
      </div>

      <p
        className={
          "mt-2 text-sm leading-7 break-words whitespace-pre-line text-foreground/90" +
          (long && !expanded ? " line-clamp-5" : "")
        }
      >
        {entry.body}
      </p>
      {long ? (
        <Button
          variant="link"
          className="mt-1 h-9 px-0"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? tr("عرض أقل", "Show less") : tr("اقرأ الكل", "Read more")}
        </Button>
      ) : null}

      {entry.mood || entry.categories.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={tr("الوسوم", "Tags")}>
          {entry.mood ? (
            <li>
              <Tag tone="primary">{moodLabel(entry.mood, tr)}</Tag>
            </li>
          ) : null}
          {entry.categories.map((c) => (
            <li key={c}>
              <Tag>{c}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
