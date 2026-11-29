# Projektplan: Chữ-Hán-Nôm Wörterbuch & Sprachanalyse-App

## 1. Projektziel & Vision
Entwicklung einer modernen Web-App, die vietnamesische Vokabeln und Sätze in **Chữ Hán-Nôm** überträgt und tiefgehende ostasiatische Sprachanalysen auf Deutsch liefert. 

### Kernfunktionen (MVP)
* **Eingabe:** Vietnamesische Wörter, Komposita oder kurze Sätze (*Chữ Quốc Ngữ*).
* **Chữ-Hán-Nôm-Darstellung:** Große, gut lesbare Anzeige der Standard-Schreibweise inklusive gängiger Nôm-Varianten.
* **Übersetzung & Nuance:** Präzise deutsche Bedeutung sowie Kontextualisierung (Alltagssprache vs. gehobene/formelle Sprache).
* **Einzelzeichen-Analyse:**
  * Unterscheidung zwischen **Từ Hán-Việt** (sino-vietnamesisch) und **Từ thuần Việt** (indigenes Nôm).
  * Aufschlüsselung nach **Sinn-Radikal (Bộ thủ)** und **Lautträger (Phần âm)**.
  * **Chinesisches Analogon:** Langzeichen, Kurzzeichen, Pinyin und Bedeutung.
  * **Japanisches Analogon:** Kanji (Shinjitai/Kyūjitai), On-Yomi, Kun-Yomi und Beispielwort.
* **Sprachvergleich & Gebrauch:** Einordnung der Verwendung in Vietnam, China und Japan (inkl. sino-vietnamesischem Äquivalent bei rein vietnamesischen Alltagswörtern) sowie typische Wortkombinationen.
* **Suchhistorie:** Lokale Speicherung (`localStorage`) der zuletzt gesuchten Vokabeln.

---

## 2. Tech-Stack & Architektur (VS Code + Claude)
* **Framework:** Next.js (App Router) mit TypeScript
* **Styling:** Tailwind CSS
* **KI-Backend:** Next.js API-Route (`/api/analyze`) mit der **Anthropic API** (`claude-sonnet-4-5`) und *Structured Outputs / Tool Use* für garantierte JSON-Antworten.
* **Schriftarten-Support (Kritisch!):** Einbindung von Webfonts wie `Nom Na Tong` oder `BabelStone Han` (plus `Noto Serif SC / TC / JP`), damit seltene Nôm-Zeichen aus den Unicode-Blöcken *CJK Unified Ideographs Extension B–F* (z. B. 𠊛, 𢞅, 𣈜, 𧹤) nicht als leere Kästchen (`□`) dargestellt werden.

---

## 3. Schritt-für-Schritt-Umsetzung in VS Code

### Phase 1: Projekt-Setup
1. Neuen Ordner anlegen (z. B. `chu-nom-dictionary`) und in VS Code öffnen.
2. Diese Datei (`projektplan-chu-nom.md`) im Hauptverzeichnis des Ordners ablegen.
3. Claude in VS Code starten (über **Claude Code** im Terminal mit `claude` oder über eine Extension wie **Cline**).

### Phase 2: Grundgerüst von Claude generieren lassen
Gib folgenden Befehl in deinen Claude-Chat ein:

> **Prompt an Claude:**
> „Lies die Datei `projektplan-chu-nom.md` vollständig durch und setze das dort beschriebene Projekt im aktuellen Ordner als Next.js-App (App Router, TypeScript, Tailwind CSS) um.
> - Implementiere die API-Route `/api/analyze` mit dem Anthropic SDK, die `ANTHROPIC_API_KEY` aus `.env.local` nutzt und das unten definierte JSON-Schema erzwingt.
> - Nutze die Few-Shot-Beispiele aus Abschnitt 5 als Referenz im System-Prompt, damit die linguistische Tiefe exakt getroffen wird.
> - Binde passende Fallback-Schriftarten für Chữ Nôm (Extension B–F) im CSS ein.
> - Lege eine `.env.local.example` an, installiere alle Abhängigkeiten und starte den Entwicklungsserver.“

### Phase 3: API-Key hinterlegen & Testen
1. Benenne `.env.local.example` in `.env.local` um.
2. Trage deinen Key ein: `ANTHROPIC_API_KEY=sk-ant-...`
3. Öffne `http://localhost:3000` und teste die App mit gemischten Wörtern wie *kết nối*, *áp dụng*, *trí tuệ* und *củ lạc*.

