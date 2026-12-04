# Nettur Opticals

A complete responsive Next.js / TypeScript website for Nettur Opticals, Thalassery. The design takes cues from the supplied Empereal and Ozone projects: photographic heroes, spacious composition, strong type, rounded details and clear enquiry paths. No source files, credentials or business content from those sites were copied.

## Run locally

Requires Node.js 20.9+ (Node 22 recommended).

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. For a production server:

```sh
npm test
npm run typecheck
npm run build
npm start
```

## Pages

Home, about, collections, eyeglasses, sunglasses, contact lenses, optical lenses, eye care, technology, brands, gallery, contact, privacy policy and a custom 404. Navigation, collection tabs, keyboard controls, gallery filters and lightbox, telephone links, category-specific WhatsApp enquiries and optional Google Maps embed are implemented.

## Business content

Edit `data/site.ts` for the address, phone numbers, collections, enquiry topics and timeline. The exact establishment year and opening hours are intentionally unset. `brands` and `confirmedServices` are empty until the owner confirms current stock and services. There are no fabricated reviews, doctors, credentials or equipment specifications. Clinic, studio and laboratory descriptions are attributed to the supplied company profile; current availability is subject to direct confirmation.

## Contact delivery

The form uses React Hook Form and shared Zod validation. `/api/contact` validates the payload server-side, rejects cross-origin browser submissions and honeypot submissions, limits request size, and uses durable counters before sending plain-text email through Resend.

Set the following **server environment variables**:

- `RESEND_API_KEY`: Resend API credential with email sending permission.
- `CONTACT_FROM_EMAIL`: sender address on a domain verified in Resend.
- `CONTACT_TO_EMAIL`: defaults to `netturopticals@gmail.com`.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: a shared Redis REST instance. The server uses atomic expiring counters (3 enquiries per phone in 15 minutes and 30 total per minute). Phone identifiers in Redis are hashed and expire.

The endpoint returns HTTP 503 when delivery or rate-limit configuration is absent. It never pretends to send. Provider failures show an error and offer WhatsApp. The success message means the email provider accepted the message; it does not promise inbox delivery or a response time. Tests use mocked provider responses and do not email the store.

No credentials were supplied for this testing build, so live email delivery has not been verified. Configure them and send a controlled end-to-end enquiry before launch. Where a reverse proxy is used, preserve the original request host/protocol for same-origin checks.

## SEO and launch

Testing defaults to `noindex, nofollow`, disallows crawlers and emits an empty sitemap. Before launch, configure:

```env
NEXT_PUBLIC_SITE_URL=https://netturopticals.com
NEXT_PUBLIC_INDEXABLE=true
```

Rebuild after changing public environment variables. Every page has its own title, description, canonical and social metadata; sitemap, robots, breadcrumbs, Optician and Organization JSON-LD are included. No unconfirmed hours, brands, founding date or review ratings appear in structured data.

## Photography and fonts

Images are downloaded locally and converted to WebP. They are illustrative; they do not portray Nettur's actual team, premises or inventory. Stock-photo notices are visible on the website. The gallery only shows categories with images; Store, Laboratory and Team can be added when genuine photos are supplied.

Unsplash sources:

