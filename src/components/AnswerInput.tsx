"use client";

import type { Option, QuestionType } from "@/content/types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

export function AnswerInput({
  id,
  type,
  options,
  label,
  value,
  disabled,
  onChange,
}: {
  id: string;
  type: QuestionType;
  options?: Option[];
  label: string;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  if (type === "tfng") {
    return (
      <div className="tfng" role="radiogroup" aria-label={label}>
        {TFNG.map((v) => (
          <label key={v}>
            <input
              type="radio"
              name={id}
              id={`${id}-${v.replace(" ", "")}`}
              value={v}
              checked={value === v}
              disabled={disabled}
              onChange={() => onChange(v)}
            />
            {v}
          </label>
        ))}
      </div>
    );
  }
  if (type === "matching_headings") {
    return (
      <select id={id} aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose a heading</option>
        {options?.map((o) => (
          <option key={o.value} value={o.value}>{o.value}. {o.label}</option>
        ))}
      </select>
    );
  }
  return (
    <input
      type="text"
      id={id}
      aria-label={label}
      autoComplete="off"
      spellCheck={false}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
