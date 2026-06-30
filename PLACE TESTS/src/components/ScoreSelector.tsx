"use client";

import type { ScaleItem, ScoreValue } from "@/lib/types";

interface ScoreSelectorProps {
  categoryId: string;
  categoryName: string;
  scale: ScaleItem[];
  selectedScore?: ScoreValue;
  onSelect: (categoryId: string, score: ScoreValue) => void;
}

export function ScoreSelector({
  categoryId,
  categoryName,
  scale,
  selectedScore,
  onSelect
}: ScoreSelectorProps) {
  return (
    <fieldset className="score-fieldset">
      <legend>Score {categoryName}</legend>
      <div className="score-options">
        {scale.map((item) => {
          const inputId = `score-${categoryId}-${item.value}`;
          const selected = selectedScore === item.value;

          return (
            <div className="score-choice" key={item.value}>
              <input
                checked={selected}
                className="score-radio"
                id={inputId}
                name={`score-${categoryId}`}
                onChange={() => onSelect(categoryId, item.value)}
                type="radio"
                value={item.value}
              />
              <label
                className={`score-option${selected ? " is-selected" : ""}`}
                data-category-id={categoryId}
                data-score-value={item.value}
                data-testid={inputId}
                htmlFor={inputId}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
