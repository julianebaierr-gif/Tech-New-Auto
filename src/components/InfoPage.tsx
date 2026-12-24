import type { ReactNode } from "react";

export default function InfoPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: ReactNode;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="max-w-3xl mx-auto py-4">
      <header className="border-b border-slate-200 pb-6 mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{title}</h1>
        {updated && <p className="text-xs text-slate-500 mt-2">Last updated: {updated}</p>}
        {intro && <div className="text-base text-slate-600 mt-4 leading-relaxed">{intro}</div>}
      </header>
      <div className="space-y-8 text-slate-700 text-[15px] sm:text-base leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mb-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-blue-700 [&_a]:underline">
        {children}
      </div>
    </div>
  );
}
