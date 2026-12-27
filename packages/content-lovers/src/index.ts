/**
 * The couples playlist: prompts for agreement scoring.
 *
 * Not a `ContentPack`, and not registered in the pack registry — it cannot
 * be, yet. Every kind the engine ships grades one answer against an authored
 * solution, and these prompts have no solution: the score comes from the two
 * partners picking the same option as each other. That needs a relational
 * grade, which `PuzzleKind.grade(question, answer)` has no way to express.
 * So the content lands first and waits for the mode.
 *
 * ## Why every prompt is closed
 *
 * Agreement has to be exact to be gradeable. Free text turns "coffee",
 * "a latte" and "flat white, two sugars" into a judgement call the server
 * cannot make and the couple will argue about, so there is no free text
 * here: every prompt is four options and an index, and agreeing means
 * picking the same number. Four rather than two, because two options means
 * a couple who have never met agree half the time.
 *
 * ## Why the options say {a} and {b}
 *
 * This is the trap worth knowing about. The obvious option set for "who is
 * more likely to be late" is "You / Them / Both / Neither" — and it is
 * broken, because both partners read it on their own screen. If Priya means
 * herself by "You" and Sam means himself, then two people who agree
 * perfectly about who is late pick *opposite* options and score zero.
 *
 * So options are written in the third person with `{a}` and `{b}`
 * placeholders, and the renderer substitutes the pair's actual names before
 * either of them sees a screen. Both players then read the identical
 * sentence — "Priya / Sam / Both of them / Neither" — and agreement means
 * what it looks like.
 */

/** Which stretch of the playlist a prompt belongs to. */
export type Side = "warmup" | "habits" | "history" | "honest";

export interface AccordPrompt {
  /** May contain {a} and {b}. */
  prompt: string;
  /**
   * Exactly four, mutually exclusive, and between them covering the ground —
   * a couple forced to pick a box that is wrong for them will disagree over
   * a question neither of them got wrong. May contain {a} and {b}.
   */
  options: [string, string, string, string];
  side: Side;
}

export interface SideInfo {
  id: Side;
  title: string;
  blurb: string;
}

/**
 * The running order.
 *
 * It escalates on purpose. A pair who open on "who worries more about the
 * future" in front of other couples will close up; the same question four
 * rounds in, after they have been laughing about who loses their keys,
 * is the best question in the set.
 */
export const SIDES: SideInfo[] = [
  { id: "warmup", title: "Side A · Warm-up", blurb: "Nothing at stake. Get them laughing." },
  { id: "habits", title: "Side B · How you live", blurb: "The daily evidence." },
  { id: "history", title: "Side C · Your story", blurb: "How this started." },
  { id: "honest", title: "Side D · The honest round", blurb: "Gentle, and the point of the evening." },
];

/** Substitutes the pair's names into a prompt or option. */
export function withNames(text: string, a: string, b: string): string {
  return text.replaceAll("{a}", a).replaceAll("{b}", b);
}

export { playlist } from "./prompts.js";
