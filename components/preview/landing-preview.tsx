"use client";

import type { ComputedStep } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

interface LandingPreviewProps {
  computedScale: ComputedStep[];
  fontFamily: string;
}

function getStep(scale: ComputedStep[], name: string) {
  return scale.find((s) => s.name === name)!;
}

function ts(step: ComputedStep, fontFamily: string): React.CSSProperties {
  return {
    fontFamily,
    fontSize: `${step.sizePx}px`,
    fontWeight: step.weight,
    lineHeight: step.lineHeight,
    letterSpacing: `${step.letterSpacing}em`,
  };
}

function Annotation({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block ml-2 px-1.5 py-0.5 text-[10px] font-mono leading-none rounded bg-orange-500/20 text-orange-400 align-middle">
      {children}
    </span>
  );
}

export function LandingPreview({ computedScale, fontFamily }: LandingPreviewProps) {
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
    <div className="flex flex-col gap-0 rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-zinc-800">
        <span style={ts(subheading, fontFamily)} className="text-zinc-100">
          Acme
          <Annotation>subheading</Annotation>
        </span>
        <div className="flex items-center gap-6">
          <span style={ts(bodySm, fontFamily)} className="text-zinc-400">
            Features
          </span>
          <span style={ts(bodySm, fontFamily)} className="text-zinc-400">
            Pricing
          </span>
          <span style={ts(bodySm, fontFamily)} className="text-zinc-400">
            Docs
            <Annotation>Nav → body-sm</Annotation>
          </span>
          <Button size="sm" style={ts(bodySm, fontFamily)}>
            Get Started
            <Annotation>Button → body-sm</Annotation>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center gap-5 px-8 py-16 text-center">
        <Badge variant="secondary" style={ts(caption, fontFamily)}>
          Now in Public Beta
          <Annotation>Badge → caption</Annotation>
        </Badge>
        <h1 style={ts(display, fontFamily)} className="text-zinc-100 max-w-2xl">
          Ship products your users will love
          <Annotation>display</Annotation>
        </h1>
        <p style={ts(body, fontFamily)} className="text-zinc-400 max-w-lg">
          The modern platform for building, deploying, and scaling web applications. Start free, scale infinitely.
        </p>
        <div className="flex gap-3 mt-2">
          <Button size="lg" style={ts(bodySm, fontFamily)}>
            Start Building
          </Button>
          <Button variant="outline" size="lg" style={ts(bodySm, fontFamily)}>
            View Demo
          </Button>
        </div>
      </section>

      {/* Email capture */}
      <section className="flex flex-col items-center gap-3 px-8 pb-12">
        <p style={ts(footnote, fontFamily)} className="text-zinc-500">
          Get early access — join 2,000+ developers
          <Annotation>Label → footnote</Annotation>
        </p>
        <div className="flex gap-2 w-full max-w-sm">
          <Input
            placeholder="you@company.com"
            style={ts(bodySm, fontFamily)}
            className="bg-zinc-900 border-zinc-700"
          />
          <Button style={ts(bodySm, fontFamily)}>
            Subscribe
            <Annotation>Input → body-sm</Annotation>
          </Button>
        </div>
      </section>

      <Separator className="bg-zinc-800" />

      {/* Social proof */}
      <section className="flex items-center justify-center gap-8 px-8 py-6">
        {["Vercel", "Stripe", "Linear", "Figma"].map((company) => (
          <span key={company} style={ts(bodySm, fontFamily)} className="text-zinc-600 font-semibold">
            {company}
          </span>
        ))}
      </section>

      <Separator className="bg-zinc-800" />

      {/* Features - 3 col */}
      <section className="px-8 py-12">
        <div className="text-center mb-8">
          <h2 style={ts(headingLg, fontFamily)} className="text-zinc-100">
            Everything you need
            <Annotation>heading-lg</Annotation>
          </h2>
          <p style={ts(body, fontFamily)} className="text-zinc-400 mt-2">
            Powerful features that scale with your team
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: "Edge Functions", desc: "Deploy serverless functions to 300+ locations worldwide." },
            { title: "Real-time Sync", desc: "Instant data synchronization across all connected clients." },
            { title: "AI Assistant", desc: "Built-in AI to help you write, debug, and optimize code." },
          ].map((feat) => (
            <Card key={feat.title} className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle style={ts(headingSm, fontFamily)}>
                  {feat.title}
                  <Annotation>Card title → heading-sm</Annotation>
                </CardTitle>
                <CardDescription style={ts(bodySm, fontFamily)}>
                  {feat.desc}
                  <Annotation>Card desc → body-sm</Annotation>
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing - 2 col */}
      <section className="px-8 py-12 bg-zinc-900/30">
        <div className="text-center mb-8">
          <h2 style={ts(headingLg, fontFamily)} className="text-zinc-100">
            Simple pricing
          </h2>
          <p style={ts(body, fontFamily)} className="text-zinc-400 mt-2">
            No hidden fees. Cancel anytime.
          </p>
          <div className="flex justify-center mt-4">
            <Tabs defaultValue="monthly">
              <TabsList className="bg-zinc-800/50">
                <TabsTrigger value="monthly" style={ts(bodySm, fontFamily)}>
                  Monthly
                  <Annotation>Tabs → body-sm</Annotation>
                </TabsTrigger>
                <TabsTrigger value="annual" style={ts(bodySm, fontFamily)}>
                  Annual
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle style={ts(headingSm, fontFamily)}>Starter</CardTitle>
              <CardDescription style={ts(bodySm, fontFamily)}>
                For individuals and small projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <span style={ts(displaySm, fontFamily)} className="text-zinc-100">$0</span>
              <span style={ts(footnote, fontFamily)} className="text-zinc-500"> /month</span>
              <div className="mt-4">
                <Button variant="outline" className="w-full" style={ts(bodySm, fontFamily)}>
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-orange-500/50 ring-1 ring-orange-500/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle style={ts(headingSm, fontFamily)}>Pro</CardTitle>
                <Badge style={ts(caption, fontFamily)}>Popular</Badge>
              </div>
              <CardDescription style={ts(bodySm, fontFamily)}>
                For teams that need more power
              </CardDescription>
            </CardHeader>
            <CardContent>
              <span style={ts(displaySm, fontFamily)} className="text-zinc-100">$29</span>
              <span style={ts(footnote, fontFamily)} className="text-zinc-500"> /month</span>
              <div className="mt-4">
                <Button className="w-full" style={ts(bodySm, fontFamily)}>
                  Start Free Trial
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-4 gap-4 px-8 py-12">
        {[
          { value: "10M+", label: "Requests / day" },
          { value: "99.99%", label: "Uptime SLA" },
          { value: "50ms", label: "Avg latency" },
          { value: "300+", label: "Edge locations" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <span style={ts(heading, fontFamily)} className="text-zinc-100 block">
              {stat.value}
            </span>
            <span style={ts(footnote, fontFamily)} className="text-zinc-500 block">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      <Separator className="bg-zinc-800" />

      {/* Testimonial */}
      <section className="px-8 py-12 flex flex-col items-center text-center gap-4">
        <p style={ts(headingSm, fontFamily)} className="text-zinc-200 max-w-xl italic">
          &ldquo;This platform completely transformed how our team ships products. We went from monthly to daily deployments.&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-orange-500/20 text-orange-400" style={ts(caption, fontFamily)}>
              JD
            </AvatarFallback>
          </Avatar>
          <div className="text-left">
            <span style={ts(bodySm, fontFamily)} className="text-zinc-200 block">
              Jane Doe
            </span>
            <span style={ts(caption, fontFamily)} className="text-zinc-500 block">
              CTO at TechCorp
              <Annotation>Avatar → caption</Annotation>
            </span>
          </div>
        </div>
      </section>

      <Separator className="bg-zinc-800" />

      {/* CTA */}
      <section className="px-8 py-12 text-center">
        <h2 style={ts(headingLg, fontFamily)} className="text-zinc-100">
          Ready to get started?
        </h2>
        <p style={ts(body, fontFamily)} className="text-zinc-400 mt-2">
          Join thousands of developers building the future.
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Button size="lg" style={ts(bodySm, fontFamily)}>
            Start Building Free
          </Button>
          <Button variant="outline" size="lg" style={ts(bodySm, fontFamily)}>
            Talk to Sales
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-8 py-6 flex items-center justify-between">
        <span style={ts(footnote, fontFamily)} className="text-zinc-600">
          &copy; 2026 Acme Inc. All rights reserved.
        </span>
        <div className="flex gap-4">
          <span style={ts(footnote, fontFamily)} className="text-zinc-600">Privacy</span>
          <span style={ts(footnote, fontFamily)} className="text-zinc-600">Terms</span>
          <span style={ts(footnote, fontFamily)} className="text-zinc-600">Contact</span>
        </div>
      </footer>
    </div>
  );
}
