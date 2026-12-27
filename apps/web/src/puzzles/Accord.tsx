import { useEffect, useState } from "react";
import { m } from "motion/react";

import { OptionList, rise, settle } from "../design/index.js";
import type { PuzzleProps } from "./types.js";

/**
 * Splits a couple's entry into two names.
 *
 * A pair joins as one player called something like "Priya & Sam", because
 * the engine has no notion of a couple and does not need one. If they typed
 * a single name, the fallback is deliberately neutral rather than guessing.
 */
export function partnerNames(entry: string | undefined): [string, string] {
  const parts = (entry ?? "").split(/\s*(?:&|\+|\band\b)\s*/i).filter(Boolean);
  if (parts.length >= 2) return [parts[0]!, parts[1]!];
  return ["One of you", "The other"];
}

/** Replaces the partner placeholders. A no-op for every other pack. */
export const fillNames = (text: string, a: string, b: string) =>
  text.replaceAll("{a}", a).replaceAll("{b}", b);

/**
 * Two people, one phone, taken in turn.
 *
 * The first partner picks, the screen hides what they chose, and the second
 * picks without seeing it. Hiding is the whole mechanic — a shared device
 * that shows the first answer makes the second one worthless — so the
 * handover is a full screen rather than a dimmed row, and nothing staged
 * reaches the dock until both have picked.
 */
export function Accord({ question, locked, onStage, playerName, morphId }: PuzzleProps<"accord">) {
  const [a, b] = partnerNames(playerName);
  const [first, setFirst] = useState<number | null>(null);
  const [second, setSecond] = useState<number | null>(null);
  const [handover, setHandover] = useState(false);

  /* A new question arrives in the same slot, so clear by prompt. */
  useEffect(() => {
    setFirst(null);
    setSecond(null);
    setHandover(false);
  }, [question.prompt]);

  useEffect(() => {
    onStage(first != null && second != null ? { a: first, b: second } : null);
  }, [first, second, onStage]);

  const options = question.view.options.map((o) => fillNames(o, a, b));
  const prompt = fillNames(question.prompt, a, b);

  if (handover && second == null) {
    return (
      <m.div className="stack--loose center" variants={rise} initial="hidden" animate="shown" transition={settle}>
        <span className="eyebrow">Pass the phone</span>
        <h1>{b}, your turn</h1>
        <p className="lede">{a} has answered. You cannot see what they picked.</p>
        <button type="button" className="button state" onClick={() => setHandover(false)}>
          I'm {b}
        </button>
      </m.div>
    );
  }

  const picking = first == null ? a : b;
  const value = first == null ? null : second;

  return (
    <div className="stack--loose">
      <span className="eyebrow">{picking}, pick one</span>
      <p className={prompt.length > 74 ? "prompt prompt--long" : "prompt"}>{prompt}</p>
      <OptionList
        /* Remounts between turns, so the second partner sees a clean list. */
        key={first == null ? "first" : "second"}
        options={options}
        locked={locked}
        label={prompt}
        morphId={first == null ? undefined : morphId}
        onPick={(choice) => {
          if (first == null) {
            setFirst(choice);
            setHandover(true);
          } else {
            setSecond(choice);
          }
        }}
      />
      {value != null ? <p className="tiny faint center">Both in. Submit when you're ready.</p> : null}
    </div>
  );
}
