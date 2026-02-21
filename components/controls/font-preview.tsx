"use client";

interface FontPreviewProps {
  fontFamily: string;
}

export function FontPreview({ fontFamily }: FontPreviewProps) {
  return (
    <div className="rounded-lg bg-zinc-800/50 p-4">
      <p
        className="text-3xl text-zinc-100"
        style={{ fontFamily }}
      >
        AaBbCc 123
      </p>
    </div>
  );
}
