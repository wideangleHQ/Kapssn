# KAPSSN Website Architecture

**Document type:** Product and UX architecture\
**Project:** KAPSSN Website\
**Version:** 1.0\
**Status:** Architecture decisions locked; content and catalogue inputs
pending\
**Date:** 1 December 2026

------------------------------------------------------------------------

## 1. Purpose of this document

This document defines the information architecture, page structure, user
journeys, interaction principles, functional boundaries and content
responsibilities for the KAPSSN website.

It is the architectural reference for the subsequent design-system and
implementation phases. It describes **what the website must contain, why
each page exists, how visitors move through it, and how the major
features behave**.

It is not a visual design specification, technology-stack decision or
implementation plan. Those should be defined separately after this
architecture is approved.

## 2. Project understanding

KAPSSN is positioned around educational products, institutional
procurement and related solutions. The supplied 2026 brochure describes
the organisation as established in Odisha in 2019 as **KKAPSSN Ventures
Private Limited**, with an initial focus on hardware and innovative
software solutions. It describes an ambition to simplify fragmented
educational procurement and a mission to help, promote and support
products made in India.

The brochure presents KAPSSN as an educational marketplace aggregator
and refers to institutional customers, a product and partner ecosystem,
delivery, installation and support.

The website should translate this proposition into a clear digital
experience for institutional decision-makers. It should help visitors:

-   Discover relevant educational products.
-   Understand solutions for broader institutional requirements.
-   Evaluate product information and specifications.
-   Shortlist one or multiple products.
-   Understand relevant services and support.
-   Share a qualified requirement with the KAPSSN team.

### 2.1 Website positioning

The website is a **consultation-led educational procurement platform**.

It is not intended to operate as a conventional online store. Visitors
can explore a catalogue and prepare an enquiry, but the purchase
discussion and next steps happen through direct consultation with
KAPSSN.

### 2.2 Core experience principle

**Discover → Understand → Shortlist → Consult**

Every major page and interaction should support one or more stages of
this journey.

## 3. Locked architecture decisions

The following decisions are confirmed and must be treated as
architectural constraints.

  -----------------------------------------------------------------------
  Area                    Locked decision         Architectural
                                                  implication
  ----------------------- ----------------------- -----------------------
  Catalogue               Both Products and       Separate
                          Solutions               product-discovery and
                                                  outcome/use-case
                                                  discovery journeys

  Enquiries               Single and multiple     Product pages support
                          products                direct enquiry; a
                                                  persistent Enquiry List
                                                  supports consolidated
                                                  enquiries

  Accounts                No login or account     No registration,
                          required                customer dashboard or
                                                  account-gated catalogue
                                                  functionality

  Consultation            Website questionnaire → A three-step website
                          WhatsApp message        questionnaire generates
                                                  a structured, prefilled
                                                  WhatsApp message
  -----------------------------------------------------------------------

### 3.1 Consequences of these decisions

-   Do not introduce cart checkout or online order placement.
-   Do not require login to shortlist products or submit an enquiry.
-   Do not treat the Enquiry List as a shopping cart.
-   Do not make WhatsApp the place where the questionnaire itself is
    conducted.
-   Collect relevant details on the website, then transfer them into a
    readable WhatsApp message.
-   Carry page context into the questionnaire so visitors do not have to
    repeat information.

## 4. Audience and user intent

The website should support different levels of procurement knowledge.

### 4.1 Primary audience groups

-   Schools and school administrators.
-   Colleges and universities.
-   Coaching and training institutions.
-   Laboratory and department decision-makers.
-   Institutional procurement teams.
-   Government or other institutional buyers, where KAPSSN serves them.
-   Corporate or professional buyers for relevant display and
    presentation products.

These are intended audience groups for the website. The final audience
and service eligibility should be confirmed by KAPSSN.

### 4.2 Common visitor intents

**Intent A --- Product-aware buyer**\
The visitor knows the product or product category they need and wants to
inspect specifications before enquiring.

**Intent B --- Multi-product procurement**\
The visitor needs several products and wants to combine them into one
enquiry.

**Intent C --- Outcome-aware buyer**\
The visitor knows the institutional requirement, such as a smart
classroom or laboratory, but does not know the exact products required.

**Intent D --- Guidance-seeking buyer**\
The visitor wants expert help identifying an appropriate product or
configuration.

**Intent E --- Service-seeking visitor**\
The visitor wants to discuss installation, AMC, technical assistance or
another confirmed service.

**Intent F --- Research-led visitor**\
The visitor is comparing options or learning about educational
technology before contacting KAPSSN.

## 5. Information architecture and sitemap

### 5.1 Primary navigation

1.  Home
2.  Products
3.  Solutions
4.  Services
5.  Resources
6.  About KAPSSN
7.  Contact

Persistent global actions:

-   Search
-   Enquiry List
-   Talk to an Expert

### 5.2 Sitemap

