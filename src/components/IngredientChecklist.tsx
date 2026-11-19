"use client";

import { useState } from "react";
import type { Ingredient } from "@/lib/types";

/** Lista de ingredientes que se pueden ir marcando mientras cocinas */
export function IngredientChecklist({ ingredients }: { ingredients: Ingredient[] }) {
  const [checked, setChecked] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-ink-soft">
        <span>
          {checked.size} de {ingredients.length} listos
        </span>
        {checked.size > 0 && (
          <button type="button" onClick={() => setChecked(new Set())} className="font-semibold text-terracotta hover:underline">
            Desmarcar todo
          </button>
        )}
      </div>
      <ul className="divide-y divide-line">
        {ingredients.map((ingredient, index) => {
          const done = checked.has(index);
          return (
            <li key={`${ingredient.name}-${index}`}>
              <label className="flex cursor-pointer items-start gap-3 py-2.5">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggle(index)}
                  className="mt-1 h-4 w-4 shrink-0 accent-terracotta"
                />
                <span className={done ? "text-ink-soft line-through" : ""}>
                  <span className="font-medium capitalize">{ingredient.name}</span>
                  {ingredient.measure && <span className="text-ink-soft"> — {ingredient.measure}</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
