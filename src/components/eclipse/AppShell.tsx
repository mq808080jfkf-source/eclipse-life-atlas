import { Link } from "@tanstack/react-router";
import {
  BookHeart,
  Clapperboard,
  Crown,
  LayoutGrid,
  LibraryBig,
  Settings,
  TrendingUp,
} from "lucide-react";
import { useEffect, type ReactNode } from "react";

import { useI18n } from "@/lib/eclipse/i18n";
import { useData, useHydrated } from "@/lib/eclipse/store";

import { Logo, Wordmark } from "./Logo";

const NAV = [
  { to: "/", icon: LayoutGrid, ar: "الرئيسية", en: "Home", brand: "Command Center" },
  { to: "/journal", icon: BookHeart, ar: "يومياتي", en: "Journal", brand: "Inner World" },
  { to: "/archive", icon: LibraryBig, ar: "الأرشيف", en: "Archive", brand: "The Archive" },
  { to: "/chess", icon: Crown, ar: "الشطرنج", en: "Chess", brand: "Strategy Room" },
  { to: "/collection", icon: Clapperboard, ar: "المجموعة", en: "Watch", brand: "The Collection" },
  { to: "/evolution", icon: TrendingUp, ar: "التطور", en: "Goals", brand: "Evolution" },
] as const;

function ApplySettings() {
  const { lang, accent, reduceMotion } = useData().settings;
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.dataset["accent"] = accent;
    root.dataset["motion"] = reduceMotion ? "reduced" : "full";
  }, [lang, accent, reduceMotion]);
  return null;
}

function LoadingState() {
  return (
    <div role="status" aria-label="Loading" className="grid gap-4">
      <div className="h-16 w-2/3 animate-pulse rounded-xl bg-muted" />
      <div className="h-28 animate-pulse rounded-xl bg-muted" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { tr } = useI18n();
  const hydrated = useHydrated();

  return (
    <div className="min-h-dvh">
      <ApplySettings />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {tr("تخطَّ إلى المحتوى", "Skip to content")}
      </a>

      {/* Desktop rail */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 flex-col border-e bg-card/60 p-4 backdrop-blur-xl lg:flex">
        <Link to="/" className="flex items-center gap-3 rounded-lg p-2">
          <Logo />
          <span className="grid">
            <Wordmark />
            <span className="tech-label" dir="ltr">
              Beyond the ordinary.
            </span>
          </span>
        </Link>
        <nav aria-label={tr("الأقسام", "Sections")} className="mt-6 grid gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{
                className: "border-primary/30! bg-primary/10! text-foreground!",
                "aria-current": "page",
              }}
            >
              <item.icon className="size-4 shrink-0 text-primary" />
              <span className="grid min-w-0">
                <span className="font-display truncate">{item.brand}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {tr(item.ar, item.en)}
                </span>
              </span>
            </Link>
          ))}
        </nav>
        <Link
          to="/settings"
          className="mt-auto flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          activeProps={{ className: "border-primary/30! bg-primary/10! text-foreground!" }}
        >
          <Settings className="size-4 text-primary" />
          {tr("الإعدادات", "Settings")}
        </Link>
      </aside>

      <div className="lg:ps-64">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-background/75 px-4 backdrop-blur-xl lg:hidden">
          <Link to="/" className="flex items-center gap-2.5" aria-label="ECLIPSE">
            <Logo className="size-7" />
            <Wordmark className="text-base" />
          </Link>
          <Link
            to="/settings"
            aria-label={tr("الإعدادات", "Settings")}
            className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
            activeProps={{ className: "text-primary!" }}
          >
            <Settings className="size-5" />
          </Link>
        </header>

        <main id="main" className="mx-auto w-full max-w-4xl px-4 pt-5 pb-28 lg:px-8 lg:pt-10 lg:pb-14">
          {hydrated ? children : <LoadingState />}
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav
        aria-label={tr("الأقسام", "Sections")}
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-6">
          {NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="group relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] text-muted-foreground transition-colors"
                activeProps={{ className: "text-primary!", "aria-current": "page" }}
              >
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary opacity-0 transition-opacity group-aria-[current=page]:opacity-100" />
                <item.icon className="size-5" />
                <span className="max-w-full truncate px-0.5">{tr(item.ar, item.en)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
