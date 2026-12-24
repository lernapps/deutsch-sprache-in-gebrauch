// Kopie aus lernapps/deutsch-woerter-und-sprachebenen (Branch work, Commit 9c01a9a).
/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";
import naeheRoh from "../data/regler-naehe.yaml?raw";
import {
  check,
  generate,
  reason,
  solution,
  TOLERANZ,
  wrong,
  type Fassung,
  type ReglerProps,
  type Task,
} from "./Regler.ts";

const gruppe = (botschaft: string, schalter?: (stufe: number) => string): Fassung[] =>
  [1, 2, 3, 4, 5].map((stufe) => ({
    botschaft,
    stufe,
    text: `${botschaft} ${stufe}`,
    zuLinks: stufe < 4 ? "L" : "-",
    zuRechts: stufe > 2 ? "R" : "-",
    ...(schalter ? { schalter: schalter(stufe) } : {}),
  }));

const props: ReglerProps = {
  modus: "einordnen",
  polpaar: "p",
  polpaare: [{ id: "p", links: "links", rechts: "rechts", linksSatz: "l", rechtsSatz: "r" }],
  fassungen: ["a", "b", "c", "d", "e"].flatMap((b) => gruppe(b)),
  texte: [
    { id: "zieht", text: "{text}: {merkmale} -> {pol}" },
    { id: "vergleich", text: "{a} / {b}" },
    { id: "schalter", text: "Schalter {text}" },
    { id: "gesucht-anders", text: "anders" },
  ],
};

const seeds = Array.from({ length: 300 }, (_, i) => i + 1);
const modi = ["einordnen", "fassung", "reihe"] as const;

