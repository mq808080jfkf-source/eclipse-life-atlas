import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/evolution")({
  head: () => ({
    meta: [
      { title: "Evolution — ECLIPSE" },
      { name: "description", content: "أهدافك الدراسية والشخصية" },
      { property: "og:title", content: "Evolution — ECLIPSE" },
      { property: "og:description", content: "أهدافك الدراسية والشخصية" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <SectionPending code="05 // GOALS" title="Evolution" ar="أهدافك الدراسية والشخصية" en="Study and personal goals" />;
}
