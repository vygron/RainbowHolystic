"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookCover } from "@/components/book-cover";
import { checkoutStories, ebook, inr, plateCourse, products, type ProductId } from "@/lib/content";

/*
 * Demo only: nothing is charged or sent anywhere. To go live:
 *  1. In submit(), start the chosen provider (Razorpay for UPI/cards/netbanking, Stripe, PayPal).
 *     Work out the price on the server; never trust the total from the browser.
 *  2. After payment, create the buyer's account and email the magic login link + welcome email.
 *  3. Charge the upsell to the same payment method, then show the confirmation.
 *  4. Unlock the purchased journey (and ebook / course) and stop sales emails for it.
 */

const ids: ProductId[] = ["quest", "sisters", "bundle"];

const payments = [
  { id: "razorpay", name: "Razorpay — UPI, cards & netbanking", note: "Recommended for India" },
  { id: "stripe", name: "Stripe — international cards", note: "" },
  { id: "paypal", name: "PayPal", note: "" },
];

type FieldId = "first" | "last" | "email" | "email2" | "phone";
const fields: { id: FieldId; label: string; type?: string; autoComplete: string; placeholder?: string; half?: boolean; error: string }[] = [
  { id: "first", label: "First name", autoComplete: "given-name", half: true, error: "Please add your first name" },
  { id: "last", label: "Last name", autoComplete: "family-name", half: true, error: "Please add your last name" },
  { id: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "you@example.com", error: "Please add a valid email address" },
  { id: "email2", label: "Confirm email address", type: "email", autoComplete: "email", placeholder: "Type it once more", error: "Please add the same email address in both boxes" },
  { id: "phone", label: "Phone / WhatsApp number", type: "tel", autoComplete: "tel", placeholder: "+91 …", error: "Please add your phone / WhatsApp number" },
];

