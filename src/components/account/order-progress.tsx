import { Check } from "lucide-react";
import { isPrinted, longDate } from "@/lib/shop/orders";
import type { CustomerOrder } from "@/lib/shop/session";

type Step = { title: string; text?: string; done: boolean };

function stepsOf({ date, demo, items, links, address, posted, tracking }: CustomerOrder): Step[] {
  const steps: Step[] = [{ title: "Order placed", text: longDate(date), done: true }];
  if (demo) return [...steps, { title: "Test order finished", text: "No payment was taken and nothing will be sent.", done: true }];
  steps.push({ title: "Payment received", done: true });
  if (items.some((i) => !isPrinted(i)))
    steps.push({ title: links.length ? "Ready to open" : "Getting your digital items ready", text: links.length ? undefined : "We’ll send them to you. Message us if you have been waiting.", done: links.length > 0 });
  if (address)
    steps.push({ title: posted ? "Printed book posted" : "Packing your printed book", text: posted ? `${longDate(posted)}${tracking && `. Tracking number: ${tracking}`}` : "You’ll see the date here once it is on its way.", done: !!posted });
  return steps;
}

export function OrderProgress({ order }: { order: CustomerOrder }) {
  return (
    <ol className="shop-progress">
      {stepsOf(order).map((s) => (
        <li key={s.title} className={s.done ? "shop-progress-done" : undefined}>
          <span aria-hidden>{s.done && <Check size={16} strokeWidth={3} />}</span>
          <div><strong>{s.title}</strong>{!s.done && <span className="sr-only"> (not yet)</span>}{s.text && <p className="shop-soft">{s.text}</p>}</div>
        </li>
      ))}
    </ol>
  );
}
