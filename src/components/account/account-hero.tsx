import { currentCustomer } from "@/lib/shop/session";

/** The name at the top of every account page. The page below reports any problem, so here it just stays quiet. */
export async function AccountHero() {
  const customer = await currentCustomer().catch(() => null);
  const name = customer?.name.trim() ?? "";
  return (
    <>
      <span aria-hidden className="shop-avatar">{[...name][0]?.toUpperCase()}</span>
      <div className="shop-who">
        <p className="shop-hello">Namaste{name && `, ${name.split(/\s+/)[0]}`}</p>
        <p>{customer?.email}</p>
      </div>
    </>
  );
}
