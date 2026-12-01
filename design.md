# KAPSSN --- Digital Design System

**Document:** `design.md`\
**Version:** 1.0\
**Status:** Design direction and core rules locked; exact brand assets
and some implementation details require client validation.\
**Product:** KAPSSN institutional educational procurement website\
**Primary experience:** Discover → Understand → Shortlist → Consult

------------------------------------------------------------------------

## 1. Purpose of This Document

This document is the visual, interaction, responsive-layout, and
content-design source of truth for the KAPSSN website.

It is written for AI coding and design agents. Read it as a set of
implementation rules, not as optional inspiration.

### Mandatory agent behaviour

1.  Read this complete document before designing, generating, or
    modifying UI.
2.  If a Graphify folder or knowledge graph exists in the repository,
    analyse it first. Then inspect the existing project structure,
    components, routes, styles, assets, and dependencies.
3.  Reuse established project conventions and components where they fit
    these rules.
4.  Do not replace working architecture, routing, business logic, or
    unrelated files to achieve a visual change.
5.  Do not invent brand facts, product specifications, testimonials,
    client logos, metrics, certifications, service coverage, prices, or
    guarantees.
6.  Do not silently change locked fonts, colours, layout principles, or
    interaction behaviour.
7.  Build responsive behaviour as part of each component, not as a final
    patch.
8.  Keep copy concise, specific, and useful. Remove filler and repeated
    claims.
9.  Do not create generic AI-generated visual patterns or template-like
    page sections.
10. When a required asset or fact is missing, use a deliberate neutral
    placeholder or omit the element. Do not fabricate it.

**Priority order:** business model and content accuracy → usability →
responsive behaviour → visual consistency → decorative polish.

------------------------------------------------------------------------

## 2. Brand Understanding

### 2.1 What KAPSSN is

The supplied 2026 brochure presents KAPSSN as an educational-products
and institutional-solutions business established in Odisha in 2019. It
describes the business as an aggregator intended to simplify fragmented
educational procurement and support institutions with products,
technology, and related services.

The brochure states that KAPSSN aims to help, promote, and support
products made in India. Its formulation expands KAPSSN as:

-   Knowledge
-   Academic
-   Products
-   Single
-   Solution
-   Network

The digital experience should communicate a dependable institutional
procurement partner with an understanding of educational
environments---not a generic online retail store.

### 2.2 Website positioning

**Position KAPSSN as a consultation-led educational procurement
platform.**

The website helps institutional decision-makers:

-   Discover relevant products.
-   Understand product capabilities and specifications.
-   Explore complete solutions for an educational environment.
-   Build a shortlist of relevant products.
-   Explain their institutional requirement.
-   Connect with the KAPSSN team for guidance.

### 2.3 Core experience

`Discover → Understand → Shortlist → Consult`

This sequence must influence the navigation, page hierarchy, calls to
action, and interaction design.

### 2.4 Business-model constraints

The website is not a conventional e-commerce checkout experience.

**Do not introduce:**

-   Shopping cart or cart terminology.
-   Checkout, payment, or online order placement.
-   Customer account registration or login.
-   Order history or customer dashboards.
-   Subtotals, taxes, shipping calculations, or payment summaries.
-   Fake stock availability or urgency labels.

The **Enquiry List** is a shortlist of products the visitor wants to
discuss. It is not a cart.

Visitors do not need an account. Persist the shortlist locally in the
browser where appropriate. Do not imply that the shortlist is synced
across devices or accounts.

The consultation flow is a website questionnaire followed by a WhatsApp
handoff with a structured prefilled message. The visitor must be able to
review the details before WhatsApp opens. The WhatsApp message can be
edited or abandoned; opening WhatsApp does not prove that KAPSSN has
received the enquiry.

### 2.5 Audience

Design primarily for:

-   School and college management.
-   Principals and institutional administrators.
-   Procurement and purchase teams.
-   IT and infrastructure heads.
-   Teachers and academic coordinators.
-   Laboratory and facility planners.
-   Training centres and other institutional buyers.

The experience must work for both technically confident procurement
staff and visitors who need help understanding product categories.

------------------------------------------------------------------------

## 3. Design Direction

### 3.1 Locked visual direction

**Modern Corporate --- institutional, product-led, clear, and
confident.**

The website should feel:

-   Established and dependable.
-   Modern without looking like a technology startup template.
-   Organised and information-rich without becoming dense or difficult
    to scan.
-   Product-focused, with clear product imagery and useful
    specifications.
-   Approachable to school administrators and institutional
    decision-makers.
-   Consistent across desktop, laptop, tablet, and mobile.

### 3.2 Visual character

Use:

-   Strong typographic hierarchy.
-   Clean white and light-neutral surfaces.
-   Navy as the primary brand anchor.
-   Warm amber as a controlled highlight.
-   Real product photography and real installation/environment imagery.
-   Clear content groupings and restrained borders.
-   Simple geometric references to the brochure identity where useful.
-   Compact, purposeful spacing with enough separation to preserve
    readability.

Avoid:

-   Generic SaaS dashboard styling.
-   Generic e-commerce marketplace styling.
-   Overly playful or childish education graphics.
-   Futuristic technology styling that makes the brand feel like a
    software-only company.
-   Excessive empty space that pushes useful content below the fold.
-   Excessively compressed layouts that make product information hard to
    scan.

### 3.3 Brochure identity interpretation

The brochure provides the starting identity reference. It contains a
navy-led palette, warm yellow/orange accents, white backgrounds, strong
headings, product-led layouts, and geometric/diagonal visual motifs.

