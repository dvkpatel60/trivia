import type { AccordPrompt, SideInfo } from "./index.js";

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
  {
    id: "close",
    title: "Side E · Just the two of you",
    blurb: "Only worth asking when nobody else is in the room.",
  },
];


/**
 * The four-option spine.
 *
 * Most "which of you" prompts reuse it, which is why a playlist this long
 * costs so little to write — and it is always exhaustive, so a couple is
 * never forced into a box that is wrong for them.
 */
const WHICH: [string, string, string, string] = ["{a}", "{b}", "Both of them", "Neither of them"];

const which = (prompt: string, side: AccordPrompt["side"]): AccordPrompt => ({
  prompt,
  options: [...WHICH] as [string, string, string, string],
  side,
});

export const playlist: AccordPrompt[] = [
  /* ── Side A · Warm-up ───────────────────────────────────────────────── */
  which("Who is ready to leave the house first?", "warmup"),
  which("Who loses their keys more often?", "warmup"),
  which("Who takes longer to order in a restaurant?", "warmup"),
  which("Who is more likely to cry at a film?", "warmup"),
  which("Who falls asleep first?", "warmup"),
  which("Who checks their phone more?", "warmup"),
  which("Who would talk to a stranger's dog first?", "warmup"),
  which("Who sings when they think nobody can hear?", "warmup"),
  which("Who is more likely to send a two-minute voice note?", "warmup"),
  which("Who eats the last slice without asking?", "warmup"),
  which("Who starts conversations with strangers?", "warmup"),
  which("Who takes more of the duvet?", "warmup"),
  which("Who is more often late?", "warmup"),
  which("Who takes more photographs?", "warmup"),
  which("Who is better with directions?", "warmup"),
  which("Who would last longer without their phone?", "warmup"),
  which("Who is more competitive?", "warmup"),
  which("Who remembers birthdays?", "warmup"),
  which("Who gets up to dance first?", "warmup"),
  which("Who is worse at keeping a surprise quiet?", "warmup"),
  which("Who laughs at their own jokes more?", "warmup"),
  which("Who is more likely to read the end of a book first?", "warmup"),
  {
    prompt: "First thing {a} does in the morning:",
    options: ["Reaches for their phone", "Puts the kettle on", "Gets straight in the shower", "Goes back to sleep"],
    side: "warmup",
  },
  {
    prompt: "First thing {b} does in the morning:",
    options: ["Reaches for their phone", "Puts the kettle on", "Gets straight in the shower", "Goes back to sleep"],
    side: "warmup",
  },
  {
    prompt: "{a}'s order, nine times out of ten:",
    options: ["Coffee", "Tea", "Something cold", "Whatever the other one is having"],
    side: "warmup",
  },
  {
    prompt: "Left entirely alone, a Sunday morning here looks like:",
    options: ["A long lie-in", "Out early", "One of each", "Nobody can predict it"],
    side: "warmup",
  },

  /* ── Side B · How you live ──────────────────────────────────────────── */
  which("Who is tidier?", "habits"),
  which("Who does more of the cooking?", "habits"),
  which("Who decides the temperature?", "habits"),
  which("Who picks what to watch?", "habits"),
  which("Who actually reads the instructions?", "habits"),
  which("Who apologises first?", "habits"),
  which("Who makes the plans?", "habits"),
  which("Who is more likely to cancel them?", "habits"),
  which("Who keeps track of the money?", "habits"),
  which("Who buys things they do not need?", "habits"),
  which("Who is better in a crisis?", "habits"),
  which("Who needs more sleep?", "habits"),
  which("Who is harder to talk to before breakfast?", "habits"),
  which("Who texts first during the day?", "habits"),
  which("Who gives better advice?", "habits"),
  which("Who is the worse passenger?", "habits"),
  which("Who leaves cupboard doors open?", "habits"),
  which("Who knows where things are?", "habits"),
  which("Who finishes the other's sentences?", "habits"),
  which("Who is more likely to suggest leaving a party?", "habits"),
  which("Who holds a grudge longer?", "habits"),
  which("Who is better at sitting still?", "habits"),
  {
    prompt: "An argument here usually ends with:",
    options: ["A proper conversation", "Somebody making a joke", "A bit of time apart", "It rarely gets that far"],
    side: "habits",
  },
  {
    prompt: "When one of them is upset, the other:",
    options: ["Asks what's wrong", "Gives them room", "Tries to fix it", "Brings food"],
    side: "habits",
  },
  {
    prompt: "Their idea of a good week away:",
    options: ["Somewhere hot and still", "A city to walk around", "Hills, water or a trail", "Staying put, honestly"],
    side: "habits",
  },
  {
    prompt: "An unplanned free evening goes to:",
    options: ["Seeing people", "Something out of the house, just them", "On the sofa", "Separate rooms, happily"],
    side: "habits",
  },
  {
    prompt: "The division of labour is best described as:",
    options: ["Split down the middle", "Each to their strengths", "One of them does more", "Nobody has ever discussed it"],
    side: "habits",
  },

  /* ── Side C · Your story ────────────────────────────────────────────── */
  which("Who said it first?", "history"),
  which("Who made the first move?", "history"),
  which("Who sent the first message afterwards?", "history"),
  which("Who was more nervous the first time?", "history"),
  which("Who liked the other one first?", "history"),
  which("Who was more nervous meeting the other's people?", "history"),
  which("Who tells the story of how they met better?", "history"),
  which("Who would their friends call the sensible one?", "history"),
  which("Who has changed more since they met?", "history"),
  which("Who overthought the first message more?", "history"),
  {
    prompt: "They met:",
    options: ["Through people they both knew", "Online", "At work or studying", "Somewhere nobody would guess"],
    side: "history",
  },
  {
    prompt: "The first time out together was:",
    options: ["A drink", "Something to eat", "Outdoors somewhere", "Not really a date at the time"],
    side: "history",
  },
  {
    prompt: "The first thing {b} noticed about {a}:",
    options: ["How they looked", "Something they said", "How they laughed", "They genuinely have no idea"],
    side: "history",
  },
  {
    prompt: "The first thing {a} noticed about {b}:",
    options: ["How they looked", "Something they said", "How they laughed", "They genuinely have no idea"],
    side: "history",
  },
  {
    prompt: "How long before it was obvious this was serious?",
    options: ["More or less immediately", "A few weeks", "Months", "One of them still isn't sure it's been said out loud"],
    side: "history",
  },
  {
    prompt: "The best thing they have done together so far:",
    options: ["Gone somewhere", "Got through something", "Built something", "An ordinary day neither would swap"],
    side: "history",
  },

  /* ── Side D · The honest round ──────────────────────────────────────── */
  which("Who needs more reassurance?", "honest"),
  which("Who is better at saying what they want?", "honest"),
  which("Who lets the small things go?", "honest"),
  which("Who worries more about what's coming?", "honest"),
  which("Who raises the difficult thing?", "honest"),
  which("Who is more optimistic?", "honest"),
  which("Who finds it harder to ask for help?", "honest"),
  which("Who takes criticism better?", "honest"),
  which("Who is quicker to put the other first?", "honest"),
  which("Who is more likely to say the kind thing out loud?", "honest"),
  which("Who notices first when something is wrong?", "honest"),
  which("Who would find it harder if the other went away for a month?", "honest"),
  {
    prompt: "What they are best at, as a pair:",
    options: ["Making each other laugh", "Getting things done", "Looking after each other", "Doing nothing together"],
    side: "honest",
  },
  {
    prompt: "The thing they could both stand to do more of:",
    options: ["Saying it out loud", "Listening properly", "Making the time", "Letting it go"],
    side: "honest",
  },
  {
    prompt: "When one of them is wrong, they tend to:",
    options: ["Say so quickly", "Take a while to get there", "Make a joke of it", "Wait to be told"],
    side: "honest",
  },
  {
    prompt: "In five years, the bigger change will be:",
    options: ["Where they live", "Work", "Who is around them", "Not much, and that's the plan"],
    side: "honest",
  },
  {
    prompt: "The thing one of them does that the other quietly loves:",
    options: ["Something they say", "Something they always do", "How they are with other people", "How they are first thing"],
    side: "honest",
  },
  {
    prompt: "If they had to describe this to a stranger in one word:",
    options: ["Easy", "Funny", "Steady", "Still surprising"],
    side: "honest",
  },

  /* ── Side E · Just the two of you ───────────────────────────────────── */
  /*
   * These only work alone. Every one of them would make a person guard
   * their answer in front of other couples, which is exactly the thing
   * that stops the round being any use — so the pack is local-only and
   * this side exists at the end, where the evening has earned it.
   */
  which("Who is more afraid of being left?", "close"),
  which("Who finds it harder to be looked after?", "close"),
  which("Who would say they need the other one more?", "close"),
  which("Who is more likely to keep a worry to themselves?", "close"),
  which("Who has forgiven more?", "close"),
  which("Who would struggle more to start again?", "close"),
  which("Who is more certain about this?", "close"),
  which("Who finds it easier to say what they feel?", "close"),
  which("Who is more likely to still be thinking about an argument the next day?", "close"),
  which("Who has given up more for the other?", "close"),
  which("Who do you think is happier, right now?", "close"),
  which("Who would notice first if the other stopped trying?", "close"),
  {
    prompt: "The thing one of them is most afraid of hearing:",
    options: ["That they are too much", "That they are not enough", "That something has changed", "Nothing — they would rather hear it"],
    side: "close",
  },
  {
    prompt: "When it is hardest between them, what actually helps:",
    options: ["Saying it straight out", "Sitting with it a while", "Being touched", "Being left alone first"],
    side: "close",
  },
  {
    prompt: "The thing they have never properly said out loud:",
    options: ["Thank you", "Sorry", "I was frightened", "There isn't one"],
    side: "close",
  },
  {
    prompt: "What one of them most wants the other to know tonight:",
    options: ["That they are proud of them", "That they are not going anywhere", "That they noticed", "That they would choose this again"],
    side: "close",
  },
  {
    prompt: "What has changed most between them since the start:",
    options: ["How safe it feels", "How honest it is", "How much is unsaid", "Nothing, and that is the good news"],
    side: "close",
  },
  {
    prompt: "If one of them could hear the answer to one thing honestly, it would be:",
    options: ["Are you happy?", "Do you still want this?", "What do you need?", "What have I missed?"],
    side: "close",
  },
];