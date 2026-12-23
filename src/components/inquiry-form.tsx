"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { telegramUrl } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/lib/format";
import {
  budgetRanges,
  contactMethods,
  DESCRIPTION_MAX,
  inquirySchema,
  projectTypes,
  type FieldErrorCode,
  type Inquiry,
  type InquiryInput,
  type ProjectType,
  type SubmitErrorCode,
  type SubmitResponse,
} from "@/lib/inquiry";

type FormCopy = Dictionary["contact"];

interface InquiryFormProps {
  locale: Locale;
  copy: FormCopy;
  telegramCta: string;
}

/** Applies ?type=… from a service or project link. Isolated so only this waits on the URL. */
function TypeFromUrl({ onType }: { onType: (type: ProjectType) => void }) {
  const type = useSearchParams().get("type");
  useEffect(() => {
    if ((projectTypes as readonly string[]).includes(type ?? "")) onType(type as ProjectType);
  }, [type, onType]);
  return null;
}

interface FieldProps {
  id: string;
  label: string;
  optional?: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}

function Field({ id, label, optional, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-muted"> ({optional})</span>}
      </label>
      {children}
      <div className="mt-1.5 flex min-h-5 justify-between gap-4 text-sm">
        <p id={`${id}-error`} className="text-danger">
          {error}
        </p>
        {hint}
      </div>
    </div>
  );
}

