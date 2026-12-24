// Eigene Komponente dieser App: An einem Gespräch wird bestimmt, wo (Sender, Nachricht, Empfänger) und warum es kippt.
// Daten: ein Gespräch je Zeile. Mehrere Antworten können richtig sein (stellen, ursachen: durch Leerzeichen getrennt).
import { text, zufall } from "./Zufall.ts";

export const STELLEN = ["sender", "nachricht", "empfaenger"] as const;
export const URSACHEN = ["mehrdeutig", "vorwissen", "ton", "unvollstaendig", "zuhoeren"] as const;

export interface Gespraech {
  id: string;
  sender: string;
  empfaenger: string;
  satz: string;
  meint: string;
  versteht: string;
  /** Die richtigen Stellen, durch Leerzeichen getrennt; die erste ist die Lösung. */
  stellen: string;
  ursachen: string;
  /** Die Frage, die das Missverständnis verhindert hätte. */
  frage: string;
}

export interface Props {
  gespraeche: Gespraech[];
  texte: { id: string; text: string }[];
  /** Nur nach der Stelle fragen (bevor die Ursachen eingeführt sind). */
  nurStelle?: boolean;
}

export interface Task {
  gespraech: Gespraech;
  stellen: { id: string; name: string }[];
  ursachen: { id: string; name: string }[];
}

/** `[Stelle, Ursache]`. */
export type Answer = string[];

const liste = (s: string) => s.split(" ");

export function generate(seed: number, props: Props): Task {
  const z = zufall(seed);
  // erst die Ursache ziehen, dann das Gespräch: so kommt jede Ursache gleich oft
  const ursache = z.wahl([...new Set(props.gespraeche.map((g) => liste(g.ursachen)[0]))]);
  const gespraech = z.wahl(props.gespraeche.filter((g) => liste(g.ursachen)[0] === ursache));
  const name = (art: string, id: string) => ({ id, name: text(props.texte, `modell.${art}.${id}`) });
  return {
    gespraech,
    stellen: STELLEN.map((id) => name("stelle", id)),
    ursachen: props.nurStelle ? [] : URSACHEN.map((id) => name("ursache", id)),
  };
}

const stelleRichtig = (task: Task, a: string | undefined) => liste(task.gespraech.stellen).includes(a ?? "");
const ursacheRichtig = (task: Task, a: string | undefined) => liste(task.gespraech.ursachen).includes(a ?? "");

export const check = (task: Task, answer: Answer | undefined): boolean =>
  !!answer && stelleRichtig(task, answer[0]) && (!task.ursachen.length || ursacheRichtig(task, answer[1]));

export const solution = (task: Task): Answer => {
  const stelle = liste(task.gespraech.stellen)[0] as string;
  return task.ursachen.length ? [stelle, liste(task.gespraech.ursachen)[0] as string] : [stelle];
};

export const wrong = (task: Task): Answer => {
  const stelle = STELLEN.find((s) => !stelleRichtig(task, s)) as string;
  return task.ursachen.length ? [stelle, URSACHEN.find((u) => !ursacheRichtig(task, u)) as string] : [stelle];
};

export function reason(task: Task, answer: Answer, props: Props): string | undefined {
  if (!answer[0] || (task.ursachen.length && !answer[1]))
    return text(props.texte, task.ursachen.length ? "modell.fehlt" : "modell.fehlt.stelle");
  if (check(task, answer)) return undefined;
  const g = task.gespraech;
  const id = stelleRichtig(task, answer[0]) ? "modell.falsch.ursache" : "modell.falsch.stelle";
  return text(props.texte, id, { satz: g.satz, frage: g.frage });
}

export const unanswered = (props: Props): string =>
  text(props.texte, props.nurStelle ? "modell.fehlt.stelle" : "modell.fehlt");

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const g = task.gespraech;
  const [, u] = solution(task) as [string, string | undefined];
  const alle = (liste_: typeof task.stellen, ids: string) =>
    liste(ids)
      .map((id) => nenn(liste_, id))
      .join(" oder ");
  const nenn = (l: Task["stellen"], id: string) => l.find((x) => x.id === id)?.name ?? id;
  return {
    task: `${text(props.texte, task.ursachen.length ? "modell.auftrag" : "modell.auftrag.stelle")} ${g.sender}: „${g.satz}“ ${g.sender} ${text(props.texte, "modell.meint")} ${g.meint} ${g.empfaenger} ${text(props.texte, "modell.versteht")} ${g.versteht}`,
    solution: `${alle(task.stellen, g.stellen)}${u ? `; ${alle(task.ursachen, g.ursachen)}` : ""}. ${g.frage}`,
  };
}

export const about = {
  task: "Ein kurzes Gespräch mit einem Missverständnis. Das Kind bestimmt, ob es beim Sender, bei der Nachricht oder beim Empfänger kippt und woran es liegt, dann drückt es „Prüfen“.",
  answer: "Eine Stelle und eine Ursache.",
  correct: "Manchmal sind zwei Stellen oder Ursachen vertretbar; beide zählen.",
  mistakes: ["Dem Empfänger die Schuld geben, obwohl der Sender etwas weggelassen hat."],
};
