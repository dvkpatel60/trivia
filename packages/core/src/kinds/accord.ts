import type { PuzzleKind } from "../kind.js";
import { at, NO_ANSWER } from "../kind.js";

/**
 * Two people, one device, and no right answer.
 *
 * The couple takes the phone in turn: one picks, the screen hides the
 * choice, the other picks. They score when the two picks match. Nothing is
 * authored as correct, so there is nothing to know and nothing to revise
 * for — the question is only ever how well the pair reads each other.
 *
 * Keeping both partners on one device is what lets this be an ordinary
 * kind. Scoring agreement *across* two players would need a grade that sees
 * two answers at once, which `PuzzleKind.grade` cannot express, plus a
 * notion of a pair that the engine does not have and a record in blob
 * storage that neither player owns. Here both picks arrive in one answer
 * from one player, so grading stays unary and the couple is one row on the
 * scoreboard without the engine having to learn what a couple is.
 */
export const accord: PuzzleKind<"accord"> = {
  id: "accord",
  name: "Accord",
  description: "Both of you pick. Match to score",
  icon: "wand",
  /* Two people have to answer in turn, so it needs roughly twice as long. */
  timeMultiplier: 2,
  itemsPerQuestion: 1,

  build(items, { rng }) {
    const item = at(items, 0, "accord");
    /*
     * Shuffling is safe here, and worth doing so the spine's four options
     * do not sit in the same order all evening: both partners read the same
     * shuffled list off the same screen, so the indices they pick stay
     * comparable.
     */
    const options = rng.shuffle([...item.options]);
    return {
      kind: "accord",
      prompt: item.prompt,
      view: { options },
      solution: { agreement: true },
    };
  },

  /*
   * The message carries both picks, because the disagreements are the
   * entire point of the evening and a bare "you disagreed" throws away the
   * only thing worth talking about afterwards.
   *
   * It keeps the {a} and {b} placeholders: the two partners' names are not
   * known here — the engine has no notion of a couple — so the screen that
   * displays this substitutes them, exactly as it does for the options.
   */
  grade(question, answer) {
    if (!answer || answer.a == null || answer.b == null) return NO_ANSWER;
    const pick = (i: number) => question.view.options[i] ?? "—";
    if (answer.a === answer.b) {
      return { fraction: 1, message: `You both said ${pick(answer.a)}.` };
    }
    return {
      fraction: 0,
      message: `{a} said ${pick(answer.a)}. {b} said ${pick(answer.b)}.`,
    };
  },

  describeSolution() {
    return "No right answer. You score when you both pick the same one.";
  },
};
