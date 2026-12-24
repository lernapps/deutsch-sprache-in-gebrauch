---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 4 }
---

# Plan: deutsch-sprache-in-gebrauch, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder füllen Steckbriefe zu Wörtern aus, ordnen Äußerungen auf Regler und Schalter ein, wählen die passende Fassung und schreiben Nachrichten um. Sie lernen, woher Wörter kommen, wie sie sich ändern und welche Sprache zu Gegenüber und Situation passt (lernapps/apps#1494).

## Key decisions

- Archetyp Explainer, Format 2, `strand: deutsch/sprache`: Erklärseiten mit Übungen, so verlangt es das Issue.
- Nähe/Distanz nach Koch und Oesterreicher, Darstellung: K. Ulrich, M. Michalak (2019), „Konzeptionelle Mündlichkeit – Konzeptionelle Schriftlichkeit“, lesen.bayern.de (gelesen). Medium getrennt von der Haltung; Kontinuum, keine zwei Fächer. Kindern „Nähe“ und „Distanz“ erklären, die Fachwörter nur nennen.
- `scope`: ja, die App hat offene Aufgaben; jede Seite bekommt einen.
- Creator: Die fachlichen und didaktischen Checkpoints beantwortet die Orchestrator-Session; Freigabe, Rechte, Stil der Mensch.

## Notes

Kompetenzen aus der Lernlandkarte (alle 7-8, intern), je Kapitel:
1. `erbwort-lehnwort-fremdwort` (recap `ableitung`, `sprachen-vergleichen`)
2. `bedeutungswandel` (recap `mehrdeutige-woerter`)
3. `naehe-und-distanzsprache` (recap `muendlich-und-schriftlich`)
4. `jugendsprache` (recap `standard-und-bildungssprache`)
5. `sprachregister-waehlen`, `netiquette` (recap `standard-und-bildungssprache`, `muendlich-und-schriftlich`)
6. `kommunikationsmodell` (recap `gespraechsregeln`)

Komponenten:
- K-13 Regler: Kopie aus deutsch-woerter-und-sprachebenen, Branch work, 9c01a9a.
- K-14 Wortnetz: Kopie aus deutsch-woerter-und-sprachebenen (9c01a9a), dazu die neueren Korrekturen aus
  deutsch-verwandte-woerter-grossschreibung (work, 8f0ba70). Der Modus `steckbrief` ist in keiner App gebaut.
- `Kommunikationsmodell`: eigene Komponente.

