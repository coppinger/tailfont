"use client";

import type { ComputedStep } from "@/lib/types";

interface MockupPreviewProps {
  computedScale: ComputedStep[];
  fontFamily: string;
}

function getStep(scale: ComputedStep[], name: string) {
  return scale.find((s) => s.name === name)!;
}

function TypeStyle({
  step,
  fontFamily,
  children,
  className = "",
}: {
  step: ComputedStep;
  fontFamily: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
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
    </span>
  );
}

export function MockupPreview({ computedScale, fontFamily }: MockupPreviewProps) {
  const caption = getStep(computedScale, "caption");
  const footnote = getStep(computedScale, "footnote");
  const bodySm = getStep(computedScale, "body-sm");
  const body = getStep(computedScale, "body");
  const subheading = getStep(computedScale, "subheading");
  const headingSm = getStep(computedScale, "heading-sm");
  const heading = getStep(computedScale, "heading");
  const displaySm = getStep(computedScale, "display-sm");

  return (
    <div className="flex flex-col gap-8">
      {/* Nav */}
      <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-6 py-3">
        <TypeStyle step={subheading} fontFamily={fontFamily} className="text-zinc-100">
          Acme Inc
        </TypeStyle>
        <div className="flex gap-6">
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-zinc-400">
            Features
          </TypeStyle>
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-zinc-400">
            Pricing
          </TypeStyle>
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-zinc-400">
            About
          </TypeStyle>
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-orange-500">
            Sign Up
          </TypeStyle>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <TypeStyle step={caption} fontFamily={fontFamily} className="text-orange-500 uppercase tracking-widest">
          Introducing v2.0
        </TypeStyle>
        <TypeStyle step={displaySm} fontFamily={fontFamily} className="text-zinc-100 max-w-lg block">
          Build faster with intelligent tools
        </TypeStyle>
        <TypeStyle step={body} fontFamily={fontFamily} className="text-zinc-400 max-w-md block">
          The all-in-one platform that helps teams ship better products with less effort and more confidence.
        </TypeStyle>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
          <TypeStyle step={headingSm} fontFamily={fontFamily} className="text-zinc-100 block mb-2">
            Analytics Dashboard
          </TypeStyle>
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-zinc-400 block mb-4">
            Real-time metrics and insights for your entire team. Track performance, identify bottlenecks.
          </TypeStyle>
          <TypeStyle step={footnote} fontFamily={fontFamily} className="text-orange-500">
            Learn more →
          </TypeStyle>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
          <TypeStyle step={headingSm} fontFamily={fontFamily} className="text-zinc-100 block mb-2">
            Team Collaboration
          </TypeStyle>
          <TypeStyle step={bodySm} fontFamily={fontFamily} className="text-zinc-400 block mb-4">
            Work together seamlessly with built-in chat, comments, and shared workspaces for every project.
          </TypeStyle>
          <TypeStyle step={footnote} fontFamily={fontFamily} className="text-orange-500">
            Learn more →
          </TypeStyle>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        {[
          { value: "10k+", label: "Active Users" },
          { value: "99.9%", label: "Uptime" },
          { value: "4.9★", label: "Rating" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
            <TypeStyle step={heading} fontFamily={fontFamily} className="text-zinc-100 block">
              {stat.value}
            </TypeStyle>
            <TypeStyle step={footnote} fontFamily={fontFamily} className="text-zinc-500 block">
              {stat.label}
            </TypeStyle>
          </div>
        ))}
      </div>
    </div>
  );
}