### Phase 4: Geplante Erweiterungen (Backlog)
* **Lokaler Cache (SQLite / Prisma):** Bereits abgefragte Vokabeln lokal speichern, um Ladezeiten auf 0 ms zu senken und API-Kosten zu sparen.
* **Lesetraining / Karteikarten-Modus:** Ein Übungsmodus, bei dem Sätze oder Vokabeln nur in Chữ Nôm angezeigt werden und *Chữ Quốc Ngữ* sowie die Übersetzung erst per Klick eingeblendet werden.
* **Anki-Export:** CSV-Download-Funktion für gespeicherte Vokabeln.

---

## 4. Definiertes JSON-Output-Schema für `/api/analyze`

```json
{
  "eingabe": "string (Original-Eingabe in Quốc Ngữ)",
  "chu_nom_standard": "string (Standard-Schreibung in Chữ Hán-Nôm)",
  "chu_nom_varianten": ["string (Alternative Schreibweisen)"],
  "uebersetzung_de": "string (Deutsche Übersetzung & Bedeutungsnuance)",
  "zeichen_analyse": [
    {
      "silbe": "string (Vietnamesische Silbe)",
      "zeichen": "string (Hán-Nôm-Zeichen)",
      "varianten": ["string"],
      "typ": "Từ Hán-Việt | Từ thuần Việt | Hán-Việt Việt hóa",
      "bedeutung": "string (Bedeutung dieses Einzelzeichens)",
      "struktur": "string (Erklärung von Sinn-Radikal und Lautträger)",
      "chinesisch": {
        "langzeichen": "string",
        "kurzzeichen": "string",
        "pinyin": "string",
        "beispiel": "string"
      },
      "japanisch": {
        "kanji": "string",
        "on_yomi": "string",
        "kun_yomi": "string",
        "beispiel": "string"
      }
    }
  ],
  "sprachvergleich": {
    "einordnung": "string (Vergleich des Gebrauchs in VN, CN und JP)",
    "han_viet_aequivalent": "string (Falls Eingabe thuần Việt ist: gehobenes Hán-Việt-Pendant, sonst null)",
    "vergleichstabelle": [
      {
        "sprache": "Vietnamesisch | Chinesisch | Japanisch",
        "begriff": "string",
        "schriftzeichen": "string",
        "nuance": "string"
      }
    ],
    "wortkombinationen": [
      {
        "vietnamesisch": "string",
        "chu_nom": "string",
        "deutsch": "string"
      }
    ]
  }
}
```

---

## 5. Few-Shot-Beispiele für den System-Prompt
Diese Beispiele dienen der KI als Qualitätsstandard für die Tiefe der Analyse:

### Beispiel 1: Gemischtes Kompositum (*kết nối*)
* **Chữ Hán-Nôm:** 結𬘯 (Varianten: 結𧶄 / 結餒)
* **Übersetzung:** verbinden, Verbindung, Vernetzung
* **Zeichen:**
  * **Kết (結):** *Từ Hán-Việt*. Radikal 糸 (Seide/Faden). Bedeutung: binden, verknüpfen, zusammenfügen. CN: 结 / 結 (*jié*, z. B. 结合 *jiéhé*). JP: 結 (*ketsu*, Kun: *musu-bu*, z. B. 結合 *ketsugō*).
  * **Nối (𬘯):** *Từ thuần Việt* (echtes Nôm-Zeichen). Radikal 糸 (Seide/Faden) + Lautträger 内 (*nội* -> *nối*). Bedeutung: fortsetzen, anknüpfen.
* **Sprachvergleich:** Während im Chinesischen und Japanischen für „verbinden/kombinieren“ meist das rein sino-oxenische Kompositum 結合 (*jiéhé* / *ketsugō* / vietn. *kết hợp*) genutzt wird, kombiniert das Vietnamesische im Alltag das Hán-Verb *kết* mit dem indigenen *nối*.

### Beispiel 2: Rein sino-vietnamesisches Wort (*áp dụng*)
* **Chữ Hán-Nôm:** 套用
* **Übersetzung:** anwenden, zur Anwendung bringen, umsetzen
* **Zeichen:**
  * **Áp (套):** *Từ Hán-Việt*. Radikal 大 über 長 (Hülle/Überzug). CN: 套 (*tào*). JP: 套 (*tō*).
  * **Dụng (用):** *Từ Hán-Việt*. Radikal 用. CN: 用 (*yòng*). JP: 用 (*yō*, Kun: *mochi-iru*).
* **Sprachvergleich:** Im Vietnamesischen ist *áp dụng* (套用) das universelle Standardwort für „anwenden“ (von Methoden, Regeln, Gesetzen). Im Chinesischen hat 套用 (*tàoyòng*) oft die Nuance von „schablonenhaft/mechanisch übernehmen“, während für allgemeines Anwenden 应用 (*yìngyòng*) genutzt wird. Im Japanischen nutzt man dafür 適用 (*tekiyou*, rechtlich/systemisch) oder 応用 (*ōyō*, praktische Anwendung).