describe("Regler", () => {
  it.each(modi)("%s: gleiche Aufgabe je Seed, Lösung richtig, falsche Antwort falsch", (modus) => {
    for (const seed of seeds) {
      const p = { ...props, modus };
      const task = generate(seed, p);
      expect(generate(seed, p)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toBeTruthy();
    }
  });

  it("einordnen: beide Enden sind dabei, alles Mitte besteht nie", () => {
    for (const seed of seeds) {
      const task = generate(seed, props);
      expect(task.items).toHaveLength(4);
      expect(task.items.map((f) => f.stufe)).toEqual(expect.arrayContaining([1, 5]));
      expect(new Set(task.items.map((f) => f.botschaft)).size).toBe(4);
      expect(check(task, { werte: [3, 3, 3, 3] })).toBe(false);
    }
  });

  const fest = (stufen: number[]): Task => ({
    ...generate(1, props),
    items: stufen.map((stufe, i) => ({ botschaft: "x", stufe, text: `${i}`, zuLinks: "-", zuRechts: "-" })),
  });

  it("einordnen: eine Stufe daneben zählt, aber die Reihenfolge muss stimmen", () => {
    const task = fest([1, 3, 4, 5]);
    expect(check(task, { werte: [2, 3, 4, 4] })).toBe(true);
    expect(check(task, { werte: [1, 2, 3, 5] })).toBe(true);
    // Stufe 3 und 4 vertauscht, jede für sich in der Toleranz
    expect(check(task, { werte: [1, 4, 3, 5] })).toBe(false);
    // Stufe 1 und 3 gleich gesetzt
    expect(check(task, { werte: [2, 2, 4, 5] })).toBe(false);
    expect(reason(task, { werte: [1, 4, 3, 5] }, props)).toBe("1 / 2");
  });

  it("fassung: die drei Fassungen haben genau eine in der Toleranz", () => {
    for (const seed of seeds) {
      const task = generate(seed, { ...props, modus: "fassung" });
      expect(task.items).toHaveLength(3);
      expect(task.items.filter((f) => Math.abs(f.stufe - (task.ziel ?? 0)) <= TOLERANZ)).toHaveLength(1);
    }
  });

  it("fassung nah: Nachbarstufe steht dabei und zählt nicht", () => {
    for (const seed of seeds) {
      const p = { ...props, modus: "fassung" as const, nah: true };
      const task = generate(seed, p);
      const nachbar = { 2: 3, 3: 2, 4: 5, 5: 4 }[task.ziel as 2 | 3 | 4 | 5];
      const i = task.items.findIndex((f) => f.stufe === nachbar);
      expect(i).toBeGreaterThanOrEqual(0);
      expect(check(task, { werte: [i] })).toBe(false);
      expect(check(task, solution(task))).toBe(true);
      expect(reason(task, { werte: [i] }, p)).toBeTruthy();
    }
  });

  it("fassung: die richtige Stelle wechselt", () => {
    const stellen = seeds.map((seed) => solution(generate(seed, { ...props, modus: "fassung" })).werte[0]);
    for (const stelle of [0, 1, 2]) expect(stellen.filter((s) => s === stelle).length).toBeGreaterThan(60);
  });

  it("fassung: eine Situation legt die Stufe fest", () => {
    const task = generate(1, { ...props, modus: "fassung", situationen: [{ text: "Brief.", stufe: 5 }] });
    expect(task.ziel).toBe(5);
    expect(task.situation).toBe("Brief.");
  });

  it("reihe: nie schon richtig vorgelegt", () => {
    for (const seed of seeds) {
      const task = generate(seed, { ...props, modus: "reihe" });
      expect(check(task, { werte: task.items.map((_, i) => i) })).toBe(false);
    }
  });

  it("zusammen: alle Äußerungen aus einer Gruppe", () => {
    const paar = { ...(props.polpaare[0] as ReglerProps["polpaare"][number]), zusammen: "ja" };
    for (const seed of seeds) {
      const task = generate(seed, { ...props, polpaare: [paar] });
      expect(new Set(task.items.map((f) => f.botschaft)).size).toBe(1);
    }
  });

  it("Schalter: muss stimmen und wird zuerst genannt", () => {
    const p: ReglerProps = {
      ...props,
      schalter: ["Laut", "Schrift"],
      fassungen: ["a", "b", "c", "d"].flatMap((b) => gruppe(b, (s) => (s > 3 ? "Schrift" : "Laut"))),
    };
    const task = generate(1, p);
    const richtig = solution(task);
    expect(check(task, richtig)).toBe(true);
    const falsch = { ...richtig, schalter: richtig.schalter?.map((w) => (w === "Laut" ? "Schrift" : "Laut")) };
    expect(check(task, falsch)).toBe(false);
    expect(reason(task, falsch, p)).toBe(`Schalter ${task.items[0]?.text}`);
  });
});

it("Nähe-Daten: jede Botschaft mit fünf Stufen, Laut und Schrift kommen bei Nähe und Distanz vor", () => {
  const daten: Fassung[] = parse(naeheRoh);
  const botschaften = [...new Set(daten.map((f) => f.botschaft))];
  for (const b of botschaften)
    expect(
      daten
        .filter((f) => f.botschaft === b)
        .map((f) => f.stufe)
        .toSorted((a, b) => a - b),
    ).toEqual([1, 2, 3, 4, 5]);
  for (const stufe of [1, 5])
    expect(new Set(daten.filter((f) => f.stufe === stufe).map((f) => f.schalter))).toEqual(
      new Set(["Laut", "Schrift"]),
    );
});

it("situation: nur die erlaubten Stufen zählen, jede andere hat eine Meldung", () => {
  const p: ReglerProps = {
    ...props,
    modus: "situation",
    situationen: [1, 2, 3, 4, 5].map((stufe) => ({
      text: `S${stufe}`,
      stufe,
      merkmale: "m",
      ...(stufe === 4 ? { auch: "3" } : {}),
    })),
    texte: [{ id: "stufe-daneben", text: "{stufe} {pol} {merkmale}" }],
  };
  const ziele = new Set<number>();
  for (const seed of seeds) {
    const task = generate(seed, p);
    ziele.add(task.ziel ?? 0);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const w of [1, 2, 3, 4, 5]) {
      const richtig = w === task.ziel || (task.ziel === 4 && w === 3);
      expect(check(task, { werte: [w] })).toBe(richtig);
      if (!richtig) expect(reason(task, { werte: [w] }, p)).toContain("m");
    }
  }
  expect(ziele.size).toBe(5);
});

it("nah mit Situationen: Situation und passende Botschaft erscheinen", () => {
  const p: ReglerProps = { ...props, modus: "fassung", nah: true, situationen: [{ text: "S", stufe: 4 }] };
  for (const seed of seeds) {
    const task = generate(seed, p);
    expect(task.situation).toBe("S");
    expect(task.ziel).toBe(4);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
});

it("fassung ohne Schalter zeigt keine Ortsangabe", () => {
  const { schalter: _, ...ohne } = props;
  const p: ReglerProps = { ...ohne, modus: "fassung" };
  for (const seed of seeds) for (const f of generate(seed, p).items) expect(f.text).not.toMatch(/^[^:„]+: /);
});
