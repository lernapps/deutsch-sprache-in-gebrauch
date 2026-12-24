// Test von Wortnetz (K-14): Netze stimmen in sich, Lösung besteht, Fehler nicht, Meldungen ohne Platzhalter.
/// <reference types="vite-plus/client" />
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import netzeRoh from "../data/steckbriefe.yaml?raw";
import wandelRoh from "../data/steckbriefe-wandel.yaml?raw";
import meldungen from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Netz, type Props } from "./Wortnetz.ts";

const steckbriefe: Netz[] = parse(netzeRoh);
const herkunft: Props = { modus: "steckbrief", feld: "herkunft", netze: steckbriefe, texte: parse(meldungen) };

const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
};

test("Steckbriefe: eindeutige Einträge, jede Gruppe mit mindestens sechs Wörtern", () => {
  expect(new Set(steckbriefe.map((n) => n.id)).size).toBe(steckbriefe.length);
  for (const art of ["erbwort", "lehnwort", "fremdwort"])
    expect(steckbriefe.filter((n) => n.steckbrief?.herkunft?.art === art).length).toBeGreaterThanOrEqual(6);
  for (const n of steckbriefe) {
    const h = n.steckbrief?.herkunft;
    expect(h?.sprache === "keine").toBe(h?.art === "erbwort");
    // die Spur nennt die Gruppe nicht
    expect(h?.spur.toLowerCase()).not.toMatch(/erbwort|lehnwort|fremdwort/);
  }
});

test("steckbrief: Lösung richtig, falsche Antwort mit Meldung, alle Gruppen kommen vor", () => {
  const gruppen: Record<string, number> = {};
  for (let seed = 1; seed <= 600; seed++) {
    const task = generate(seed, herkunft);
    expect(generate(seed, herkunft)).toEqual(task);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    fertig(reason(task, wrong(task), herkunft));
    fertig(reason(task, [], herkunft));
    fertig(describe(task, herkunft, "de").task);
    fertig(describe(task, herkunft, "de").solution);
    const g = solution(task)[0] as string;
    gruppen[g] = (gruppen[g] ?? 0) + 1;
    // jede andere Wahl ist falsch und hat eine Meldung
    for (const gruppe of ["erbwort", "lehnwort", "fremdwort"])
      for (const sprache of ["keine", "latein", "franzoesisch", "englisch"]) {
        const a = [gruppe, sprache];
        const richtig = a.join() === solution(task).join();
        expect(check(task, a)).toBe(richtig);
        if (!richtig) fertig(reason(task, a, herkunft));
      }
  }
  for (const g of Object.values(gruppen)) expect(g).toBeGreaterThan(150);
});

const wandelNetze: Netz[] = parse(wandelRoh);
const wandel: Props = { modus: "steckbrief", feld: "wandel", netze: wandelNetze, texte: parse(meldungen) };
const ARTEN = ["erweiterung", "verengung", "verbesserung", "verschlechterung", "uebertragung"];

test("Wandel: jede Art mit mindestens drei Wörtern, drei verschiedene frühere Bedeutungen", () => {
  expect(new Set(wandelNetze.map((n) => n.id)).size).toBe(wandelNetze.length);
  for (const art of ARTEN)
    expect(wandelNetze.filter((n) => n.steckbrief?.wandel?.art === art).length).toBeGreaterThanOrEqual(3);
  for (const n of wandelNetze) {
    const w = n.steckbrief?.wandel;
    expect(new Set([w?.frueher, ...(w?.falsch ?? [])]).size).toBe(3);
  }
});

test("steckbrief wandel: Lösung richtig, jede andere Wahl falsch mit Meldung, alle Arten kommen vor", () => {
  const arten: Record<string, number> = {};
  const stellen = new Set<number>();
  for (let seed = 1; seed <= 600; seed++) {
    const task = generate(seed, wandel);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    fertig(describe(task, wandel, "de").task);
    fertig(describe(task, wandel, "de").solution);
    const [frueher, art] = solution(task) as [string, string];
    arten[art] = (arten[art] ?? 0) + 1;
    stellen.add(task.felder?.[0]?.optionen.findIndex((o) => o.id === frueher) ?? -1);
    for (const o of task.felder?.[0]?.optionen ?? [])
      for (const a of ARTEN) {
        const richtig = o.id === frueher && (a === art || !!task.auch?.includes(a));
        expect(check(task, [o.id, a])).toBe(richtig);
        if (!richtig) fertig(reason(task, [o.id, a], wandel));
      }
  }
  expect(stellen.size).toBe(3);
  expect(Object.keys(arten)).toHaveLength(5);
  for (const g of Object.values(arten)) expect(g).toBeGreaterThan(80);
});

test("steckbrief ohne Spur: nur Lehn- oder Fremdwort, beide kommen vor", () => {
  const p: Props = { ...herkunft, ohneSpur: true };
  const gruppen = new Set<string>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, p);
    expect(task.spur).toBeUndefined();
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    fertig(reason(task, wrong(task), p));
    gruppen.add(solution(task)[0] as string);
  }
  expect([...gruppen].toSorted((a, b) => a.localeCompare(b))).toEqual(["fremdwort", "lehnwort"]);
});
