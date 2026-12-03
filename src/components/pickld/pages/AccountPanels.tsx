import type { Pack } from "@/content/pickld";
import { AddPackButton } from "../AddPackButton";
import { TextLink } from "../kit";

/**
 * Account page pieces. In production Shopify's customer account supplies the
 * orders and the subscription app supplies the subscription; this build has
 * neither, so the page passes an empty list and no subscription and these
 * render their empty states. The row and subscription markup is here so the
 * data can be wired in without a redesign.
 */

export type AccountOrder = {
  number: string;
  date: string;
  pack: string;
  packId: Pack["id"];
  total: string;
  status: string;
  trackUrl?: string;
};

export function OrdersTable({
  orders,
  columns,
  caption,
  buyAgain,
  track,
  empty,
  emptyLink,
}: {
  orders: AccountOrder[];
  columns: string[];
  caption: string;
  buyAgain: string;
  track: string;
  empty: string;
  emptyLink: { label: string; href: string };
}) {
  return (
    <div className="pk-acct-orders">
      <div className="pk-acct-orders__scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption className="pk-sr-only">{caption}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
              {orders.length ? (
                <th scope="col">
                  <span className="pk-sr-only">{buyAgain}</span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {orders.length ? (
              orders.map((o) => (
                <tr key={o.number}>
                  <th scope="row">{o.number}</th>
                  <td>{o.date}</td>
                  <td>{o.pack}</td>
                  <td>{o.total}</td>
                  <td>{o.status}</td>
                  <td className="pk-acct-orders__actions">
                    <AddPackButton packId={o.packId} label={buyAgain} />
                    {o.trackUrl ? <TextLink href={o.trackUrl}>{track}</TextLink> : null}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="pk-acct-orders__empty">
                  <p>{empty}</p>
                  <TextLink href={emptyLink.href}>{emptyLink.label}</TextLink>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export type AccountSubscription = { nextDate: string; pack: string };

/** Subscription block. Rendered by the page only when the buyer has one. */
export function SubscriptionPanel({
  h2,
  line,
  buttons,
}: {
  h2: string;
  line: string;
  buttons: string[];
}) {
  return (
    <section className="pk-acct-card" aria-labelledby="acct-sub-title">
      <h2 className="pk-acct-card__title" id="acct-sub-title">
        {h2}
      </h2>
      <p className="pk-acct-card__text">{line}</p>
      <div className="pk-acct-card__buttons">
        {buttons.map((b) => (
          <button key={b} type="button" className="pk-btn pk-btn--ghost">
            {b}
          </button>
        ))}
      </div>
    </section>
  );
}
