"use client";

import type { ComputedStep, FontFamilies, FontRole } from "@/lib/types";
import { getFontRoleForStep } from "@/lib/constants";

interface MockupPreviewProps {
  computedScale: ComputedStep[];
  fontFamilies: FontFamilies;
}

function getStep(scale: ComputedStep[], name: string) {
  return scale.find((s) => s.name === name)!;
}

function T({
  step,
  fontFamilies,
  role,
  children,
  className = "",
  as: Tag = "span",
}: {
  step: ComputedStep;
  fontFamilies: FontFamilies;
  role?: FontRole;
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
}) {
  const fontFamily = fontFamilies[role ?? getFontRoleForStep(step.name)];
  return (
    <Tag
      className={className}
      style={{
        fontFamily,
        fontSize: `${step.sizePx}px`,
        fontWeight: step.weight,
        lineHeight: step.lineHeight,
        letterSpacing: `${step.letterSpacing}em`,
      }}
    >
      {children}
    </Tag>
  );
}

export function MockupPreview({ computedScale, fontFamilies }: MockupPreviewProps) {
  const caption = getStep(computedScale, "caption");
  const footnote = getStep(computedScale, "footnote");
  const bodySm = getStep(computedScale, "body-sm");
  const body = getStep(computedScale, "body");
  const subheading = getStep(computedScale, "subheading");
  const headingSm = getStep(computedScale, "heading-sm");
  const heading = getStep(computedScale, "heading");
  const displaySm = getStep(computedScale, "display-sm");

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] overflow-hidden shadow-lg shadow-black/20">
      {/* Nav */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-[var(--border)] bg-[var(--surface-1)]">
        <T step={subheading} fontFamilies={fontFamilies} className="text-[var(--foreground)]">
          Acme Inc
        </T>
        <div className="flex items-center gap-5">
          {["Features", "Pricing", "About"].map((item) => (
            <T key={item} step={bodySm} fontFamilies={fontFamilies} className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-default">
              {item}
            </T>
          ))}
          <T step={bodySm} fontFamilies={fontFamilies} className="text-[var(--amber)] cursor-default">
            Sign Up
          </T>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center gap-4 px-8 py-12 text-center relative">
        {/* Subtle radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-[var(--amber-glow)] rounded-full blur-3xl opacity-40" />
        <div className="relative">
          <T step={caption} fontFamilies={fontFamilies} className="text-[var(--amber)] uppercase tracking-[0.2em] block">
            Introducing v2.0
          </T>
          <T step={displaySm} fontFamilies={fontFamilies} className="text-[var(--foreground)] block mt-4 max-w-lg" as="h1">
            Build faster with intelligent tools
          </T>
          <T step={body} fontFamilies={fontFamilies} className="text-[var(--muted-foreground)] block mt-4 max-w-md" as="p">
            The all-in-one platform that helps teams ship better products with less effort and more confidence.
          </T>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 gap-4 px-6">
        {[
          { title: "Analytics Dashboard", desc: "Real-time metrics and insights for your entire team. Track performance and identify bottlenecks." },
          { title: "Team Collaboration", desc: "Work together seamlessly with built-in chat, comments, and shared workspaces for every project." },
        ].map((card) => (
          <div key={card.title} className="rounded-lg border border-[var(--border)] bg-[var(--surface-0)] p-5 group/card hover:border-[var(--amber)]/20 transition-colors">
            <T step={headingSm} fontFamilies={fontFamilies} className="text-[var(--foreground)] block mb-2" as="h3">
              {card.title}
            </T>
            <T step={bodySm} fontFamilies={fontFamilies} className="text-[var(--muted-foreground)] block mb-3" as="p">
              {card.desc}
            </T>
            <T step={footnote} fontFamilies={fontFamilies} className="text-[var(--amber)] group-hover/card:translate-x-1 inline-block transition-transform">
              Learn more →
            </T>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-px bg-[var(--border)] mx-6 rounded-lg overflow-hidden mb-6">
        {[
          { value: "10k+", label: "Active Users" },
          { value: "99.9%", label: "Uptime" },
          { value: "4.9/5", label: "Rating" },
        ].map((stat) => (
          <div key={stat.label} className="bg-[var(--surface-0)] p-5 text-center">
            <T step={heading} fontFamilies={fontFamilies} className="text-[var(--foreground)] block">
              {stat.value}
            </T>
            <T step={footnote} fontFamilies={fontFamilies} className="text-[var(--muted-foreground)] block mt-1">
              {stat.label}
            </T>
          </div>
        ))}
      </div>
    </div>
  );
}