``` text
/
├── /products
│   ├── /products/[category]
│   │   └── /products/[category]/[subcategory]
│   └── /product/[product-slug]
│
├── /solutions
│   └── /solutions/[solution-slug]
│
├── /services
│   └── /services/[service-slug]
│
├── /enquiry
├── /consultation
│
├── /resources
│   └── /resources/[resource-slug]
│
├── /about
├── /why-kapssn
└── /contact

Utility experience:
- Global search
- Search results: /search?q=[query]
- Enquiry List state
- Consultation questionnaire state
```

### 5.3 Page families

  -----------------------------------------------------------------------
  Page family                         Purpose
  ----------------------------------- -----------------------------------
  Home                                Explain KAPSSN and route visitors
                                      into the right journey

  Product catalogue                   Enable product discovery and
                                      evaluation

  Product detail                      Support informed product-specific
                                      enquiries

  Solutions                           Help visitors discover by
                                      institutional requirement

  Solution detail                     Explain a broader use case and
                                      collect setup requirements

  Services                            Explain available support
                                      capabilities

  Service detail                      Set service expectations and
                                      collect service requests

  Enquiry List                        Consolidate one or multiple product
                                      enquiries

  Consultation                        Qualify the requirement and prepare
                                      the WhatsApp handoff

  Resources                           Support research and informed
                                      procurement

  About                               Explain the organisation,
                                      background and purpose

  Why KAPSSN                          Explain differentiators with
                                      evidence

  Contact                             Provide direct contact routes
  -----------------------------------------------------------------------

## 6. Global navigation and shared interface

### 6.1 Desktop header

The desktop header should contain:

-   KAPSSN logo.
-   Products.
-   Solutions.
-   Services.
-   Resources.
-   About.
-   Contact.
-   Search access.
-   Enquiry List with selected-item count.
-   Primary CTA: Talk to an Expert.

Navigation should remain concise. Avoid placing every product category
directly in the top-level header.

### 6.2 Mobile header

The mobile header should prioritise:

-   Logo.
-   Search.
-   Enquiry List.
-   Menu.

A persistent consultation action may be used near the bottom of the
screen, provided it does not obscure content, form controls or browser
navigation.

### 6.3 Footer

The footer should provide:

-   Short company introduction.
-   Product category links.
-   Solution links.
-   Service links.
-   About and contact links.
-   Verified phone, email and WhatsApp details.
-   Verified office address, if intended for publication.
-   Social links, where maintained.
-   Privacy policy and terms.
-   Correct legal entity name.

### 6.4 Shared components

The following are cross-site components and should have consistent
behaviour:

-   Global header and footer.
-   Search interface and search suggestions.
-   Breadcrumbs.
-   Product card.
-   Category card.
-   Solution card.
-   Service card.
-   Enquiry action.
-   Enquiry count.
-   Enquiry List item.
-   Product gallery.
-   Technical specification section.
-   Related products and solutions.
-   Trust/proof section.
-   Consultation CTA.
-   Questionnaire progress indicator.
-   Form field and validation patterns.
-   WhatsApp handoff action.
-   Empty, loading and error states.

## 7. Page-by-page architecture

## 7.1 Homepage

**Route:** `/`

**Ideology:** The homepage is a routing and orientation page, not a
complete catalogue. It should quickly communicate what KAPSSN does and
help visitors choose the most relevant path.

**Primary objective:** Move visitors into product discovery, solution
discovery or a qualified consultation.

**Recommended section order:**

1.  Hero: clear educational procurement proposition, concise supporting
    statement and two primary routes.
2.  Credibility strip: approved metrics or other verifiable proof.
3.  Product categories: visual entry points into the catalogue.
4.  Solutions: use-case-led entry points.
5.  Featured products: a small, curated selection.
6.  Why KAPSSN: evidence-led reasons to consider the platform.
7.  How it works: discover, shortlist and consult.
8.  Services overview: confirmed service capabilities.
9.  Proof: approved institution logos, genuine testimonials or
    documented installations.
10. Resources: selected guides or useful content, if available.
11. Final consultation CTA.
12. Footer.

**Primary actions:**

-   Explore Products.
-   Explore Solutions.
-   Talk to an Expert.
-   View Product.
-   Add to Enquiry.

**Behaviour:**

-   Product and category cards navigate to their respective pages.
-   Solution cards navigate to solution detail pages.
-   Add to Enquiry updates the persistent shortlist.
-   Consultation CTAs open the questionnaire.

**Avoid:**

-   Making the hero a generic slogan without explaining the offering.
-   Showing every product on the homepage.
-   Unsupported numbers, awards, guarantees or client logos.
-   Making the page feel like a retail shopping homepage.

**Success condition:** A first-time visitor can understand the offering
and identify a relevant next step.

## 7.2 Products listing

**Route:** `/products`

**Ideology:** Product discovery should be structured, searchable and
practical. The visitor should be able to narrow a broad catalogue
without being overwhelmed.

