---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Pläne: `.vibe/plans/01-deutsch-sprache-in-gebrauch.md` (erste Version), `02-ueberarbeitung.md` (Umbau nach Nachtrag 7). Auftrag: lernapps/apps#1494 (gemeinsame Regeln des Epics in
#488, Spiegel in `docs/konzepte/epic/` des Branches `konzepte/deutsch` von lernapps/app-templates).

## Curriculum

Deutsch als Muttersprache; Orientierung ist die Lernlandkarte Deutsch (`strand: deutsch/sprache`). Keine
Klassenstufe in Titeln, Texten oder README. Vorwissen: Sprachen vergleichen, Wortfeld und mehrdeutige Wörter,
gesprochene und geschriebene Sprache, Sprachebenen, Gesprächsregeln (nur in Wiederholungen).

## Competencies

| Kapitel (Ordner) | Baustein | Seiten |
|---|---|---|
| `herkunft` | `erbwort-lehnwort-fremdwort` | `erbwort-lehnwort-fremdwort`, `fremdwoerter-erkennen` |
| `wandel` | `bedeutungswandel` | `frueher-und-heute`, `art-des-wandels` |
| `naehe` | `naehe-und-distanzsprache` | `medium-und-haltung`, `kreuzfaelle` |
| `jugend` | `jugendsprache` | `merkmale`, `uebersetzen` |
| `register` | `sprachregister-waehlen`, `netiquette` | `passend-waehlen`, `netiquette` |
| `missverstaendnis` | `kommunikationsmodell` | `modell`, `ursachen` |

Jedes Kapitel beginnt mit `wiederholung` (`recap`). Ihr `self-test` verlangt Anwenden oder Begründen an einem neuen Fall
(vier gleich gebaute Optionen, Lösungsstelle wechselt), kein Wiedererkennen.

## Content structure

Jede Inhaltsseite, in dieser Reihenfolge (Vorbild: Kapitel „Wandel“ in lernapps/deutsch-sprache-und-wirkung):

1. Ein Textblock: knüpft an die vorige Seite an und sagt, wozu das Kind es braucht, an einer Lage aus seinem Leben
   (nie „Hier lernst du“, nie „Rate:“).
2. `einstieg`: ein Fund (`example` oder Text) und eine Frage, bei der das Kind selbst etwas bemerkt.
3. `regel`: eine zusammenhängende Erklärung als Fließtext, die diesen Fund erklärt, mit genau einem **Merke:**.
   Definitionskarten nur für neue Fachwörter (Glossar), sie wiederholen nichts aus dem Text. Keine zweite Box oder
   Tabelle mit demselben Inhalt. Höchstens vier Text-/Definitionsblöcke am Stück, dann eine kleine Übung dazwischen.
4. `uebung`: begründen und anwenden. Überlappen Kategorien (fremde Merkmale, Arten des Wandels, Jugendmerkmale),
   ist die Überlappung selbst Thema der Aufgabe.
5. Am Ende jedes Kapitels (letzte Seite; `passend-waehlen` hat auch eine) `offen`: `open-task` mit abgedrucktem,
   ausgedachtem Material und Adressat, die mehr verlangt als die Aufgaben davor. 3–4 Prüfpunkte nennen den Inhalt,
   der an diesem Material stehen muss (nie nur „begründe mit weil“). Die Musterlösung erfüllt genau diese Punkte.

## Terminology

„du“; einfache Sprache. Verwendet: Erbwort, Lehnwort, Fremdwort, Herkunft, Bedeutungswandel (Erweiterung,
Verengung, Verbesserung, Verschlechterung, Übertragung), Steckbrief, Regler, Schalter, Nähe, Distanz (die
Fachwörter „Nähesprache“, „Distanzsprache“, „konzeptionell mündlich/schriftlich“ nur nennen), Register,
Jugendsprache, Standardsprache, Netiquette, Sender, Nachricht, Empfänger. Nomen (nicht Substantiv).
Jugendsprache ist eine Varietät mit Funktion (Zugehörigkeit, Abgrenzung, Spiel), nie Fehler oder Witz. Aufgaben
fragen, wozu und wann ein Ausdruck passt, nicht ob er „richtig“ ist. Keine belasteten Wörter (z. B. Weib, Dirne),
keine abwertenden Beispiele, keine echten Personen oder Marken.

## Exercise patterns

