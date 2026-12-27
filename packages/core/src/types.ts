import type { Atmosphere } from "./atmosphere.js";
import type { MischiefMode } from "./mischief.js";
import type { ArtDirection, GeneratedArt } from "./art.js";

/**
 * The vocabulary every other package speaks.
 *
 * A note on the shape of `Question`: the answer to a puzzle lives in a single
 * `solution` field rather than being scattered across the question object.
 * That is deliberate. Publishing a question to a client is `toPublicQuestion`,
 * which drops exactly one key. There is no list of secret field names to keep
 * in sync, so a new puzzle kind cannot leak its answer by forgetting to
 * register a field.
 */

/** A picture, diagram, or other visual a puzzle can hang off. */
export interface MediaRef {
  /** Absolute URL, app-relative path, or data URI. */
  src: string;
  /** Required: puzzles are unplayable for screen-reader users without it. */
  alt: string;
  /** Attribution, shown on the reveal screen rather than during play. */
  credit?: string;
  /** width / height, used to reserve layout space before the image loads. */
  aspect?: number;
}

export type PuzzleKindId =
  | "accord"
  | "choice"
  | "truefalse"
  | "match"
  | "unscramble"
  | "oddOneOut"
  | "whoAmI"
  | "categorize"
  | "connections"
  | "sequence"
  | "imageChoice";

/* ── authored content, one shape per kind ─────────────────────────────── */

export interface ChoiceItem {
  prompt: string;
  options: string[];
  /** Index into `options` as authored; shuffled at generation time. */
  answer: number;
  note?: string;
  media?: MediaRef;
  /** Author's escape hatch: keep the item in the file but out of rotation. */
  retired?: boolean;
}

export interface TrueFalseItem {
  statement: string;
  answer: boolean;
  /** Shown when the player gets it wrong; explains the trap. */
  note?: string;
  retired?: boolean;
}

export interface MatchItem {
  left: string;
  right: string;
  retired?: boolean;
}

export interface UnscrambleItem {
  word: string;
  hint: string;
  retired?: boolean;
}

export interface OddOneOutItem {
  items: string[];
  answer: number;
  why: string;
  retired?: boolean;
}

export interface WhoAmIItem {
  /** Ordered vague to obvious. Answering early scores more. */
  clues: string[];
  options: string[];
  answer: number;
  retired?: boolean;
}

export interface CategorizeItem {
  label: string;
  /** Which of the pack's category sets this belongs to. */
  set: string;
  /** Must match a category id declared by that set. */
  category: string;
  retired?: boolean;
}

export interface ConnectionsItem {
  /** Four groups of four that share something the player has to spot. */
  groups: Array<{ label: string; members: string[] }>;
  retired?: boolean;
}

export interface SequenceItem {
  title: string;
  /** Authored in the correct order; shuffled at generation time. */
  items: string[];
  retired?: boolean;
}

export interface ImageChoiceItem {
  prompt: string;
  media: MediaRef;
  options: string[];
  answer: number;
  note?: string;
  retired?: boolean;
  /**
   * Present when the picture is generated rather than drawn by hand.
   *
   * `media.src` must then be `artPath(pack.id, art.id)` — asserted in a test,
   * so an item cannot drift away from the file the generator writes for it.
   */
  art?: GeneratedArt;
}

/**
 * A couples prompt: four options and no right answer.
 *
 * The score comes from both partners picking the same option as each other,
 * so nothing here is authored as correct. `prompt` and `options` may contain
 * `{a}` and `{b}`, which the renderer replaces with the two partners' names
 * before either of them sees a screen — "You" and "Them" cannot work on a
 * shared device, because each partner reads them as pointing the other way.
 */
export interface AccordItem {
  prompt: string;
  options: string[];
  /** Which stretch of the playlist it belongs to, for ordering. */
  side?: string;
  retired?: boolean;
}

export interface AccordView {
  options: string[];
}

export interface AccordSolution {
  /**
   * There is no authored answer, and this says so in the type.
   *
   * The key exists because `Question` requires one and `toPublicQuestion`
   * strips it; there is simply nothing secret inside for once.
   */
  agreement: true;
}

/** Both partners' picks, taken in turn on the one device. */
export interface AccordAnswer {
  a: number | null;
  b: number | null;
}

