import { describe, expect, it } from "vitest";
import { getATest, getCTest, getETest, getLTest, getPTest } from "./test-data";
import {
  getAllCategories,
  scoreATest,
  scoreCTest,
  scoreETest,
  scoreLTest,
  scorePTest
} from "./scoring";
import type { Classification, ScoreMap, ScoreValue } from "./types";

const pTest = getPTest();
const lTest = getLTest();
const aTest = getATest();
const cTest = getCTest();
const eTest = getETest();

function scoresFor(value: ScoreValue): ScoreMap {
  return Object.fromEntries(getAllCategories(pTest).map((category) => [category.id, value])) as ScoreMap;
}

describe("P-Test scoring", () => {
  it("classifies all 1s as Purpose Low and Pursuit Low", () => {
    const result = scorePTest(pTest, scoresFor(1));

    expect(result.parts.purpose.classification).toBe("Low");
    expect(result.parts.pursuit.classification).toBe("Low");
    expect(result.combinedResult.title).toBe("Drifting Without Direction");
  });

  it("classifies all 4s as Purpose High and Pursuit High", () => {
    const result = scorePTest(pTest, scoresFor(4));

    expect(result.parts.purpose.classification).toBe("High");
    expect(result.parts.pursuit.classification).toBe("High");
    expect(result.combinedResult.title).toBe("Oriented and Moving");
  });

  it("returns the correct combined result for Purpose Medium and Pursuit High", () => {
    const scores = scoresFor(4);

    for (const category of pTest.parts[0].categories) {
      scores[category.id] = 3;
    }

    const result = scorePTest(pTest, scores);

    expect(result.parts.purpose.total).toBe(15);
    expect(result.parts.purpose.classification).toBe("Medium");
    expect(result.parts.pursuit.classification).toBe("High");
    expect(result.combinedResult.title).toBe("Running Ahead of Your Roots");
    expect(result.combinedResult.metaphor).toBe("Strong Steps, Settling Source");
  });

  it("returns all tied lowest categories for the required next-step target", () => {
    const result = scorePTest(pTest, scoresFor(1));

    expect(result.recommendations).toHaveLength(5);
    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Protection",
      "Priorities",
      "Prayer",
      "Peace",
      "Poise"
    ]);
  });

  it("identifies whether the next step targets Purpose or Pursuit", () => {
    const purposeLowPursuitMedium = scoresFor(3);

    for (const category of pTest.parts[0].categories) {
      purposeLowPursuitMedium[category.id] = 1;
    }

    expect(scorePTest(pTest, purposeLowPursuitMedium).combinedResult.target).toBe("purpose");

    const purposeMediumPursuitLow = scoresFor(3);

    for (const category of pTest.parts[1].categories) {
      purposeMediumPursuitLow[category.id] = 1;
    }

    expect(scorePTest(pTest, purposeMediumPursuitLow).combinedResult.target).toBe("pursuit");
  });
});

function lScoresFor(classifications: [Classification, Classification, Classification]): ScoreMap {
  const scoreByClassification: Record<Classification, ScoreValue> = {
    Low: 1,
    Medium: 3,
    High: 4
  };

  return Object.fromEntries(
    lTest.parts.flatMap((part, index) =>
      part.categories.map((category) => [
        category.id,
        scoreByClassification[classifications[index]]
      ])
    )
  ) as ScoreMap;
}

