import type { ContentPack } from "@curio/core";

import { categorySets } from "./categories.js";
import { choice } from "./items/choice.js";
import { truefalse } from "./items/truefalse.js";
import { match } from "./items/match.js";
import { unscramble } from "./items/unscramble.js";
import { oddOneOut } from "./items/oddOneOut.js";
import { whoAmI } from "./items/whoAmI.js";
import { categorize } from "./items/categorize.js";
import { connections } from "./items/connections.js";
import { sequence } from "./items/sequence.js";

/**
 * Hindi film music, taken on its own terms.
 *
 * The film pack asks who directed it and what it took at the box office.
 * This one never asks either. A song outlives its film — half the standards
 * here belong to pictures nobody has sat through in thirty years — so the
 * questions are about the music: who wrote it, whose throat it came out of,
 * what form it takes, and which wedding it still gets played at.
 *
 * The span is the 2000s and 2010s, the same window as the film pack, with a
 * seam of older standards running through it: the Kishore, Lata, Rafi, Asha
 * and Burman records that never left the radio. Pitched for the person in
 * the room who actually knows this stuff — the easy anchor is there to be
 * recognised, and then the question gets harder.
 */
export const playbackPack: ContentPack = {
  id: "playback",
  name: "Playback",
  tagline: "The songs, not the films",
  blurb: "Who wrote it, who sang it, and which wedding it still gets played at.",
  atmosphere: {
    /*
     * Rose pulled almost to black.
     *
     * Not the film pack's marigold: that one is a hoarding on a street at
     * noon, and this is a dark room with a speaker in it. `stark` is the one
     * mood that pulls almost all the colour out of the surfaces, so the rose
     * does every bit of the work and reads as a level meter rather than as
     * stage lighting.
     */
    hue: 345,
    mood: "stark",
    signature: {
      accent: "#e8679c",
      support: "#7fd1c0",
      warn: "#f0a63c",
      extra: "#9b8cf0",
    },
    /* A mixing desk's grid, and the dark at the edges. */
    texture: ["grid", "vignette"],
    /* Sparks off a stage, under a night sky. */
    scenery: ["embers", "stars"],
    display: "fraunces",
  },
  categorySets,
  items: {
    choice,
    truefalse,
    match,
    unscramble,
    oddOneOut,
    whoAmI,
    categorize,
    connections,
    sequence,
  },
};

export default playbackPack;
