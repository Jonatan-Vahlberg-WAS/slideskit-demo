"use client";

import { Presentation } from "@slideskit/core";
import { codeBlockRegistry } from "@slideskit/code";
import { videoBlockRegistry } from "@slideskit/video";
import Link from "next/link";
import "@slideskit/core/styles.css";
import "@slideskit/code/styles.css";
import "@slideskit/video/styles.css";

import blockShowcasePresentation from "@/presentations/blockShowcase";

function DemoBadge({ label = "Demo" }) {
  return (
    <div
      style={{
        padding: "1rem 1.5rem",
        background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
        color: "#fff",
        borderRadius: "0.5rem",
        fontWeight: 600,
        fontSize: "1.25rem",
      }}
    >
      {label}
    </div>
  );
}

const BLOCK_SECTIONS = [
  { id: "text", name: "text", schema: "{ content: string }", opts: "size?: \"xs\"|\"sm\"|\"md\"|\"lg\"|\"xl\"|\"xxl\"" },
  { id: "title", name: "title", schema: "{ title, subtitle?, showDivider? }", opts: "" },
  { id: "image", name: "image", schema: "{ src, alt?, caption?, aspect?, slanted?, standing? }", opts: "expand?, aspect?: \"video\"|\"square\"|\"portrait\"" },
  { id: "list", name: "list", schema: "{ style: \"bullet\"|\"number\"|\"check\", items }", opts: "" },
  { id: "table", name: "table", schema: "{ headers: string[], rows: string[][] }", opts: "" },
  { id: "columns", name: "columns", schema: "{ left: SlideContentType[], right: SlideContentType[] }", opts: "" },
  { id: "card", name: "card", schema: "{ blocks: SlideContentType[], opaque? }", opts: "" },
  { id: "grid", name: "grid", schema: "{ rows, columns, cells: SlideContentType[][] }", opts: "" },
  { id: "layered", name: "layered", schema: "{ content, layer, layerPosition?, layerClassName? }", opts: "layerPosition?: center|top|bottom|..." },
  { id: "collage", name: "collage", schema: "{ images, caption?, layer?, layout?: \"moodBoard\"|\"grid\" }", opts: "" },
  { id: "html", name: "html", schema: "{ html: string }", opts: "" },
  { id: "component", name: "component", schema: "{ name: string, props? }", opts: "requires componentRegistry" },
  { id: "styleGuide", name: "styleGuide", schema: "{ title?, colors?, typography? }", opts: "" },
  { id: "quote", name: "quote", schema: "{ text, attribution?, role? }", opts: "" },
  { id: "code", name: "code", schema: "{ code: string, lang?, theme? }", opts: "requires codeBlockRegistry" },
  { id: "video", name: "video", schema: "{ src, controls?, muted?, aspect? }", opts: "requires videoBlockRegistry" },
];

function DocSection({ id, name, schema, opts }) {
  return (
    <section id={id} className="scroll-mt-24 py-10 border-b border-zinc-100 dark:border-zinc-800/80 last:border-0">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3 font-mono">{name}</h2>
      <pre className="bg-zinc-50 dark:bg-zinc-900/50 rounded-lg p-4 text-sm overflow-x-auto mb-2 font-mono text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800/60">
        <code>{schema}</code>
      </pre>
      {opts && (
        <p className="text-xs text-zinc-500 dark:text-zinc-500">Options: {opts}</p>
      )}
    </section>
  );
}

const navLinkClass = "text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors px-3 py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-200/80 dark:border-zinc-800/80">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="#presentation" className="text-base font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
              SlidesKit
            </Link>
            <div className="hidden md:flex items-center gap-1">
              <Link href="#presentation" className={navLinkClass}>Showcase</Link>
              <Link href="#text" className={navLinkClass}>Blocks</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Examples</span>
              <Link href="/sole-search" className={navLinkClass}>sole-search</Link>
              <Link href="/plot-twist" className={navLinkClass}>plot-twist</Link>
            </div>
            <div className="hidden sm:flex items-center gap-2 border-l border-zinc-200 dark:border-zinc-800 pl-6">
              <a href="https://www.npmjs.com/package/@slideskit/core" target="_blank" rel="noopener noreferrer" className={navLinkClass}>core</a>
              <a href="https://www.npmjs.com/package/@slideskit/code" target="_blank" rel="noopener noreferrer" className={navLinkClass}>code</a>
              <a href="https://www.npmjs.com/package/@slideskit/video" target="_blank" rel="noopener noreferrer" className={navLinkClass}>video</a>
            </div>
          </div>
        </nav>
      </header>

      <section id="presentation" className="scroll-mt-20 w-full">
        <div className="w-full bg-zinc-900 dark:bg-zinc-950">
          <div className="w-full aspect-21/9">
            <Presentation
              presentation={blockShowcasePresentation}
              fullHeight={false}
              showToolbar={true}
              homeLink="/"
              componentRegistry={{ DemoBadge }}
              blockRegistry={{ ...codeBlockRegistry, ...videoBlockRegistry }}
              className="h-full w-full"
            />
          </div>
          <div className="max-w-6xl mx-auto px-6 py-10 text-center bg-white dark:bg-zinc-950 -mb-px">
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              React presentation library
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
              Build slides from JSON. 16+ block types. Themes, speaker notes, keyboard nav. Use arrows or the toolbar above.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex flex-wrap gap-2 mb-12">
          {BLOCK_SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-medium text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 px-2.5 py-1.5 rounded-md bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              {s.name}
            </Link>
          ))}
        </div>

        <section className="mb-4">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            Block Reference
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-10 text-sm leading-relaxed">
            Each block type has a content shape and optional properties. All blocks support alignVertically, className, and style.
          </p>
          {BLOCK_SECTIONS.map((s) => (
            <DocSection key={s.id} id={s.id} name={s.name} schema={s.schema} opts={s.opts} />
          ))}
        </section>
      </main>
    </div>
  );
}
