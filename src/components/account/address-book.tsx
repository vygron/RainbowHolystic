"use client";

import { Plus } from "lucide-react";
import { useActionState, useState } from "react";
import { removeAddress, saveAddress } from "@/lib/shop/actions";
import type { Address } from "@/lib/shop/session";
import { AccountForm } from "./account-form";

const LABELS = ["Home", "Work", "Other"];

export function AddressBook({ addresses }: { addresses: Address[] }) {
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const close = () => setEditing(null);

  return (
    <>
      {editing === "new" ? (
        <section className="shop-card"><h2 className="shop-card-title">Add an address</h2><AddressForm onClose={close} /></section>
      ) : (
        <button type="button" onClick={() => setEditing("new")} className="shop-card shop-add"><Plus aria-hidden size={22} />Add a new address</button>
      )}
      {addresses.map((a) => (
        <section key={a.id} className="shop-card">
          {editing === a.id ? (
            <><h2 className="shop-card-title">Change this address</h2><AddressForm address={a} onClose={close} /></>
          ) : (
            <>
              <h2 className="shop-address-label">{a.label}{a.isDefault && <span className="shop-tag shop-tag-good">Default</span>}</h2>
              <p className="mt-2">{a.address}<br />{a.city}, {a.state} {a.pin}<br />India</p>
              <div className="shop-actions mt-3">
                <button type="button" onClick={() => setEditing(a.id)} className="shop-text-btn" aria-label={`Change ${a.label} address, ${a.address}`}>Change</button>
                <RemoveAddress address={a} />
              </div>
            </>
          )}
        </section>
      ))}
    </>
  );
}

function AddressForm({ address: a, onClose }: { address?: Address; onClose: () => void }) {
  return (
    <AccountForm
      action={saveAddress}
      submit="Save address"
      onSaved={onClose}
      cancel={<button type="button" onClick={onClose} className="shop-btn shop-btn-plain">Cancel</button>}
      fields={[
        { name: "address", label: "Street address", autoComplete: "street-address", value: a?.address },
        { name: "city", label: "City", autoComplete: "address-level2", value: a?.city, half: true },
        { name: "state", label: "State", autoComplete: "address-level1", value: a?.state, half: true },
        { name: "pin", label: "PIN code", autoComplete: "postal-code", value: a?.pin, inputMode: "numeric", half: true, hint: "We post within India only." },
      ]}
    >
      {a && <input type="hidden" name="id" value={a.id} />}
      <fieldset className="shop-choices">
        <legend>Save it as</legend>
        {LABELS.map((l) => <label key={l}><input type="radio" name="label" value={l} defaultChecked={l === (a?.label ?? "Home")} />{l}</label>)}
      </fieldset>
      {!a?.isDefault && <label className="shop-check"><input type="checkbox" name="isDefault" value="yes" />Use this as my default address</label>}
    </AccountForm>
  );
}

function RemoveAddress({ address: { id, label, address } }: { address: Address }) {
  const [state, run, pending] = useActionState(removeAddress, {});
  return (
    <form action={run} onSubmit={(e) => { if (!window.confirm(`Remove this address?\n${address}`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending} className="shop-text-btn" aria-label={`Remove ${label} address, ${address}`}>Remove</button>
      <p role="alert" className="shop-error">{state.error}</p>
    </form>
  );
}
