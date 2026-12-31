import type { ReactNode } from "react";

/** Props the wrapped input needs so that its error is announced by screen readers. */
export type FieldControlProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  className: string;
};

type FormFieldProps = {
  name: string;
  label: string;
  error?: string;
  children: (controlProps: FieldControlProps) => ReactNode;
};

/** A label, an input and its error message, linked together for accessibility. */
export function FormField({ name, label, error, children }: FormFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-semibold">
        {label}
      </label>
      {children({
        id: name,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className:
          "block min-h-12 w-full min-w-0 rounded-xl border-2 border-beet/50 bg-enamel px-4 py-2 aria-invalid:border-error",
      })}
      {error && (
        <p id={errorId} className="mt-1 text-base text-error">
          {error}
        </p>
      )}
    </div>
  );
}