**Primary objective:** Help visitors find one or more relevant products.

**Page structure:**

1.  Page title and short introduction.
2.  Product search.
3.  Category navigation.
4.  Curated collections, only where useful.
5.  Relevant filters.
6.  Sort controls.
7.  Product grid.
8.  Multi-product enquiry reminder or selected-item access.
9.  Expert guidance CTA.
10. Related categories or buying guidance.

**Product card information:**

-   Product image.
-   Product name.
-   Brand/model, if available.
-   One concise differentiator.
-   View Details.
-   Add to Enquiry.

**Filter principle:** Only expose filters that are supported by reliable
catalogue data. Potential attributes include brand, product type,
dimensions, screen size, technology and application, depending on
category.

**Sort options:**

-   Recommended.
-   Name A--Z.
-   Recently added, if publication dates are maintained.

**States:**

-   Loading.
-   No results.
-   No products in a category.
-   Search with no match.
-   Image unavailable.
-   Filtered results.

**Success condition:** Visitors can discover products and shortlist them
without account creation.

## 7.3 Product category and subcategory

**Routes:**

-   `/products/[category]`
-   `/products/[category]/[subcategory]`

**Ideology:** A category page should provide context and decision
support, not merely display a filtered product grid.

**Primary objective:** Explain the category, narrow the options and
direct visitors to relevant products.

**Page structure:**

1.  Breadcrumbs.
2.  Category title and introduction.
3.  Category visual or contextual explanation.
4.  Subcategory/product-type navigation.
5.  Buying considerations or terminology, where useful.
6.  Contextual filters and sorting.
7.  Product grid.
8.  Related categories.
9.  Relevant FAQs.
10. Consultation CTA.

**Behaviour:**

-   Preserve selected filters when a visitor opens a product and
    returns, where practical.
-   Keep category context visible through breadcrumbs.
-   Link to relevant solutions where products are commonly used
    together.

**Success condition:** Visitors understand the category and can identify
a product or request guidance.

## 7.4 Product detail

**Route:** `/product/[product-slug]`

**Ideology:** This is a decision-support page. It should answer the
buyer's practical and technical questions before asking them to enquire.

**Primary objective:** Convert product interest into a contextual,
product-specific enquiry.

**Page structure:**

1.  Breadcrumbs.
2.  Product overview and gallery.
3.  Product name, brand/model and concise summary.
4.  Key highlights.
5.  Product description and intended use.
6.  Technical specifications.
7.  Feature explanations.
8.  Applications and institutional use cases.
9.  Variants/configurations.
10. Compatibility and installation requirements, where relevant.
11. Warranty, installation and support details, where confirmed.
12. Downloads: brochures, manuals and specification sheets.
13. Related or complementary products.
14. Product-specific FAQs.
15. Final enquiry CTA.

**Primary actions:**

-   Enquire About This Product.
-   Add to Enquiry.
-   Talk to an Expert.

**Single-product enquiry behaviour:**

-   Pass product name, model and URL into the consultation flow.
-   Ask for quantity or scale only when relevant.
-   Do not make the visitor re-enter product information.

**Content rules:**

-   Use manufacturer-approved or otherwise validated specifications.
-   Do not invent missing attributes.
-   Distinguish included features from optional accessories or services.
-   Do not imply stock availability, warranty coverage or installation
    inclusion unless verified.

**Success condition:** A visitor can understand the product sufficiently
to enquire with relevant context.

## 7.5 Solutions listing

**Route:** `/solutions`

**Ideology:** Solutions are organised around institutional needs and
outcomes, not simply around product names.

**Primary objective:** Help visitors who know what they want to achieve
but may not know which products they need.

**Potential solution themes, subject to KAPSSN validation:**

-   Smart Classroom Solutions.
-   Science Laboratory Solutions.
-   Digital Display and Signage Solutions.
-   Institutional Communication Solutions.
-   Presentation and Conference Room Solutions.
-   Classroom and Institutional Board Solutions.

**Page structure:**

1.  Solutions introduction.
2.  Solution cards grouped by use case or environment.
3.  Common institutional requirements.
4.  KAPSSN's relevant capabilities, where confirmed.
5.  Selected products associated with solutions.
6.  Consultation process.
7.  FAQs.
8.  Talk to an Expert CTA.

**Important distinction:** A solution page must explain a use case and
how products may work together. It must not be a renamed product
category.

**Success condition:** A visitor can identify a relevant solution
without knowing exact product names.

## 7.6 Individual solution detail

**Route:** `/solutions/[solution-slug]`

**Ideology:** Translate a broad requirement into a structured
discussion. Help visitors understand the components and considerations
of a possible setup.

**Primary objective:** Generate a useful consultation request with the
solution context already attached.

**Page structure:**

1.  Breadcrumbs.
2.  Solution title, summary and intended audience.
3.  Institutional need or problem.
4.  What the solution may include.
5.  Relevant products and categories.
6.  Configuration and planning considerations.
7.  Space, capacity or technical requirements, where applicable.
8.  Implementation and support information, only where confirmed.
9.  Related solutions.
10. FAQs.
11. Build Your Requirement CTA.

