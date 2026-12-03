import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PageHeader, Section } from "@/components/pickld/kit";
import { OrdersTable, SubscriptionPanel, type AccountOrder, type AccountSubscription } from "@/components/pickld/pages/AccountPanels";
import { accountDetails, accountHelp, accountMeta, accountOrders, accountSubscription, accountWelcome } from "@/content/pages/account";
import "@/styles/pages/help.css";

export const metadata: Metadata = {
  title: accountMeta.title,
  description: accountMeta.description,
  alternates: { canonical: accountMeta.canonical },
  // Doc: noindex. Shopify keeps account pages out of search; keep it that way.
  robots: { index: false, follow: false },
  openGraph: {
    title: accountMeta.title,
    description: accountMeta.description,
    url: accountMeta.canonical,
    type: "website",
  },
};

/**
 * Your account. Copy: Pickld_16_Account_Page_Content, Part B (v2.0).
 * No schema on account pages (doc Part C).
 *
 * In production this is Shopify's customer account (with the subscription
 * app's block). This build has no customer session, so it shows the empty
 * state: no first name, no orders and no subscription. Wire Shopify's
 * customer data into `firstName`, `orders` and `subscription` below.
 */
export default function AccountPage() {
  const firstName: string | null = null;
  const orders: AccountOrder[] = [];
  const subscription: AccountSubscription | null = null as AccountSubscription | null;

  return (
    <SiteShell>
      {/* 1. Welcome */}
      <PageHeader h1={accountWelcome.h1} intro={`${accountWelcome.greeting(firstName)}${accountWelcome.text}`} />

      {/* 2. Orders */}
      <Section tone="white" label="orders-title">
        <div className="pk-acct">
          <h2 className="pk-acct__title" id="orders-title">
            {accountOrders.h2}
          </h2>
          <OrdersTable
            orders={orders}
            caption={accountOrders.h2}
            columns={accountOrders.columns}
            buyAgain={accountOrders.buyAgain}
            track={accountOrders.track}
            empty={accountOrders.empty}
            emptyLink={accountOrders.emptyLink}
          />
        </div>
      </Section>

      {/* 3. Subscription: only when the app is live and the buyer has one */}
      {accountSubscription.enabled && subscription ? (
        <Section tone="paper">
          <div className="pk-acct">
            <SubscriptionPanel
              h2={accountSubscription.h2}
              line={accountSubscription.line(subscription.nextDate, subscription.pack)}
              buttons={accountSubscription.buttons}
            />
          </div>
        </Section>
      ) : null}

      {/* 4. Details + 5. Help */}
      <Section tone="paper">
        <div className="pk-acct pk-acct-grid">
          {[accountDetails, accountHelp].map((block, i) => (
            <section key={block.h2} className="pk-acct-card" aria-labelledby={`acct-${i}-title`}>
              <h2 className="pk-acct-card__title" id={`acct-${i}-title`}>
                {block.h2}
              </h2>
              <ul className="pk-acct-links">
                {block.links.map((l) => (
                  <li key={l.label}>
                    {/* Plain anchors: the /account/* routes are Shopify's, and log out must never be prefetched. */}
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