export function InquiryForm({ locale, copy, telegramCta }: InquiryFormProps) {
  const uid = useId();
  const openedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusBox = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<SubmitErrorCode | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
    defaultValues: { name: "", telegram: "", contactMethod: "telegram", contactValue: "", budget: "", description: "" },
  });
  const [method, description] = useWatch({ control, name: ["contactMethod", "description"] });

  useEffect(() => {
    openedAt.current = performance.now();
  }, [sent]);

  const [onType] = useState(() => (type: ProjectType) => setValue("projectType", type, { shouldValidate: true }));

  const message = (field: keyof InquiryInput) => {
    const code = errors[field]?.message as FieldErrorCode | undefined;
    return code ? (copy.validation[code] ?? copy.errors.validation) : undefined;
  };
  const invalid = (field: keyof InquiryInput, id: string) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id}-error` : undefined,
  });

  const onValid = async (values: Inquiry) => {
    setFailure(null);
    let result: SubmitResponse;
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          nickname2: honeypot.current?.value ?? "",
          elapsedMs: performance.now() - openedAt.current,
          locale,
        }),
      });
      result = (await response.json()) as SubmitResponse;
    } catch {
      result = { ok: false, error: "network" };
    }

    if (result.ok) {
      reset();
      setSent(true);
    } else {
      for (const [field, code] of Object.entries(result.fields ?? {}))
        setError(field as keyof InquiryInput, { message: code });
      setFailure(result.error);
    }
    requestAnimationFrame(() => statusBox.current?.focus());
  };

  if (sent) {
    return (
      <div ref={statusBox} tabIndex={-1} role="status" className="flex min-h-96 flex-col items-start justify-center gap-5 outline-none">
        <span className="sent-mark grid size-20 place-items-center rounded-key bg-gold text-ink">
          <Check className="size-10" strokeWidth={3} aria-hidden="true" />
        </span>
        <p className="display display-lg">{copy.successTitle}</p>
        <p className="text-lg text-muted">{copy.successBody}</p>
        <button type="button" className="plate plate-quiet mt-2" onClick={() => setSent(false)}>
          <span className="plate-face">{copy.sendAnother}</span>
        </button>
      </div>
    );
  }

  const ids = Object.fromEntries(
    ["name", "telegram", "contactValue", "budget", "description"].map((key) => [key, `${uid}-${key}`]),
  ) as Record<"name" | "telegram" | "contactValue" | "budget" | "description", string>;

  return (
    <form onSubmit={(event) => void handleSubmit(onValid)(event)} noValidate className="space-y-7">
      <Suspense>
        <TypeFromUrl onType={onType} />
      </Suspense>

      <Field id={ids.name} label={copy.fields.name} error={message("name")}>
        <input id={ids.name} className="field" autoComplete="name" placeholder={copy.placeholders.name} {...register("name")} {...invalid("name", ids.name)} />
      </Field>

      <fieldset aria-describedby={errors.projectType ? `${uid}-type-error` : undefined}>
        <legend className="mb-3 text-sm font-semibold">{copy.fields.type}</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label key={type} className="relative">
              <input type="radio" value={type} className="sr-only" {...register("projectType")} />
              <span className="choice">{copy.types[type]}</span>
            </label>
          ))}
        </div>
        <p id={`${uid}-type-error`} className="mt-1.5 min-h-5 text-sm text-danger">
          {message("projectType")}
        </p>
      </fieldset>

      <Field
        id={ids.description}
        label={copy.fields.description}
        error={message("description")}
        hint={
          <span className="ml-auto shrink-0 text-muted tabular-nums">
            {fill(copy.characters, { count: description.length, max: DESCRIPTION_MAX })}
          </span>
        }
      >
        <textarea
          id={ids.description}
          rows={4}
          maxLength={DESCRIPTION_MAX}
          className="field resize-y"
          placeholder={copy.placeholders.description}
          {...register("description")}
          {...invalid("description", ids.description)}
        />
      </Field>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{copy.fields.method}</legend>
        <div className="flex flex-wrap gap-2">
          {contactMethods.map((item) => (
            <label key={item} className="relative">
              <input type="radio" value={item} className="sr-only" {...register("contactMethod")} />
              <span className="choice">{copy.methods[item]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {method !== "telegram" && (
          <Field key={method} id={ids.contactValue} label={copy.fields[method]} error={message("contactValue")}>
            <input
              id={ids.contactValue}
              type={method === "phone" ? "tel" : "email"}
              autoComplete={method === "phone" ? "tel" : "email"}
              className="field"
              placeholder={copy.placeholders[method]}
              {...register("contactValue")}
              {...invalid("contactValue", ids.contactValue)}
            />
          </Field>
        )}
        <Field
          id={ids.telegram}
          label={copy.fields.telegram}
          optional={method === "telegram" ? undefined : copy.optional}
          error={message("telegram")}
        >
          <input
            id={ids.telegram}
            className="field"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder={copy.placeholders.telegram}
            {...register("telegram")}
            {...invalid("telegram", ids.telegram)}
          />
        </Field>
        <Field id={ids.budget} label={copy.fields.budget} optional={copy.optional} error={message("budget")}>
          <select id={ids.budget} className="field" {...register("budget")}>
            <option value="">{copy.choose}</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {copy.budgets[range]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Honeypot: off screen, out of the tab order and hidden from assistive technology. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input ref={honeypot} type="text" name="nickname2" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={statusBox} tabIndex={-1} role="alert" className="outline-none">
        {failure && (
          <div className="rounded-key bg-raise p-5 shadow-[inset_0_0_0_1.5px_var(--danger)]">
            <p className="font-semibold text-danger">{copy.errorTitle}</p>
            <p className="mt-1">{copy.errors[failure]}</p>
            {failure !== "duplicate" && failure !== "validation" && (
              <p className="mt-2">
                {copy.errorFallback}{" "}
                <a className="text-link inline-flex items-center gap-1 font-semibold" href={telegramUrl} target="_blank" rel="noopener noreferrer">
                  {telegramCta}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" className="plate" disabled={isSubmitting}>
          <span className="plate-face min-w-44">
            {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
            {isSubmitting ? copy.sending : copy.submit}
          </span>
        </button>
        <p className="max-w-xs flex-1 basis-56 text-sm text-muted">{copy.privacy}</p>
      </div>
    </form>
  );
}