- Einstieg: Fund plus `single-choice` oder `multiple-choice` mit 4 Optionen.
- Begriffe und Regeln: `matching`, `multiple-choice`, `true-false`.
- `Wortnetz`, Modus `steckbrief` (Kapitel herkunft, wandel): Daten `src/data/steckbriefe.yaml`.
- `Regler` (naehe, jugend, register): Daten `src/data/regler-*.yaml`.
- `Regler` Modus `situation` (Seite `passend-waehlen`): Situation lesen, Stufe einstellen; Daten
  `regler-situationen-klar.yaml` und `-misch.yaml`. Modus `fassung`: ohne Schalter fällt die Ortsangabe vor dem
  Doppelpunkt weg; `botschaften` je Situation so wählen, dass Inhalt und Medium passen. Eine Botschaft hat auf
  allen Stufen denselben Inhalt.
- `Kommunikationsmodell` (missverstaendnis): Daten `src/data/gespraeche.yaml` (Seite `modell`, `nurStelle`) und
  `src/data/gespraeche-ursachen.yaml` (Seite `ursachen`), verschiedene Gespräche.
- Zweite, schwerere Runde nach der ersten: `Regler` mit `nah: true` (Nachbarstufe als Ablenker), `Wortnetz` mit
  `ohneSpur: true` (Lehn- oder Fremdwort am Wort).
- Offen: `open-task` (siehe Content structure).

Optionen: immer 4 bei `single-choice`; die richtige steht an wechselnder Stelle. Die Laufzeit
mischt je Aufgabe fest, die Quellreihenfolge ist also nicht die angezeigte: nach dem Build in `_site/` nachsehen.
Ablenker stammen aus demselben Wort, Satz oder Text. Die Rückmeldung nennt Probe oder Merkmal, nie die Lösung.

Gruppe entscheiden: Die Spur darf die Sprache nennen. Spätere Runden lassen die Gruppe am Wort selbst entscheiden,
auch an Grenzfällen (Schreibung angepasst, Betonung oder Aussprache fremd, z. B. „Büro“, „Computer“); die
Rückmeldung nennt das entscheidende Merkmal. Ablenker sind echte Fehlschlüsse („steht im Duden“, „englisch, also
Lehnwort“), keine, die niemand glaubt. Absurde Sätze nur in generierten Übungen. Zweideutige Aufgaben nehmen beide
Lesarten an oder werden eindeutig. Ein Begriff oder Werkzeug erscheint erst auf der Seite, die es einführt. Eigene
Komponenten speichern nichts. Tatsachen sind an einer Quelle belegt.

## Figures

Keine Bilder. Die Komponenten zeichnen Steckbrief, Zeitleiste, Regler und Modell mit den Farben der Runtime.

## Sources

- Herkunft und Bedeutungswandel: DWDS, Etymologisches Wörterbuch nach W. Pfeifer (`https://www.dwds.de/wb/<Wort>`).
  Nur Wörter mit dort eindeutiger Herkunft. Umstrittenes bleibt draußen.
- Nähe und Distanz: K. Ulrich, M. Michalak (2019), „Konzeptionelle Mündlichkeit – Konzeptionelle
  Schriftlichkeit“, lesen.bayern.de, nach Koch und Oesterreicher.
- Schreibung: Amtliches Regelwerk und Wörterverzeichnis.

## Adding a chapter or round

Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen; 2 Übungen je Seite in
`selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt; Daten als Datensätze in
`src/data/`; Komponenten nur kopieren oder erweitern; `scope` je Seite; `npx --no -- lernapps check`; Commit.

## Rules learned from mistakes

- Die richtige Option ist nicht durchweg die längste; Ablenker gleich lang und gleich gebaut.
- Regler `situation`: nur die erlaubten Stufen zählen (`stufe`, `auch`), kein pauschaler Spielraum.
- Etiketten in Fassungen nennen das Medium nicht („Auf dem Display“ statt „Chat“).
- Matching nicht über gemeinsame Wörter oder Buchstaben lösbar.
- Zu jeder neuen Aufgabe prüfen, ob die Antwort direkt darüber steht (Beispielwörter nicht wiederverwenden).
- Die Probe im Modell: „Hätte es auch jemand falsch verstanden, der alles Vorausgesetzte weiß und gut zuhört?“ Stellen in den Daten folgen ihr.
