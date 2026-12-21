import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/eclipse/ui";
import { today } from "@/lib/eclipse/dates";
import { useI18n } from "@/lib/eclipse/i18n";
import { useData } from "@/lib/eclipse/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ECLIPSE — Command Center" },
      { name: "description", content: "لوحتك الشخصية: يوميات، أرشيف، شطرنج، قائمة مشاهدة وأهداف." },
      { property: "og:title", content: "ECLIPSE — Command Center" },
      { property: "og:description", content: "لوحتك الشخصية: يوميات، أرشيف، شطرنج، قائمة مشاهدة وأهداف." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { tr, fmtDay } = useI18n();
  const d = useData();
  const cards = [
    { to: "/journal", name: "Inner World", n: d.journal.length, ar: "تدوينة", en: "entries" },
    { to: "/archive", name: "The Archive", n: d.archive.length, ar: "نص محفوظ", en: "saved texts" },
    { to: "/chess", name: "Strategy Room", n: d.games.length, ar: "ملاحظة مباراة", en: "game notes" },
    { to: "/collection", name: "The Collection", n: d.collection.length, ar: "عنوان", en: "titles" },
    { to: "/evolution", name: "Evolution", n: d.goals.length, ar: "هدف", en: "goals" },
  ] as const;
  return (
    <>
      <PageHeader
        code="00 // COMMAND CENTER"
        title={tr(`هلا ${d.settings.nickname || "بيك"}`, `Hello ${d.settings.nickname || "there"}`)}
        subtitle={fmtDay(today(), { weekday: "long", day: "numeric", month: "long" })}
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.to}>
            <Link to={c.to} className="panel block p-4 transition-colors hover:border-primary/40">
              <p className="font-display text-sm">{c.name}</p>
              <p className="mt-2 font-mono text-2xl text-primary">{c.n}</p>
              <p className="text-xs text-muted-foreground">{tr(c.ar, c.en)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
