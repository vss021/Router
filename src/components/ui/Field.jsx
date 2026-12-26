/** Labelled input or textarea with its error wired up for assistive technology. */
export function Field({ id, label, optional = false, error, as: Control = 'input', ...props }) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      <Control
        id={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`block min-h-12 w-full rounded-lg border bg-background px-3 py-2.5 ${error ? 'border-danger' : 'border-control'}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
