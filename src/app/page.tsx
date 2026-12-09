"use client";

import { useState } from "react";
import en from "@/locales/en.json";
import type { CharacterAnalysis, DictionaryEntry } from "@/types/dictionary";

const t = en;

function Han({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-han-nom ${className}`}>{children}</span>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-zinc-500">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function CharacterCard({ c }: { c: CharacterAnalysis }) {
  return (
    <li className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex items-baseline gap-3">
        <Han className="text-5xl">{c.character}</Han>
        <div>
          <div className="font-semibold">{c.syllable}</div>
          <div className="text-sm text-zinc-500">{c.type}</div>
        </div>
      </div>
      {c.variants.length > 0 && (
        <Han className="text-xl text-zinc-500">{c.variants.join(" / ")}</Han>
      )}
      <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
        <Field label={t.meaning}>{c.meaning}</Field>
        <Field label={t.structure}>{c.structure}</Field>
        <Field label={t.radical}>
          <Han>{c.radical}</Han>
        </Field>
        <Field label={t.phonetic}>
          <Han>{c.phonetic_component ?? "–"}</Han>
        </Field>
        <Field label={t.chinese}>
          <Han>{c.chinese.traditional}</Han> / <Han>{c.chinese.simplified}</Han> ·{" "}
          {c.chinese.pinyin}
          <div className="text-zinc-500">
            {t.example}: <Han>{c.chinese.example}</Han>
          </div>
        </Field>
        <Field label={t.japanese}>
          <Han>{c.japanese.kanji}</Han> · {c.japanese.on_yomi} / {c.japanese.kun_yomi}
          <div className="text-zinc-500">
            {t.example}: <Han>{c.japanese.example}</Han>
          </div>
        </Field>
      </dl>
    </li>
  );
}

function Entry({ e, onSearch }: { e: DictionaryEntry; onSearch: (q: string) => void }) {
  const lc = e.language_comparison;
  return (
    <article className="mt-6 space-y-6">
      <header>
        <Han className="block text-6xl sm:text-7xl">{e.chu_nom_standard}</Han>
        {e.chu_nom_variants.length > 0 && (
          <Han className="text-2xl text-zinc-500">
            {t.variants}: {e.chu_nom_variants.join(" / ")}
          </Han>
        )}
        <p className="mt-2 text-lg">{e.translation}</p>
        {e.resolved_vietnamese && (
          <p className="text-sm text-zinc-500">
            {t.resolvedFrom} “{e.resolved_vietnamese}”
            {e.alternative_vietnamese.length > 0 &&
              ` · ${t.alternatives}: ${e.alternative_vietnamese.join(", ")}`}
          </p>
        )}
      </header>

      <section>
        <h2 className="mb-2 text-xl font-semibold">{t.characters}</h2>
        <ul className="space-y-3">
          {e.character_analysis.map((c, i) => (
            <CharacterCard key={`${c.character}-${i}`} c={c} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-semibold">{t.comparison}</h2>
        <p>{lc.overview}</p>
        {lc.han_viet_equivalent && (
          <p className="mt-2 text-sm">
            <span className="text-zinc-500">{t.hanVietEquivalent}:</span>{" "}
            <Han>{lc.han_viet_equivalent}</Han>
          </p>
        )}
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {lc.comparison_table.map((r, i) => (
            <li key={i} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
              <div className="font-semibold">{r.language}</div>
              <div>
                {r.term} <Han>{r.script}</Han>
              </div>
              <div className="text-zinc-500">{r.nuance}</div>
            </li>
          ))}
        </ul>
        {lc.collocations.length > 0 && (
          <>
            <h3 className="mt-4 font-semibold">{t.collocations}</h3>
            <ul className="mt-1 space-y-1 text-sm">
              {lc.collocations.map((c, i) => (
                <li key={i}>
                  {c.vietnamese} <Han>{c.chu_nom}</Han> – {c.translation}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {e.similar_words.length > 0 && (
        <section>
          <h2 className="mb-2 text-xl font-semibold">{t.similar}</h2>
          <ul className="flex flex-wrap gap-2">
            {e.similar_words.map((w, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => onSearch(w.vietnamese)}
                  title={`${w.relation}: ${w.translation}`}
                  className="min-h-11 rounded-full border border-zinc-300 px-4 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  {w.vietnamese} <Han>{w.chu_nom}</Han>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(q: string) {
    const text = q.trim();
    if (!text) return;
    setQuery(text);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, targetLang: "en" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? t.error);
      setEntry(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16">
      <div className="sticky top-0 z-10 -mx-4 bg-background px-4 pb-3 pt-4">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <p className="mb-3 text-sm text-zinc-500">{t.subtitle}</p>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            search(query);
          }}
          className="flex gap-2"
        >
          <input
            value={query}
            onChange={(ev) => setQuery(ev.target.value)}
            placeholder={t.placeholder}
            maxLength={100}
            aria-label={t.search}
            className="min-h-11 min-w-0 flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 dark:border-zinc-700"
          />
          <button
            type="submit"
            disabled={loading}
            className="min-h-11 rounded-lg bg-foreground px-5 text-background disabled:opacity-50"
          >
            {loading ? t.searching : t.search}
          </button>
        </form>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-red-600">
          {error}
        </p>
      )}
      {entry && <Entry e={entry} onSearch={search} />}
      <p className="mt-10 text-xs text-zinc-500">{t.disclaimer}</p>
    </main>
  );
}