**Consultation context:** Carry solution name, page URL, selected
products and visitor-provided notes into the questionnaire.

**Success condition:** The visitor can describe a requirement without
having to assemble a product list independently.

## 7.7 Services listing

**Route:** `/services`

**Ideology:** Services should be presented as clear, bounded
capabilities. The visitor should understand what support is available
and what needs discussion.

**Potential service areas to validate:**

-   Product Installation.
-   Hardware AMC.
-   Technical Assistance.
-   Product-related Support.
-   Procurement Assistance.
-   Delivery Coordination.

The brochure mentions installation, hardware AMC, delivery, tracking and
backend support. Actual service scope, coverage, eligibility, response
times and terms must be confirmed before publication.

**Page structure:**

1.  Services introduction.
2.  Service cards.
3.  What each service covers.
4.  Who can request it.
5.  How to request assistance.
6.  FAQs.
7.  Contact/consultation CTA.

**Success condition:** Visitors understand which service may fit their
need and how to request it.

## 7.8 Individual service detail

**Route:** `/services/[service-slug]`

**Ideology:** Set expectations before collecting a service request.

**Primary objective:** Gather enough information to discuss a service
requirement.

**Page structure:**

1.  Breadcrumbs.
2.  Service title and summary.
3.  Scope.
4.  Applicable products or eligibility.
5.  Process and coordination.
6.  Coverage and limitations, once verified.
7.  FAQs.
8.  Request This Service CTA.

**Behaviour:** Open the consultation questionnaire with service name and
page URL prefilled.

**Success condition:** The visitor understands the service scope and can
submit a relevant request.

## 7.9 Enquiry List

**Route:** `/enquiry`

**Ideology:** The Enquiry List is a procurement shortlist, not a
shopping cart. It lets visitors collect products and discuss them
together with KAPSSN.

**Primary objective:** Support a consolidated enquiry for one or
multiple products without login.

**Page structure:**

1.  Enquiry List heading and selected-item count.
2.  Selected product rows.
3.  Quantity controls.
4.  Optional per-product notes.
5.  Optional overall requirement note.
6.  Summary of selected products and quantities.
7.  Continue Browsing.
8.  Clear Enquiry List.
9.  Continue to Consultation.

**Each product row should show:**

-   Product image.
-   Product name.
-   Model/variant, if available.
-   Quantity.
-   Optional note.
-   Remove action.
-   Link to product details.

**Persistence:**

-   Store shortlist data in browser storage.
-   No account is required.
-   Preserve selected products across navigation and reloads where
    supported.
-   Provide clear removal and clear-all actions.
-   If persistent storage is unavailable, retain the list for the
    current session where possible.

**Do not include:**

-   Checkout.
-   Place Order.
-   Payment.
-   Cart total.
-   Shipping calculator.
-   Order confirmation.

**Empty state:** Explain that no products have been selected and provide
Explore Products and Discuss a Requirement actions.

**Success condition:** Visitors can combine products, quantities and
notes into one consultation.

## 7.10 Consultation questionnaire

**Route:** `/consultation`

**Ideology:** Qualification should feel like a helpful guided
conversation, not a lengthy lead-generation form. Ask only for
information that helps KAPSSN understand and respond to the requirement.

**Primary objective:** Prepare a structured WhatsApp enquiry.

### Step 1 --- Institution

Potential fields:

-   Institution type: School, College, University, Coaching/Training
    Centre, Corporate, Government Institution, Other.
-   Institution name.
-   Contact person's name.

### Step 2 --- Requirement

Potential fields:

-   Product enquiry.
-   Multiple product procurement.
-   Complete solution/setup.
-   Installation or AMC.
-   Technical support.
-   Product recommendation.
-   Other.
-   Approximate quantity or scale, when relevant.
-   City/project location.
-   Additional requirement details.

Product, solution or service context should be prefilled when the
visitor enters from a relevant page. Products already in the Enquiry
List should be shown for review rather than selected again.

### Step 3 --- Contact and review

Potential fields:

-   Mobile number with country code.
-   Preferred contact method, if required.
-   Review of the collected details.
-   Clear notice explaining that the information will be included in a
    WhatsApp message.

Final CTA: **Continue on WhatsApp**.

### WhatsApp message content

The generated message should include, where supplied:

-   Enquiry type.
-   Institution type and name.
-   Contact person's name.
-   Location.
-   Product names, models, quantities and notes.
-   Solution or service context.
-   Additional requirement details.
-   Contact number.

**Example message structure:**

``` text
Hello KAPSSN Team,

I would like to discuss an institutional requirement.

Institution:
Institution Type:
Contact Person:
Location:
Requirement Type:

Products:
1. Product Name — Model — Quantity
2. Product Name — Model — Quantity

Solution/Service:
Additional Details:
Contact Number:

Please help me with the next steps.
```

