import { describe, expect, it } from "vitest";
import { applyPackPlay, defaultConfig, sanitizeConfig } from "../config.js";

const soloPack = {
  play: {
    pacings: ["local" as const],
    config: { timerOn: false, speedBonus: false, streakBonus: false },
  },
};

describe("applyPackPlay", () => {
  it("leaves a pack with no demands alone", () => {
    const config = defaultConfig("fixture");
    expect(applyPackPlay(config, {})).toEqual(config);
  });

  it("drags a disallowed pacing back to one the pack supports", () => {
    // The guard that matters: a crafted request must not be able to start a
    // live game on a pack that only works with two people sharing a phone.
    const asked = sanitizeConfig({ pacing: "live" }, "lovers");
    expect(asked.pacing).toBe("live");
    expect(applyPackPlay(asked, soloPack).pacing).toBe("local");
  });

  it("leaves an allowed pacing where it is", () => {
    const asked = sanitizeConfig({ pacing: "local" }, "lovers");
    expect(applyPackPlay(asked, soloPack).pacing).toBe("local");
  });

  it("overrides settings the pack cannot work with", () => {
    const asked = sanitizeConfig(
      { timerOn: true, speedBonus: true, streakBonus: true },
      "lovers",
    );
    const config = applyPackPlay(asked, soloPack);
    expect(config.timerOn).toBe(false);
    expect(config.speedBonus).toBe(false);
    expect(config.streakBonus).toBe(false);
  });

  it("does not touch settings the pack says nothing about", () => {
    const asked = sanitizeConfig({ rounds: 5, questionsPerRound: 6 }, "lovers");
    const config = applyPackPlay(asked, soloPack);
    expect(config.rounds).toBe(5);
    expect(config.questionsPerRound).toBe(6);
  });
});
