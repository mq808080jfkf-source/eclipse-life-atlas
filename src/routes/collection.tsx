import { createFileRoute } from "@tanstack/react-router";

import { SectionPending } from "@/components/eclipse/SectionPending";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "The Collection — ECLIPSE" },
      { name: "description", content: "أنمي، أفلام ومسلسلات" },
      { property: "og:title", content: "The Collection — ECLIPSE" },
      { property: "og:description", content: "أنمي، أفلام ومسلسلات" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <SectionPending code="04 // WATCHLIST" title="The Collection" ar="أنمي، أفلام ومسلسلات" en="Anime, films and series" />;
}