export interface ItemFor {
  accord: AccordItem;
  choice: ChoiceItem;
  truefalse: TrueFalseItem;
  match: MatchItem;
  unscramble: UnscrambleItem;
  oddOneOut: OddOneOutItem;
  whoAmI: WhoAmIItem;
  categorize: CategorizeItem;
  connections: ConnectionsItem;
  sequence: SequenceItem;
  imageChoice: ImageChoiceItem;
}

/* ── what the player sees ─────────────────────────────────────────────── */

export interface ChoiceView {
  options: string[];
}
export interface TrueFalseView {
  statement: string;
}
export interface MatchView {
  left: string[];
  right: string[];
}
export interface UnscrambleView {
  tiles: string[];
  length: number;
}
export interface OddOneOutView {
  options: string[];
}
export interface WhoAmIView {
  clues: string[];
  options: string[];
}
export interface CategorizeView {
  labels: string[];
  categories: Category[];
}

export interface ConnectionsView {
  /** All members, shuffled together. The whole puzzle is un-mixing them. */
  tiles: string[];
  groupSize: number;
  groupCount: number;
}
export interface SequenceView {
  items: string[];
}
export interface ImageChoiceView {
  options: string[];
}

export interface ViewFor {
  accord: AccordView;
  choice: ChoiceView;
  truefalse: TrueFalseView;
  match: MatchView;
  unscramble: UnscrambleView;
  oddOneOut: OddOneOutView;
  whoAmI: WhoAmIView;
  categorize: CategorizeView;
  connections: ConnectionsView;
  sequence: SequenceView;
  imageChoice: ImageChoiceView;
}

/* ── what only the grader sees ────────────────────────────────────────── */

export interface ChoiceSolution {
  correct: number;
  note?: string;
}
export interface TrueFalseSolution {
  correct: boolean;
  note?: string;
}
export interface MatchSolution {
  /** left label -> right label */
  truth: Record<string, string>;
}
export interface UnscrambleSolution {
  word: string;
}
export interface OddOneOutSolution {
  correct: number;
  why: string;
}
export interface WhoAmISolution {
  correct: number;
}
export interface CategorizeSolution {
  /** Category id per label, positionally aligned with `view.labels`. */
  truth: string[];
}

export interface ConnectionsSolution {
  groups: Array<{ label: string; members: string[] }>;
}
export interface SequenceSolution {
  /** Correct final position for each item in `view.items`. */
  positions: number[];
}
export interface ImageChoiceSolution {
  correct: number;
  note?: string;
}

export interface SolutionFor {
  accord: AccordSolution;
  choice: ChoiceSolution;
  truefalse: TrueFalseSolution;
  match: MatchSolution;
  unscramble: UnscrambleSolution;
  oddOneOut: OddOneOutSolution;
  whoAmI: WhoAmISolution;
  categorize: CategorizeSolution;
  connections: ConnectionsSolution;
  sequence: SequenceSolution;
  imageChoice: ImageChoiceSolution;
}

/* ── what the player sends back ───────────────────────────────────────── */

export interface ChoiceAnswer {
  choice: number;
}
export interface TrueFalseAnswer {
  value: boolean;
}
export interface MatchAnswer {
  pairs: Array<[string, string]>;
}
export interface UnscrambleAnswer {
  word: string;
}
export interface OddOneOutAnswer {
  choice: number;
}
export interface WhoAmIAnswer {
  choice: number;
  /** 0-based index of the last clue revealed when they committed. */
  clueIndex: number;
}
export interface CategorizeAnswer {
  /** Category id per label, positionally aligned with `view.labels`. */
  assignments: string[];
}

export interface ConnectionsAnswer {
  /** The groupings the player committed to, as sets of tile labels. */
  groups: string[][];
}
export interface SequenceAnswer {
  /** Item indices in the order the player arranged them. */
  order: number[];
}
export interface ImageChoiceAnswer {
  choice: number;
}

export interface AnswerFor {
  accord: AccordAnswer;
  choice: ChoiceAnswer;
  truefalse: TrueFalseAnswer;
  match: MatchAnswer;
  unscramble: UnscrambleAnswer;
  oddOneOut: OddOneOutAnswer;
  whoAmI: WhoAmIAnswer;
  categorize: CategorizeAnswer;
  connections: ConnectionsAnswer;
  sequence: SequenceAnswer;
  imageChoice: ImageChoiceAnswer;
}

