# Project Plan: Chữ Hán-Nôm Dictionary & Language Analysis App

## 1. Project Goal & Vision
Build a modern web app that converts Vietnamese words and sentences into **Chữ Hán-Nôm** and delivers in-depth East Asian language analysis in **English** (default), with German selectable as an alternative interface/output language.

### Core Features (MVP)
* **Input:** Vietnamese words, compounds, or short sentences (*Chữ Quốc Ngữ*).
* **Chữ Hán-Nôm display:** Large, easily readable rendering of the standard spelling, including common Nôm variants.
* **Translation & nuance:** Precise English meaning plus contextual register (everyday vs. elevated/formal language).
* **Per-character analysis:**
  * Distinction between **Từ Hán-Việt** (Sino-Vietnamese) and **Từ thuần Việt** (native Vietnamese, written in Nôm).
  * Breakdown into **semantic radical (Bộ thủ)** and **phonetic component (Phần âm)**.
  * **Chinese counterpart:** traditional form, simplified form, Pinyin, and meaning.
  * **Japanese counterpart:** Kanji (Shinjitai/Kyūjitai), On'yomi, Kun'yomi, and an example word.
* **Cross-language comparison & usage:** How the term is used in Vietnam, China, and Japan (including the Sino-Vietnamese equivalent for purely native everyday words), plus typical word combinations.
* **Search history:** Local storage (`localStorage`) of recently searched vocabulary.
* **Similar-word suggestions:** While typing, and again on the result page, the app proposes related words, drawn from a graph of word and character relationships:
  * Words sharing the same character, semantic radical, or phonetic component (e.g. *kết nối* → *kết hợp*, *kết quả*, *liên kết*).
  * Hán-Việt ↔ thuần Việt equivalents (e.g. *kết nối* ↔ *kết hợp*).
  * Collocations and near-synonyms.
  * Clicking a suggestion runs a new search. An optional interactive graph view (`react-force-graph` / Cytoscape.js) shows the same relations visually.
* **Mobile compatibility:** The app must be fully usable on phones and tablets, not just desktop (mobile-first, responsive design):
  * Tailwind mobile-first breakpoints; single-column layout on small screens, with the per-character analysis cards stacked and the comparison table scrollable or collapsed into cards.
  * Touch-friendly controls (tap targets of at least 44×44 px), a sticky search input, and suggestions that work with the on-screen keyboard (including Vietnamese IME input with diacritics).
  * Chữ Hán-Nôm characters stay large and legible on small screens; web fonts are subsetted or lazy-loaded to keep mobile load times low.
  * The graph view supports touch gestures (pinch-to-zoom, tap to select) or falls back to a simple list on very small screens.
  * Correct `viewport` meta tag, no horizontal scrolling, and testing on real devices or browser device emulation (e.g. iPhone SE width of 375 px up to desktop).
  * Optional: make it an installable PWA (manifest + service worker) for home-screen use and offline access to the search history.
* **Language switcher (final step):** The entire app is built and shipped in **English** first. At the end, a UI language switcher adds **German** (`en` | `de`), switching both the interface labels and the language of the generated analysis.

> **Note:** English is the default and only language during development. The plan, code, UI, JSON schema keys, and few-shot examples are all in English. German is added last (see Phase 4) as a pure i18n layer, so no feature may hardcode English strings in components or prompts.

---

## 2. Tech Stack & Architecture (VS Code + Claude)
* **Framework:** Next.js (App Router) with TypeScript
* **Styling:** Tailwind CSS
* **AI backend:** Next.js API route (`/api/analyze`) using the **Anthropic API** (`claude-sonnet-5-5`) with *structured outputs / tool use* to guarantee valid JSON responses.
* **Font support (critical!):** Include web fonts such as `Nom Na Tong` or `BabelStone Han` (plus `Noto Serif SC / TC / JP`) so that rare Nôm characters from the Unicode blocks *CJK Unified Ideographs Extension B–F* (e.g. 𠊛, 𢞅, 𣈜, 𧹤) are not rendered as empty boxes (`□`).

---

## 3. Step-by-Step Implementation in VS Code

### Phase 1: Project Setup
1. Open the project folder (e.g. `chu-nom-dictionary`) in VS Code.
2. Keep this file (`project-plan.md`) in the project root.
3. Start Claude in VS Code (via **Claude Code** in the terminal with `claude`, or an extension such as **Cline**).
4. *(Optional dev tooling)* Install **Graphify** so Claude can query a knowledge graph of this codebase instead of grepping (`pip install graphifyy`, then `graphify install`, then `/graphify .` in Claude Code). This is a development aid only and is unrelated to the app's own word graph. Best done once the Next.js scaffold exists (after Phase 2).

### Phase 2: Let Claude Generate the Scaffold
Enter the following prompt in your Claude chat:

> **Prompt to Claude:**
> "Read the file `project-plan.md` completely and implement the project it describes in the current folder as a Next.js app (App Router, TypeScript, Tailwind CSS).
> - Implement the API route `/api/analyze` with the Anthropic SDK. It should read `ANTHROPIC_API_KEY` from `.env.local` and enforce the JSON schema defined in Section 4.
> - Use the few-shot examples from Section 5 as a reference in the system prompt so the linguistic depth is matched exactly.
> - Make the UI mobile-first and responsive as described under "Mobile compatibility".
> - Include suitable fallback fonts for Chữ Nôm (Extension B–F) in the CSS.
> - Create a `.env.local.example`, install all dependencies, and start the development server."

### Phase 3: Add the API Key & Test
1. Rename `.env.local.example` to `.env.local`.
2. Enter your key: `ANTHROPIC_API_KEY=sk-ant-...`
3. Open `http://localhost:3000` and test the app with a mix of words such as *kết nối*, *áp dụng*, *trí tuệ*, and *củ lạc*.