describe("L-Test scoring", () => {
  const cases: Array<{
    classifications: [Classification, Classification, Classification];
    title: string;
  }> = [
    {
      classifications: ["Low", "Low", "Low"],
      title: "Low in All Three (L/L/L): Out of Rhythm"
    },
    {
      classifications: ["Low", "Low", "Medium"],
      title: "Two Low, One Medium (L/L/M): Beginning to Rebuild"
    },
    {
      classifications: ["Low", "Medium", "Medium"],
      title: "Two Medium, One Low (L/M/M): Learning with a Gap"
    },
    {
      classifications: ["Medium", "Medium", "Medium"],
      title: "Medium in All Three (M/M/M): Stable and Growing"
    },
    {
      classifications: ["High", "Low", "Low"],
      title: "One High, Two Low (H/L/L): Bright but Unbalanced"
    },
    {
      classifications: ["High", "Medium", "Low"],
      title: "One High, One Medium, One Low (H/M/L): Stretched but Strained"
    },
    {
      classifications: ["High", "High", "Low"],
      title: "High in Two, Low in One (H/H/L): Strong with a Gap"
    },
    {
      classifications: ["High", "Medium", "Medium"],
      title: "One High, Two Medium (H/M/M): Steady but Fragmented"
    },
    {
      classifications: ["High", "High", "Medium"],
      title: "High in Two, Medium in One (H/H/M): Nearly in Rhythm"
    },
    {
      classifications: ["High", "High", "High"],
      title: "High in All Three (H/H/H): Learning in Full Rhythm"
    }
  ];

  it.each(cases)("returns $title", ({ classifications, title }) => {
    const result = scoreLTest(lTest, lScoresFor(classifications));

    expect(result.partResults.map((part) => part.classification)).toEqual(classifications);
    expect(result.combinedResult.title).toBe(title);
  });

  it("returns tied lowest categories from the targeted L-Test part", () => {
    const scores = lScoresFor(["High", "Medium", "Low"]);
    const result = scoreLTest(lTest, scores);

    expect(result.combinedResult.target).toBe("lowPart");
    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Legacy",
      "Lasting",
      "Leveling",
      "Launching"
    ]);
  });
});

function aScoresFor(classifications: [Classification, Classification]): ScoreMap {
  const scoreByClassification: Record<Classification, ScoreValue> = {
    Low: 1,
    Medium: 3,
    High: 4
  };

  return Object.fromEntries(
    aTest.parts.flatMap((part, index) =>
      part.categories.map((category) => [
        category.id,
        scoreByClassification[classifications[index]]
      ])
    )
  ) as ScoreMap;
}

describe("A-Test scoring", () => {
  const cases: Array<{
    classifications: [Classification, Classification];
    title: string;
  }> = [
    {
      classifications: ["Low", "Low"],
      title: "Stalled and Scrambling"
    },
    {
      classifications: ["Low", "Medium"],
      title: "Revving Without Release"
    },
    {
      classifications: ["Low", "High"],
      title: "Capable, But Unmotivated"
    },
    {
      classifications: ["Medium", "Low"],
      title: "Pushing Without Pivoting"
    },
    {
      classifications: ["Medium", "Medium"],
      title: "In Gear, Still Calibrating"
    },
    {
      classifications: ["Medium", "High"],
      title: "Chasing With Vision, Moving With Mastery"
    },
    {
      classifications: ["High", "Low"],
      title: "Driven, But Disjointed"
    },
    {
      classifications: ["High", "Medium"],
      title: "Strong Drive, Emerging Dexterity"
    },
    {
      classifications: ["High", "High"],
      title: "Aligned and Agile"
    }
  ];

  it.each(cases)("returns $title", ({ classifications, title }) => {
    const result = scoreATest(aTest, aScoresFor(classifications));

    expect(result.parts.ambition.classification).toBe(classifications[0]);
    expect(result.parts.agility.classification).toBe(classifications[1]);
    expect(result.combinedResult.title).toBe(title);
  });

  it("returns tied lowest Ambition categories when the next step targets Ambition", () => {
    const result = scoreATest(aTest, aScoresFor(["Medium", "High"]));

    expect(result.combinedResult.target).toBe("ambition");
    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Aspire with Aim",
      "Assess with Authenticity",
      "Analyze with Acuity",
      "Act with Apprehension"
    ]);
  });

  it("returns tied lowest Agility categories when the next step targets Agility", () => {
    const result = scoreATest(aTest, aScoresFor(["High", "Low"]));

    expect(result.combinedResult.target).toBe("agility");
    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Awareness",
      "Acumen",
      "Adaptability",
      "Anticipation"
    ]);
  });
});

function cScoresFor(values: ScoreValue[]): ScoreMap {
  return Object.fromEntries(
    cTest.parts[0].categories.map((category, index) => [category.id, values[index]])
  ) as ScoreMap;
}