### WhatsApp handoff rules

-   Use only the official KAPSSN WhatsApp number after confirmation.
-   URL-encode the message.
-   Open WhatsApp only after an explicit visitor action.
-   Preserve questionnaire state if the visitor returns to the website.
-   Do not claim that KAPSSN has received an enquiry merely because
    WhatsApp was opened.
-   Do not silently send messages.

### Validation and limitations

-   Validate required fields and mobile number format.
-   Use reasonable input limits.
-   Avoid unnecessary mandatory fields.
-   A prefilled WhatsApp message can be edited or abandoned by the
    visitor; it is not identity verification and cannot eliminate spam.
-   Stronger verification would require a separate mechanism such as OTP
    or a WhatsApp Business Platform Flow.

**Success condition:** WhatsApp opens with a clear, contextual message
that the visitor can review and send.

## 7.11 Resources listing and detail

**Routes:**

-   `/resources`
-   `/resources/[resource-slug]`

**Ideology:** Resources support research and procurement confidence.
They should answer real buyer questions and connect naturally to
relevant products or solutions.

**Potential resource types:**

-   Product buying guides.
-   Product comparisons.
-   Educational technology explainers.
-   Laboratory planning guides.
-   Product brochures and specification documents.
-   FAQs.
-   Approved case studies.

**Listing page:**

1.  Resource introduction.
2.  Resource categories or types.
3.  Featured resources.
4.  Resource listing.
5.  Relevant product/solution links.

**Detail page:**

1.  Title and introduction.
2.  Main content.
3.  Relevant diagrams or images.
4.  Download links, where applicable.
5.  Related products and solutions.
6.  FAQs, where relevant.
7.  Consultation CTA.

**Content rule:** Do not publish placeholder articles or unreviewed
technical guidance.

**Success condition:** A visitor can move from research to a relevant
product or solution discussion.

## 7.12 About KAPSSN

**Route:** `/about`

**Ideology:** Establish trust through the organisation's actual
background, purpose and approach.

**Source-supported brochure information:**

-   The brochure states that KAPSSN was established in 2019 in Odisha as
    KKAPSSN Ventures Private Limited.
-   It describes an initial focus on hardware and innovative software
    solutions.
-   It describes an ambition to streamline fragmented educational
    procurement.
-   It states a mission to help, promote and support products MADE IN
    INDIA.
-   It presents KAPSSN as an educational marketplace aggregator.

**Page structure:**

1.  Company introduction.
2.  The procurement problem KAPSSN set out to address.
3.  Company journey.
4.  Mission and Made in India positioning.
5.  Educational marketplace approach.
6.  Partner and support ecosystem, with verified information.
7.  Approved metrics and proof.
8.  Contact CTA.

**Verification:** Confirm the exact legal entity spelling before
publishing. The brochure's "first and only" market-positioning statement
should not be used as an unqualified claim without independent
substantiation.

**Success condition:** Visitors understand who KAPSSN is, why it exists
and how it approaches educational procurement.

## 7.13 Why KAPSSN

**Route:** `/why-kapssn`

**Ideology:** Explain practical reasons to consider KAPSSN, connecting
each differentiator to a buyer concern and supporting it with evidence.

**Potential themes drawn from the brochure:**

-   Centralised educational procurement.
-   Product range.
-   Partner network.
-   Dedicated support approach.
-   Delivery and installation capabilities.
-   Hardware AMC and support.
-   Institutional experience.

**Page structure:**

1.  Introduction.
2.  Centralised procurement proposition.
3.  Product breadth.
4.  Partner ecosystem.
5.  Support approach.
6.  Delivery and installation capabilities, with confirmed scope.
7.  AMC and technical support, where applicable.
8.  Verified institutional experience.
9.  Genuine proof points and case studies.
10. Talk to an Expert CTA.

**Content rule:** Avoid repeating the About page. Use evidence,
operational detail and clear buyer benefits. Do not publish unsupported
guarantees or superlatives.

**Success condition:** Visitors understand the practical value of
discussing procurement with KAPSSN.

## 7.14 Contact

**Route:** `/contact`

**Ideology:** A direct contact destination for visitors who already know
they want to speak with KAPSSN.

**Page structure:**

1.  Contact introduction.
2.  Verified phone number.
3.  Verified email address.
4.  Official WhatsApp action.
5.  Office address, if approved for publication.
6.  Business hours, once confirmed.
7.  General enquiry CTA.
8.  Product/solution consultation CTA.
9.  Relevant FAQs.

**Behaviour:**

-   Phone link opens the device dialler.
-   Email link opens the visitor's email client.
-   WhatsApp opens the official KAPSSN contact.
-   General enquiries route to the questionnaire.
-   Relevant product or solution links preserve context.

**Success condition:** Visitors can find and use the correct contact
channel without friction.

## 8. Core interaction specifications

### 8.1 Global search