- Hero: [Patrício Souza](https://unsplash.com/photos/a-woman-with-long-hair-wearing-sunglasses-DQBeMs5OBjY), `photo-1675021968079-ecea0f9950bc`.
- Eyeglass portrait: [Gregory Hayes](https://unsplash.com/photos/man-wearing-black-framed-sunglasses-close-up-photography-SCbycmUSAaE), `photo-1543984613-f55ca6a1ba35`.
- Eyeglasses and lenses: `https://images.unsplash.com/photo-1574258495973-f010dfbb5371`.
- Sunglasses: `https://images.unsplash.com/photo-1572635196237-14b3f281503f`.
- Eye: `https://images.unsplash.com/photo-1494869042583-f6c911f04b4c`.

Poppins is served locally with regular and semibold weights. Its license is in `public/fonts/OFL.txt`. Serif accents use system Georgia. No fonts or images load from third parties during normal page browsing. Google Maps loads only after the visitor clicks to load it.

## Verification

`npm test` checks input validation and provider success/failure handling. `npm run check:routes` (against a running server) checks all page responses, metadata, local links and assets, 404, sitemap/robots and contact rejection/error responses. Browser access was unavailable in the build session, so visual review and interaction tests at 320, 375, 430, 768, 1024, 1440 and 1920 pixels remain to be completed in a browser. Responsive CSS includes mobile menus, grids, fluid typography, reduced-motion support and touch targets. No Lighthouse scores are claimed.

Verified in this session: production build, TypeScript, all 6 unit tests, all 13 page responses, 13 internal links, 12 original/optimised image requests, unique metadata, both 404 cases, robots, sitemap, invalid JSON, invalid form data, oversized requests, foreign-origin requests, honeypot rejection and unconfigured delivery returning 503. The updated dependency installation reported zero known vulnerabilities. No real email was sent and no browser/Lighthouse result is claimed.

## Additional design reference and navigation preference

The user supplied five Lenskart screenshots as optional visual references: an editorial category tab layout with a large lifestyle image, a frame-shape browsing row, a dark material selector, a clean product grid and a split product detail layout. Useful cues are generous spacing, clear category labels, strong photography and simple product presentation. Retain Nettur’s brand palette and enquiry-led scope; the screenshots do not confirm Nettur stock, materials, prices, warranties or online shopping capabilities.

Navigation should be direct, without animated scrolling between pages or upward content entrances. Global smooth scrolling and the hero/collection slide-in animations have been removed.

The Lenskart-inspired UI refinement is implemented on the homepage and collection pages: editorial serif headings, underlined category tabs, larger lifestyle photography, three supporting enquiry links, a six-shape illustrated guide, an interactive frame/lens/fit feature and a four-column collection directory. Category pages use a large image beside clear enquiry controls. Layouts switch to two-column guides and stacked image/text compositions on mobile. The frame illustrations are inspiration rather than product listings; no prices, stock claims, material specifications or e-commerce controls were added. Page changes and tab updates have no slide-in animation or smooth scrolling.

## Individual product views

`/products` contains the sample style edit. Each card opens its own product detail route:

- `/products/everyday-browline`
- `/products/classic-square-sunglasses`
- `/products/round-metal-sunglasses`

The responsive product layout includes a large photograph, full/detail view selectors, an enlarge dialog, style and colour descriptions, fitting guidance, lens enquiries, product-specific WhatsApp messages and related styles. Cards appear on the collection overview and relevant eyeglass/sunglass category pages; the footer also links to the style edit. All product content is editable in `data/products.ts`.

These are clearly marked demonstration styles, not confirmed stock. No prices, brands, size measurements, variants, warranties or stock quantities are fabricated. The detail view is explicitly labelled as a crop of the same stock photograph. Product pages remain `noindex` even if the main website is enabled for indexing; replace sample records with approved inventory before changing that behavior. They are intentionally excluded from the production sitemap.

Additional stock image: `https://images.unsplash.com/photo-1511499767150-a48a237f0083` (round sunglasses), served locally as WebP.

## Brand assets and social sharing

The supplied `images` file is a PNG despite having no extension. Its original is preserved at `public/branding/logo-original.png`. The header and footer now use the supplied logo with its original brown and bronze colours. The existing navy and warm neutral website palette is retained.

- `public/branding/nettur-logo.png`: cropped logo, 329 × 78, original colours and white background. CSS blending integrates the white background into the website’s light surfaces.
- `public/branding/nettur-symbol.png`: square symbol artwork for icons.
- `app/favicon.ico`: 16, 32 and 48 pixel browser favicon.
- `app/icon.png`: 512 pixel icon.
- `app/apple-icon.png`: 180 pixel Apple touch icon.
- `public/branding/favicon-32.png`: standalone PNG favicon.
- `public/og/nettur-opticals.png`: 1200 × 630 PNG social sharing card, with the actual logo, tagline, store location and illustrative eyewear photography.

Open Graph and Twitter metadata use the branded sharing card across the website, including sample product pages. Organization/Optician structured data also references the real logo. The old temporary glasses icon has been removed. Assets are generated deterministically with Next ImageResponse and Sharp; the logo is cropped/resized without redrawing or recolouring it. Run `npm run brand:assets` to regenerate the files. Poppins TTF files used for offline card rendering are covered by the existing font license.

Before deploying a live shareable URL, set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS domain and rebuild. This makes canonical URLs and social image URLs absolute to the deployed domain. Preview image fetching requires a publicly reachable deployment; external messaging-app previews cannot be verified against localhost. Platforms can cache previous previews after publication.

## Pitch demonstration catalogue

The pitch version now has **nine sample products**, including six coordinated AI-generated eyeglass visuals: Square, Rectangle, Round, Cat-eye, Aviator and Geometric. Every shape has at least one product, so the browsing flow has no empty sample category. The shape guide now uses actual sample product images rather than outline diagrams.

Flow: **Find your shape → matching styles → product details → explicit WhatsApp enquiry**. Shape cards stay on the website and in the same tab. Shape filters can be changed or cleared on `/products`. Unknown shape URLs retain a clear fallback.

The six new local WebP assets are in `public/images/products/` (`square-edit.webp`, `rectangle-edit.webp`, `round-edit.webp`, `cat-eye-edit.webp`, `aviator-edit.webp`, `geometric-edit.webp`). They were created with the built-in ImageGen tool; exact prompts are preserved in `data/sample-image-prompts.json`. All images were visually inspected for the intended frame shapes and saved inside this repository. Original stock-based sample styles remain available alongside them.

Each style has a detail page, enlarged image view, fitting guidance, related styles and product-specific enquiries. These images demonstrate the proposed catalogue experience; they do not claim Nettur stocks the pictured frames. Real product records, prices and availability can be added after the manager approves them. Use `/collections` or the homepage shape guide to demonstrate the flow.
