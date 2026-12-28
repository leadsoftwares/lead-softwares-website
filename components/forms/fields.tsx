"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export const NAME_PATTERN = {
  value: /^[\p{L}\p{M}\s'’.-]+$/u,
  message: "Use letters only",
};
export const EMAIL_PATTERN = {
  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  message: "Enter an email like name@company.com",
};
export const validatePhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 6) return "Enter your full phone number with country code";
  if (digits.length > 15) return "Phone numbers have 15 digits at most";
  return true;
};

type Shared = {
  label: string;
  error?: string;
  optional?: boolean;
  registration: UseFormRegisterReturn;
};

export function FieldFrame({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
        {optional && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[0.95rem] text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  optional,
  registration,
  ...input
}: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} error={error} optional={optional}>
      <input
        id={id}
        type="text"
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-required={!optional}
        {...input}
        {...registration}
      />
    </FieldFrame>
  );
}

export function TextArea({
  label,
  error,
  optional,
  registration,
  rows = 5,
  ...input
}: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} error={error} optional={optional}>
      <textarea
        id={id}
        rows={rows}
        className="field resize-y"
        data-lenis-prevent
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-required={!optional}
        {...input}
        {...registration}
      />
    </FieldFrame>
  );
}

export function SelectField({
  label,
  error,
  optional,
  registration,
  options,
}: Shared & { options: (string | { value: string; label: string })[] }) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} error={error} optional={optional}>
      <select
        id={id}
        defaultValue=""
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-required={!optional}
        {...registration}
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((option) => {
          const { value, label: text } = typeof option === "string" ? { value: option, label: option } : option;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </FieldFrame>
  );
}
