import Image from "next/image";
import { AddPackButton } from "../AddPackButton";
import { Package } from "../primitives";
import type { Kit } from "@/content/pages/kits";

/**
 * Kit cards (Kits page section 3). Each card shows the box photo, who it is
 * for, the moment line, what is inside, the price and price per shot (once
 * the client confirms the kit price), a free delivery badge and its own
 * Add to cart button. Every kit is a pack of 28, so the button adds that pack.
 */
export function KitCards({
  kits,
  inside,
  price,
  perShot,
  badge,
  button,
  packId,
}: {
  kits: Kit[];
  inside: string;
  price: string | null;
  perShot: string | null;
  badge: string;
  button: string;
  packId: "7" | "14" | "28";
}) {
  return (
    <ul className="pk-kits">
      {kits.map((k) => (
        <li key={k.id}>
          <article className="pk-kitcard" aria-labelledby={`kit-${k.id}`}>
            <div className="pk-kitcard__media">
              <Image src={k.image} alt={k.alt} width={600} height={560} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw" />
              <span className="pk-kitcard__badge">{badge}</span>
            </div>
            <div className="pk-kitcard__body">
              <h3 className="pk-kitcard__title" id={`kit-${k.id}`}>
                {k.name}
              </h3>
              <p className="pk-kitcard__for">{k.forLine}</p>
              <p className="pk-kitcard__moment">{k.moment}</p>
              <p className="pk-kitcard__inside">
                <Package size={18} />
                <span>{inside}</span>
              </p>
              {price ? (
                <p className="pk-kitcard__price">
                  {price}
                  {perShot ? <span>{perShot}</span> : null}
                </p>
              ) : null}
              <div className="pk-kitcard__btn">
                <AddPackButton packId={packId} label={button} />
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
