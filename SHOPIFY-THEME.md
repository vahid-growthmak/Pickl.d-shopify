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
| `/pages/monthly-plan` (redirect from `/pages/subscribe`) | `monthly-plan` | no |
| `/pages/nfsu-certification` (redirect from `/pages/tested-and-certified`) | `tested-and-certified` | yes |
| `/pages/subscription-policy` | `subscription-policy` | no |
| `/pages/partner-with-us` (renamed from `/pages/for-your-players`, which redirects) | `for-your-players` | no |
| `/pages/our-story` | `our-story` | yes, change its template |
| `/pages/teams-and-partners` | `teams-and-partners` | no |
| `/pages/events` | `events` | no |
| `/pages/faqs` | `faqs` | yes, change its template |
| `/pages/contact` | `contact` | yes, change its template |
| `/pages/shipping-policy` | `shipping-policy` | yes, change its template |
| `/pages/returns-exchanges` | `returns-exchanges` | yes, change its template |
| `/pages/privacy-policy` | `privacy-policy` | yes, change its template |
| `/pages/terms-of-service` | `terms-of-service` | yes, change its template |
| `/blogs/news` (title "Blogs") | default | not confirmed |

Menus the theme reads: `pickld-main`, `pickld-footer-shop`, `pickld-footer-learn`, `pickld-footer-help`, `pickld-footer-policies`. If one is missing or empty, the theme shows its built-in links.

## Set by hand in the admin

- **Home page SEO:** Online Store > Preferences. The text is in `scripts/store-data.json` under `home`.
- **Product:** Theme settings > Product and packs > Main product should be `pickld-hydration-shot`. The buy box reads the number in each variant name, so keep names in the form "Pack of 7".
- **Subscriptions:** the store runs on Easy Subscriptions (ECA Subscriptions), because Indian stores can't use Shopify Payments and most subscription apps aren't offered in India. Easy Subscriptions charges through the store's Razorpay account with UPI AutoPay or card mandates. To set it up on a store:
  1. Ask Razorpay to turn on Subscriptions and UPI AutoPay for the account.
  2. Install the app, then enter the Razorpay API keys under its Settings > Payment Gateways.
  3. In the app, create one plan under Subscription Plan: "One-time + Subscription", the 14 and 28 shot packs only, delivery and billing every 1 month, 10% off (the 28 shot plan price in the final docs is ₹990). Theme settings > Packs with the subscription limits the Subscribe option to 14 and 28 shots.
  4. Add the subscription portal in the theme editor under Checkout and customer accounts > Apps > Add to accounts. It needs Shopify's new customer accounts.
  5. Don't add the app's "Easy Subscription Widget" block to the product page. The buy box has its own One time / Subscribe switch, which reads the plan and shows its prices.

  Until a plan exists, the switch stays hidden. If subscriptions are not live, turn off Theme settings > Subscriptions are live, unpublish `/pages/subscribe` and `/pages/subscription-policy`, and remove "Subscribe and save" from the announcement bar.
- **Kits and Learn:** removed from the site on request. There is no Kits template, collection or menu link. Bulk orders and stockists are on Partner with Us (`/pages/partner-with-us`), the only page for both.
- **Customer accounts:** the templates in `templates/customers/` are used only with classic accounts. With new customer accounts Shopify hosts those pages.
- **Contact form and newsletter:** the form goes to the store's sender email. Newsletter sign-ups become customers tagged `newsletter`.
- **Free delivery:** the cart bar uses Theme settings > Free delivery above. It does not change shipping rates, so match it in Settings > Shipping.
- **Apps:** use the "Apps" section, and App embeds in the theme editor, for reviews, analytics and similar.

## Prices written in copy

The buy box, cart, pack cards and price tables use live prices. These sentences are plain text and need an edit if prices change: ₹350, ₹1,099 and ₹39 a shot in the home, cramp, hangover, why, tested and our story templates, and ₹500 free delivery in the header, product, FAQs, subscribe and shipping pages.