/* ── questions ────────────────────────────────────────────────────────── */

export interface Question<K extends PuzzleKindId = PuzzleKindId> {
  kind: K;
  prompt: string;
  media?: MediaRef[];
  view: ViewFor[K];
  /** Stripped by `toPublicQuestion` before a question crosses the wire. */
  solution: SolutionFor[K];
}

export type PublicQuestion<K extends PuzzleKindId = PuzzleKindId> = Omit<Question<K>, "solution">;

export type AnyQuestion = { [K in PuzzleKindId]: Question<K> }[PuzzleKindId];
export type AnyPublicQuestion = { [K in PuzzleKindId]: PublicQuestion<K> }[PuzzleKindId];
export type AnyAnswer = AnswerFor[PuzzleKindId];

/* ── grading ──────────────────────────────────────────────────────────── */

export interface GradeResult {
  /** 0..1. Partial credit is normal for match, categorize, and sequence. */
  fraction: number;
  /** Player-facing explanation, shown whether they were right or wrong. */
  message: string;
}

/* ── content packs ────────────────────────────────────────────────────── */

export interface Category {
  id: string;
  label: string;
  /** Optional flavour line, e.g. a house's animal. */
  sub?: string;
  color?: string;
}

/**
 * One way of sorting things.
 *
 * A pack declares several: witches by house, creatures by nature, places by
 * where they are. A sorting question draws its items from a single set, so
 * the buckets on screen always belong together.
 */
export interface CategorySet {
  id: string;
  /** The question, in the pack's own words: "Sort each one into a house." */
  prompt: string;
  categories: Category[];
}

/**
 * How a pack wants to be played, for the ones that only work one way.
 *
 * Most packs are indifferent: any pacing, any settings, and the host
 * decides. A pack whose whole premise depends on the setup — two people
 * sharing one phone, say — would otherwise be selectable in a live game
 * where it quietly falls apart, so it can say so here and the server will
 * hold it to it.
 */
export interface PackPlay {
  /** Pacings this pack may be played at. Absent means all of them. */
  pacings?: Pacing[];
  /** Settings the pack insists on, applied over whatever the host sent. */
  config?: Partial<GameConfig>;
}

export interface ContentPack {
  /** Present when the pack only makes sense played a particular way. */
  play?: PackPlay;
  id: string;
  name: string;
  tagline: string;
  blurb: string;
  /** The mood the app derives this pack's whole palette and type from. */
  atmosphere: Atmosphere;
  /** Shared art direction for this pack's generated picture rounds. */
  art?: ArtDirection;
  /** Required if the pack ships `categorize` items. */
  categorySets?: CategorySet[];
  items: { [K in PuzzleKindId]?: Array<ItemFor[K]> };
}

/* ── game configuration ───────────────────────────────────────────────── */

/**
 * How a game is paced.
 *
 * - `live`  — everyone answers the same question at the same time, on a
 *             shared server deadline. A party in one room or one call.
 * - `async` — the host opens a round and each player plays it whenever they
 *             like, on their own clock. A group chat over hours or days.
 * - `local` — one device, passed around. Never touches the network.
 */
export type Pacing = "live" | "async" | "local";

export interface GameConfig {
  packId: string;
  pacing: Pacing;
  rounds: number;
  questionsPerRound: number;
  basePoints: number;
  timerOn: boolean;
  seconds: number;
  speedBonus: boolean;
  streakBonus: boolean;
  /** Each round draws from a single kind instead of mixing. */
  themedRounds: boolean;
  /** Multiplayer: keep scores sealed until the host closes the round. */
  hideAnswers: boolean;
  /** Local pass-and-play: show a handoff screen between players. */
  passScreen: boolean;
  /**
   * Rigged standings, for a host who wants to troll the table.
   *
   * Presentation only: scoring never sees this. See `mischief.ts` — the
   * lie lives entirely in `toPublicGame`, and `final` tells the truth.
   */
  mischief: MischiefMode;
  /**
   * Async only: close a round automatically this long after it opens.
   * null leaves it open until the host closes it.
   */
  roundOpenMinutes: number | null;
  kinds: Partial<Record<PuzzleKindId, boolean>>;
}
