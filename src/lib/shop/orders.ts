import type { CustomerOrder } from "./session";

const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });
export const longDate = (date: string) => day.format(new Date(date));

export const isPrinted = (item: CustomerOrder["items"][number]) => item.format === "Printed book";

/** Where an order stands, in two or three words. */
export function orderStatus({ demo, links, address, posted }: CustomerOrder): { label: string; look: "good" | "waiting" | "plain" } {
  if (demo) return { label: "Demo order", look: "plain" };
  if (address && !posted) return { label: "Packing", look: "waiting" };
  if (posted) return { label: "Posted", look: "good" };
  return links.length ? { label: "Ready to open", look: "good" } : { label: "Paid", look: "good" };
}

/** Everything that can be opened, once each. The same course can be in two orders. */
export const libraryOf = (orders: CustomerOrder[]) => [...new Map(orders.flatMap((o) => o.links).map((l) => [l.url, l])).values()];
