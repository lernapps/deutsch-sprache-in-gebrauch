// Test von Kommunikationsmodell: Gespräche stimmen in sich, Lösung besteht, Fehler nicht, Meldungen ohne Platzhalter.
/// <reference types="vite-plus/client" />
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import gespraecheRoh from "../data/gespraeche.yaml?raw";
import ursachenRoh from "../data/gespraeche-ursachen.yaml?raw";
import texteRoh from "../data/modell-texte.yaml?raw";
import {
  check,
  describe,
  generate,
  reason,
  solution,
  STELLEN,
  URSACHEN,
  wrong,
  type Props,
} from "./Kommunikationsmodell.ts";

const props: Props = { gespraeche: parse(gespraecheRoh), texte: parse(texteRoh) };
const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]|modell\./);
};

test("Gespräche: eindeutige Einträge, gültige Stellen und Ursachen, je Ursache zwei", () => {
  expect(new Set(props.gespraeche.map((g) => g.id)).size).toBe(props.gespraeche.length);
  for (const g of props.gespraeche) {
    for (const s of g.stellen.split(" ")) expect(STELLEN).toContain(s);
    for (const u of g.ursachen.split(" ")) expect(URSACHEN).toContain(u);
  }
  for (const u of URSACHEN)
    expect(props.gespraeche.filter((g) => g.ursachen.startsWith(u)).length).toBeGreaterThanOrEqual(2);
});

test("Lösung richtig, jede Wahl außerhalb der erlaubten falsch mit Meldung, alle Ursachen kommen vor", () => {
  const ursachen = new Set<string>();
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, props);
    expect(generate(seed, props)).toEqual(task);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    fertig(reason(task, wrong(task), props));
    fertig(reason(task, [], props));
    fertig(describe(task, props, "de").task);
    fertig(describe(task, props, "de").solution);
    ursachen.add(solution(task)[1] as string);
    for (const s of STELLEN) for (const u of URSACHEN) if (!check(task, [s, u])) fertig(reason(task, [s, u], props));
  }
  expect(ursachen.size).toBe(URSACHEN.length);
});

test("Gespräche der Ursachen-Seite: gültig, je Ursache zwei, Lösung besteht", () => {
  const p: Props = { ...props, gespraeche: parse(ursachenRoh) };
  for (const u of URSACHEN)
    expect(p.gespraeche.filter((g) => g.ursachen.startsWith(u)).length).toBeGreaterThanOrEqual(2);
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, p);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
});

test("nurStelle: nur die Stelle zählt", () => {
  const p: Props = { ...props, nurStelle: true };
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, p);
    expect(task.ursachen).toEqual([]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    fertig(reason(task, wrong(task), p));
    fertig(reason(task, [], p));
    fertig(describe(task, p, "de").solution);
  }
});
