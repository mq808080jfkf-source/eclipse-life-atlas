import { Hourglass } from "lucide-react";

import { useI18n } from "@/lib/eclipse/i18n";

import { EmptyState, PageHeader } from "./ui";

export function SectionPending({ code, title, ar, en }: { code: string; title: string; ar: string; en: string }) {
  const { tr } = useI18n();
  return (
    <>
      <PageHeader code={code} title={title} subtitle={tr(ar, en)} />
      <EmptyState
        icon={<Hourglass />}
        title={tr("هذا القسم بعده ما مكتمل", "This section is not built yet")}
        hint={tr("راح ينضاف بالخطوة الجاية.", "It will be added in the next step.")}
      />
    </>
  );
}