Use these cues as a digital interpretation, not as permission to
redesign the logo or invent a new identity.

The colour values in this document are **digital working
approximations**. Replace them only when official brand colour values or
source design files are supplied and approved.

------------------------------------------------------------------------

## 4. Colour System

### 4.1 Core palette

  -----------------------------------------------------------------------
  Token                   Value                   Purpose
  ----------------------- ----------------------- -----------------------
  Brand Navy              `#203F80`               Primary brand colour,
                                                  primary actions, key
                                                  links

  Warm Amber              `#F9B943`               Accent, selected
                                                  highlights, small
                                                  emphasis areas

  Deep Navy               `#101B32`               Strong headings, dark
                                                  sections, footer

  White                   `#FFFFFF`               Main page and card
                                                  surface

  Soft Surface            `#F5F7FA`               Alternate sections and
                                                  subtle grouping

  Border                  `#E3E8EF`               Dividers, card
                                                  outlines, input borders

  Body Text               `#202938`               Main paragraph and
                                                  interface text

  Muted Text              `#667085`               Supporting information
                                                  and metadata

  Success                 `#16834A`               Valid/success states

  Error                   `#C43D36`               Error and destructive
                                                  states

  Warning                 `#A86408`               Warning states
  -----------------------------------------------------------------------

### 4.2 Colour usage rules

-   Navy is the primary action and identity colour.
-   Amber is an accent, not a second primary colour.
-   Use amber for small highlights, selected markers, icon details, or
    limited callouts.
-   Do not place large amounts of small amber text on white if contrast
    is insufficient.
-   Use deep navy for dark backgrounds and high-contrast sections.
-   Keep most content areas white or soft neutral.
-   Use semantic colours only for their intended state.
-   Do not add gradients by default. A subtle brand gradient is
    permissible only if it improves a specific composition and remains
    within the approved palette.
-   Do not invent extra accent colours for individual sections.

### 4.3 Colour balance

As a general visual guide, keep the interface predominantly neutral,
with navy providing structure and amber appearing selectively. Do not
attempt to distribute every colour equally.

------------------------------------------------------------------------

## 5. Typography

### 5.1 Locked font pairing

-   **Headings:** Montserrat
-   **Paragraphs, labels, navigation, forms, and interface:** Google
    Sans

Do not replace these fonts with Barlow, Poppins, Inter, Plus Jakarta
Sans, DM Sans, or another font without explicit approval.

### 5.2 Font weights

  Usage                   Font              Weight
  ----------------------- ------------- ----------
  Hero heading            Montserrat           700
  Page/section headings   Montserrat      600--700
  Card headings           Montserrat           600
  Body copy               Google Sans          400
  Emphasis/body labels    Google Sans          500
  Buttons/navigation      Google Sans     500--600
  Form labels             Google Sans     500--600

### 5.3 Type scale

Use fluid sizing so text responds smoothly to viewport width.

  Element              Desktop target   Mobile target
  ------------------ ---------------- ---------------
  H1                         44--52px        32--38px
  H2                         34--40px        27--32px
  H3                         26--30px        22--26px
  H4                         20--24px        18--21px
  Large body                     18px            17px
  Body                           16px        15--16px
  Navigation                 14--15px        14--16px
  Button                     14--16px        14--16px
  Caption/metadata           12--13px        12--13px

Recommended CSS approach:

``` css
:root {
  --font-heading: "Montserrat", sans-serif;
  --font-body: "Google Sans", sans-serif;

  --text-xs: clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem);
  --text-sm: clamp(0.8125rem, 0.78rem + 0.15vw, 0.9375rem);
  --text-base: clamp(0.9375rem, 0.9rem + 0.18vw, 1rem);
  --text-lg: clamp(1.0625rem, 1rem + 0.25vw, 1.125rem);
  --h4: clamp(1.125rem, 1.05rem + 0.35vw, 1.5rem);
  --h3: clamp(1.375rem, 1.2rem + 0.65vw, 1.875rem);
  --h2: clamp(1.6875rem, 1.35rem + 1.1vw, 2.5rem);
  --h1: clamp(2rem, 1.5rem + 2vw, 3.25rem);
}
```

### 5.4 Typography behaviour

-   Use sentence case for headings and buttons.
-   Keep headings short and meaningful.
-   Avoid long all-caps headings, except short labels or category
    markers.
-   Use a line-height around 1.1--1.2 for headings and 1.55--1.7 for
    body copy.
-   Use slightly tight heading tracking; do not over-compress letter
    spacing.
-   Keep paragraph line length comfortable: approximately 45--75
    characters on wide screens.
-   Do not justify paragraphs.
-   Avoid unnecessary bolding within paragraphs.
-   Do not use multiple font families for decoration.

### 5.5 Font delivery caveat

Google Sans licensing and reliable web delivery must be checked before
production. Do not assume it can be freely self-hosted or loaded from an
unrestricted public font endpoint. Do not silently substitute another
font. If a legally reliable delivery method is unavailable, request
approval for an alternative before changing the locked pairing.

------------------------------------------------------------------------

## 6. Layout, Width, and Spacing System

### 6.1 Layout principle

Use a fluid, percentage-aware layout with sensible maximum widths.
Elements should grow and shrink with the viewport while preserving
readable content width, hierarchy, and interaction behaviour.

Do not build the site around one fixed desktop canvas and then shrink it
for mobile.

Do not use arbitrary fixed widths for major page sections, cards, grids,
or images.

