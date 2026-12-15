"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Download, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  RESUME_DATA,
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
} from "@/data/resume";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Credentials" },
] as const;

const emptySubscribe = () => () => {};

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeSection, setActiveSection] = React.useState<string>("overview");
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 print:hidden",
        scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-semibold tracking-tight text-emerald-700 transition-transform duration-300 group-hover:scale-105 dark:text-emerald-400">
            {RESUME_DATA.personal.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline-block">
            {RESUME_DATA.personal.name}
          </span>
        </a>

        <nav
          aria-label="Resume sections"
          className="hidden items-center gap-1 rounded-full border border-border/70 bg-muted/50 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "relative rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-background shadow-xs ring-1 ring-border/70"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_PDF_FILENAME}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1.5 rounded-full px-3 text-xs"
                  )}
                />
              }
            >
              <Download className="size-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </TooltipTrigger>
            <TooltipContent>Download resume as PDF</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Toggle color theme"
                  onClick={() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  }
                  className="rounded-full"
                />
              }
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="size-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
                ) : (
                  <Moon className="size-4 text-slate-700 transition-transform duration-300 hover:-rotate-12" />
                )
              ) : (
                <span className="size-4" />
              )}
            </TooltipTrigger>
            <TooltipContent>
              {mounted && resolvedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