function isValid(id: FieldId, v: Record<FieldId, string>) {
  const value = v[id].trim();
  if (id === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (id === "email2") return value !== "" && value === v.email.trim();
  if (id === "phone") return value.replace(/\D/g, "").length >= 7;
  return value !== "";
}

const option =
  "flex items-start gap-3 rounded-2xl border-2 border-line p-4 has-checked:border-lotus has-checked:bg-blush has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-lotus";
const radio = "mt-1.5 size-5 shrink-0 accent-lotus outline-none";

export function CheckoutFlow() {
  const wanted = useSearchParams().get("journey") as ProductId;
  const [product, setProduct] = useState<ProductId>(ids.includes(wanted) ? wanted : "bundle");
  const [withEbook, setWithEbook] = useState(false);
  const [withCourse, setWithCourse] = useState(false);
  const [step, setStep] = useState<"details" | "upsell" | "done">("details");
  const [values, setValues] = useState<Record<FieldId, string>>({ first: "", last: "", email: "", email2: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Each new step starts at the top with its heading announced
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo({ top: 0, behavior: "instant" });
    stepHeading.current?.focus({ preventScroll: true });
  }, [step]);

  const chosen = products[product];
  const lines = [
    { name: chosen.name, price: chosen.price },
    ...(withEbook ? [{ name: ebook.name, price: ebook.price }] : []),
    ...(withCourse ? [{ name: `${plateCourse.name} (checkout-only price)`, price: plateCourse.price }] : []),
  ];
  const total = inr(lines.reduce((sum, l) => sum + l.price, 0));

  const summary = (totalLabel: string) => (
    <dl className="rounded-2xl bg-water p-5" aria-live="polite">
      {lines.map((l) => (
        <div key={l.name} className="flex justify-between gap-4 py-1"><dt>{l.name}</dt><dd>{inr(l.price)}</dd></div>
      ))}
      <div className="mt-2 flex justify-between gap-4 border-t border-lake/20 pt-3 text-xl font-bold"><dt>{totalLabel}</dt><dd>{total}</dd></div>
    </dl>
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const bad = fields.filter((f) => !isValid(f.id, values));
    setErrors(Object.fromEntries(bad.map((f) => [f.id, f.error])));
    if (bad.length) document.getElementById(bad[0].id)?.focus();
    else setStep("upsell");
  }

  function finish(addCourse: boolean) {
    setWithCourse(addCourse);
    setStep("done");
  }

  if (step === "upsell") {
    return (
      <section className="wrap max-w-2xl pt-14">
        <p className="kicker">One-time offer · only on this page</p>
        <h1 ref={stepHeading} tabIndex={-1} className="h2 outline-none">Wait, Divine Sister — complete the Rainbow Plate</h1>
        <p className="mt-4">
          Add <strong>The Rainbow Plate Course</strong> to your order now at the checkout-page-only price. This price is
          not available anywhere else.
        </p>
        <p className="mt-6"><strong className="text-5xl">{inr(plateCourse.price)}</strong></p>
        <p>Regular price <s>{inr(plateCourse.regular)}</s> · one-time · self-paced</p>
        <Included items={plateCourse.included} />
        <div className="mt-8 grid gap-3">
          <button type="button" className="btn btn-primary" onClick={() => finish(true)}>Yes, add Rainbow Plate — ₹1,999</button>
          <button type="button" className="btn btn-outline" onClick={() => finish(false)}>No thanks, complete my order</button>
        </div>
      </section>
    );
  }

  if (step === "done") {
    return (
      <section className="wrap max-w-2xl pt-14">
        <h1 ref={stepHeading} tabIndex={-1} className="h2 outline-none">
          Welcome to the blooming, <span className="text-lotus [overflow-wrap:anywhere]">{values.first.trim()}</span>!
        </h1>
        <p className="mt-4 mb-6">
          This was a <strong>demo checkout</strong> — no real payment was taken. In the live version, your account and
          journey access are created the moment payment succeeds.
        </p>
        {summary("Demo total (no payment taken)")}
        <div className="mt-8 grid gap-3">
          <Link href="/" className="btn btn-primary">Back to the landing page</Link>
          <button type="button" className="btn btn-outline" onClick={() => { setWithCourse(false); setStep("details"); }}>
            Run the demo checkout again
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="wrap pt-10 sm:pt-14">
      <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="lg:order-2">
          <h1 ref={stepHeading} tabIndex={-1} className="h2 outline-none">{chosen.headline}</h1>
          <p className="mt-3 text-xl">{chosen.sub}</p>
          <form onSubmit={submit} noValidate className="mt-9 grid gap-10">
            <fieldset>
              <legend className="mb-4 font-display text-2xl font-semibold">1. Choose your journey</legend>
              <div className="grid gap-3">
                {ids.map((id) => (
                  <label key={id} className={option}>
                    <input type="radio" name="journey" checked={product === id} onChange={() => setProduct(id)} className={radio} />
                    <span className="grow leading-snug">
                      <strong>{products[id].pickName}</strong>
                      {id === "bundle" && <span className="ml-2 inline-block rounded-full bg-sun px-3 text-base font-bold">Save ₹999</span>}
                      <span className="block text-base text-lake-soft">{products[id].pickSub}</span>
                    </span>
                    <strong>{inr(products[id].price)}</strong>
                  </label>
                ))}
              </div>
              <label className="mt-4 flex items-start gap-3 rounded-2xl bg-butter p-5">
                <input type="checkbox" checked={withEbook} onChange={(e) => setWithEbook(e.target.checked)} className="mt-1.5 size-5 shrink-0 accent-lotus" />
                <span>
                  <strong>Yes, add the Ayurveda Ebook &amp; Activity Book — just {inr(ebook.price)}</strong> <s>{inr(ebook.regular)}</s>
                  <span className="mt-1 block text-base">
                    A 53-page companion for conscious eating and daily rhythms, perfect beside the Rainbow Plate petal.
                    Tick to add it to your order.
                  </span>
                </span>
              </label>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-display text-2xl font-semibold">2. Your details</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.id} className={f.half ? "" : "sm:col-span-2"}>
                    <label htmlFor={f.id} className="font-semibold">{f.label}</label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type ?? "text"}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      required
                      value={values[f.id]}
                      onChange={(e) => {
                        setValues({ ...values, [f.id]: e.target.value });
                        if (errors[f.id]) setErrors({ ...errors, [f.id]: undefined });
                      }}
                      aria-invalid={!!errors[f.id]}
                      aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
                      className="mt-1 h-13 w-full rounded-xl border-2 border-lake/30 px-4 placeholder:text-lake-soft aria-invalid:border-lotus"
                    />
                    {errors[f.id] && <p id={`${f.id}-error`} className="mt-1 text-base font-semibold text-lotus">{errors[f.id]}</p>}
                  </div>
                ))}
              </div>
              <details className="mt-5">
                <summary className="py-2 font-semibold underline">Have a coupon code?</summary>
                <div className="mt-2 flex gap-3">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    aria-label="Coupon code"
                    placeholder="Coupon code"
                    className="h-13 min-w-0 grow rounded-xl border-2 border-lake/30 px-4 placeholder:text-lake-soft"
                  />
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() =>
                      setCouponMessage(
                        coupon.trim()
                          ? `Coupon “${coupon.trim()}” will be checked at the live checkout — no discount is applied in this demo.`
                          : "Please type a coupon code first.",
                      )
                    }
                  >
                    Apply
                  </button>
                </div>
                <p aria-live="polite" className="mt-2 text-base">{couponMessage}</p>
              </details>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-display text-2xl font-semibold">3. Payment</legend>
              <div className="grid gap-3">
                {payments.map((p, i) => (
                  <label key={p.id} className={option}>
                    <input type="radio" name="payment" value={p.id} defaultChecked={i === 0} className={radio} />
                    <span className="leading-snug">
                      <strong>{p.name}</strong>
                      {p.note && <span className="block text-base text-lake-soft">{p.note}</span>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              {summary("Total today")}
              <button type="submit" className="btn btn-primary mt-5 w-full text-xl">Pay {total} · Demo checkout</button>
              <ul className="mt-5 grid gap-2 text-base">
                <li>Secure payment via Razorpay / Stripe / PayPal once connected.</li>
                <li>Digital journeys are final sale — no refunds. If you ever have an access problem, we will fix it for you.</li>
                <li>Instant access after payment: lessons, workbook and cards, from anywhere in the world.</li>
              </ul>
            </div>
          </form>
        </div>

        <aside className="lg:order-1">
          <div className="mx-auto flex max-w-md justify-center gap-5">
            {product !== "sisters" && <BookCover book="children" className="w-1/2" />}
            {product !== "quest" && <BookCover book="sisters" className="w-1/2" />}
          </div>
          <h2 className="mt-10 text-2xl">What’s included</h2>
          <Included items={chosen.included} />
          <p className="mt-8 rounded-2xl bg-blush p-5">
            Join <strong>300+ divine families worldwide</strong> already blooming. One special price, yours to keep and
            revisit — begin today, at your family’s own pace.
          </p>
        </aside>
      </div>

      <section className="mt-20 border-t border-line pt-12">
        <h2 className="text-3xl">Loved by Divine families</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {checkoutStories.map((s) => (
            <figure key={s.quote}>
              <p role="img" aria-label="Five stars" className="text-xl tracking-widest text-[#b07d00]">★★★★★</p>
              <blockquote className="mt-1">“{s.quote}”</blockquote>
              <figcaption className="mt-2 text-base font-semibold text-lake-soft">{s.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

function Included({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden size={22} strokeWidth={2.5} className="mt-1 shrink-0 text-lotus" />
          {item}
        </li>
      ))}
    </ul>
  );
}