## Final content docs (December 2026)

The site follows the final page documents of 30 December in `Pickld_Website_Content_Final/` (the `_Final.docx` files, plus `llms.txt`, which `templates/llms.txt.liquid` copies; the earlier set of 10 December is in `Pickl.d Website Content/`). Each page template matches its document section by section; new sections carry the page prefix (home-, pdp-, recovery-, facts-, players-, plan-, story-v2-, faqs-, contact-, blog-, legal-). Page titles, search titles, meta descriptions and share text (custom.og_title, custom.og_description metafields) come from `scripts/store-data.json`; run `node --env-file=.env scripts/setup-store.mjs --apply --update --product-seo --product-copy` after a deploy. Share images are the page hero photos cropped to 1200 by 630 (`assets/og-*.jpg`). The home page title and description are set by hand in Online Store > Preferences; its share text is in Theme settings > Brand.

Set in the Shopify admin:

- **Partner with Us** lives at `/pages/partner-with-us` (template `for-your-players`). The setup script renames the old `for-your-players` (or `for-our-players`) page with a redirect. Delete the old admin redirect from `/pages/partner-with-us` to `/pages/for-your-players#quote-sell`. Its anchors: `#quote` (form), `#quote-buy` and `#quote-sell` (form with Buy or Sell picked), `#sell`, `#faq`.
- **URL redirects:** the three old blog posts to `/pages/cramp-recovery`, `/pages/hangover-recovery` and `/pages/why-pickle-juice` (the theme already sends them there while the posts exist; an admin redirect only works once they are deleted), `/pages/where-to-buy` to `/`, `/collections/kits` to `/pages/partner-with-us`, `/pages/subscribe` to `/pages/monthly-plan`, `/pages/tested-and-certified` to `/pages/nfsu-certification`.
- **Store contact email** info@pickld.co.in, so contact and quote forms arrive there.
- **Settings > Policies:** paste the same Privacy, Refund (the Returns text), Shipping, Terms and Subscription texts as the policy pages. **Settings > Markets:** India only, to match the shipping policy.
- **Product:** title "Pickl.d Pickle Juice Shot 80 ml" and the description from the document (`--product-copy` sets both).
- **Blog articles** (when the blog goes live): metafield definitions `custom.key_facts` (multi-line text), `custom.pickld_fits` (rich text), `custom.faqs` (JSON) and `custom.research` (JSON list of research cards; a paragraph reading `[research N]` places card N).

Theme switches and settings added with these documents:

- **Blog is live** (Theme settings > Blog), off: hides blog links in menus, the home blog section, the 404 blog button and articles in search, and sends /blogs pages home with noindex. The blog copy is ready for when it is switched on.
- **Delivery and returns** (Theme settings > Product and packs): title, four rows and two policy links under the Add to cart button in every buy box.
- **Sticky bar on pages without a buy box:** Our Story, Tested and Certified, Teams and Partners, Events and the blog show it with the default pack (14) once the first section scrolls away (`snippets/floating-actions.liquid`).
- **Partner band** shows on every page except Home, Teams and Partners, Partner with Us, Contact, FAQs and the policies.
- **Logo alt text** is the team or partner name.

## Teams, partners and events (December 2026 site review)

