"use client";

import { startTransition, useActionState, useEffect, type ReactNode } from "react";
import type { FormState } from "@/lib/shop/actions";
import { PasswordInput } from "./password-input";

type Field = { name: string; label: string; type?: string; autoComplete: string; hint?: string; value?: string; inputMode?: "numeric" | "tel"; half?: boolean };
type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>; submit: string; fields: Field[];
  /** Extra inputs, and a second button beside the first. */
  children?: ReactNode; cancel?: ReactNode;
  onSaved?: () => void;
};

export function AccountForm({ action, submit, fields, children, cancel, onSaved }: Props) {
  const [state, run, pending] = useActionState(async (before: FormState, form: FormData) => {
    const result = await action(before, form);
    if (result.ok) onSaved?.();
    return result;
  }, {});
  useEffect(() => {
    if (state.go) window.location.assign(state.go); // may lead to the checkout, on another domain
  }, [state]);
  const busy = pending || !!state.go;

  return (
    <form
      noValidate
      aria-busy={busy}
      onSubmit={(e) => {
        e.preventDefault(); // keeps what was typed when there is an error
        const form = new FormData(e.currentTarget);
        startTransition(() => run(form));
      }}
      className="shop-form"
    >
      {fields.map(({ name, label, type = "text", autoComplete, hint, value, inputMode, half }) => {
        const shared = { id: name, name, autoComplete, defaultValue: value, "aria-describedby": hint ? `${name}-hint` : undefined };
        return (
          <div key={name} className={half ? "shop-half" : undefined}>
            <label htmlFor={name}>{label}</label>
            {type === "password" ? <PasswordInput {...shared} /> : <input {...shared} type={type} inputMode={inputMode} />}
            {hint && <p id={`${name}-hint`} className="shop-soft">{hint}</p>}
          </div>
        );
      })}
      {children}
      <p role="alert" className="shop-error">{!busy && state.error}</p>
      <p role="status" className="shop-ok">{!busy && state.ok}</p>
      <div className="shop-actions"><button type="submit" disabled={busy} className="shop-btn">{busy ? "One moment…" : submit}</button>{cancel}</div>
    </form>
  );
}
