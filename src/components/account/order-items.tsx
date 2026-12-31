import Image from "next/image";
import { rupees } from "@/lib/shop/links";
import type { CustomerOrder } from "@/lib/shop/session";

export function OrderItems({ items }: Pick<CustomerOrder, "items">) {
  return (
    <ul className="shop-lines">
      {items.map((item, i) => (
        <li key={i} className="shop-line">
          {item.image ? <Image src={item.image} alt="" width={72} height={88} className="shop-line-picture" /> : <span className="shop-line-picture" />}
          <div>
            <p><strong>{item.name}</strong></p>
            <p className="shop-soft">{item.format}</p>
            <p className="shop-line-price"><strong>{rupees(item.price)}</strong></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