### 6.2 Content containers

-   Main content maximum width: approximately `1280px`.
-   Wide visual sections: approximately `1360px`.
-   Main container width: `min(100% - responsive side gutters, 1280px)`.
-   Centre the main content container.
-   Use full-width backgrounds where needed, but keep the content
    aligned to the same container grid.
-   Avoid nested containers with inconsistent left/right edges.

Recommended implementation:

``` css
.container {
  width: min(100% - 2 * var(--page-gutter), 80rem);
  margin-inline: auto;
}

.container-wide {
  width: min(100% - 2 * var(--page-gutter), 85rem);
  margin-inline: auto;
}
```

### 6.3 Responsive side gutters

  Viewport class              Recommended side padding
  ------------------------- --------------------------
  Large desktop                                  4--5%
  Standard desktop/laptop                      3.5--4%
  Tablet landscape                               3--4%
  Tablet portrait                                4--5%
  Mobile                                         5--6%

Use a fluid token with sensible bounds:

``` css
:root {
  --page-gutter: clamp(1rem, 4vw, 3rem);
  --section-space: clamp(3.5rem, 6vw, 6.5rem);
  --section-space-compact: clamp(2.5rem, 4vw, 4.5rem);
}
```

On narrow phones, do not let the gutter fall below a comfortable 16px.
On large screens, do not let content stretch edge-to-edge.

### 6.4 Spacing scale

Use a consistent spacing scale. Prefer the smallest spacing that
preserves clear grouping and comfortable interaction.

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px`

Rules:

-   Keep related label/content pairs close.
-   Keep card internal padding consistent.
-   Use compact gaps between repeated metadata.
-   Use larger spacing only between distinct content sections.
-   Avoid adding large blank areas simply to make a page look premium.
-   Do not apply the same large padding to every card and every section.
-   Keep text blocks visually connected to their headings and actions.

### 6.5 Compact but readable spacing

The site should feel efficient and well organised---not sparse, and not
cramped.

-   Desktop section spacing: typically 72--96px.
-   Tablet section spacing: typically 56--72px.
-   Mobile section spacing: typically 40--56px.
-   Compact section spacing can be lower when content is closely
    related.
-   Card padding: fluid, generally 16--24px depending on component size.
-   Form field gaps: generally 14--20px.
-   Grid gaps: fluid, generally 16--24px.

Use CSS `clamp()` for fluid spacing where appropriate.

### 6.6 Percentage-based sizing rules

Use percentage and fluid sizing for:

-   Main container widths.
-   Grid columns.
-   Two-column layouts.
-   Media/image areas.
-   Card widths.
-   Flexible content regions.
-   Responsive section composition.

Use `rem`, `clamp()`, and controlled pixel values for:

-   Font sizes.
-   Border widths.
-   Icon sizes.
-   Minimum touch targets.
-   Fine spacing values.
-   Small fixed interface details.

**Do not force every dimension to a percentage.** Percentage-only
typography, icon sizing, and button heights can become unstable. Use
fluid relative sizing with minimum and maximum bounds.

------------------------------------------------------------------------

## 7. Responsive System

### 7.1 Supported viewport classes

The website must be deliberately designed and tested for all of the
following:

  ------------------------------------------------------------------------
  Class                            Approximate width Expected behaviour
  --------------------- ---------------------------- ---------------------
  Small phones                            320--374px Single-column,
                                                     compact navigation,
                                                     no overflow

  Standard phones                         375--430px Mobile-first layouts,
                                                     readable content,
                                                     comfortable touch
                                                     controls

  Large phones                            431--600px Wider mobile layouts,
                                                     selective two-column
                                                     groups

  Small tablets                           601--767px Tablet layout,
                                                     flexible grids,
                                                     simplified navigation

  Tablets                                768--1023px Two-column content
                                                     where suitable,
                                                     tablet navigation

  Small laptops                         1024--1279px Full navigation where
                                                     it fits, compact
                                                     desktop composition

  Laptops/desktops                      1280--1535px Full desktop layout

  Large desktops                    1536px and above Wider visual canvas,
                                                     constrained reading
                                                     width
  ------------------------------------------------------------------------

These are practical responsive ranges, not device detection rules. Use
viewport width and available component space, not device names or
user-agent detection.

### 7.2 Breakpoint guidance

``` css
/* Base: phones */
@media (min-width: 600px) { /* large phones / small tablets */ }
@media (min-width: 768px) { /* tablets */ }
@media (min-width: 1024px) { /* laptops / desktop */ }
@media (min-width: 1280px) { /* desktop */ }
@media (min-width: 1536px) { /* large desktop */ }
```

Adjust breakpoints only when the actual layout requires it. Do not add
many arbitrary breakpoints to fix poorly structured components.

### 7.3 Responsive behaviour requirements

Every element must resize, reflow, or adapt intentionally:

-   Text must wrap naturally without clipping.
-   Images must preserve aspect ratio and use appropriate cropping.
-   Cards must adapt their width and internal layout.
-   Buttons must remain usable and must not overflow.
-   Navigation must change form before it collides.
-   Tables must become readable on small screens, not shrink into
    illegible text.
-   Forms must switch to a single column when two columns no longer fit.
-   Dialogs and drawers must fit within the viewport and remain
    scrollable.
-   Sticky elements must not cover important content or controls.
-   No page may introduce horizontal scrolling at supported viewport
    widths, except intentionally scrollable media/table regions with
    clear affordances.

### 7.4 Responsive grid behaviour

Use CSS Grid with `minmax()` and auto-fit/auto-fill where it creates
stable results.

``` css
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1rem, 1.6vw, 1.5rem);
}

