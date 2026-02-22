"use client";

import type { ComputedStep, FontFamilies } from "@/lib/types";
import { getFontRoleForStep } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

interface LandingPreviewProps {
  computedScale: ComputedStep[];
  fontFamilies: FontFamilies;
}

function getStep(scale: ComputedStep[], name: string) {
  return scale.find((s) => s.name === name)!;
}

function ts(step: ComputedStep, fontFamilies: FontFamilies): React.CSSProperties {
  return {
    fontFamily: fontFamilies[getFontRoleForStep(step.name)],
    fontSize: `${step.sizePx}px`,
    fontWeight: step.weight,
    lineHeight: step.lineHeight,
    letterSpacing: `${step.letterSpacing}em`,
  };
}

function Annotation({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center ml-1.5 px-1.5 py-0.5 text-[9px] font-mono leading-none rounded-sm bg-[var(--amber)]/10 text-[var(--amber)] align-middle border border-[var(--amber)]/20">
      {children}
    </span>
  );
}

export function LandingPreview({ computedScale, fontFamilies }: LandingPreviewProps) {
  const caption = getStep(computedScale, "caption");
  const footnote = getStep(computedScale, "footnote");
  const bodySm = getStep(computedScale, "body-sm");
  const body = getStep(computedScale, "body");
  const subheading = getStep(computedScale, "subheading");
  const headingSm = getStep(computedScale, "heading-sm");
  const heading = getStep(computedScale, "heading");
  const headingLg = getStep(computedScale, "heading-lg");
  const displaySm = getStep(computedScale, "display-sm");
  const display = getStep(computedScale, "display");

  return (
    <div className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-0)] overflow-hidden shadow-lg shadow-black/20">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-[var(--border)] bg-[var(--surface-1)]">
        <span style={ts(subheading, fontFamilies)} className="text-[var(--foreground)]">
          Acme
          <Annotation>subheading</Annotation>
        </span>
        <div className="flex items-center gap-6">
          <span style={ts(bodySm, fontFamilies)} className="text-[var(--muted-foreground)]">
            Features
          </span>
          <span style={ts(bodySm, fontFamilies)} className="text-[var(--muted-foreground)]">
            Pricing
          </span>
          <span style={ts(bodySm, fontFamilies)} className="text-[var(--muted-foreground)]">
            Docs
            <Annotation>body-sm</Annotation>
          </span>
          <Button size="sm" style={ts(bodySm, fontFamilies)}>
            Get Started
            <Annotation>Button</Annotation>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center gap-5 px-8 py-20 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--amber-glow)] rounded-full blur-[100px] opacity-50" />
        <div className="relative">
          <Badge variant="secondary" style={ts(caption, fontFamilies)} className="mb-4">
            Now in Public Beta
            <Annotation>caption</Annotation>
          </Badge>
          <h1 style={ts(display, fontFamilies)} className="text-[var(--foreground)] max-w-2xl">
            Ship products your users will love
            <Annotation>display</Annotation>
          </h1>
          <p style={ts(body, fontFamilies)} className="text-[var(--muted-foreground)] max-w-lg mt-4 mx-auto">
            The modern platform for building, deploying, and scaling web applications. Start free, scale infinitely.
          </p>
          <div className="flex gap-3 mt-6 justify-center">
            <Button size="lg" style={ts(bodySm, fontFamilies)}>
              Start Building
            </Button>
            <Button variant="outline" size="lg" style={ts(bodySm, fontFamilies)}>
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Email capture */}
      <section className="flex flex-col items-center gap-3 px-8 pb-12">
        <p style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)]">
          Get early access — join 2,000+ developers
          <Annotation>footnote</Annotation>
        </p>
        <div className="flex gap-2 w-full max-w-sm">
          <Input
            placeholder="you@company.com"
            style={ts(bodySm, fontFamilies)}
            className="bg-[var(--surface-1)] border-[var(--border)]"
          />
          <Button style={ts(bodySm, fontFamilies)}>
            Subscribe
            <Annotation>Input</Annotation>
          </Button>
        </div>
      </section>

      <Separator className="bg-[var(--border)]" />

      {/* Social proof */}
      <section className="flex items-center justify-center gap-10 px-8 py-6">
        {["Vercel", "Stripe", "Linear", "Figma"].map((company) => (
          <span key={company} style={ts(bodySm, fontFamilies)} className="text-[var(--muted-foreground)]/50 font-semibold tracking-wide uppercase text-[11px]">
            {company}
          </span>
        ))}
      </section>

      <Separator className="bg-[var(--border)]" />

      {/* Features */}
      <section className="px-8 py-14">
        <div className="text-center mb-10">
          <h2 style={ts(headingLg, fontFamilies)} className="text-[var(--foreground)]">
            Everything you need
            <Annotation>heading-lg</Annotation>
          </h2>
          <p style={ts(body, fontFamilies)} className="text-[var(--muted-foreground)] mt-2">
            Powerful features that scale with your team
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "Edge Functions", desc: "Deploy serverless functions to 300+ locations worldwide.", icon: "F(x)" },
            { title: "Real-time Sync", desc: "Instant data synchronization across all connected clients.", icon: "<>" },
            { title: "AI Assistant", desc: "Built-in AI to help you write, debug, and optimize code.", icon: "AI" },
          ].map((feat) => (
            <Card key={feat.title} className="bg-[var(--surface-1)] border-[var(--border)] hover:border-[var(--amber)]/20 transition-colors">
              <CardHeader>
                <div className="w-8 h-8 rounded-md bg-[var(--amber)]/10 flex items-center justify-center text-[var(--amber)] text-xs font-mono mb-2">
                  {feat.icon}
                </div>
                <CardTitle style={ts(headingSm, fontFamilies)}>
                  {feat.title}
                  <Annotation>heading-sm</Annotation>
                </CardTitle>
                <CardDescription style={ts(bodySm, fontFamilies)}>
                  {feat.desc}
                  <Annotation>body-sm</Annotation>
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Code snippet — mono showcase */}
      <section className="px-8 pb-8">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-1)] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--border)] bg-[var(--surface-2)]/50">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--muted-foreground)]/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--muted-foreground)]/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--muted-foreground)]/20" />
            </div>
            <span className="text-[10px] font-mono text-[var(--muted-foreground)]">config.ts</span>
            <Annotation>mono</Annotation>
          </div>
          <pre
            className="p-4 text-[13px] leading-relaxed text-[var(--muted-foreground)]"
            style={{ fontFamily: fontFamilies.mono }}
          >
            <code>{`import { defineConfig } from "acme";

export default defineConfig({
  theme: { scale: 1.125 },
  plugins: ["typography"],
});`}</code>
          </pre>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-8 py-14 bg-[var(--surface-1)]/50">
        <div className="text-center mb-10">
          <h2 style={ts(headingLg, fontFamilies)} className="text-[var(--foreground)]">
            Simple pricing
          </h2>
          <p style={ts(body, fontFamilies)} className="text-[var(--muted-foreground)] mt-2">
            No hidden fees. Cancel anytime.
          </p>
          <div className="flex justify-center mt-4">
            <Tabs defaultValue="monthly">
              <TabsList className="bg-[var(--surface-2)]">
                <TabsTrigger value="monthly" style={ts(bodySm, fontFamilies)} className="text-xs">
                  Monthly
                  <Annotation>Tabs</Annotation>
                </TabsTrigger>
                <TabsTrigger value="annual" style={ts(bodySm, fontFamilies)} className="text-xs">
                  Annual
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Card className="bg-[var(--surface-0)] border-[var(--border)]">
            <CardHeader>
              <CardTitle style={ts(headingSm, fontFamilies)}>Starter</CardTitle>
              <CardDescription style={ts(bodySm, fontFamilies)}>
                For individuals and small projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <span style={ts(displaySm, fontFamilies)} className="text-[var(--foreground)]">$0</span>
              <span style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)]"> /month</span>
              <div className="mt-4">
                <Button variant="outline" className="w-full" style={ts(bodySm, fontFamilies)}>
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[var(--surface-0)] border-[var(--amber)]/30 shadow-[0_0_20px_-5px] shadow-[var(--amber-glow)]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle style={ts(headingSm, fontFamilies)}>Pro</CardTitle>
                <Badge style={ts(caption, fontFamilies)}>Popular</Badge>
              </div>
              <CardDescription style={ts(bodySm, fontFamilies)}>
                For teams that need more power
              </CardDescription>
            </CardHeader>
            <CardContent>
              <span style={ts(displaySm, fontFamilies)} className="text-[var(--foreground)]">$29</span>
              <span style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)]"> /month</span>
              <div className="mt-4">
                <Button className="w-full" style={ts(bodySm, fontFamilies)}>
                  Start Free Trial
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-4 gap-px bg-[var(--border)]">
        {[
          { value: "10M+", label: "Requests / day" },
          { value: "99.99%", label: "Uptime SLA" },
          { value: "50ms", label: "Avg latency" },
          { value: "300+", label: "Edge locations" },
        ].map((stat) => (
          <div key={stat.label} className="text-center py-10 bg-[var(--surface-0)]">
            <span style={ts(heading, fontFamilies)} className="text-[var(--foreground)] block">
              {stat.value}
            </span>
            <span style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)] block mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      {/* Testimonial */}
      <section className="px-8 py-14 flex flex-col items-center text-center gap-5 bg-[var(--surface-1)]/30">
        <div className="w-10 h-px bg-[var(--amber)]/40" />
        <p style={ts(headingSm, fontFamilies)} className="text-[var(--foreground)]/90 max-w-xl italic">
          &ldquo;This platform completely transformed how our team ships products. We went from monthly to daily deployments.&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback
              className="bg-[var(--amber)]/10 text-[var(--amber)] text-xs"
              style={ts(caption, fontFamilies)}
            >
              JD
            </AvatarFallback>
          </Avatar>
          <div className="text-left">
            <span style={ts(bodySm, fontFamilies)} className="text-[var(--foreground)] block">
              Jane Doe
            </span>
            <span style={ts(caption, fontFamilies)} className="text-[var(--muted-foreground)] block">
              CTO at TechCorp
              <Annotation>Avatar</Annotation>
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--amber-glow)] to-transparent opacity-30" />
        <div className="relative">
          <h2 style={ts(headingLg, fontFamilies)} className="text-[var(--foreground)]">
            Ready to get started?
          </h2>
          <p style={ts(body, fontFamilies)} className="text-[var(--muted-foreground)] mt-2">
            Join thousands of developers building the future.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <Button size="lg" style={ts(bodySm, fontFamilies)}>
              Start Building Free
            </Button>
            <Button variant="outline" size="lg" style={ts(bodySm, fontFamilies)}>
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-8 py-5 flex items-center justify-between bg-[var(--surface-1)]">
        <span style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)]/60">
          &copy; 2026 Acme Inc. All rights reserved.
        </span>
        <div className="flex gap-5">
          {["Privacy", "Terms", "Contact"].map((link) => (
            <span key={link} style={ts(footnote, fontFamilies)} className="text-[var(--muted-foreground)]/60 hover:text-[var(--foreground)] transition-colors cursor-default">
              {link}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