Search should support:

-   Product names.
-   Categories and subcategories.
-   Brands.
-   Models and identifiers, where maintained.

Search results should distinguish products from categories and other
content types. Suggestions should help visitors reach relevant results
quickly.

**No-result behaviour:** Offer filter reset, related categories and
expert guidance. Do not present unrelated results as exact matches.

### 8.2 Product shortlist

-   Add a product from product cards and product detail pages.
-   Update the header count immediately.
-   Avoid interruptive popups after each addition.
-   Prevent accidental duplicate entries; adding an already-selected
    product should update or retain the existing item rather than create
    confusing duplicates.
-   Allow quantity and note editing in the Enquiry List.
-   Allow removal and clear-all.
-   Preserve state in browser storage where available.

### 8.3 Context-aware consultation

The questionnaire should receive context from the entry point:

  Entry point       Context to carry
  ----------------- ---------------------------------------------
  Product detail    Product name, model and URL
  Product listing   Selected products, if any
  Solution detail   Solution name and URL
  Service detail    Service name and URL
  Enquiry List      All selected products, quantities and notes
  General CTA       No assumed product or solution

### 8.4 Related content

-   Product detail → related products, accessories and relevant
    solutions.
-   Category page → related categories and buying guides.
-   Solution detail → relevant products, services and related solutions.
-   Service detail → applicable products or support information.
-   Resource detail → related products and solutions.

## 9. Primary user journeys

### Journey A --- Single-product enquiry

Home → Products → Category → Product Detail → Enquire About This Product
→ Consultation Step 1 → Step 2 → Step 3 → WhatsApp.

### Journey B --- Multiple-product enquiry

Home → Products → Product A → Add to Enquiry → Product B → Add to
Enquiry → Enquiry List → Review quantities and notes → Consultation →
WhatsApp.

### Journey C --- Complete institutional requirement

Home → Solutions → Solution Detail → Build Your Requirement →
Questionnaire with solution context → WhatsApp.

### Journey D --- Product recommendation

Home → Talk to an Expert → Consultation → Select Product Recommendation
→ Enter institution and requirement details → WhatsApp.

### Journey E --- Service request

Services → Service Detail → Request This Service → Questionnaire with
service context → WhatsApp.

### Journey F --- Research-led visitor

Search/Resources → Buying Guide → Related Product or Solution → Detail
Page → Consultation → WhatsApp.

## 10. UX ideology and experience principles

### 10.1 Clarity before persuasion

Explain what a product, solution or service is before asking the visitor
to enquire. Avoid vague marketing statements that do not help a buyer
make a decision.

### 10.2 Two discovery modes

Support both:

-   Product-led discovery for visitors who know what they need.
-   Solution-led discovery for visitors who know the institutional
    outcome they want.

Neither journey should be treated as secondary.

### 10.3 Progressive disclosure

Show the information needed for the current decision. Keep product cards
concise, then provide deeper specifications and supporting information
on detail pages.

### 10.4 Context preservation

Carry selected products, quantities, page context and entered details
forward. Avoid asking visitors to repeat information.

### 10.5 Low-friction enquiries

Do not require accounts, unnecessary fields or a long form. The
questionnaire should collect enough information to make the conversation
useful, not attempt to imitate a full procurement application.

### 10.6 Evidence-led trust

Use genuine metrics, institution references, testimonials, partner
information and service descriptions. Every factual claim should have an
owner and a verification source.

### 10.7 No misleading commerce patterns

Do not use cart, checkout, payment or order-placement conventions where
no such functionality exists.

### 10.8 Mobile as a first-class experience

Mobile layouts must be designed deliberately. Product specifications,
filters, enquiry controls and the questionnaire must remain usable on
small screens.

### 10.9 Accessibility

-   Semantic page structure and headings.
-   Keyboard-accessible navigation and controls.
-   Visible focus states.
-   Clear labels and validation.
-   Useful alternative text.
-   Sufficient contrast.
-   Status not communicated by colour alone.
-   Reduced-motion support.

### 10.10 Human, institutional communication

Use direct and helpful language. Avoid exaggerated claims, fake urgency,
intrusive popups and generic AI-sounding copy.

## 11. Responsive behaviour requirements

### Desktop

-   Full primary navigation.
-   Product grids with enough space for useful imagery and concise
    information.
-   Filters visible where they improve discovery.
-   Product detail can use a gallery and information layout.
-   Enquiry List should make product review and editing straightforward.

### Tablet

-   Navigation may compact.
-   Product grids should adapt without squeezing card content.
-   Filters may become collapsible.
-   Product detail sections should reflow naturally.

### Mobile

-   Compact header with logo, search, enquiry access and menu.
-   Filters in a drawer or compact panel.
-   Product cards optimised for narrow widths.
-   Technical specification tables must remain readable, using
    responsive layouts or controlled horizontal scrolling.
