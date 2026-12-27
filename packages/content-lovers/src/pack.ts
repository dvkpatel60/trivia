import type { AccordItem, ContentPack } from "@curio/core";

import { playlist, SIDES } from "./prompts.js";

/**
 * The playlist, as a pack the engine can deal.
 *
 * Ordered by side rather than shuffled into one bag: the running order is
 * the design. A pair who open on "who worries more about what's coming" in
 * front of other couples will close up, where the same question four rounds
 * in — after they have been laughing about who loses their keys — is the
 * best question in the set. The engine draws rounds in order from the pool,
 * so sorting here is what makes the evening escalate.
 */
const ORDER = new Map(SIDES.map((side, i) => [side.id, i]));

const accord: AccordItem[] = [...playlist]
  .sort((a, b) => (ORDER.get(a.side) ?? 0) - (ORDER.get(b.side) ?? 0))
  .map((p) => ({ prompt: p.prompt, options: [...p.options], side: p.side }));

/**
 * Trivia where neither of you can revise.
 *
 * The only pack with no facts in it. Every other topic rewards knowing
 * something about the world; this one only asks how well two people read
 * each other, and the couple is always the authority on the answer.
 */
export const loversPack: ContentPack = {
  id: "lovers",
  name: "Two of Us",
  tagline: "Nothing to revise for",
  blurb: "Four options, two of you, one phone. You score when you match.",
  atmosphere: {
    /*
     * Deep red, by candlelight.
     *
     * `warm` rather than `enigmatic` because the evening is meant to be
     * easy: the surfaces keep enough colour that the room feels lit rather
     * than secretive, which is the opposite of what a quiz usually wants.
     */
    hue: 14,
    mood: "warm",
    signature: {
      accent: "#e2725b",
      support: "#c9a227",
      warn: "#b0405a",
      extra: "#8f7bd4",
    },
    texture: ["nightGlow", "vignette"],
    /* Candles, and the sparks off them. Both already in the vocabulary. */
    scenery: ["candles", "embers"],
    display: "cormorant",
  },
  /*
   * One couple, one phone, and no clock.
   *
   * Everything here is a setup the pack cannot work without. `local` is
   * the only pacing that passes a single device between two people, and a
   * live game would hand each of them their own screen, where picking
   * twice and agreeing with yourself is meaningless.
   *
   * The timer and the bonuses go off for a different reason: they are
   * wrong for what this is for. A couple racing a countdown to earn a
   * speed bonus on "who finds it harder to ask for help" is the opposite
   * of the exercise, and a streak multiplier turns knowing each other into
   * a combo meter.
   */
  play: {
    pacings: ["local"],
    config: { timerOn: false, speedBonus: false, streakBonus: false, passScreen: false },
  },
  items: { accord },
};

export default loversPack;
