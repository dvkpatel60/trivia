/**
 * The couples playlist: prompts for agreement scoring.
 *
 * These prompts have no authored solution: the score comes from the two
 * partners picking the same option as each other. That works as an ordinary
 * puzzle kind only because the couple shares one device, so both picks
 * arrive in a single answer and grading stays unary. See `kinds/accord.ts`
 * in the engine for why scoring agreement across two players would have
 * been a much larger change.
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
export type Side = "warmup" | "habits" | "history" | "honest" | "close";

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

/** Substitutes the pair's names into a prompt or option. */
export function withNames(text: string, a: string, b: string): string {
  return text.replaceAll("{a}", a).replaceAll("{b}", b);
}

export { playlist, SIDES } from "./prompts.js";
export { loversPack } from "./pack.js";