Quellen: Lernlandkarte Deutsch; `.vibe/research-deutsch.md` in lernapps/apps (Zeilen zu #190 bis #203 gelesen);
Herkunft und Bedeutungswandel je Wort am DWDS (Etymologisches Wörterbuch nach Pfeifer), erreichbar, noch nicht
je Wort geprüft; Nähe/Distanz nach Koch und Oesterreicher (Primärtext nicht geöffnet).

Didaktik je Kompetenz (Weg zum Können; Fehlvorstellung):
- erbwort-lehnwort-fremdwort: Merkmale am Wort suchen, dann einordnen; „klingt deutsch, also Erbwort“.
- bedeutungswandel: früher und heute vergleichen, Art erfragen (mehr/weniger, besser/schlechter, Bild); „alte Bedeutung = falsche“.
- naehe-und-distanzsprache: erst Medium, dann Haltung, dann Kreuzfälle; „geschrieben = fern“.
- jugendsprache: Merkmale markieren, übersetzen; „Jugendsprache ist falsches Deutsch“.
- sprachregister-waehlen: Situation lesen, Stufe bestimmen, Fassung wählen; „höflich = möglichst geschraubt“.
- netiquette: was fehlt im Netz, Regel ableiten, Beitrag umschreiben; „im Netz gilt das nicht“.
- kommunikationsmodell: Stelle und Ursache im Dialog finden; „schuld ist immer der Empfänger“.

Umfang: alle 7 Bausteine; nicht: Wortfeld und mehrdeutige Wörter (E07, nur recap), Fremdwortschreibung (#1493),
Sprachwandel, Dialekt, Sach- und Beziehungsebene (#1501), Brief als Schreibform (#1495), Datenschutz (#1499).
Sprache: nur Deutsch. Keine Klassenstufe in Texten.

Seiten (Kapitelordner/Seite; jedes Kapitel beginnt mit einer Wiederholung „Das brauchst du hier“):
1. `herkunft`: wiederholung · erbwort-lehnwort-fremdwort (drei Gruppen, Steckbrief Herkunft) · fremdwoerter-erkennen
   (Merkmale, Anglizismen, offene Aufgabe)
2. `wandel`: wiederholung · frueher-und-heute (Steckbrief Zeitleiste) · art-des-wandels (offene Aufgabe)
3. `naehe`: wiederholung · medium-und-haltung (Schalter, dann Regler) · kreuzfaelle (beides, umschreiben)
4. `jugend`: wiederholung · merkmale · uebersetzen (beide Richtungen, wozu)
5. `register`: wiederholung · passend-waehlen (Situationen) · netiquette (Forenbeitrag umschreiben)
6. `missverstaendnis`: wiederholung · modell · ursachen (Dialog umschreiben)

Nicht geübte Voraussetzungen stehen nur in den Wiederholungen (ableitung, sprachen-vergleichen, mehrdeutige-woerter,
muendlich-und-schriftlich, standard-und-bildungssprache, gespraechsregeln).

- Prüfungen der ganzen App (Lernenden-Prüfer, Fachprüfer mit Regelwerk, Fable-Prüfer, Nachprüfung der beiden ersten):
  behoben. Fable: Regler-Stufen, verratende Etiketten, lösbare Zuordnungen, Steigerung (schwerere zweite Runden),
  offene Aufgaben, Länge der richtigen Option. Nachprüfung: Situationen in der schweren Runde, falsche
  Betonungsregel, unpassende Situationen und Lösungen, schwache Ablenker.
- Ansehen bei 360 px und Desktop: in Ordnung. Fund an der Vorlage: Ordnungsaufgaben brechen bei 360 px sehr schmal um.
- Offen und bewusst so: Im ersten Steckbrief nennt die Spur die Sprache (vom Orchestrator freigegeben, die zweite Runde
  ohne Spur prüft die Gruppe). Reglerstufen bei Situationen lassen Nachbarstufen zu, weil die Grenze fließend ist.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] (skipped: Aufgabe steht im Issue lernapps/apps#1494; Kompetenzen unter Notes) Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator-Session (für den Creator), 2026-12-24: Ja zu allen drei Punkten: Steckbrief als Erweiterung von K-14 (Herkunft am DWDS geprüft, als Quelle im Content-Guide), Modus situation bei K-13 (erst klare Pole, dann Mischfälle), Kommunikationsmodell als eigene Komponente. Vor den Begriffen Nähe/Distanz eine verlässliche Darstellung öffnen; das Fachwort nur nennen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn. Issue #1494, „Leitidee“ und „Didaktik“.
- Learners: subject, school year, prior knowledge. Deutsch als Muttersprache, Richtstufe 7-8 (intern); Vorwissen: E06, E07, E08.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises, die Apps aus Welle 1 und E07; Wortnetz und Regler tragen.
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments. siehe „Falsche Antwort“ je Kapitel im Issue und „Notes“.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests). aus Issue und Quellen, ich schreibe.
- Amount: how much content in the first version; what comes later. alle 7 Bausteine in Version 1.
- Languages: German only, or German and English. Never English only. nur Deutsch (Regeln des Epics).
- Look and feel: fixed by the archetype.
- Terms: the creator's words for the main things in the app, used everywhere. Steckbrief, Regler, Schalter, Nähe, Distanz, Erbwort, Lehnwort, Fremdwort, Sender, Nachricht, Empfänger.
- Finding the app: what teachers and parents would search for. Fremdwörter Lehnwörter, Bedeutungswandel, Jugendsprache, Netiquette, Kommunikationsmodell (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator-Session (für den Creator), 2026-12-24: Ja zum Plan. Jugendsprache ist eine Varietät mit Funktion (Zugehörigkeit, Abgrenzung, Spiel), kein Fehler und kein Witz; keine schnell veraltenden oder abwertenden Beispiele; Aufgaben fragen wozu und wann ein Ausdruck passt, nicht ob er richtig ist; Beispiele vorsichtig datieren.

### Content method

Muster (jedes Kapitel von erkennen → anwenden → offen; Optionen stets 4, Lösungsstelle wechselt, ein Test prüft die Verteilung):
- Einstiegsfrage (`single-choice`) zu Beginn jeder Seite, die Seite gibt danach die Antwort.
- Sortieren/Zuordnen (`matching`, `multiple-choice`, `true-false` mit Begründung) für Begriffe und Regeln.
- Komponentenaufgaben (generiert aus Daten) als Übungsvorrat.
- `open-task` mit 2–5 Prüfpunkten und Musterlösung am Ende jedes Kapitels.

Komponenten (Daten in `src/data/*.yaml`, alle Texte für Kinder als Props):
- `Wortnetz` (K-14, Kopie) + Modus `steckbrief`: Kind liest am Wort und an einer Spur ab, was ins Feld gehört
  (`herkunft`: Gruppe und Sprache; `wandel`: frühere Bedeutung oder Art). Prüft gegen die Wortliste; freie
  Begründungen prüft es nicht. Wortliste nur mit am DWDS (Pfeifer) geprüften Wörtern.
- `Regler` (K-13, Kopie) + Polpaare `naehe-distanz` (Schalter Laut/Schrift) und `jugend-standard`, neuer Modus
  `situation`. Prüft Stufe (±1) und Schalter; eigene Texte prüft es nicht.
- `Kommunikationsmodell` (neu): Dialog → Stelle und Ursache aus Listen; prüft gegen die Lösung der Aufgabe.
  Kein Baustein kann drei Felder mit zwei Wahlen und Meldung dazu zeigen, daher eigene Komponente.

Neue Kapitel: Ordner mit `chapter.yaml`, in `src/app.yaml` eintragen; neue Wörter/Dialoge als Datensätze.
Voraussetzungen ohne eigene Seite: je eine Wiederholung am Kapitelanfang (max. 2 Aufgaben).

Je Seite (Einstieg · Wechsel · Ertrag):
1. erbwort-lehnwort-fremdwort: „Welches Wort kam nie von woanders?“ · Steckbrief + Sortieren · drei Gruppen erkannt
2. fremdwoerter-erkennen: Wort mit fremder Endung finden · Merkmale, Hinweis-nicht-Beweis · offene Aufgabe Anglizismen
3. frueher-und-heute: „toll“ hieß? · Zeitleiste, Zuordnen · Steckbrieffeld Wandel
4. art-des-wandels: Vermutung zur Art · Fragen mehr/weniger, besser/schlechter, Bild · eigener Wandel beschreiben
5. medium-und-haltung: Chat: gesprochen oder geschrieben? · erst Schalter, dann Regler · Einordnen
6. kreuzfaelle: Radio-Nachrichten · beides zusammen · Chat↔Brief umschreiben
7. merkmale-jugendsprache: Satz mit „mega“ · Merkmale finden, Regler · Merkmale benennen
8. uebersetzen: übersetzen in beide Richtungen · wozu Jugendsprache · offene Aufgabe
9. passend-waehlen: Regler selbst schieben (`situation`) · Fassung wählen · Register wählen
10. netiquette: Was fehlt im Netz? · Regeln, Beiträge prüfen · Forenbeitrag höflich umschreiben
11. modell: Maus-Dialog · drei Felder · Stelle finden
12. ursachen: Ursachenliste · Kommunikationsmodell · Dialog umschreiben


## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Daten und Komponente Wortnetz (Kopie) mit Modus steckbrief, Musterseite herkunft/erbwort-lehnwort-fremdwort mit Wiederholung; zeigt: Steckbrief ausfüllen, sortieren, Rückmeldung mit Merkmal
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die anderen Seiten folgen diesem Muster. (Orchestrator für den Creator: Keks-Ablenker als echte Fehlschlüsse; spätere Runden entscheiden die Gruppe am Wort selbst, Grenzfälle wie Büro, Computer; Rückmeldung nennt das Merkmal.)
- [x] Kapitel herkunft: fremdwoerter-erkennen mit offener Aufgabe
- [x] Kapitel wandel: Wiederholung, frueher-und-heute, art-des-wandels mit Steckbrieffeld wandel
- [x] Komponente Regler (Kopie) mit Polpaar naehe-distanz; Kapitel naehe: Wiederholung, medium-und-haltung, kreuzfaelle
- [x] Kapitel jugend: Polpaar jugend-standard, merkmale, uebersetzen
- [x] Regler-Modus situation; Kapitel register: passend-waehlen, netiquette
- [x] Komponente Kommunikationsmodell; Kapitel missverstaendnis: modell, ursachen
- [x] Startseite, Glossar und Selbsteinschätzungen
- [x] Zwei Prüfer (Kind, Fachprüfung mit Regelwerk), Korrekturen, dann Fable-Prüfer, Korrekturen, Nachprüfung
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
