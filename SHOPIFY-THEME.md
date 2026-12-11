# Pickl.d Shopify theme

The Shopify theme lives at the repo root, next to the Next.js source it was ported from. Shopify reads only these folders:

| Folder | What it holds |
| --- | --- |
| `layout/` | `theme.liquid` and `password.liquid` |
| `templates/` | One JSON file per page type. All page copy is here as section settings, so it can be edited in the theme editor |
| `sections/` | Page sections, plus `header-group.json` and `footer-group.json` |
| `snippets/` | Shared parts: buy box, pack card, FAQ item, icons, price, schema |
| `assets/` | CSS, `theme.js`, fonts, images |
| `config/` | Theme settings and their values |
| `locales/` | System text (cart, account, errors) |

The Next.js files (`src/`, `public/`, `package.json` and so on) are kept as a reference. `.shopifyignore` keeps them out of uploads.

## Put it on the store

Use a duplicate or unpublished theme first. Publish only after the checks below.

```bash
shopify theme check --path .
shopify theme dev  --store pickld1.myshopify.com                 # local preview with live data
shopify theme push --store pickld1.myshopify.com --unpublished   # upload as a draft theme
```

Other ways: connect the repo under Online Store > Themes > Add theme > Connect from GitHub, or run `shopify theme package` and upload the zip.

With the GitHub connection, edits made in the theme editor are committed back to the branch. Pull before editing `templates/`, `config/settings_data.json` or the section groups.

## Set up store content

The theme needs pages, a collection, a blog and menus that a theme cannot create by itself. `scripts/setup-store.mjs` creates them.

1. Create an app in the Shopify Dev Dashboard, in the same organization as the store. Give its version the scopes listed at the top of the script, and install it on the store.
2. Copy `.env.example` to `.env` and paste in the app's Client ID and Client secret. The script swaps them for a 24 hour token each time it runs.
3. Run it without flags first. That is a dry run.

```bash
node --env-file=.env scripts/setup-store.mjs                    # dry run
node --env-file=.env scripts/setup-store.mjs --apply            # create what is missing
node --env-file=.env scripts/setup-store.mjs --apply --update   # also set template and SEO on existing pages
```

`--apply` only creates what is missing, so it is safe to run before publishing. The new pages have no body text because their content is in the theme, so they look empty under the current live theme, but nothing links to them there.

Run `--update` at the moment you publish the new theme, not before. It switches the existing pages to the new templates, and the current live theme does not have them, so those pages would lose their layout on the live site.

Without the script, do this by hand: create each page below, pick its template in the page's "Theme template" box, and paste the SEO title and description from `scripts/store-data.json`.

| URL | Template | On the live store now |
| --- | --- | --- |
| `/pages/cramp-recovery` | `cramp-recovery` | no |
| `/pages/hangover-recovery` | `hangover-recovery` | no |
| `/pages/why-pickle-juice` | `why-pickle-juice` | no |
| `/pages/subscribe` | `subscribe` | no |
| `/pages/tested-and-certified` | `tested-and-certified` | no |
| `/pages/subscription-policy` | `subscription-policy` | no |
| `/pages/our-story` | `our-story` | yes, change its template |
| `/pages/faqs` | `faqs` | yes, change its template |
| `/pages/contact` | `contact` | yes, change its template |
| `/pages/shipping-policy` | `shipping-policy` | yes, change its template |
| `/pages/returns-exchanges` | `returns-exchanges` | yes, change its template |
| `/pages/privacy-policy` | `privacy-policy` | yes, change its template |
| `/pages/terms-of-service` | `terms-of-service` | yes, change its template |
| `/collections/kits` | `kits` | not confirmed |
| `/blogs/news` | default | not confirmed |

Menus the theme reads: `pickld-main`, `pickld-footer-shop`, `pickld-footer-learn`, `pickld-footer-help`, `pickld-footer-policies`. If one is missing or empty, the theme shows its built-in links.

## Set by hand in the admin

