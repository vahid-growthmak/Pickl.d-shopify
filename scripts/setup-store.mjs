#!/usr/bin/env node
/*
 * Sets up the Shopify store content the theme expects: pages with their
 * templates and SEO, the kits collection, the blog and the menus.
 *
 *   node --env-file=.env scripts/setup-store.mjs            dry run, changes nothing
 *   node --env-file=.env scripts/setup-store.mjs --apply    create what is missing
 *   ... --apply --update                                    also set template and SEO on pages and
 *                                                           the collection that already exist
 *   ... --apply --product-seo                               also set the product's SEO title and description
 *   ... --apply --product-copy                              also set the product's shown title and description
 *
 * It never deletes anything, never changes page text, prices or stock, changes a
 * title only with --product-copy, and never touches a menu that already exists.
 *
 * .env needs SHOPIFY_STORE (xxx.myshopify.com) and either the Dev Dashboard app's
 * SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET (the app must be installed on the store and
 * belong to the same Shopify organization), or an existing SHOPIFY_ADMIN_ACCESS_TOKEN.
 * Scopes: read_products, write_products, read_content, write_content,
 * read_online_store_pages, write_online_store_pages,
 * read_online_store_navigation, write_online_store_navigation,
 * read_publications, write_publications.
 */
import { readFileSync } from 'node:fs';

const { SHOPIFY_STORE, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET, SHOPIFY_API_VERSION = '2026-10' } = process.env;
let { SHOPIFY_ADMIN_ACCESS_TOKEN } = process.env;
const flags = new Set(process.argv.slice(2));
const APPLY = flags.has('--apply');
const UPDATE = flags.has('--update');
const PRODUCT_SEO = flags.has('--product-seo');
const PRODUCT_COPY = flags.has('--product-copy');
const data = JSON.parse(readFileSync(new URL('./store-data.json', import.meta.url), 'utf8'));