@media (max-width: 1100px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
```

Use two columns on phones only when product images, titles, and actions
remain genuinely usable. If the card becomes cramped, use one column.

### 7.5 Responsive layout by viewport

**Desktop / large desktop** - Use the full content container. - Use 3--4
product columns depending on card content. - Use split hero sections
where imagery and copy both add value. - Keep text blocks constrained;
do not stretch paragraphs across the entire screen. - Use full
navigation and visible enquiry-list access.

**Laptop** - Preserve desktop hierarchy but reduce excessive gaps and
oversized media. - Prefer 3 product columns where four would make cards
too narrow. - Ensure header navigation fits without wrapping or
collisions. - Keep key actions visible.

**Tablet landscape** - Use 2--3 product columns depending on available
width. - Reduce side-by-side content when it becomes tight. - Use
compact navigation or a menu drawer when required. - Preserve image and
text hierarchy.

**Tablet portrait** - Prefer 2 product columns. - Stack hero content
when a split layout becomes cramped. - Use full-width form fields or a
balanced two-column form only when labels and controls fit. - Ensure
touch targets remain comfortable.

**Phones** - Use a clear single-column page flow. - Use one-column
product cards by default on narrow screens. - Stack primary and
secondary actions when side-by-side controls become cramped. - Keep key
actions easy to reach without covering content. - Use concise navigation
labels and a clear menu. - Avoid desktop-style dense tables and
multi-column hero compositions.

### 7.6 Component-level fluidity

Do not rely only on page-level media queries. Each reusable component
must handle its own content and available width.

Use `min-width: 0` for grid/flex children where needed. Use
`max-width: 100%` for media. Use `overflow-wrap: anywhere` for long
identifiers and URLs. Avoid hardcoded heights for text-driven cards.

Prefer `aspect-ratio` for image containers and `min-height` only where a
consistent visual rhythm is necessary. Allow cards to grow with their
content.

### 7.7 Test widths

At minimum, verify at:

`320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920px`

Also test browser zoom and long content. A page that works only at one
standard viewport is not complete.

------------------------------------------------------------------------

## 8. Shape, Borders, Shadows, and Surface Language

### 8.1 Radius

Use a restrained radius system:

-   Small controls: 6--8px.
-   Standard cards: 8--12px.
-   Large media/feature containers: 12--16px.
-   Pills: only for compact tags or status labels where appropriate.

Do not round every element into a pill. Avoid exaggerated 24--32px card
radii.

### 8.2 Borders

-   Prefer subtle neutral borders.
-   Use borders to clarify grouping, not to decorate every nested
    element.
-   Avoid thick outlines around all cards.
-   Use clear focus outlines for keyboard users.
-   Do not use coloured borders as the only way to communicate state.

### 8.3 Shadows

-   Use shadows sparingly.
-   Prefer subtle elevation on interactive cards, menus, and overlays.
-   Avoid large, blurred shadows on every section.
-   Do not use shadows to compensate for weak layout hierarchy.

### 8.4 Surface hierarchy

Use a small set of predictable surfaces:

1.  White page surface.
2.  Soft neutral section surface.
3.  White bordered card surface.
4.  Deep navy section surface for selected high-impact content.

Do not create a different background colour for every section.

------------------------------------------------------------------------

## 9. Component Design Language

### 9.1 Header and navigation

The header should be clean, compact, and easy to understand.

Desktop navigation: - Products - Solutions - Services - Resources -
About - Primary action: **Discuss Your Requirement** - Enquiry List
indicator

Rules: - Use the original approved logo asset. - Keep the header
background white unless a specific page composition requires
otherwise. - Use a restrained border or subtle separation from page
content. - Do not let navigation labels wrap. - Do not create oversized
navigation height. - Show the enquiry count only when there are
shortlisted items. - The enquiry icon must not resemble a shopping
cart. - On smaller screens, switch to a clear menu pattern before
navigation items collide. - Keep the primary action accessible on mobile
without crowding the header. - Dropdowns must be keyboard accessible and
usable on touch devices.

### 9.2 Buttons

**Primary** - Navy background. - White text. - Clear, concise action
label.

**Secondary** - White or transparent background. - Navy text and subtle
navy/neutral border.

**Accent** - Amber may be used selectively for a high-value highlight or
small accent action. - Do not make every button amber.

Button rules: - Standard height: approximately 44--48px. - Minimum
comfortable touch target: 44 × 44px. - Horizontal padding: fluid within
a sensible range. - Radius: 6--8px. - Include hover, focus-visible,
active, disabled, and loading states. - Keep labels short and
action-oriented. - Do not use multiple competing primary buttons in one
visual group. - On narrow screens, buttons may become full-width if that
improves usability.

### 9.3 Product cards

A product card should help a visitor identify whether the product is
relevant---not imitate a retail deal card.

Recommended content: 1. Product image. 2. Product name. 3. Product
category/type. 4. One concise differentiating detail. 5. Brand/model
only when confirmed. 6. Clear action to view details. 7. Add to Enquiry
action.

Rules: - Maintain consistent image aspect ratios within a grid. - Use
real product imagery whenever available. - Do not invent ratings, review
counts, discounts, stock labels, prices, or badges. - Avoid excessive
metadata. - Avoid large blocks of descriptive copy inside cards. -
Ensure the product title can wrap without breaking the card. - Keep
actions aligned consistently. - The add-to-enquiry action must visibly
update the shortlist state. - Do not use sale-price, compare-at-price,
or buy-now patterns.

### 9.4 Product detail

Product detail pages must prioritise clarity and decision support.

Recommended structure: - Product name and category. - Product image
gallery. - Concise product overview. - Key features. - Technical
specifications. - Available variants/options only when confirmed. -
Compatibility/installation information only when confirmed. - Related
products. - Add to Enquiry. - Discuss this Product.

Rules: - Specifications must be accurate and sourced. - Do not convert
unknown values into assumed values. - Use a clear label/value layout. -
Keep technical terms intact; add a short plain-language explanation only
when useful. - On mobile, stack the gallery and information naturally. -
Do not force a sticky action bar if it obscures content or browser
controls.

### 9.5 Solutions cards and pages

Solutions should represent an institutional need or environment, not
simply another product category.

Possible themes inferred from the brochure and subject to catalogue
confirmation: - Smart classroom. - Science laboratory. - Digital display
and signage. - Institutional communication and paging. -
Presentation/conference room. - Classroom board solutions.

A solution page may include: - The institutional need. - Intended
environment or audience. - Outcome and use case. - Relevant
products/components. - Implementation considerations, if confirmed. -
Consultation action.

Do not claim a complete turnkey solution, installation scope, or
compatibility unless KAPSSN confirms it.

### 9.6 Services

The brochure references support, professional installation, hardware
AMC, delivery, and product-related assistance. These should only be
presented as active services after KAPSSN validates the current scope
and coverage.

Service cards must explain: - What the service includes. - Who it is
for. - Any known eligibility or coverage limits. - How to request help.

Do not invent service-level agreements, response times, warranties, or
nationwide coverage.

### 9.7 Enquiry List

The Enquiry List is a shortlist, not a cart.

It should show: - Selected product. - Product image and name. - Quantity
only if the consultation workflow requires it. - Remove action. - Add
more products action. - Continue to consultation action.

Do not show: - Subtotal. - Checkout. - Payment. - Shipping. - Tax. -
Order confirmation. - Cart language.

Provide a useful empty state that explains how to add products. Preserve
the shortlist locally where appropriate and make clear that it is stored
on the current browser/device.

### 9.8 Consultation questionnaire

The consultation form should gather enough context for KAPSSN to
understand the requirement without creating unnecessary friction.

Potential fields, subject to final workflow: - Institution name. -
Institution type. - Contact person. - Phone number. - City/state. -
Requirement type. - Selected products or solution. - Quantity/scale,
where relevant. - Brief requirement description.

Rules: - Ask only for information that helps the team respond. - Mark
required fields clearly. - Provide inline validation and helpful error
text. - Preserve entered values when moving between steps. - Show a
review step before WhatsApp handoff. - Build a structured WhatsApp
message from the submitted information. - Do not state that an enquiry
has been submitted to KAPSSN until the user has actually sent it through
WhatsApp and the receiving process confirms it. - Explain that WhatsApp
will open and the message can be reviewed or edited. - Provide a
fallback contact method if WhatsApp cannot open.

### 9.9 Forms and inputs

-   Use visible labels; placeholders are not labels.
-   Keep label and input visually connected.
-   Use consistent input heights and border treatments.
-   Provide clear focus, error, success, disabled, and read-only states.
-   Use suitable input types and mobile keyboards.
-   Do not use tiny checkboxes or touch controls.
-   Keep validation messages concise and specific.
-   Avoid asking the same information twice.

### 9.10 Tables and specifications

-   Use a two-column label/value structure where appropriate.
-   Maintain readable contrast and row spacing.
-   Allow long values to wrap.
-   On mobile, convert dense tables into stacked specification rows or a
    clearly scrollable region.
-   Do not shrink text to fit a desktop table into a phone width.
-   Do not hide important specification values on mobile.

### 9.11 Icons

-   Use one consistent outline icon family.
-   Keep stroke weight and visual scale consistent.
-   Icons should clarify an action or category.
-   Pair unfamiliar icons with text labels.
-   Avoid decorative icon overload.
-   Do not use emoji as interface icons.

### 9.12 Footer

The footer should provide: - Approved logo. - Short brand description. -
Main navigation links. - Relevant contact details. - Approved address
and social links. - Legal/policy links where supplied.

Do not invent social profiles, legal entity details, or contact
information. Verify the brochure contact details and official website
before publishing.

------------------------------------------------------------------------

## 10. Imagery and Product Presentation

### 10.1 Image priority

1.  Actual KAPSSN product photography.
2.  Actual installation and institutional environment photography.
3.  Manufacturer-approved product imagery.
4.  Carefully selected contextual imagery where real assets are
    unavailable.

### 10.2 Image rules

-   Do not use AI-generated images as if they are real KAPSSN products
    or installations.
-   Do not alter a product image in a way that changes its appearance,
    ports, dimensions, controls, materials, or included components.
-   Do not mix inconsistent image styles in the same product grid.
-   Use consistent crop ratios for comparable products.
-   Use `object-fit: contain` for isolated product packshots where the
    full product must remain visible.
-   Use `object-fit: cover` for environmental photography where cropping
    is appropriate.
-   Add meaningful alt text.
-   Use responsive image sizes and modern formats.
-   Reserve image dimensions to prevent layout shift.
-   Do not stretch images to fill arbitrary fixed-height containers.

### 10.3 Image composition

-   Keep the product as the focal point.
-   Avoid busy backgrounds behind technical products.
-   Prefer real classrooms, labs, conference rooms, and institutional
    spaces for solution content.
-   Avoid generic handshake, smiling-team, graduation-cap,
    floating-device, and stock-office clichés.
-   Do not place text over a busy image without a reliable contrast
    treatment.

------------------------------------------------------------------------

## 11. Motion and Interaction

### 11.1 Motion character

Motion should feel restrained, purposeful, and fast.

-   Typical transitions: 150--250ms.
-   Larger layout transitions: generally no more than 350ms.
-   Use subtle opacity, colour, and small position changes.
-   Avoid excessive parallax, scroll hijacking, bouncing, spinning, and
    constant movement.
-   Do not animate every card as it enters the viewport.
-   Do not delay access to content for decorative animation.

### 11.2 Interaction consistency

Every interactive element must have: - A visible default state. - A
clear hover state where hover exists. - A keyboard focus-visible
state. - A pressed/active state where relevant. - A disabled state where
relevant. - A loading state for asynchronous actions.

Do not rely on hover alone to reveal essential actions or information.

### 11.3 Accessibility and reduced motion

-   Respect `prefers-reduced-motion`.
-   Ensure all actions work with a keyboard.
-   Use semantic HTML and correct heading order.
-   Maintain visible focus indicators.
-   Meet WCAG 2.2 AA contrast targets wherever possible.
-   Do not communicate status through colour alone.
-   Provide labels and accessible names for controls.
-   Ensure modals and drawers manage focus correctly.

------------------------------------------------------------------------

## 12. Content and Copy Rules

### 12.1 Voice

KAPSSN copy should sound: - Professional. - Clear. - Helpful. -
Confident without exaggeration. - Institutional, but not bureaucratic. -
Human, not AI-generated.

### 12.2 Sharp copy principles

-   Lead with the visitor's need or outcome.
-   Use specific language instead of vague marketing phrases.
-   Keep headings short.
-   Keep paragraphs to the point.
-   Prefer one clear message per section.
-   Use bullets for features and specifications.
-   Avoid repeating the same benefit in multiple sections.
-   Use active voice.
-   Explain technical terms only where it helps the visitor.
-   Make calls to action describe what happens next.

### 12.3 Avoid these copy patterns

Do not write: - "Welcome to the future of innovation." -
"Revolutionising the educational landscape." - "Your one-stop
destination for all your needs." - "Seamlessly transform your
institution." - "Unlock endless possibilities." - "Cutting-edge
solutions for a brighter tomorrow." - "Where innovation meets
excellence." - "Take your institution to the next level."

These are examples of generic filler. Replace them with a concrete
product capability, institutional use case, or next step.

### 12.4 Claims and proof

The brochure contains claims including: - 100+ educational institutes. -
10+ cities. - 1000+ products. - More than 1000 product installations. -
Customer delight score above 88%. - Dedicated support manager. -
Professional partners with more than a decade of experience. -
Guaranteed best price. - Doorstep delivery above an order limit of ₹1
lakh. - 24/7 backend support. - Nationwide presence and service
statements. - "First and only" educational marketplace positioning.

Treat these as brochure claims, not independently verified facts. Obtain
written client confirmation, evidence, current scope, and precise
wording before publishing. Do not exaggerate or reinterpret them. Avoid
"first and only" unless legally and factually substantiated. Clarify
delivery thresholds, exclusions, service coverage, and support hours
before presenting them as promises.

The brochure itself notes that product images, features, and
specifications are for representation and actual products may vary.
Product pages must therefore use verified current catalogue information.

------------------------------------------------------------------------

## 13. Page-Level Visual Application

The architecture document defines the approved page structure. Apply
this design system consistently to the following routes:

### Homepage `/`

-   Communicate KAPSSN's institutional procurement role immediately.
-   Give visitors clear routes into Products, Solutions, and
    Consultation.
-   Use real product/environment imagery.
-   Highlight selected categories and useful solution pathways.
-   Use trust proof only after verification.
-   Avoid a generic hero with a vague slogan and decorative dashboard
    mockup.

### Products `/products`

-   Strong search and category discovery.
-   Useful filters only when supported by catalogue data.
-   Clear product grid and concise product cards.
-   Do not overload the page with promotional banners.

### Product category and subcategory

-   Clear category title and short explanation.
-   Relevant product grid.
-   Useful filters and sorting based on actual product data.
-   Maintain context when moving into a product detail page.

### Product detail `/product/[product-slug]`

-   Clear product identification.
-   Real imagery.
-   Features and verified technical specifications.
-   Related products.
-   Add to Enquiry and Discuss this Product actions.

### Solutions `/solutions` and `/solutions/[solution-slug]`

-   Organise around institutional needs and environments.
-   Show relevant products and confirmed implementation scope.
-   Make consultation the primary next step.

### Services `/services` and `/services/[service-slug]`

-   Show only validated services.
-   Explain scope and request process.
-   Do not promise unconfirmed coverage or response times.

### Enquiry List `/enquiry`

-   Show selected items and allow edits/removal.
-   No checkout or payment language.
-   Continue to consultation.

### Consultation `/consultation`

-   Clear, guided questionnaire.
-   Minimal friction.
-   Review before WhatsApp handoff.
-   Explain exactly what happens after the visitor continues.

### Resources `/resources` and `/resources/[resource-slug]`

-   Readable editorial layout.
-   Strong title hierarchy.
-   Comfortable text width.
-   Useful related resources.
-   Avoid unnecessary sidebars and decorative widgets.

### About `/about` and Why KAPSSN `/why-kapssn`

-   Present the verified company story, approach, capabilities, and
    evidence.
-   Do not repeat the same claims on both pages.
-   Use real team, product, or installation imagery only when approved.

### Contact `/contact`

-   Make contact details easy to find.
-   Use concise contact options and a clear requirement action.
-   Verify every address, phone number, email, and map destination.

------------------------------------------------------------------------

## 14. AI Slop Prevention --- Non-Negotiable Rules

AI agents frequently produce visually plausible but generic interfaces.
The following rules exist to prevent that outcome.

### 14.1 Do not use generic template composition

Avoid: - The same centred headline + paragraph + two buttons + floating
image hero used on every page. - Repeating identical three-card or
four-card sections throughout the website. - Every section having a
heading, subtitle, and equal-width card grid. - Repeating the same
alternating image/text section without a content reason. - Generic
dashboard mockups in the hero. - Unnecessary logos, badges, pills,
counters, and floating labels. - A page composed entirely of cards.

Each section must have a clear content purpose. Choose a layout that
supports that content rather than forcing all content into one template.

### 14.2 Avoid decorative noise

Do not add: - Random gradient blobs. - Glowing orbs. - Glassmorphism
panels. - Excessive blur. - Floating circles and abstract 3D shapes. -
Random dotted backgrounds. - Unnecessary grid-line backgrounds. -
Oversized decorative quotation marks. - Decorative icons beside every
heading. - Arbitrary diagonal cuts or clipped corners. - Animated
particles. - Fake data visualisations. - Decorative browser windows or
UI mockups with no product relevance.

Use the brochure's geometric identity sparingly and intentionally. A
geometric element must support hierarchy or brand recognition, not fill
empty space.

### 14.3 Avoid over-designed components

-   Do not turn every paragraph into a card.
-   Do not wrap every small group in a bordered box.
-   Do not use pills for ordinary text.
-   Do not make all buttons rounded capsules.
-   Do not use excessive shadows.
-   Do not use multiple competing accent colours.
-   Do not use oversized rounded corners everywhere.
-   Do not add hover movement to every element.
-   Do not use large animated numbers to make the page feel active.

### 14.4 Avoid generic imagery

-   No generic corporate handshake photography.
-   No random people pointing at screens.
-   No generic graduation-cap imagery.
-   No unrelated classroom stock photography.
-   No fake product renders presented as actual catalogue products.
-   No AI-generated installation photos presented as real client work.
-   No manufacturer logos unless their use is approved.

### 14.5 Avoid AI-sounding content

-   No exaggerated claims.
-   No empty superlatives.
-   No repeated "innovative", "seamless", "cutting-edge",
    "transformative", or "revolutionary" wording.
-   No long paragraphs that restate the heading.
-   No fabricated testimonials or statistics.
-   No invented product descriptions or specifications.
-   No generic filler sections added just to make a page longer.

### 14.6 Avoid inconsistent visual decisions

-   Do not invent new button styles on individual pages.
-   Do not change card radius or typography randomly.
-   Do not introduce a new colour for a single section without
    system-level justification.
-   Do not use different content container widths on adjacent pages
    without reason.
-   Do not use different image ratios for comparable product cards.
-   Do not let one page feel like a different website.

### 14.7 Avoid poor responsive shortcuts

-   Do not simply scale the desktop layout down.
-   Do not hide essential content on mobile to make the layout fit.
-   Do not reduce font sizes until everything fits.
-   Do not use fixed widths that cause horizontal scrolling.
-   Do not position key content with absolute coordinates.
-   Do not create mobile-only duplicate content unless there is a
    genuine usability need.
-   Do not let text overlap images or buttons.
-   Do not make touch targets smaller to save space.
-   Do not use fixed heights for cards with variable text.
-   Do not rely on hover behaviour on touch devices.

### 14.8 Quality test before accepting a screen

Ask: 1. Does this section communicate a real KAPSSN product, service,
solution, or business fact? 2. Is every visual element useful? 3. Can
any card, badge, icon, line, or paragraph be removed without losing
meaning? 4. Does the layout suit the content, or is it a repeated
template? 5. Is the hierarchy obvious within three seconds? 6. Is the
most important action clear? 7. Does the page look credible to an
institutional procurement decision-maker? 8. Does it remain coherent at
phone, tablet, laptop, and desktop widths? 9. Are all claims and
specifications verified? 10. Does it feel like one consistent KAPSSN
brand?

If the answer to these questions is weak, simplify and refine the
design.

------------------------------------------------------------------------

## 15. Technical Implementation Guidance

### 15.1 CSS architecture

-   Use central design tokens for colours, typography, spacing, radii,
    shadows, and layout widths.
-   Use reusable components for repeated patterns.
-   Prefer CSS Grid and Flexbox for layout.
-   Use `clamp()`, `%`, `min()`, `max()`, and `minmax()` for fluid
    sizing.
-   Use container queries when a component's layout depends more on its
    own width than the viewport.
-   Avoid arbitrary magic numbers repeated across files.
-   Avoid global CSS overrides that unintentionally change unrelated
    components.
-   Keep responsive rules close to the component or within a predictable
    responsive layer.

### 15.2 Suggested token foundation

``` css
:root {
  /* Brand */
  --color-brand: #203F80;
  --color-accent: #F9B943;
  --color-deep: #101B32;
  --color-white: #FFFFFF;
  --color-surface: #F5F7FA;
  --color-border: #E3E8EF;
  --color-text: #202938;
  --color-muted: #667085;
  --color-success: #16834A;
  --color-error: #C43D36;
  --color-warning: #A86408;

  /* Typography */
  --font-heading: "Montserrat", sans-serif;
  --font-body: "Google Sans", sans-serif;

  /* Layout */
  --content-width: 80rem;
  --wide-content-width: 85rem;
  --page-gutter: clamp(1rem, 4vw, 3rem);
  --section-space: clamp(2.5rem, 6vw, 6rem);
  --section-space-compact: clamp(2rem, 4vw, 4rem);

  /* Shape */
  --radius-control: 0.5rem;
  --radius-card: 0.625rem;
  --radius-feature: 0.875rem;

  /* Borders */
  --border-subtle: 1px solid var(--color-border);
}
```

This is a starting token set. Keep the final implementation aligned with
the actual framework and existing project conventions.

### 15.3 Performance

-   Optimise product and hero images.
-   Use responsive image sources.
-   Lazy-load below-the-fold images.
-   Do not lazy-load the primary above-the-fold hero image if it harms
    perceived loading.
-   Reserve image dimensions to avoid layout shifts.
-   Avoid loading large animation libraries for small transitions.
-   Avoid unnecessary client-side JavaScript.
-   Respect the existing framework's rendering and performance
    conventions.
-   Do not add dependencies for effects that can be implemented simply
    with CSS.

### 15.4 Responsive and accessibility checks

Before considering a component complete: - Check all specified viewport
classes. - Check long product names and long specification values. -
Check empty, loading, error, and populated states. - Check keyboard
navigation and focus. - Check touch interaction. - Check reduced-motion
behaviour. - Check text zoom and browser zoom. - Check contrast. - Check
for horizontal overflow. - Check that the same action remains available
and behaves consistently across viewports.

------------------------------------------------------------------------

## 16. Content and Asset Validation Register

The brochure is the initial reference, not the final product catalogue
or legal approval.

Before launch, validate: - Official logo files and permitted variants. -
Exact official brand colour values, if available. - Google Sans
licensing and delivery method. - Exact legal entity spelling and
registered address. - Current product catalogue, product names, models,
brands, and specifications. - Product image usage rights. - Active
service list and coverage. - Installation and AMC scope. - Delivery
threshold and exclusions. - Support hours and response commitments. -
Current metrics and supporting evidence. - Partner experience claims. -
Customer testimonials and case studies. - Contact phone, email, website,
and social links. - Privacy policy, terms, and other legal pages.

Do not fill gaps with assumptions.

------------------------------------------------------------------------

## 17. Final Acceptance Criteria

A design or implementation is acceptable only when all relevant checks
pass:

### Brand and consistency

-   [ ] Modern Corporate direction is clear.
-   [ ] Montserrat headings and Google Sans body/interface are used,
    subject to approved font delivery.
-   [ ] Approved navy/amber/neutral palette is applied consistently.
-   [ ] Components follow one coherent visual language.
-   [ ] Original logo and approved assets are used.

### Layout and responsiveness

-   [ ] Layout uses fluid widths and sensible maximum widths.
-   [ ] Desktop, laptop, tablet landscape, tablet portrait, and phone
    layouts are intentionally designed.
-   [ ] Content, images, cards, controls, and navigation resize or
    reflow correctly.
-   [ ] Padding and spacing remain balanced at every viewport.
-   [ ] No unintended horizontal overflow.
-   [ ] No clipped text, overlapping controls, or broken grids.
-   [ ] Touch targets remain usable.
-   [ ] Long content and empty/error states are handled.

### Content and business behaviour

-   [ ] Copy is sharp, concise, and specific.
-   [ ] No unsupported claims or fabricated product information.
-   [ ] Enquiry List behaves as a shortlist, not a cart.
-   [ ] No checkout, payment, or account flow has been introduced.
-   [ ] Consultation review and WhatsApp handoff are clearly explained.
-   [ ] All actions have clear outcomes.

### AI slop prevention

-   [ ] No generic template repetition.
-   [ ] No unnecessary gradients, blobs, glassmorphism, or decorative
    noise.
-   [ ] No generic stock imagery presented as KAPSSN work.
-   [ ] No repeated card grids without a content reason.
-   [ ] No unnecessary animation or oversized whitespace.
-   [ ] Every visual element has a clear purpose.

### Accessibility and performance

-   [ ] Keyboard interaction works.
-   [ ] Focus states are visible.
-   [ ] Contrast is sufficient.
-   [ ] Reduced motion is respected.
-   [ ] Images are optimised and do not cause layout shifts.
-   [ ] No unnecessary dependencies or heavy effects.

------------------------------------------------------------------------

## 18. Final Instruction to AI Design and Coding Agents

Treat this file as the authoritative design system for KAPSSN.

Do not interpret "modern" as permission to use generic SaaS styling. Do
not interpret "premium" as permission to add oversized whitespace,
excessive rounded cards, gradients, blur, or decorative effects. Do not
interpret "responsive" as merely shrinking the desktop page.

Build a compact, polished, product-led institutional website. Use fluid
percentage-aware layouts with bounded dimensions, preserve comfortable
padding, and make every component adapt naturally across phones,
tablets, laptops, and desktops. Keep the same information hierarchy and
core behaviour at every viewport, changing layout only when the
available space requires it.

The final result must look intentional, credible, consistent, and
specific to KAPSSN---not like an AI-generated website template.