Content and sections from the reviewed site build. Two new pages need creating in the admin (or with the setup script's `--apply`): **Teams and Partners** (`/pages/teams-and-partners`, template `teams-and-partners`) and **Events** (`/pages/events`, template `events`). Add both to the `pickld-footer-learn` menu (footer column "About"); until that menu exists the footer shows the same six links built in.

New sections:

| Section | Used on | What it does |
| --- | --- | --- |
| Partner band | Footer group | Partner logos and a row of team logos (scrolls when there are five or more) with a link to Teams and Partners. Checkboxes choose which page types show it |
| Partners | Home, Teams and Partners | One card per official partner, with team logos under them |
| Team grid | Teams and Partners | Every team's logo, name, sport and league |
| Places list | Teams and Partners | Gyms and clubs. A City block starts a new group; Place blocks before the first city are listed first |
| Events list | Events | One Event block per event. Write the date as YYYY-MM-DD; the card hides itself the day after. With no upcoming events it shows the empty text and the Instagram button |

New blocks and settings in existing sections:

- **Study** blocks (screenshot, source, what it found, link) show research cards in Short answer (home), Cards, Recovery copy and sources, Points and sources, and Points with heading. In Recovery copy and sources, a study's "Cite in structured data" adds it to the page's JSON-LD citations.
- **Product page gallery** comes from the Gallery image blocks in Product information (Gallery: "Gallery image blocks"), not from the product's own media in the admin. Since 31 December it opens with the client's four product images (`product-front`, `-back-label`, `-one-shot`, `-whats-inside`, 1200 px square), then the box of 7 and five shoot photos. The shots-on-a-table and friends-at-a-table photos, and the client's "Hydro Shot 80ml" footballer image, came out at the client's request. The admin product media is what the cart, checkout and Google show: the same four images first (front label as the main image), then the box of 7 and the tennis court artboard. The "0 sugar" artboard, the kit bag artboard and the footballer image were taken off the product on 31 December and are still in Content > Files.
- **Athlete** block in Reviews (product page): a photo card with quote, name and role. With one athlete and some reviews, here and in Athletes and reviews, the athlete card sits beside the reviews.
- **Partner** and **Team** logo blocks in Athletes and reviews, with a line and links under them. **Partner logo** blocks and a "partners line" in the product buy box, under the review quote.
- **Logo** block in Facts with two buttons (Our Story "Today"): logos under the fact before it. The section now also has a third button.
- Photo hero: "Breadcrumb" shows Home / page over the slides (Events page).
- Table: "Highlight a column" marks the first column as Pickl.d.
- Points and sources: with the heading left blank, the section shows without one and with less space (the Why page byline).
- Points and sources: "Study screenshots: Top strip only" shows just each source's masthead band (the Why page). The NATA and Michigan cards use `research-nata-masthead.webp` and `research-michigan-masthead.webp`, clean strips cut from their screenshots.

Logos and study screenshots are theme files (`assets/logo-*.webp`, `assets/research-*.webp`), named in each block's file setting ("Theme logo file", "Logo file in assets" or "Theme screenshot file"). Picking an image in the block overrides the file. Event photos have no theme file; pick them in the block.

## One hero and one proof section on every page

- **Page heroes** look like the home hero: the photo is a wide banner behind the text, fading into the green. Recovery hero, Photo hero with breadcrumb, Story hero and Hero with breadcrumb have a "Photo layout" setting (Background behind the hero, or the older Card beside the text), crop settings (left to right, top to bottom) and "Start the photo below the header" for banners with logos or text at the top. Page header with breadcrumb (Contact, FAQs) becomes the same hero when it has a photo, and stays the centred header without one.
- The home hero has five banners: the court photo, partners, NFSU certificate, monthly offer and events. The shots-on-stone, Cramp, Hangover and NFSU lab banners came off it on 31 December, at the client's request; their images stay in the theme for the pages below.
- Cramp, Hangover, Monthly Plan and Tested and Certified use the banner images made for the home hero (`home-banner-cramp`, `-hangover`, `-offer`, `-nfsu`); FAQs uses `home-banner-2`. On Cramp, `?for=cramp` still shows the runners photo. Why Pickle Juice uses its own banner, `page-banner-why` (shots and gherkins); Partner with Us uses `page-banner-partner` (two players raising shots at a courtside table) and Our Story uses `page-banner-story` (Pranav and Skanda), all made at the same 1614 by 975 size.
- On wide screens (1024 px and up) every page banner except the home hero is 880 px tall, the height of the Partner with Us banner, which has the most text. Every page's hero text fits inside it, so all page banners are the same size (`body:not(.template-index) .pk-mhero--bg` in `pickld-kit.css`). The text is centred in the banner, below the header; the home hero keeps its text at the foot. Phones keep the same photo size on every page, with the text under it. Our Story's photo starts under the header like the other banner pages.
- **Story path (Our Story, "Where we come from"):** the Heading and text section's "Show the lead as a story path" setting turns each sentence of the lead into a step on a dotted path, with the last sentence as a dark green highlight card. The wording stays exactly as in the document; sentences are split at ". ". "Story path icons" sets the icon per step (default `sprout,people,bottle`).
- **Proof section:** Cramp, Why Pickle Juice, For Your Players and Our Story use the home page's Athletes and quotes section, so every page has the same look. Each page lists only the people its content document names: Cramp shows the home page's section as it is (client request, 31 December); Why Pickle Juice has Nisha Millet and Wanitha Ashok with the NFSU text; Our Story shows the home page's section as it is (same heading, three athletes, three quotes, NFSU callout and line), as the client asked on 31 December; Partner with Us has Shivpratap. The NFSU callout and the "We do not pay influencers" line show on the home page only. The section also takes Partner and Team logo blocks and a link under the quotes. The product page's Reviews section shows Wanitha Ashok and Shivpratap above the reviews app. The older Athletes and reviews section (`proof-band`) is no longer used by any page.

## Brand guide (pickl.d_brand_guide.pdf)

- **Colours.** Theme settings > Colors: deep green #006B33 (headings, text, dark bands), cream #FBF0E3 (type on green), lime #B0F701 (buttons and accents), plus brand green #487E3C, olive #8DB600 and butter #FFF7A0. The page ground is a light tint of the cream (#FDF8F1). Lime is too light to read on white, so on light backgrounds the step numbers use brand green; olive is for decoration only.
- **Fonts.** Poppins for body text, Montserrat (bold, capitals) for labels, buttons and the menu, both self hosted (`assets/poppins-*.woff2`, `assets/montserrat-*.woff2`, SIL Open Font License). `pickld-fonts.css` scales them with `size-adjust` so the existing font sizes keep their look.
- **Headings: Gulfs Display.** A paid font (Cahya Sofyan, sold on MyFonts), so it is not in this public repo. Once the client confirms a web licence, upload `GulfsDisplay-Normal.woff2` to Content > Files and enter that file name in Theme settings > Typography. Only section headings switch to it (`--pk-font-heading`); small bold text stays on Poppins. Until then headings use Poppins Bold.
- **Logo.** `pickld-logo.webp` is the official green wordmark; `pickld-logo-light.webp` is the official wordmark in cream for the footer. The favicon is the logo's "p" in cream on deep green.
- **Menu fit.** Montserrat capitals are wide: the links step down below 1440px, and from 1200 to 1299px the header "Shop now" button is hidden (Shop is the first link).

## Not built, because the Next.js site has no page for them

- `/pages/where-to-buy`. The setup script leaves it out of the menus until the page exists. The built-in footer link still includes it.
- Blog articles. The blog and article templates are ready.

## Waiting for the client

| Input | Where it goes |
| --- | --- |
| FSSAI licence number | Footer section, "FSSAI licence number" |
| Cash on delivery, yes or no | Theme settings, "Payment line" |
| Subscription discount and delivery (now 10% every 4 weeks) | The plan in Easy Subscriptions; then Theme settings, "Switch, subscribe" and "Line under the switch", and the subscription copy on the Subscribe, Subscription Policy, FAQs and Kits pages |
| WhatsApp number (the published phone is used now) | Theme settings > Contact |
| NFSU certificate PDF | Link in the NFSU badge sections |
| Founder photos, lines and Pranav's surname | Our Story, "Founders" section. It stays hidden until filled |
| Founding year, gherkin farm, farm photo | Our Story text sections |
| Exact Amazon listing URL (search link now) | `page.faqs.json` |
