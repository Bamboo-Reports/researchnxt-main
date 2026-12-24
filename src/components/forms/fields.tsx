import { cn } from "@/lib/cn";

/**
 * Form primitives.
 *
 * Controls are underlined rather than boxed: a field grid then reads as a set
 * of ruled entries on the page, in the same language as the section rules,
 * instead of a stack of rounded boxes. The rule thickens and turns accent on
 * focus, so the active field is unmistakable at a glance.
 */
const control =
  "w-full rounded-none border-0 border-b border-line-strong bg-transparent px-0 py-2.5 " +
  "text-base text-ink placeholder:text-ink-muted " +
  "transition-[border-color,box-shadow] duration-200 [transition-timing-function:var(--ease-out-quart)] " +
  /* Mouse focus keeps the quiet accent underline; keyboard focus keeps the
     global ring on top of it rather than suppressing it, so the only control
     on the site does not have the weakest focus treatment. */
  "aria-invalid:border-danger hover:border-ink-muted focus:border-accent focus:shadow-[inset_0_-1px_0_0_var(--color-accent)]";

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  /** Replaces the hint. Point the control's `aria-describedby` at
      `${htmlFor}-error`, or `${htmlFor}-hint` for the hint. */
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(control, "min-h-32 resize-y", className)}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return <select className={cn(control, "pr-8", className)} {...props} />;
}

export function Checkbox({
  label,
  className,
  ...props
}: React.ComponentProps<"input"> & { label: React.ReactNode }) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-ink-soft",
        className,
      )}
    >
      <input
        type="checkbox"
        className="mt-0.5 size-4 shrink-0 rounded-[3px] border-line-strong accent-accent"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

/** Attachments. `types` are bare extensions, such as "pdf". */
export function FileInput({
  types,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "accept"> & { types: readonly string[] }) {
  return (
    <input
      type="file"
      accept={types.map((type) => `.${type}`).join(",")}
      className={cn(
        "w-full cursor-pointer py-1.5 text-sm text-ink-soft file:mr-4 file:h-11 file:cursor-pointer file:rounded-full file:border file:border-solid file:border-line-strong file:bg-transparent file:px-5 file:text-sm file:font-semibold file:text-ink hover:file:border-ink",
        className,
      )}
      {...props}
    />
  );
}

/** One choice from a short list, all options visible. */
export function RadioGroup({
  id,
  name,
  label,
  options,
  required,
  error,
  onChange,
  "aria-describedby": describedBy,
}: {
  id: string;
  name: string;
  label: string;
  options: readonly string[];
  required?: boolean;
  error?: string;
  onChange?: (value: string) => void;
  "aria-describedby"?: string;
}) {
  return (
    <fieldset
      id={id}
      role="radiogroup"
      aria-required={required}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
    >
      <legend className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        ) : null}
      </legend>
      <div className="mt-1.5 flex flex-wrap gap-x-8">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-ink"
          >
            <input
              type="radio"
              name={name}
              value={option}
              onChange={() => onChange?.(option)}
              className="size-4.5 shrink-0 accent-accent"
            />
            {option}
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Off screen and out of the tab order, so only scripts fill it.
    `useJotformForm` reads it by this name. */
export function Honeypot({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label htmlFor={id}>Leave this field empty</label>
      <input id={id} name="contact_ref" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