-   Enquiry List quantity and removal controls must be easy to operate.
-   Questionnaire fields should be comfortably tappable.
-   Persistent CTA must not obscure content or form controls.

## 12. Functional scope and exclusions

### 12.1 Included in the website architecture

-   Product catalogue and detail pages.
-   Category and subcategory navigation.
-   Product search and relevant filters.
-   Solutions catalogue and detail pages.
-   Services information pages.
-   Single-product enquiries.
-   Multi-product Enquiry List.
-   Browser-based shortlist persistence.
-   Three-step consultation questionnaire.
-   Context-aware WhatsApp message generation.
-   Resources and content pages.
-   About, Why KAPSSN and Contact pages.
-   Responsive and accessible interactions.

### 12.2 Explicitly excluded

-   Customer registration and login.
-   Customer dashboard.
-   Shopping cart checkout.
-   Online payment.
-   Automated order placement.
-   Customer order history.
-   Inventory reservation.
-   Automated shipping calculation.
-   Discount/coupon engine.
-   E-commerce order confirmation.

### 12.3 Optional supporting capabilities

These may require a lightweight backend or third-party service and are
not implied by the no-account architecture:

-   Secure lead capture and lead records.
-   OTP verification.
-   File uploads.
-   Server-side spam protection and rate limiting.
-   Enquiry analytics.
-   Internal lead-management integration.

## 13. Content model requirements

The final content-management structure should support the following
entities.

### Product

Potential fields:

-   Product name.
-   Slug.
-   Category and subcategory.
-   Brand.
-   Model/SKU, if available.
-   Short summary.
-   Full description.
-   Images and gallery.
-   Key highlights.
-   Technical specifications.
-   Features.
-   Applications.
-   Variants/configurations.
-   Compatibility.
-   Installation requirements.
-   Warranty/support information.
-   Downloads.
-   Related products.
-   Related solutions.
-   Publication status.

### Category

Potential fields:

-   Name.
-   Slug.
-   Parent category.
-   Introduction.
-   Image.
-   Buying guidance.
-   Relevant filters.
-   FAQs.
-   Related categories.
-   Publication status.

### Solution

Potential fields:

-   Name.
-   Slug.
-   Summary.
-   Intended audience.
-   Institutional need.
-   Scope/description.
-   Potential components.
-   Related products/categories.
-   Planning considerations.
-   FAQs.
-   Related services.
-   Publication status.

### Service

Potential fields:

-   Name.
-   Slug.
-   Summary.
-   Scope.
-   Eligibility.
-   Applicable products.
-   Coverage.
-   Terms/limitations.
-   Process.
-   FAQs.
-   Publication status.

### Resource

Potential fields:

-   Title.
-   Slug.
-   Resource type.
-   Summary.
-   Main content or document.
-   Cover image.
-   Related products.
-   Related solutions.
-   Publication date.
-   Review/approval status.

### Enquiry List item

Client-side state should support:

-   Product identifier.
-   Product name and URL snapshot for message generation.
-   Model/variant, if relevant.
-   Quantity.
-   Optional item note.

### Consultation payload

The questionnaire should be able to assemble:

-   Institution type.
-   Institution name.
-   Contact name.
-   Requirement type.
-   Location.
-   Selected product references and quantities.
-   Solution/service context.
-   Additional notes.
-   Contact number.
-   Consent/notice state where required.

These are conceptual content requirements, not a prescribed database
schema.

## 14. Trust, claims and brochure-derived content

The supplied brochure contains the following claims or statements:

-   Established in 2019 in Odisha.
-   100+ educational institutes.
-   10+ cities.
-   1000+ products.
-   Dedicated support manager.
-   Standardised professional partners with more than a decade of
    experience.
-   Guaranteed best price.
-   Doorstep delivery above an order limit of ₹1 lakh+.
-   More than 1000 products installed.
-   Customer delight score above 88%.
-   Delivery, real-time tracking and professional installation.
-   24/7 backend support and a customer-first return policy.
-   "First and only" online aggregator dedicated exclusively to the
    educational marketplace.

**Publication rule:** These are brochure claims, not independently
verified facts. Before publishing them, KAPSSN should confirm their
current accuracy, definitions, scope and evidence. In particular:

-   Confirm the date and basis for all metrics.
-   Clarify the exact conditions attached to delivery and order
    thresholds.
-   Confirm service coverage and availability.
-   Confirm the methodology behind customer satisfaction/delight
    metrics.
-   Substantiate comparative or exclusivity claims before use.
-   Confirm the legal entity spelling and approved brand wording.

Do not silently turn brochure statements into stronger website promises.

## 15. Product taxonomy starting point

The brochure includes examples across these product areas:

-   Smart Paging / PA Systems.
-   Digital Signage.
-   Interactive Flat Panels.
-   Digital Boards.
-   Writing Boards.
-   Premium Boards.
-   Podium Stands.
-   Projectors.
-   OPS PCs.
-   Laboratory setups.