if (!SHOPIFY_STORE || !(SHOPIFY_ADMIN_ACCESS_TOKEN || (SHOPIFY_CLIENT_ID && SHOPIFY_CLIENT_SECRET))) {
  console.error('Set SHOPIFY_STORE and SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}

// Dev Dashboard apps: swap the client ID and secret for a 24 hour token. The token is never printed.
if (!SHOPIFY_ADMIN_ACCESS_TOKEN) {
  const res = await fetch(`https://${SHOPIFY_STORE}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: SHOPIFY_CLIENT_ID, client_secret: SHOPIFY_CLIENT_SECRET }),
  });
  const text = await res.text();
  let body = {};
  try { body = JSON.parse(text); } catch { body = { error: text.match(/Oauth error [^<]+/)?.[0] }; }
  if (!res.ok || !body.access_token) {
    console.error(`Shopify refused the app credentials (${res.status}): ${body.error_description || body.error || 'no token returned'}`);
    console.error('Check that the app is installed on this store and belongs to the same organization as the store.');
    process.exit(1);
  }
  SHOPIFY_ADMIN_ACCESS_TOKEN = body.access_token;
  console.log(`App token received. Scopes: ${body.scope || 'not reported'}`);
}

async function gql(query, variables = {}) {
  const res = await fetch(`https://${SHOPIFY_STORE}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

async function mutate(query, variables, key) {
  const result = (await gql(query, variables))[key];
  if (result.userErrors?.length) throw new Error(`${key}: ${JSON.stringify(result.userErrors)}`);
  return result;
}

const log = (what, detail) => console.log(`${APPLY ? '' : '[dry run] '}${what.padEnd(8)} ${detail}`);
const seoMetafields = (x) => [
  { namespace: 'global', key: 'title_tag', type: 'single_line_text_field', value: x.seoTitle },
  { namespace: 'global', key: 'description_tag', type: 'single_line_text_field', value: x.seoDescription },
];
const ids = {};

async function shopInfo() {
  const { shop } = await gql('{ shop { name myshopifyDomain primaryDomain { url } } }');
  console.log(`Store: ${shop.name} (${shop.myshopifyDomain}), ${shop.primaryDomain.url}\n`);
  return shop;
}

async function pages() {
  for (const p of data.pages) {
    const { pages: found } = await gql(
      'query ($q: String!) { pages(first: 5, query: $q) { nodes { id handle title templateSuffix } } }',
      { q: `handle:'${p.handle}'` },
    );
    const page = found.nodes.find((n) => n.handle === p.handle);
    if (page) {
      ids[`/pages/${p.handle}`] = ['PAGE', page.id];
      if (!UPDATE) {
        log('keep', `/pages/${p.handle} exists (template: ${page.templateSuffix || 'default'})`);
        continue;
      }
      log('update', `/pages/${p.handle} template "${p.templateSuffix}" and SEO`);
      if (APPLY) {
        await mutate(
          'mutation ($id: ID!, $page: PageUpdateInput!) { pageUpdate(id: $id, page: $page) { page { id } userErrors { field message } } }',
          { id: page.id, page: { templateSuffix: p.templateSuffix, metafields: seoMetafields(p) } },
          'pageUpdate',
        );
      }
      continue;
    }
    log('create', `/pages/${p.handle} with template "${p.templateSuffix}"`);
    if (APPLY) {
      const { page: made } = await mutate(
        'mutation ($page: PageCreateInput!) { pageCreate(page: $page) { page { id handle } userErrors { field message } } }',
        { page: { title: p.title, handle: p.handle, body: '', isPublished: true, templateSuffix: p.templateSuffix, metafields: seoMetafields(p) } },
        'pageCreate',
      );
      ids[`/pages/${made.handle}`] = ['PAGE', made.id];
    }
  }
}

async function onlineStoreId() {
  const { publications } = await gql('{ publications(first: 25) { nodes { id channels(first: 5) { nodes { name } } } } }');
  return publications.nodes.find((p) => p.channels?.nodes.some((c) => c.name === 'Online Store'))?.id;
}

async function collection() {
  const c = data.collection;
  const { collectionByIdentifier: found } = await gql(
    'query ($handle: String!) { collectionByIdentifier(identifier: { handle: $handle }) { id templateSuffix } }',
    { handle: c.handle },
  );
  if (found) {
    ids[`/collections/${c.handle}`] = ['COLLECTION', found.id];
    if (!UPDATE) return log('keep', `/collections/${c.handle} exists (template: ${found.templateSuffix || 'default'})`);
    log('update', `/collections/${c.handle} template "${c.templateSuffix}" and SEO`);
    if (!APPLY) return;
    return mutate(
      'mutation ($collection: CollectionUpdateInput!) { collectionUpdate(collection: $collection) { collection { id } userErrors { field message } } }',
      { collection: { id: found.id, templateSuffix: c.templateSuffix, seo: { title: c.seoTitle, description: c.seoDescription } } },
      'collectionUpdate',
    );
  }
  // The Kits doc keeps the page hidden until at least two real kits exist: "published": false in store-data.json.
  const live = c.published !== false;
  log('create', `/collections/${c.handle} with template "${c.templateSuffix}", ${live ? 'published to Online Store' : 'hidden until kits are live'}`);
  if (!APPLY) return;
  const { collection: made } = await mutate(
    'mutation ($collection: CollectionCreateInput!) { collectionCreate(collection: $collection) { collection { id } userErrors { field message } } }',
    { collection: { title: c.title, handle: c.handle, templateSuffix: c.templateSuffix, seo: { title: c.seoTitle, description: c.seoDescription } } },
    'collectionCreate',
  );
  ids[`/collections/${c.handle}`] = ['COLLECTION', made.id];
  if (live) await publish(made.id, `/collections/${c.handle}`);
}

async function publish(id, path) {
  try {
    const publicationId = await onlineStoreId();
    if (!publicationId) throw new Error('Online Store channel not found');
    await mutate(
      'mutation ($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { field message } } }',
      { id, input: [{ publicationId }] },
      'publishablePublish',
    );
  } catch (error) {
    console.log(`         publish ${path} to Online Store by hand (${error.message})`);
  }
}

async function product() {
  const p = data.product;
  const { productByIdentifier: found } = await gql(
    'query ($handle: String!) { productByIdentifier(identifier: { handle: $handle }) { id title variants(first: 10) { nodes { title price } } } }',
    { handle: p.handle },
  );
  if (!found) {
    const c = p.create;
    log('create', `product "${c.title}" (${c.variants.map((v) => `${v.name} ${v.price}`).join(', ')}, ${c.images.length} photos), published to Online Store`);
    if (!APPLY) return;
    const { product: made } = await mutate(
      'mutation ($input: ProductSetInput!) { productSet(input: $input, synchronous: true) { product { id } userErrors { field message } } }',
      {
        input: {
          title: c.title, handle: p.handle, vendor: c.vendor, productType: c.productType, descriptionHtml: c.descriptionHtml,
          status: 'ACTIVE', seo: { title: p.seoTitle, description: p.seoDescription },
          productOptions: [{ name: c.option, values: c.variants.map((v) => ({ name: v.name })) }],
          variants: c.variants.map((v) => ({
            optionValues: [{ optionName: c.option, name: v.name }], price: v.price, compareAtPrice: v.compareAtPrice,
            taxable: true, inventoryItem: { tracked: false, requiresShipping: true },
          })),
          files: c.images.map((src) => ({ originalSource: src, contentType: 'IMAGE', alt: c.title })),
        },
      },
      'productSet',
    );
    ids[`/products/${p.handle}`] = ['PRODUCT', made.id];
    await publish(made.id, `/products/${p.handle}`);
    return;
  }
  ids[`/products/${p.handle}`] = ['PRODUCT', found.id];
  log('keep', `product "${found.title}": ${found.variants.nodes.map((v) => `${v.title} ${v.price}`).join(', ')}`);
  if (!PRODUCT_SEO && !PRODUCT_COPY) return;
  const changes = { id: found.id };
  if (PRODUCT_SEO) {
    log('update', 'product SEO title and description');
    changes.seo = { title: p.seoTitle, description: p.seoDescription };
  }
  if (PRODUCT_COPY) {
    log('update', `product title "${found.title}" to "${p.create.title}", and its description`);
    changes.title = p.create.title;
    changes.descriptionHtml = p.create.descriptionHtml;
  }
  if (APPLY) {
    await mutate(
      'mutation ($product: ProductUpdateInput!) { productUpdate(product: $product) { product { id } userErrors { field message } } }',
      { product: changes },
      'productUpdate',
    );
  }
}

async function blog() {
  const { blogs } = await gql('query ($q: String!) { blogs(first: 5, query: $q) { nodes { id handle } } }', { q: `handle:'${data.blog.handle}'` });
  const found = blogs.nodes.find((b) => b.handle === data.blog.handle);
  if (found) {
    ids[`/blogs/${data.blog.handle}`] = ['BLOG', found.id];
    return log('keep', `/blogs/${data.blog.handle} exists`);
  }
  log('create', `/blogs/${data.blog.handle}`);
  if (!APPLY) return;
  const { blog: made } = await mutate(
    'mutation ($blog: BlogCreateInput!) { blogCreate(blog: $blog) { blog { id } userErrors { field message } } }',
    { blog: { title: data.blog.title, handle: data.blog.handle, commentPolicy: 'CLOSED' } },
    'blogCreate',
  );
  ids[`/blogs/${data.blog.handle}`] = ['BLOG', made.id];
}

async function menus() {
  let found;
  try {
    ({ menus: found } = await gql('{ menus(first: 100) { nodes { handle } } }'));
  } catch (error) {
    if (!/ACCESS_DENIED/.test(error.message)) throw error;
    log('skip', 'menus: the app lacks the online store navigation scopes. The theme shows its built-in links until the menus exist.');
    return;
  }
  for (const m of data.menus) {
    if (found.nodes.some((n) => n.handle === m.handle)) {
      log('keep', `menu ${m.handle} exists`);
      continue;
    }
    const items = [];
    for (const item of m.items) {
      const known = ids[item.path];
      if (known) items.push({ title: item.title, type: known[0], resourceId: known[1] });
      else if (APPLY) console.log(`         menu ${m.handle}: left out "${item.title}", ${item.path} does not exist yet`);
    }
    log('create', `menu ${m.handle} (${m.items.map((i) => i.title).join(', ')})`);
    if (APPLY && items.length) {
      await mutate(
        'mutation ($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) { menuCreate(title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message } } }',
        { title: m.title, handle: m.handle, items },
        'menuCreate',
      );
    }
  }
}

await shopInfo();
await product();
await pages();
await collection();
await blog();
await menus();

console.log(`
Set by hand in Online Store > Preferences:
  Home page title        ${data.home.seoTitle}
  Meta description       ${data.home.seoDescription}`);
if (!APPLY) console.log('\nNothing was changed. Run again with --apply to create what is missing.');
