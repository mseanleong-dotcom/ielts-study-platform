"use client";

import { Picture } from "@/content/pictures";
import { SELECT_TYPES, type Option, type QuestionType } from "@/content/types";

const CHOICES: Partial<Record<QuestionType, string[]>> = {
  tfng: ["TRUE", "FALSE", "NOT GIVEN"],
  ynng: ["YES", "NO", "NOT GIVEN"],
};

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
  const fixed = CHOICES[type];
  if (fixed) {
    return (
      <div className="tfng" role="radiogroup" aria-label={label}>
        {fixed.map((v) => (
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
  if (type === "multiple_choice" || type === "l_multiple_choice") {
    return (
      <div className={options?.some((o) => o.picture) ? "mc pics" : "mc"} role="radiogroup" aria-label={label}>
        {options?.map((o) => (
          <label key={o.value}>
            <input
              type="radio"
              name={id}
              id={`${id}-${o.value}`}
              value={o.value}
              checked={value === o.value}
              disabled={disabled}
              onChange={() => onChange(o.value)}
            />
            <b>{o.value}</b>
            {o.picture ? <Picture id={o.picture} label={o.label} /> : <span>{o.label}</span>}
          </label>
        ))}
      </div>
    );
  }
  if (SELECT_TYPES.includes(type)) {
    const placeholder =
      type === "matching_headings" ? "Choose a heading" : type === "matching_information" ? (options?.some((o) => o.label) ? "Choose an answer" : "Choose a paragraph") : "Choose a letter";
    return (
      <select id={id} aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
        {options?.map((o) => (
          <option key={o.value} value={o.value}>{o.label ? `${o.value}. ${o.label}` : o.value}</option>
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
      autoCorrect="off"
      autoCapitalize="none"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