### Phase 4: Add German as an Interface Language (last step)
1. Make sure all UI strings already live in `locales/en.json` (no hardcoded strings in components).
2. Add `locales/de.json` and a language switcher (`en` | `de`) in the header; persist the choice in `localStorage`.
3. Pass `targetLang` (`'en' | 'de'`) from the frontend to `/api/analyze`; the system prompt instructs the model to write all free-text fields (translation, meanings, structure, nuance, collocation translations) in that language. Schema keys stay English.
4. Add German versions of the few-shot examples (or instruct the model to translate the free text) and test with the same sample words.

### Phase 5: Planned Extensions (Backlog)
* **Local cache (SQLite / Prisma):** Store already-queried vocabulary locally to cut load times to ~0 ms and save API costs.
* **Word graph & suggestions-as-you-type:** Persist every analyzed entry as nodes and edges (word ↔ character ↔ radical/phonetic component, plus `similar_words` relations). Once the cache grows, the input box can autocomplete and suggest similar words from the local graph with no API call; the API's `similar_words` fills the graph for new entries.
* **Reading practice / flashcard mode:** A practice mode that shows sentences or vocabulary in Chữ Nôm only, revealing *Chữ Quốc Ngữ* and the translation on click.
* **Anki export:** CSV download of saved vocabulary.

---

## 4. JSON Output Schema for `/api/analyze`

```json
{
  "input": "string (original input in Quốc Ngữ)",
  "chu_nom_standard": "string (standard spelling in Chữ Hán-Nôm)",
  "chu_nom_variants": ["string (alternative spellings)"],
  "translation": "string (translation & nuance of meaning, in the selected targetLang; English by default)",
  "character_analysis": [
    {
      "syllable": "string (Vietnamese syllable)",
      "character": "string (Hán-Nôm character)",
      "variants": ["string"],
      "type": "Từ Hán-Việt | Từ thuần Việt | Hán-Việt Việt hóa",
      "meaning": "string (meaning of this individual character)",
      "structure": "string (explanation of semantic radical and phonetic component)",
      "radical": "string (semantic radical, e.g. 糸)",
      "phonetic_component": "string (phonetic component, e.g. 内, or null)",
      "chinese": {
        "traditional": "string",
        "simplified": "string",
        "pinyin": "string",
        "example": "string"
      },
      "japanese": {
        "kanji": "string",
        "on_yomi": "string",
        "kun_yomi": "string",
        "example": "string"
      }
    }
  ],
  "language_comparison": {
    "overview": "string (comparison of usage in VN, CN, and JP)",
    "han_viet_equivalent": "string (if the input is thuần Việt: the elevated Hán-Việt counterpart, otherwise null)",
    "comparison_table": [
      {
        "language": "Vietnamese | Chinese | Japanese",
        "term": "string",
        "script": "string",
        "nuance": "string"
      }
    ],
    "collocations": [
      {
        "vietnamese": "string",
        "chu_nom": "string",
        "translation": "string (in the selected targetLang)"
      }
    ]
  },
  "similar_words": [
    {
      "vietnamese": "string (Quốc Ngữ)",
      "chu_nom": "string",
      "relation": "shared_character | shared_radical | shared_phonetic | han_viet_equivalent | synonym | collocation",
      "shared_element": "string (the character/radical/component they share, or null)",
      "translation": "string (in the selected targetLang)"
    }
  ]
}
```

---

## 5. Few-Shot Examples for the System Prompt
These examples give the AI a quality standard for the depth of analysis. (Free-text content is in English, the default output language. German variants are added in Phase 4.)

### Example 1: Mixed compound (*kết nối*)
* **Chữ Hán-Nôm:** 結𬘯 (variants: 結𧶄 / 結餒)
* **Translation:** to connect, connection, networking
* **Characters:**
  * **Kết (結):** *Từ Hán-Việt*. Radical 糸 (silk/thread). Meaning: to bind, tie, join together. CN: 结 / 結 (*jié*, e.g. 结合 *jiéhé*). JP: 結 (*ketsu*, Kun: *musu-bu*, e.g. 結合 *ketsugō*).
  * **Nối (𬘯):** *Từ thuần Việt* (genuine Nôm character). Radical 糸 (silk/thread) + phonetic component 内 (*nội* → *nối*). Meaning: to link up, continue, splice.
* **Language comparison:** In Chinese and Japanese, "to connect/combine" is usually expressed with the purely Sino-xenic compound 結合 (*jiéhé* / *ketsugō* / Viet. *kết hợp*), whereas everyday Vietnamese combines the Hán verb *kết* with the native *nối*.

### Example 2: Purely Sino-Vietnamese word (*áp dụng*)
* **Chữ Hán-Nôm:** 套用
* **Translation:** to apply, to put into practice, to implement
* **Characters:**
  * **Áp (套):** *Từ Hán-Việt*. Radical 大 above 長 (cover/sheath). CN: 套 (*tào*). JP: 套 (*tō*).
  * **Dụng (用):** *Từ Hán-Việt*. Radical 用. CN: 用 (*yòng*). JP: 用 (*yō*, Kun: *mochi-iru*).
* **Language comparison:** In Vietnamese, *áp dụng* (套用) is the universal standard word for "to apply" (methods, rules, laws). In Chinese, 套用 (*tàoyòng*) often carries the nuance of applying something formulaically or mechanically, while 应用 (*yìngyòng*) is used for applying in general. Japanese uses 適用 (*tekiyō*, legal/systemic) or 応用 (*ōyō*, practical application).