describe("C-Test scoring", () => {
  const cases: Array<{
    scores: ScoreValue[];
    total: number;
    title: string;
  }> = [
    {
      scores: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      total: 10,
      title: "Collapsed Culture"
    },
    {
      scores: [1, 1, 1, 2, 2, 2, 2, 2, 2, 2],
      total: 17,
      title: "Conflicted Culture"
    },
    {
      scores: [2, 2, 2, 2, 2, 2, 3, 3, 3, 3],
      total: 24,
      title: "Coasting Culture"
    },
    {
      scores: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
      total: 30,
      title: "Constructive Culture"
    },
    {
      scores: [4, 4, 4, 4, 4, 4, 3, 3, 3, 3],
      total: 36,
      title: "Confident Culture"
    }
  ];

  it.each(cases)("returns $title for total $total", ({ scores, total, title }) => {
    const result = scoreCTest(cTest, cScoresFor(scores));

    expect(result.parts.culture.total).toBe(total);
    expect(result.parts.culture.classification).toBe(title);
    expect(result.combinedResult.title).toBe(title);
  });

  it("returns all tied lowest C-Test categories with matching strengthening actions", () => {
    const result = scoreCTest(cTest, cScoresFor([4, 4, 4, 4, 4, 3, 3, 3, 3, 3]));

    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Curiosity",
      "Commitment",
      "Conduct",
      "Connection",
      "Culture Carriers"
    ]);
    expect(result.recommendations.map((item) => item.action.label)).toEqual([
      "Coasting",
      "Coasting",
      "Coasting",
      "Coasting",
      "Coasting"
    ]);
  });
});

function eScoresFor(classifications: [Classification, Classification, Classification]): ScoreMap {
  const scoreByClassification: Record<Classification, ScoreValue> = {
    Low: 1,
    Medium: 3,
    High: 4
  };

  return Object.fromEntries(
    eTest.parts.flatMap((part, index) =>
      part.categories.map((category) => [
        category.id,
        scoreByClassification[classifications[index]]
      ])
    )
  ) as ScoreMap;
}

describe("E-Test scoring", () => {
  const cases: Array<{
    classifications: [Classification, Classification, Classification];
    title: string;
  }> = [
    {
      classifications: ["Low", "Low", "Low"],
      title: "Low in All Three (L/L/L): Running on Empty"
    },
    {
      classifications: ["Low", "Low", "Medium"],
      title: "Two Low, One Medium (L/L/M): Beginning to Rebuild"
    },
    {
      classifications: ["Low", "Medium", "Medium"],
      title: "Two Medium, One Low (L/M/M): Evolving with a Gap"
    },
    {
      classifications: ["Medium", "Medium", "Medium"],
      title: "Medium in All Three (M/M/M): Stable and Growing"
    },
    {
      classifications: ["High", "Low", "Low"],
      title: "One High, Two Low (H/L/L): Strong but Overextended"
    },
    {
      classifications: ["High", "Medium", "Low"],
      title: "One High, One Medium, One Low (H/M/L): Stretched but Strained"
    },
    {
      classifications: ["High", "High", "Low"],
      title: "High in Two, Low in One (H/H/L): Strong with a Gap"
    },
    {
      classifications: ["High", "Medium", "Medium"],
      title: "One High, Two Medium (H/M/M): Steady but Fragmented"
    },
    {
      classifications: ["High", "High", "Medium"],
      title: "High in Two, Medium in One (H/H/M): Nearly Reinforced"
    },
    {
      classifications: ["High", "High", "High"],
      title: "High in All Three (H/H/H): Woven and Maturing"
    }
  ];

  it.each(cases)("returns $title", ({ classifications, title }) => {
    const result = scoreETest(eTest, eScoresFor(classifications));

    expect(result.partResults.map((part) => part.classification)).toEqual(classifications);
    expect(result.combinedResult.title).toBe(title);
  });

  it("returns the lower Medium Part and all tied lowest categories in that Part", () => {
    const scores = eScoresFor(["High", "Medium", "Medium"]);

    for (const category of eTest.parts[2].categories) {
      scores[category.id] = 3;
    }
    scores[eTest.parts[2].categories[0].id] = 4;

    const result = scoreETest(eTest, scores);

    expect(result.combinedResult.target).toBe("lowerMediumPart");
    expect(result.focusPartResults?.map((part) => part.shortTitle)).toEqual(["Experimentation"]);
    expect(result.recommendations.map((item) => item.category.name)).toEqual([
      "Embrace Edges",
      "Exploration",
      "Encounter",
      "Eliminate",
      "Enhancement",
      "Exchange",
      "Enactment"
    ]);
    expect(result.recommendations.map((item) => item.action.label)).toEqual([
      "Energized",
      "Energized",
      "Energized",
      "Energized",
      "Energized",
      "Energized",
      "Energized"
    ]);
  });
});
