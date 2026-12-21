import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/chess")({
  head: () => ({
    meta: [
      { title: "Strategy Room — ECLIPSE" },
      { name: "description", content: "تقدمك بالشطرنج" },
      { property: "og:title", content: "Strategy Room — ECLIPSE" },
      { property: "og:description", content: "تقدمك بالشطرنج" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <SectionPending code="03 // CHESS" title="Strategy Room" ar="تقدمك بالشطرنج" en="Your chess progress" />;
}
