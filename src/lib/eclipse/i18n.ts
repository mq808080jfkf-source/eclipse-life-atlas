import { useMemo } from "react";

import { formatDay } from "./dates";
import { useData } from "./store";

export function useI18n() {
  const lang = useData().settings.lang;
  return useMemo(
    () => ({
      lang,
      dir: lang === "ar" ? ("rtl" as const) : ("ltr" as const),
      /** Picks the Arabic or English wording. */
      tr: (ar: string, en: string) => (lang === "ar" ? ar : en),
      fmtDay: (day: string, options?: Intl.DateTimeFormatOptions) => formatDay(day, lang, options),
    }),
    [lang],
  );
}

export type Tr = (ar: string, en: string) => string;
