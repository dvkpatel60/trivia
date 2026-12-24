import type { CategorySet } from "@curio/core";

/**
 * The ways this pack sorts things.
 *
 * No decade set, deliberately. The pack's centre of gravity is 2000–2019
 * with a seam of older standards running through it, and a bucket labelled
 * "1970s" beside one labelled "2010s" would turn every sorting round into
 * the same date question the film pack already asks. Sorting by what a song
 * *is* — its form, its occasion, whose voice carries it — is the question
 * only a music pack can ask.
 */
export const categorySets: CategorySet[] = [
  {
    id: "genre",
    prompt: "What kind of song is it?",
    categories: [
      { id: "qawwali", label: "Qawwali & sufi", sub: "Call and response", color: "#e8679c" },
      { id: "item", label: "Item number", sub: "Stop the plot, start the dance", color: "#f0a63c" },
      { id: "ghazal", label: "Ghazal & semi-classical", sub: "Couplets, and restraint", color: "#7fd1c0" },
      { id: "rock", label: "Filmi rock & pop", sub: "Guitars in the playback booth", color: "#9b8cf0" },
    ],
  },
  {
    id: "mood",
    prompt: "When would you put this on?",
    categories: [
      { id: "wedding", label: "The wedding", sub: "Sangeet and baraat", color: "#f0a63c" },
      { id: "heartbreak", label: "Heartbreak", sub: "Played once, on repeat", color: "#8aa1c9" },
      { id: "party", label: "The dancefloor", sub: "Last hour of the night", color: "#e8679c" },
      { id: "devotional", label: "Devotional & patriotic", sub: "Hands up, eyes closed", color: "#7fd1c0" },
    ],
  },
  {
    id: "voices",
    prompt: "Whose voice is this?",
    categories: [
      { id: "lata", label: "Lata Mangeshkar", sub: "Six decades of it", color: "#7fd1c0" },
      { id: "kishore", label: "Kishore Kumar", sub: "The yodel", color: "#f0a63c" },
      { id: "arijit", label: "Arijit Singh", sub: "The 2010s ballad", color: "#8aa1c9" },
      { id: "shreya", label: "Shreya Ghoshal", sub: "Bhansali's find", color: "#e8679c" },
    ],
  },
];
