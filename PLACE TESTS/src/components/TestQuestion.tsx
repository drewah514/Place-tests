"use client";

import { ScoreSelector } from "@/components/ScoreSelector";
import type { ScaleItem, ScoreValue, TestCategory } from "@/lib/types";

interface TestQuestionProps {
  category: TestCategory;
  scale: ScaleItem[];
  selectedScore?: ScoreValue;
  onSelect: (categoryId: string, score: ScoreValue) => void;
}

export function TestQuestion({ category, scale, selectedScore, onSelect }: TestQuestionProps) {
  return (
    <article className="category-card" id={category.id}>
      <p className="category-kicker">
        {category.partId} category {category.order}
      </p>
      <h3>{category.name}</h3>
      <p className="category-prompt">{category.prompt}</p>
      <p className="category-body">{category.body}</p>

      <ScoreSelector
        categoryId={category.id}
        categoryName={category.name}
        onSelect={onSelect}
        scale={scale}
        selectedScore={selectedScore}
      />

      <div className="description-list" aria-label={`${category.name} scoring descriptions`}>
        {category.scoringDescriptions.map((description) => (
          <div className="description-item" key={description.value}>
            <strong>
              {description.value}) {description.label}
            </strong>
            <p>{description.text}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
