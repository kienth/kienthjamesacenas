"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  Gauge,
  GraduationCap,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Palette,
  Phone,
  RefreshCw,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  EASE_SMOOTH,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-primitives";
import {
  RESUME_DATA,
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
  type CoreSkill,
  type ExperienceItem,
} from "@/data/resume";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const CORE_SKILL_ICONS: Record<CoreSkill["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  refresh: RefreshCw,
  cloud: Cloud,
  palette: Palette,
  users: Users,
  handshake: Handshake,
  gauge: Gauge,
};

type ExperienceFilter = "all" | "fulltime" | "freelance";

const FILTER_OPTIONS: { value: ExperienceFilter; label: string }[] = [
  { value: "all", label: "All Roles" },
  { value: "fulltime", label: "Full-Time & Gov" },
  { value: "freelance", label: "Freelance & Project" },
];

const HIGHLIGHT_REGEX =
  /(\b\d[\d,]*\+\s*(?:employees|concurrent graduating students)?|\b\d+%|\bzero downtime\b|\bNext\.js\b|\bReact Native\b|\bHRPEARS Mobile\b|\bGenesis\b)/gi;

function HighlightedText({ text }: { text: string }) {
  const parts = text.split(HIGHLIGHT_REGEX);
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <span
            key={idx}
            className="font-medium text-foreground underline decoration-emerald-500/40 decoration-2 underline-offset-2"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${label}`}
            className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground print:hidden"
          />
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <Check className="size-3.5 text-emerald-500" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <Copy className="size-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied!" : `Copy ${label}`}</TooltipContent>
    </Tooltip>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
        <span className="h-px w-5 bg-emerald-500/70" />
        {eyebrow}
      </div>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.25), ease: EASE_SMOOTH }}
      className="group relative pl-7 sm:pl-9 print:break-inside-avoid print:pl-0"
    >
      {/* Timeline rail & node */}
      <span
        aria-hidden="true"
        className="absolute top-2 left-[5px] bottom-[-2rem] w-px bg-border group-last:bottom-0 print:hidden"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-2 left-0 flex size-[11px] items-center justify-center rounded-full border-2 bg-background transition-all duration-300 group-hover:scale-125 print:hidden",
          item.isCurrent
            ? "border-emerald-500 ring-4 ring-emerald-500/15"
            : "border-muted-foreground/45 group-hover:border-emerald-500"
        )}
      >
        {item.isCurrent && (
          <span className="size-1.5 rounded-full bg-emerald-500" />
        )}
      </span>

      <Card className="border-border/70 bg-card/80 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:shadow-md dark:bg-card/60 print:border-border print:shadow-none">
        <CardHeader className="gap-3 pb-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base font-semibold tracking-tight sm:text-lg">
                  {item.role}
                </CardTitle>
                <Badge
                  variant={item.isCurrent ? "default" : "secondary"}
                  className={cn(
                    "rounded-full text-[11px] font-medium",
                    item.isCurrent &&
                      "bg-emerald-600 text-white hover:bg-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/30"
                  )}
                >
                  {item.type}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                  <Building2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  {item.company}
                </span>
                <span className="inline-flex items-center gap-1 text-xs">
                  <MapPin className="size-3" />
                  {item.location}
                </span>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground">
              <Calendar className="size-3" />
              {item.period}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {item.highlights.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500/75"
                />
                <span>
                  <HighlightedText text={bullet} />
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-md border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground transition-colors group-hover:border-emerald-500/25 group-hover:text-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.article>
  );
}

export function ResumePage() {
  const [filter, setFilter] = React.useState<ExperienceFilter>("all");
  const {
    personal,
    metrics,
    coreSkills,
    experience,
    technicalSkills,
    education,
    awards,
    certifications,
  } = RESUME_DATA;

  const filteredExperience = React.useMemo(() => {
    if (filter === "all") return experience;
    return experience.filter((item) => item.category === filter);
  }, [experience, filter]);

  return (
    <div className="relative flex-1 overflow-x-clip">
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
      >
        <div className="bg-resume-grid absolute inset-0 opacity-[0.45] dark:opacity-[0.22]" />
        <div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[120px] dark:bg-emerald-500/10" />
        <div className="absolute top-[45%] -right-40 h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/8" />
      </div>

      <main className="mx-auto max-w-5xl space-y-20 px-4 pt-10 pb-24 sm:px-6 sm:pt-16 lg:px-8 print:max-w-none print:space-y-8 print:px-0 print:py-0">
        {/* HERO / OVERVIEW */}
        <section id="overview" className="scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_290px] lg:items-start">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to Senior &amp; Lead Opportunities
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  {personal.location}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
                className="space-y-3"
              >
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                  {personal.name}
                </h1>
                <p className="text-lg font-medium text-emerald-700 sm:text-xl dark:text-emerald-400">
                  {personal.title}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_SMOOTH }}
                className="max-w-2xl text-base leading-relaxed text-muted-foreground"
              >
                {personal.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: EASE_SMOOTH }}
                className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden"
              >
                <a
                  href={`mailto:${personal.email}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "gap-2 rounded-full bg-emerald-600 px-5 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  )}
                >
                  <Mail className="size-4" />
                  Get in Touch
                </a>

                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 rounded-full px-4"
                  )}
                >
                  <LinkedInIcon className="size-4 text-[#0A66C2] dark:text-sky-400" />
                  LinkedIn
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>

                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_PDF_FILENAME}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "gap-2 rounded-full px-4 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Download className="size-4" />
                  Download PDF
                </a>
              </motion.div>
            </div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_SMOOTH }}
            >
              <Card className="border-border/80 bg-card/85 shadow-sm backdrop-blur-sm dark:bg-card/65">
                <CardHeader className="pb-3">
                  <CardTitle className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Direct Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2">
                    <a
                      href={`mailto:${personal.email}`}
                      className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-foreground hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <Mail className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="truncate">{personal.email}</span>
                    </a>
                    <CopyButton value={personal.email} label="email" />
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2">
                    <a
                      href={`tel:${personal.phone}`}
                      className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-foreground hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <Phone className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="truncate font-mono">{personal.phoneDisplay}</span>
                    </a>
                    <CopyButton value={personal.phone} label="phone number" />
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2">
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-foreground hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <LinkedInIcon className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="truncate">linkedin.com/in/kienth-james-acenas</span>
                    </a>
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground print:hidden" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* KEY IMPACT METRICS */}
        <section id="impact" className="scroll-mt-24 space-y-6">
          <FadeIn>
            <SectionHeading
              eyebrow="Measured Impact"
              title="Proven Delivery at Scale"
              description="Key outcomes delivered across government platforms, university exam systems, enterprise modernization, and AI automation."
            />
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {metrics.map((metric) => (
              <StaggerItem key={metric.label}>
                <Card className="group h-full border-border/70 bg-card/75 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-md dark:bg-card/55">
                  <CardContent className="flex h-full flex-col justify-between gap-2 p-4">
                    <span className="font-mono text-2xl font-bold tracking-tight text-emerald-600 transition-transform duration-300 group-hover:scale-[1.03] sm:text-3xl dark:text-emerald-400">
                      {metric.value}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-foreground sm:text-sm">
                        {metric.label}
                      </p>
                      <p className="text-[11px] leading-snug text-muted-foreground">
                        {metric.context}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        <Separator className="opacity-60" />

        {/* WORK EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Career Timeline"
              title="Work Experience"
              description="Over 6 years leading full-stack architecture, modernizing legacy systems, and shipping AI-powered workflows."
            />

            {/* Interactive Filter Pill Bar */}
            <div
              role="tablist"
              aria-label="Filter experience by engagement type"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-border/80 bg-muted/60 p-1 print:hidden"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="experience-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-background shadow-xs ring-1 ring-border/70"
                      />
                    )}
                    {option.label}
                  </button>
                );
              })}
            </div>
          </FadeIn>

          <div className="space-y-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredExperience.map((item, idx) => (
                <ExperienceCard key={item.id} item={item} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        <Separator className="opacity-60" />

        {/* SKILLS & COMPETENCIES */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Capabilities"
              title="Technical Stack & Core Skills"
              description="Full-lifecycle engineering from responsive UI and API design to AI automation and on-premise/cloud deployment."
            />
          </FadeIn>

          <FadeIn delay={0.05}>
            <Tabs defaultValue="technical" className="space-y-6">
              <TabsList className="h-10 rounded-full bg-muted/70 p-1 print:hidden">
                <TabsTrigger
                  value="technical"
                  className="rounded-full px-4 text-xs font-medium sm:text-sm"
                >
                  <Code2 className="size-3.5" />
                  Technical Stack
                </TabsTrigger>
                <TabsTrigger
                  value="core"
                  className="rounded-full px-4 text-xs font-medium sm:text-sm"
                >
                  <Briefcase className="size-3.5" />
                  Core Competencies
                </TabsTrigger>
              </TabsList>

              <TabsContent value="technical" className="mt-0">
                <StaggerContainer className="grid gap-4 md:grid-cols-2">
                  {technicalSkills.map((category, idx) => (
                    <StaggerItem
                      key={category.id}
                      className={cn(
                        idx === technicalSkills.length - 1 && "md:col-span-2"
                      )}
                    >
                      <Card className="h-full border-border/70 bg-card/80 transition-all duration-300 hover:border-emerald-500/35 hover:shadow-sm dark:bg-card/60">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base font-semibold">
                            {category.title}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {category.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                          {category.items.map((skill) => (
                            <motion.span
                              key={skill}
                              whileHover={{ y: -2, scale: 1.03 }}
                              transition={{ type: "spring", stiffness: 450, damping: 25 }}
                              className="inline-flex cursor-default items-center rounded-lg border border-border/80 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground/90 shadow-2xs transition-colors hover:border-emerald-500/45 hover:bg-emerald-500/5 hover:text-emerald-700 dark:hover:text-emerald-300"
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </CardContent>
                      </Card>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </TabsContent>

              <TabsContent value="core" className="mt-0">
                <StaggerContainer className="grid gap-3 sm:grid-cols-2">
                  {coreSkills.map((skill) => {
                    const Icon = CORE_SKILL_ICONS[skill.icon];
                    return (
                      <StaggerItem key={skill.title}>
                        <Card className="group h-full border-border/70 bg-card/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:shadow-sm dark:bg-card/60">
                          <CardContent className="flex items-start gap-3.5 p-4">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-transform duration-300 group-hover:scale-105 dark:text-emerald-400">
                              <Icon className="size-4" />
                            </div>
                            <div className="space-y-0.5">
                              <h3 className="text-sm font-semibold text-foreground">
                                {skill.title}
                              </h3>
                              <p className="text-xs leading-relaxed text-muted-foreground">
                                {skill.detail}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </StaggerItem>
                    );
                  })}
                </StaggerContainer>
              </TabsContent>
            </Tabs>
          </FadeIn>
        </section>

        <Separator className="opacity-60" />

        {/* EDUCATION, AWARDS & CERTIFICATIONS */}
        <section id="education" className="scroll-mt-24 space-y-6">
          <FadeIn>
            <SectionHeading
              eyebrow="Academic & Credentials"
              title="Education, Awards & Certifications"
            />
          </FadeIn>

          <FadeIn delay={0.06}>
            <Card className="border-border/70 bg-card/80 transition-all duration-300 hover:border-emerald-500/35 hover:shadow-sm dark:bg-card/60">
              <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                      {education.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {education.institution}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="w-fit rounded-full px-3 py-1 font-mono text-xs"
                >
                  Graduated {education.graduated}
                </Badge>
              </CardContent>
            </Card>
          </FadeIn>

          <StaggerContainer className="grid gap-4">
            {awards.map((award) => (
              <StaggerItem key={award.id}>
                <Card className="group relative overflow-hidden border-border/70 bg-card/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40 hover:shadow-md dark:bg-card/60 print:break-inside-avoid">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-red-500 to-amber-400 opacity-85"
                  />
                  <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 transition-transform duration-300 group-hover:scale-105 dark:text-amber-400">
                        <Trophy className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                            {award.title}
                          </h3>
                          <Badge className="rounded-full bg-amber-500/15 text-[11px] font-medium text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
                            Excellence Award
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-foreground/90">
                          {award.issuer}
                        </p>
                        <p className="text-xs font-medium text-muted-foreground">
                          {award.event}
                        </p>
                        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {award.citation}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                      <Badge
                        variant="secondary"
                        className="rounded-full px-3 py-1 font-mono text-xs"
                      >
                        {award.date}
                      </Badge>
                      <div className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-left sm:text-right">
                        {award.signatories.map((sig) => (
                          <p
                            key={sig}
                            className="text-[11px] leading-snug text-muted-foreground"
                          >
                            {sig}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <StaggerContainer className="grid gap-4">
            {certifications.map((cert) => (
              <StaggerItem key={cert.id}>
                <Card className="group relative overflow-hidden border-border/70 bg-card/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:bg-card/60 print:break-inside-avoid">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-red-500 via-amber-400 to-emerald-500 opacity-80"
                  />
                  <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 transition-transform duration-300 group-hover:scale-105 dark:text-emerald-400">
                        <Award className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                            {cert.title}
                          </h3>
                          <Badge
                            variant="secondary"
                            className="rounded-full text-[11px] font-medium"
                          >
                            {cert.type}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-foreground/90">
                          Issued by {cert.issuer}
                        </p>
                        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {cert.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {cert.partners.map((partner) => (
                            <Badge
                              key={partner}
                              variant="outline"
                              className="rounded-md border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                            >
                              {partner}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2.5 sm:items-end">
                      {cert.date && (
                        <Badge
                          variant="secondary"
                          className="rounded-full px-3 py-1 font-mono text-xs"
                        >
                          {cert.date}
                        </Badge>
                      )}
                      <div className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-left sm:text-right">
                        <p className="text-xs font-medium text-foreground">
                          {cert.signatory}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {cert.signatoryTitle}
                        </p>
                      </div>
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          download={cert.pdfFilename}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "gap-1.5 rounded-full px-3 text-xs print:hidden"
                          )}
                        >
                          <Download className="size-3.5" />
                          Download Certificate
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* FOOTER CTA */}
        <FadeIn className="print:hidden">
          <Card className="overflow-hidden border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-card to-cyan-500/10">
            <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-1.5">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Let&apos;s build something impactful together.
                </h2>
                <p className="max-w-xl text-sm text-muted-foreground">
                  Available for full-stack architecture, system modernization,
                  AI workflow integration, and engineering leadership roles.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${personal.email}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "gap-2 rounded-full bg-emerald-600 px-5 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  )}
                >
                  <Mail className="size-4" />
                  Email Me
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 rounded-full bg-background/80 px-4"
                  )}
                >
                  <LinkedInIcon className="size-4" />
                  Connect
                </a>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </main>

      <footer className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground print:hidden">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {personal.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-muted-foreground/80">
            Built with Next.js, Tailwind CSS &amp; shadcn/ui
          </p>
        </div>
      </footer>
    </div>
  );
}
