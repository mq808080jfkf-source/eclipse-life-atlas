import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "The Archive — ECLIPSE" },
      { name: "description", content: "اقتباسات، قصائد وكتاباتك" },
      { property: "og:title", content: "The Archive — ECLIPSE" },
      { property: "og:description", content: "اقتباسات، قصائد وكتاباتك" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <SectionPending code="02 // ARCHIVE" title="The Archive" ar="اقتباسات، قصائد وكتاباتك" en="Quotes, poems and your writing" />;
}