- **Home page SEO:** Online Store > Preferences. The text is in `scripts/store-data.json` under `home`.
- **Product:** Theme settings > Product and packs > Main product should be `pickld-hydration-shot`. The buy box reads the number in each variant name, so keep names in the form "Pack of 7".
- **Subscriptions:** the store runs on Easy Subscriptions (ECA Subscriptions), because Indian stores can't use Shopify Payments and most subscription apps aren't offered in India. Easy Subscriptions charges through the store's Razorpay account with UPI AutoPay or card mandates. To set it up on a store:
  1. Ask Razorpay to turn on Subscriptions and UPI AutoPay for the account.
  2. Install the app, then enter the Razorpay API keys under its Settings > Payment Gateways.
  3. In the app, create one plan under Subscription Plan: "One-time + Subscription", all three packs, delivery and billing every 4 weeks (Delivery interval Week, count 4), 10% off. The site copy says "every 4 weeks", as the content docs do.
  4. Add the subscription portal in the theme editor under Checkout and customer accounts > Apps > Add to accounts. It needs Shopify's new customer accounts.
  5. Don't add the app's "Easy Subscription Widget" block to the product page. The buy box has its own One time / Subscribe switch, which reads the plan and shows its prices.

  Until a plan exists, the switch stays hidden. If subscriptions are not live, turn off Theme settings > Subscriptions are live, unpublish `/pages/subscribe` and `/pages/subscription-policy`, and remove "Subscribe and save" from the announcement bar.
- **Kits:** the Kits doc keeps the page hidden and out of the menu until at least two kits exist with contents, price and photos. So Theme settings > Kits are live is off, and the kits collection is unpublished (the setup script creates it hidden: `"published": false` in store-data.json). To launch: create the kit products, pick each one in the kits page sections, publish the collection and turn the setting on. Until kit products are picked, each kit button adds a pack of 28 with `Kit: <name>` on the order line.
- **Customer accounts:** the templates in `templates/customers/` are used only with classic accounts. With new customer accounts Shopify hosts those pages.
- **Contact form and newsletter:** the form goes to the store's sender email. Newsletter sign-ups become customers tagged `newsletter`.
- **Free delivery:** the cart bar uses Theme settings > Free delivery above. It does not change shipping rates, so match it in Settings > Shipping.
- **Apps:** use the "Apps" section, and App embeds in the theme editor, for reviews, analytics and similar.

## Prices written in copy

The buy box, cart, pack cards and price tables use live prices. These sentences are plain text and need an edit if prices change: ₹350, ₹1,099 and ₹39 a shot in the home, cramp, hangover, why, tested, our story and kits templates, and ₹500 free delivery in the header, product, FAQs, subscribe and shipping pages.

## Not built, because the Next.js site has no page for them

- `/pages/where-to-buy` and `/pages/partner-with-us`. The setup script leaves them out of the menus until the pages exist. The built-in fallback links still include them.
- Learn articles. The blog and article templates are ready.

## Waiting for the client

| Input | Where it goes |
| --- | --- |
| FSSAI licence number | Footer section, "FSSAI licence number" |
| Cash on delivery, yes or no | Theme settings, "Payment line" |
| Subscription discount and delivery (now 10% every 4 weeks) | The plan in Easy Subscriptions; then Theme settings, "Switch, subscribe" and "Line under the switch", and the subscription copy on the Subscribe, Subscription Policy, FAQs and Kits pages |
| WhatsApp number (the published phone is used now) | Theme settings > Contact |
| NFSU certificate PDF | Link in the NFSU badge sections |
| Kit price, extras, returns rule, photos and products | `collection.kits.json` sections |
| Founder photos, lines and Pranav's surname | Our Story, "Founders" section. It stays hidden until filled |
| Founding year, gherkin farm, farm photo | Our Story text sections |
| Exact Blinkit and Amazon listing URLs (search links now) | Blinkit in Theme settings, Amazon in `page.faqs.json` |
