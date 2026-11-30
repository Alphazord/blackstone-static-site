import type { ReactNode } from "react";

interface BaseProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
}

const controlClasses = (invalid: boolean): string =>
  [
    "mt-2 w-full rounded-[var(--radius-control)] border bg-white px-4 py-3",
    "min-h-12 text-base text-[var(--color-ink)] placeholder:text-[#8a8a8a]",
    "transition-colors duration-150",
    invalid
      ? "border-[#b3261e]"
      : "border-[#c9c6bd] hover:border-[var(--color-gold)]",
  ].join(" ");

function Label({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-[var(--color-ink)]">
      {label}
      <span className="ml-1 font-normal text-[var(--color-muted)]">
        {required ? "(required)" : "(optional)"}
      </span>
    </label>
  );
}

function Hint({ id, hint }: { id: string; hint?: string }) {
  if (!hint) return null;
  return (
    <p id={`${id}-hint`} className="mt-1 text-sm text-[var(--color-muted)]">
      {hint}
    </p>
  );
}

function Error({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p
      id={`${id}-error`}
      role="alert"
      className="mt-2 text-sm font-medium text-[#b3261e]"
    >
      Error: {error}
    </p>
  );
}

function describedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(
    Boolean,
  );
  return ids.length ? ids.join(" ") : undefined;
}

type TextFieldProps = BaseProps & {
  value: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel";
};

export function TextField({
  id,
  label,
  required,
  hint,
  error,
  value,
  onValueChange,
  onBlur,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        className={controlClasses(Boolean(error))}
      />
      <Error id={id} error={error} />
    </div>
  );
}

type TextareaFieldProps = BaseProps & {
  value: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  maxLength: number;
  counter?: ReactNode;
  placeholder?: string;
};

export function TextareaField({
  id,
  label,
  required,
  hint,
  error,
  value,
  onValueChange,
  onBlur,
  maxLength,
  counter,
  placeholder,
}: TextareaFieldProps) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <textarea
        id={id}
        name={id}
        value={value}
        rows={6}
        maxLength={maxLength}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        className={`${controlClasses(Boolean(error))} resize-y leading-relaxed`}
      />
      <div className="mt-1 flex items-start justify-between gap-3">
        <Error id={id} error={error} />
        {counter ? (
          <span className="ml-auto shrink-0 text-sm text-[var(--color-muted)]">
            {counter}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

type SelectFieldProps = BaseProps & {
  value: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly SelectOption[];
  placeholder: string;
};

export function SelectField({
  id,
  label,
  required,
  hint,
  error,
  value,
  onValueChange,
  onBlur,
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          onChange={(event) => onValueChange(event.target.value)}
          onBlur={onBlur}
          className={`${controlClasses(Boolean(error))} appearance-none pr-10`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
        >
          <path
            d="M5 8l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <Error id={id} error={error} />
    </div>
  );
}
