import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — ECLIPSE" },
      { name: "description", content: "الإعدادات والنسخ الاحتياطي" },
      { property: "og:title", content: "Settings — ECLIPSE" },
      { property: "og:description", content: "الإعدادات والنسخ الاحتياطي" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <SectionPending code="06 // SETTINGS" title="Settings" ar="الإعدادات والنسخ الاحتياطي" en="Settings and backup" />;
}
