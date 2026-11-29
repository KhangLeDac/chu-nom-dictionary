# CLAUDE.md – Project Guidelines & Linguistic Architecture

## 1. Project Overview
This repository is a modern **Chữ Hán-Nôm Dictionary & East Asian Comparative Linguistics Web App**, built entirely in English (code, docs, UI, prompts, examples) and primarily for **English $\leftrightarrow$ Vietnamese** learners and researchers, with an extensible i18n-ready architecture so additional target/UI languages (e.g., German, French) can be toggled via an interface language switcher in the future.

## 2. Tech Stack & Architecture
- **Framework:** Next.js (App Router), TypeScript, Tailwind CSS
- **AI Backend:** Server-side Next.js Route Handler (`/api/analyze`) using the official `@anthropic-ai/sdk` (`claude-sonnet-4-5` or latest Sonnet model) with **Structured Outputs / Tool Use** to enforce a strict JSON schema.
- **State & Caching:** `localStorage` for search history and user preferences (e.g., interface/explanation language); designed for easy future migration to SQLite/Prisma caching.
- **Key Directories:**
  - `src/app/api/analyze/route.ts` – AI analysis endpoint
  - `src/lib/prompts.ts` – System prompts and dynamic language injection
  - `src/types/dictionary.ts` – Strict TypeScript interfaces for API responses
  - `docs/linguistic_reference_examples.md` – Few-shot linguistic reference examples

## 3. Essential Commands
- `npm run dev` – Start local development server
- `npm run build` – Production build (run after schema or API changes to verify types)
- `npm run lint` – Run ESLint checks

## 4. Core Functional & Linguistic Rules (CRITICAL)
1. **Bidirectional Input Handling (EN $\leftrightarrow$ VI):**
   - **Vietnamese Input (*Chữ Quốc Ngữ*):** Analyze the exact Vietnamese word, compound, or short phrase directly.
   - **English Input:** First resolve the English term into the most natural Vietnamese equivalent(s) (distinguishing between everyday *thuần Việt* and formal *Hán-Việt* if applicable), then perform the full Hán-Nôm and comparative analysis on the primary Vietnamese term (while listing alternative Vietnamese translations).
2. **Internationalization (i18n) & Interface Language Switcher:**
   - Default explanation and UI language is **English (`en`)**.
   - Never hardcode prompt language instructions or UI labels in a way that blocks future languages. Pass a `targetLang` parameter (e.g., `'en' | 'de'`) from the frontend language selector to `/api/analyze` so all definitions, radical breakdowns, and usage notes are generated in the selected UI language.
3. **Strict Hán-Việt vs. Thuần Việt Classification:**
   - Every character/syllable must be classified as either **`Từ Hán-Việt`** (Sino-Vietnamese, using traditional Hán characters) or **`Từ thuần Việt`** (indigenous Vietnamese, using phono-semantically created Nôm characters or phonetic loans).
   - Always provide common Nôm character variants in parentheses where attested (e.g., *xây dựng*: `𡏦堅` / `𡏦𥩯`).
4. **Structural & Radical Decomposition:**
   - Break down every character into its **semantic radical (Bộ thủ)** and **phonetic component (Phần âm)**, explaining how meaning and sound are encoded.
5. **Sinosphere Comparative Matrix (CN & JP):**
   - For every character, provide the **Chinese** cognate (Traditional, Simplified, Pinyin, example word) and **Japanese** cognate (Shinjitai Kanji, On-yomi, Kun-yomi, example compound).
   - If the Vietnamese input is purely indigenous (*thuần Việt*), explicitly provide its formal **Sino-Vietnamese (*Hán-Việt*) equivalent** for direct comparison with Chinese and Japanese cognates.

## 5. Typography & Unicode Standards (Mandatory)
- Many Chữ Nôm characters (e.g., `𠊛` *người*, `𣈜` *ngày*, `𡖈` *đêm*, `𡏦` *xây*) reside in **CJK Unified Ideographs Extension B–F (`U+20000`–`U+2FA1F`)**.
- Always apply the dedicated `.font-han-nom` CSS utility class to all Hán-Nôm text elements, backed by web fonts supporting Extension B–F (`Nom Na Tong`, `BabelStone Han`, `Noto Serif TC`, `Noto Serif SC`). Never rely on default sans-serif system fonts for Nôm characters.

## 6. Code & Security Conventions
- **API Security:** `ANTHROPIC_API_KEY` must strictly remain server-side in `.env.local` and never be exposed to client components.
- **Prompt Maintenance:** Whenever modifying `src/lib/prompts.ts` or the response schema in `src/types/dictionary.ts`, read `docs/linguistic_reference_examples.md` first to ensure output depth and formatting remain consistent.
## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
