import { useState } from "react";
import { getKind, type PublicGameState } from "@curio/core";

import { Board, KindIcon, Scene } from "../design/index.js";
import { fillNames, partnerNames } from "../puzzles/Accord.js";

interface RevealProps {
  game: PublicGameState;
  meId: string;
  round: number;
  onNext(): Promise<void>;
  onLeave(): void;
}

/**
 * How long an answer took, in the shortest form that is still honest.
 *
 * Sub-ten-second times get a decimal because that is where the speed bonus
 * actually moves; past that the tenth is noise.
 */
function took(elapsedMs: number | null): string | null {
  if (elapsedMs == null || elapsedMs < 0) return null;
  const seconds = elapsedMs / 1000;
  return seconds < 10 ? `${seconds.toFixed(1)}s` : `${Math.round(seconds)}s`;
}

/** Every question in the round, its answer, and how you did on it. */
export function Reveal({ game, meId, round, onNext, onLeave }: RevealProps) {
  const [busy, setBusy] = useState(false);
  const state = game.rounds[round];
  const mine = game.players[meId]?.rounds[round];
  const isHost = game.hostId === meId;
  /*
   * A couple's two names, pulled out of their single roster entry.
   *
   * Prompts and verdicts in the accord pack carry {a} and {b} rather than
   * "You" and "Them", which point opposite ways on a shared screen. For
   * every other pack there is nothing to substitute and this is a no-op.
   */
  const [nameA, nameB] = partnerNames(game.players[meId]?.name);
  const say = (text: string) => fillNames(text, nameA, nameB);
  const last = round + 1 >= game.config.rounds;

  const next = async () => {
    setBusy(true);
    try {
      await onNext();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Scene
      id={`reveal-${round}`}
      flow="top"
      rail={
        <>
          <span className="eyebrow">Round {round + 1} · answers</span>
          <span className="eyebrow num">+{(mine?.score ?? 0).toLocaleString()}</span>
        </>
      }
      dock={
        <>
          {isHost ? (
            <button type="button" className="button state" disabled={busy} onClick={() => void next()}>
              {busy ? "Unveiling…" : last ? "Final scores" : `Open round ${round + 2}`}
            </button>
          ) : (
            <p className="tiny faint center">
              {game.players[game.hostId]?.name ?? "The host"} opens the next round.
            </p>
          )}
          <button type="button" className="button button--quiet state" onClick={onLeave}>
            Leave
          </button>
        </>
      }
    >
      <div className="panel stack--tight">
        <span className="eyebrow">Standings</span>
        <Board players={game.players} meId={meId} round={round} markLeader />
      </div>

      <div className="stack--tight stagger">
        {(state?.questions ?? []).map((question, index) => {
          const result = mine?.answers[index];
          const solution = state?.solutions?.[index];
          const kind = getKind(question.kind);
          const outcome = !result
            ? "no answer"
            : result.fraction >= 0.999
              ? `+${result.points}`
              : result.fraction > 0
                ? `part · +${result.points}`
                : "missed";

          return (
            <div className="panel panel--quiet stack--tight" key={`${round}-${index}`}>
              <div className="row--between">
                <span className="eyebrow">
                  <KindIcon icon={kind.icon} size={12} />
                  {kind.name}
                </span>
                <span className="row--tight">
                  <span className={`tiny ${result && result.fraction >= 0.999 ? "" : "faint"}`}>
                    {outcome}
                  </span>
                  {result && took(result.elapsedMs) ? (
                    <span className="tiny faint num" title="Time taken">
                      {took(result.elapsedMs)}
                    </span>
                  ) : null}
                </span>
              </div>
              <p className="small">{say(question.prompt)}</p>
              {result?.message ? <p className="lede small">{say(result.message)}</p> : null}
              {solution && !result?.message ? <p className="lede small">{say(solution)}</p> : null}
            </div>
          );
        })}
      </div>
    </Scene>
  );
}