These are starting points for catalogue planning, not a complete or
approved taxonomy. The final product catalogue must determine the actual
categories, subcategories, filters and product attributes.

Potential solution groupings such as smart classrooms, science
laboratories, digital signage environments and institutional
communication are proposed UX groupings derived from the product areas.
They must be validated with KAPSSN before being presented as confirmed
offerings.

## 16. SEO and discoverability principles

-   Each product, category, solution, service and resource should have a
    clear, stable URL.
-   Page titles and descriptions should accurately reflect page content.
-   Product and category pages should use distinct, descriptive content.
-   Breadcrumbs should reflect the information hierarchy.
-   Related links should connect relevant products, solutions and
    resources.
-   Avoid duplicate pages created by filter combinations unless there is
    a deliberate content/SEO reason.
-   Search results and temporary states should not become indexable
    landing pages by default.
-   Product structured data should only be used when the underlying
    information is accurate and the implementation reflects the actual
    enquiry-led model. Do not imply online purchase availability where
    it does not exist.

## 17. Analytics and experience measurement

Measurement should focus on discovery and qualified enquiry progression,
not e-commerce transactions.

Potential events:

-   Product search submitted.
-   Search result selected.
-   Category opened.
-   Product detail viewed.
-   Product added to Enquiry List.
-   Product removed from Enquiry List.
-   Enquiry List opened.
-   Quantity or note updated.
-   Consultation started.
-   Questionnaire step completed.
-   Questionnaire validation error.
-   WhatsApp handoff clicked.
-   Resource opened/downloaded.
-   Solution detail viewed.
-   Service enquiry started.

Useful measures:

-   Product discovery-to-detail rate.
-   Product detail-to-enquiry rate.
-   Enquiry List usage.
-   Average number of products per enquiry shortlist.
-   Consultation completion rate.
-   WhatsApp handoff rate.
-   Search no-result rate.
-   Mobile vs desktop completion differences.

A WhatsApp handoff click is not proof that the message was sent or that
KAPSSN received it. Reporting must preserve that distinction.

## 18. Privacy and data handling considerations

-   Explain why contact and institution details are requested.
-   Collect only information needed to discuss the requirement.
-   Do not collect sensitive personal information without a clear
    business need.
-   Explain that the final message opens in WhatsApp and is sent only
    when the visitor chooses to send it there.
-   Do not imply that opening WhatsApp automatically submits the enquiry
    to KAPSSN.
-   Define retention and access practices if questionnaire submissions
    are also stored by a backend.
-   Provide an appropriate privacy notice and contact route for privacy
    questions.

## 19. Dependencies and open inputs

The architecture is defined, but final page content and detailed
catalogue behaviour depend on these inputs:

1.  Final product catalogue with approved categories and subcategories.
2.  Product names, brands, models and technical specifications.
3.  Product images and approved brochures/manuals.
4.  Confirmed solution offerings and actual scope.
5.  Confirmed services, coverage, eligibility and terms.
6.  Official WhatsApp number.
7.  Verified phone, email, address and business hours.
8.  Approved legal entity name and spelling.
9.  Approved institution logos, testimonials and case studies.
10. Evidence for metrics and other trust claims.
11. Warranty, installation and AMC terms where applicable.
12. Privacy notice and consent wording.

Where an input is unavailable, the design should omit the unsupported
claim or use an explicitly approved neutral placeholder. It should not
invent data.

## 20. Architecture acceptance criteria

The architecture can be considered ready for design-system definition
when:

-   Products and Solutions are distinct, understandable discovery paths.
-   Every primary navigation item has a defined destination.
-   Product listing, category and detail page responsibilities are
    distinct.
-   A visitor can enquire about one product.
-   A visitor can shortlist multiple products without login.
-   The Enquiry List supports quantity, notes, removal and consolidated
    consultation.
-   The consultation questionnaire has three clear steps.
-   Product, solution and service context is carried into the
    questionnaire.
-   WhatsApp receives a readable prefilled message only after explicit
    visitor action.
-   The website does not present checkout or payment functionality.
-   Mobile visitors can complete the primary journeys.
-   Content claims are traceable to approved evidence.
-   Required content dependencies are documented rather than guessed.

## 21. Relationship to subsequent project documents

This architecture document should be used as the source of truth for:

-   **Design System:** visual language, typography, colour, spacing,
    layout, components, interaction states and responsive rules.
-   **Page Design Specifications:** detailed visual and component-level
    treatment of each page.
-   **Functional Specifications:** validation, state, search, shortlist,
    questionnaire and WhatsApp handoff behaviour.
-   **Content Specification:** approved copy, catalogue data, product
    attributes, proof and resource requirements.
-   **Technical Architecture:** implementation stack, integrations, data
    storage, deployment and security decisions.

The design system should not redefine the locked architecture. Any
change to the four locked decisions must be explicitly reviewed as an
architecture change.

------------------------------------------------------------------------

**End of document**\
**KAPSSN Website Architecture --- Version 1.0**
