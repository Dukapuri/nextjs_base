import type { InputHTMLAttributes } from "react";
import type { FieldError } from "react-hook-form";

type BaseInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: FieldError;
};

export function BaseInput({ label, error, ...props }: BaseInputProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
      {error ? <small className="field-error">{error.message}</small> : null}
    </label>
  );
}
