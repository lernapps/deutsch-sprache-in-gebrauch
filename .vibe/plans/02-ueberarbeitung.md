---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Jede Inhaltsseite sagt, wozu sie da ist, führt von einem Fund zu einer zusammenhängenden Erklärung und endet im Kapitel mit einer offenen Aufgabe, deren Antwort das Kind am Inhalt prüfen kann (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` von `main` statt `increment/...`: Vorgabe der Orchestrator-Session.
- Umbau aller 12 Inhaltsseiten; die 6 Wiederholungen bleiben: kurz, ohne Doppelungen.
- Komponenten, Datendateien, Aufgaben-ids der Selbsteinschätzung und Quellen bleiben, wo sie passen.

## Notes

**Bestand** (alle Seiten gelesen): kein Anschluss und kein Wozu im ersten Absatz; Einstieg meist Raten statt Fund;
Erklärung in Karten, Tabelle und Kästen mehrfach; offene Aufgaben ohne abgedrucktes Material, Checklisten nach Form.
Kategorien mit Überschneidung: fremde Merkmale (Qualität: Endung und Betonung), Arten des Wandels (drei
verschiedene Fragen), Jugendmerkmale (Herkunft, Form, Bedeutung, Wirkung). Diese Überschneidung wird Thema.

**Didaktik je Seite** (Fund · Erklärung · offene Aufgabe):
1. erbwort-lehnwort-fremdwort: „Mauer“ und „Restaurant“ kamen beide von außen, nur eins merkt man · geerbt oder geholt,
   und wenn geholt: angepasst oder nicht.
2. fremdwoerter-erkennen: „Film“ und „Team“, beide englisch, nur eins klingt fremd · vier Prüfstellen, mehrere zugleich,
   Hinweis, kein Beweis · offen: Tom will alle „Wörter von anderswo“ vom Schulfest-Plakat streichen; ihm an Keks,
   Team, Küche, halbieren antworten.
3. frueher-und-heute: ausgedachter Ritter lebt „im Elend“ und schläft weich · Wort bleibt, Sinn wandert, Verwandte
   verraten den alten Sinn.
4. art-des-wandels: vier Wörter, was hat sich verändert · drei Fragen (wie viel? wie gut? Bild?), eine Antwort kann
   zu mehreren passen, das Bild entscheidet · offen: Fehler auf dem Wandposter einer Mitschülerin (Hochzeit, Maus,
   folgen) berichtigen.
5. medium-und-haltung: Chat klingt wie Reden, Radionachricht wie Gelesenes · zwei unabhängige Fragen.
6. kreuzfaelle: dieselbe Absage zweimal · Inhalt bleibt, Schalter und Regler einzeln stellen · offen: Sprachnachricht
   „Training fällt aus“ als Aushang für die Eltern.
7. merkmale: Nachricht mit vier auffälligen Stellen · Merkmale beantworten verschiedene Fragen; wozu die Sprache dient.
8. uebersetzen: wörtlich übersetzen misslingt („das Lied feier ich“) · Sinn übertragen · offen: Nachricht an die Oma,
   dazu Urteil, ob im Klassenchat alles übersetzt werden muss.
9. passend-waehlen: zwei Entwürfe an die Schulleiterin · Wer, wo, wozu · offen: beide Entwürfe beurteilen, eigenen
   schreiben.
10. netiquette: derselbe Satz gesprochen und getippt · was im Netz fehlt, daraus folgen die Regeln · offen: als
    Moderation auf einen Forenbeitrag antworten.
11. modell: Maus · Sender, Nachricht, Empfänger mit der Probe „hätte es jeder falsch verstanden?“.
12. ursachen: dreimal dieselbe Nachricht scheitert verschieden · fünf Ursachen, hergeleitet aus den drei Stellen ·
    offen: Gruppenchat mit drei Fehlerquellen und neuem Kind.

**Umfang:** Aufbau, Erklärtexte, Einstiege, offene Aufgaben; geschlossene Aufgaben nur, wo sie doppeln, verraten oder
überlappen. Keine neuen Kapitel, Bausteine oder Komponenten. Sprache nur Deutsch.

**Quellen:** wie bisher (DWDS/Pfeifer, Ulrich/Michalak, Regelwerk). Neu nur „halbieren“: DWDS, Wortzerlegung
„halb -ieren“ (geöffnet 2026-12-26). Alle anderen Fakten stehen schon in der App. Lage, Personen, Nachrichten:
ausgedacht.

**Ungeprüft (guess):** dass Kinder die Überschneidung der Merkmale als Aufgabe gut annehmen; ob die Laufzeit Material
in `open-task` wie gewünscht zeigt (wird in der Vorschau geprüft).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] (skipped: README gelesen: nichts Neues, das diese Überarbeitung braucht (keine neuen Bausteine der Laufzeit nötig)) Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Seitenaufbau wie Vorbild, vorhandene Aufgabentypen und Komponenten) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator-Session (für den Creator), 2026-12-26: Ja zu Recherche und Plan. Bei Tom nennt die Checkliste, dass Keks und Küche längst eingedeutscht sind (Lehnwort) und Team erkennbar fremd (Fremdwort), mit Quelle DWDS. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Auftrag (Orchestrator für den Creator): „Überarbeite ‚Sprache in Gebrauch‘ … nach Nachtrag 7 der gemeinsamen Regeln.“
- Creator (Nachtrag 7): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt.
  Dafür werden viele Boxen aneinandergereiht“; offene Aufgaben „zu unkonkret“.
- Überarbeitung darf live gehen, wenn sie für die Orchestrator-Session schlüssig ist; den Merge macht sie.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Aufgabenart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Plan ging mit der Recherche in einer Nachricht an die Orchestrator-Session) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator-Session (für den Creator), 2026-12-26: Ja zu Recherche und Plan ... Weiter bis Fertig ohne Zwischenstopp.

### Content method

Seitenaufbau (neu im Inhaltsleitfaden): Anschluss und Wozu · Fund (Text/Beispiel + eine Frage) · eine Erklärung im
Fließtext mit höchstens einem Merksatz · Übung (vorhandene Fragetypen, `Wortnetz`, `Regler`, `Kommunikationsmodell`) ·
am Kapitelende `open-task` mit abgedrucktem Material, inhaltlicher Checkliste, Musterlösung. Definitionskarte nur für
ein neues Fachwort. Keine neuen Komponenten oder Muster.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel herkunft (Musterkapitel): beide Seiten nach Nachtrag 7, offene Aufgabe Schulfest-Plakat (selbst, nicht parallel)
- [x] Kapitel wandel: beide Seiten, drei Fragen statt fünf Schubladen, offene Aufgabe Wandposter (selbst)
- [x] Kapitel naehe: beide Seiten, offene Aufgabe Aushang (selbst)
- [x] Kapitel jugend: beide Seiten, Merkmale dürfen sich überlappen, offene Aufgabe Oma-Nachricht (selbst)
- [x] Kapitel register: beide Seiten, offene Aufgaben Entwürfe und Moderation (selbst)
- [x] Kapitel missverstaendnis: beide Seiten, Ursachen aus den drei Stellen, offene Aufgabe Gruppenchat (selbst)
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator-Session (für den Creator): Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Creator (über die Orchestrator-Session): „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“. PR #3 gemergt.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert: Titel und Kurzbeschreibung bleiben) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Checkpoints Recherche und Plan (Orchestrator-Session), Veröffentlichen (PR #3 gemergt, Lauf „Pages“ erfolgreich, neue Inhalte unter der Adresse der App gesehen). Abschluss-PR: schwerere Selbsttests der Wiederholungen.

### Creator turns after the plan

Keine Nachricht des Creators; zwei der Orchestrator-Session („Weiter“ nach einem Nutzungslimit; Abschluss-PR mit schwereren Selbsttests).

### Where I had to guess

- Branch `ueberarbeitung` statt `increment/…` (Vorgabe der Orchestrator-Session).
- Definitionskarten neben dem Fließtext behalten, weil nur sie das Glossar füllen.
- Überlappende Kategorien als eigene Aufgaben (guess).
- Nicht geändert: „Aufgabe Nr. …“ und die allgemeine Rückmeldung bei Zuordnungen kommen aus der Laufzeit.
- Selbsttests der Wiederholungen im Abschluss-PR auf Anwenden umgestellt; nicht durch Prüfer gelesen.
- Der Plan geht über den Abschluss-PR nach `main`, nicht durch einen Push.
