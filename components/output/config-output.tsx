"use client";

interface ConfigOutputProps {
  configSnippet: string;
}

export function ConfigOutput({ configSnippet }: ConfigOutputProps) {
  return (
    <pre className="rounded-lg bg-zinc-950 p-4 overflow-x-auto">
      <code className="text-sm font-mono text-zinc-300 whitespace-pre">
        {configSnippet}
      </code>
    </pre>
  );
}
