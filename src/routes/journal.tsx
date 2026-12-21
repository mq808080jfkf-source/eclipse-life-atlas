import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/journal")({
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

function Page() {
  return <SectionPending code="01 // JOURNAL" title="Inner World" ar="يومياتك الخاصة" en="Your private journal" />;
}
