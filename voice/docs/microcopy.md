# Microcopy inventory (Voice, Stage 05, Step 1)

*Every string of product text in the wireframe prototype, in one table. This is a transcription of what exists today, not new copy. By the end of the Voice stage this file becomes the source of truth: each rewritten line gets a "was" / "now" pair, and no string ships that is not on this table.*

*Scope of this step: collect all interface text (Step 1), then mark where screens say the same thing in different words, where the same action carries different labels, where AI-cliche or cheerful tone crept in, and which strings are placeholders. Nothing is rewritten here. The rewrite starts at Step 6.*

## How to read this file

- **Language.** The product ships in English (every wireframe is `lang="en"`), so the strings below, the dictionary, and the rewrite are all in English. These are real interface lines, not descriptions of them. Internal rubric and notes are in English too. No em dash anywhere in this file: commas, periods, or a spaced hyphen.
- **Source.** Text was read verbatim from the 99 screen and state files in `wireframes/` (the hub `index.html` is not a product screen and is excluded). The shared app shell (top nav, tab bar, footer, wizard step, role banners) is injected by `wireframes/_nav.js`, so it is captured once in Section A and not repeated under every screen.
- **Which row counts.** When two tables name the same place, the later one is what the screen says (D-55). The rows before it are history, and so are the "was" columns.
- **Type** is one of: heading, subhead, eyebrow, body, button, link, field-label, placeholder, helper, state-message, metric, legal, list-item, nav-pill, status-badge, program-name, program-desc, pulse-read, interpretation, act-label, privacy-strip, privacy-disclosure, question, scale-label, danger-confirm, meta-description.
- **Note** carries: `UGC` (user content or illustrative identity, not rewritten, see Section D), `illustrative` (a stand-in number or record, style is ours but the value is fake), `placeholder-attr` (greyed hint text authored by the product), `pending` (prototype stub awaiting final copy), or a short divergence hint.

---

## Section A. Global shell text (rendered once from `_nav.js`)

*Injected into every matching screen by `BRIO_WF.render()`. Change it here in `_nav.js`, every screen follows. These strings are canon candidates for Step 3.*

| Shell | Zone | Type | Text | Note |
|-------|------|------|------|------|
| all | brand | heading | Brio | wordmark, every shell; on the public pages a link to 0.0 |
| all with links in the bar | skip link | link | Skip to content | seen on focus only; stage 12 |
| operator | app tab | nav-pill | Dashboard | job tab 1 |
| operator | app tab | nav-pill | Programs | job tab 2 |
| operator | app tab | nav-pill | Team | job tab 3 |
| operator | app tab | nav-pill | Owner | job tab 4 |
| operator | app bar | link | Settings | utility |
| operator | app footer | link | Privacy | to security-privacy |
| operator | app footer | link | Help | to help |
| public | top nav | nav-pill | Pricing | |
| public | top nav | nav-pill | Security | |
| public | top nav | nav-pill | Help | |
| public | top nav | link | Log in | |
| public | top nav | button | Start free | primary CTA |
| public | footer trust | privacy-strip | Aggregate only. Brio never shows any individual's answers. | |
| public | footer col | subhead | Product | column title |
| public | footer col | link | Pricing | |
| public | footer col | link | Security and privacy | |
| public | footer col | subhead | Company | column title |
| public | footer col | link | About | |
| public | footer col | link | Contact | |
| public | footer col | subhead | Resources | column title |
| public | footer col | link | Help and FAQ | |
| public | footer col | subhead | Legal | column title |
| public | footer col | link | Privacy Policy | |
| public | footer col | link | Cookie settings | |
| wizard | app bar | eyebrow | Step 1 of 3 | injected per step (also present in body, see cluster 3) |
| auth | app bar | link | Log in | default auth-bar label |
| owner | app bar | eyebrow | Owner view, aggregate only | role banner |
| employee | app bar | eyebrow | Your name is never shown with your answers | role banner |

---

## Section B. Full inventory by cluster

*Taken before the rewrite of stage 05. Brought up to date at stage 12. Since then this file owns every string: where a row and a grey screen differ, the row is current, because `wireframes/` is frozen (D-36).*

### Cluster 0. Global shell and home

#### 0.0 Home

*Three states of one page: guest, returning operator, owner. The "How Brio works" cards and the Programs tag row repeat verbatim across states; listed once under the guest base, variants noted.*

| State (file) | Zone | Type | Text | Note |
|--------------|------|------|------|------|
| index.html (guest) | Head | meta-description | Run real employee wellbeing at a small company with no HR. Brio gives the owner an honest read of how the team is doing and never shows any individual's answers. | |
| index.html | Hero | eyebrow | Employee wellbeing, without surveillance | |
| index.html | Hero | heading | Employee wellbeing for teams with no HR | H1 |
| index.html | Hero | body | Brio is employee wellbeing software for small companies with no HR team. Whoever got handed people work gets a guided way to run real programs, and the owner gets an honest team read. Individual answers are never shown to anyone. | |
| index.html | Hero | button | Start free | |
| index.html | Hero | button | See how privacy works | |
| index.html | How Brio works | heading | How Brio works | |
| index.html | Card 1 | subhead | 1. Pick a program | |
| index.html | Card 1 | body | Brio recommends a first program by your team size. You launch it, you do not build it. | |
| index.html | Card 2 | subhead | 2. The team checks in | |
| index.html | Card 2 | body | A weekly check-in takes under 30 seconds. No account is needed. | |
| index.html | Card 3 | subhead | 3. You read the pulse | |
| index.html | Card 3 | body | A plain-language score, what it means, and one next step. Aggregate only, never who. | |
| index.html | Privacy strip | heading | Your team's privacy is the product | |
| index.html | Privacy strip | body | Aggregate only. Brio never shows any individual's answers, to you or to the owner. A score appears only after the check-in closes, and only if at least 5 people answered. There is no live count. See exactly what the owner can and cannot see. | |
| index.html | Privacy strip | link | See exactly what the owner can and cannot see | |
| index.html | Programs | heading | Programs for every kind of wellbeing | |
| index.html | Programs tags | list-item | Mental health | |
| index.html | Programs tags | list-item | Physical | |
| index.html | Programs tags | list-item | Financial | |
| index.html | Programs tags | list-item | Social | |
| index.html | Pricing teaser | heading | Start free, upgrade when you are ready | |
| index.html | Pricing teaser | body | Free for up to 10 people. Paid plans add the owner dashboard and the full program library. See pricing. | |
| index.html | Pricing teaser | link | See pricing | |
| index.html | FAQ | heading | Questions people ask | |
| index.html | FAQ row 1 | list-item | Can my manager see my answer? | |
| index.html | FAQ row 2 | list-item | Do employees need an account? | |
| index.html | FAQ row 3 | list-item | What does the owner actually see? | |
| index.html | FAQ rows | link | Read | repeated per row |
| index.html | Final CTA | heading | Start in five minutes | |
| index.html | Final CTA | body | No credit card. Free for up to 10 people. | |
| index.html | Final CTA | button | Start free | |
| home-operator.html | Hero | eyebrow | Welcome back, Priya | UGC (injected operator name) |
| home-operator.html | Hero | body | You are logged in. Jump back to your team pulse, or keep reading about how Brio works. Individual answers are never shown to anyone, because the privacy boundary is the product, not a setting you can switch off. | |
| home-operator.html | App bar | button | Dashboard | stage 12: one button in place of Log in and Start free |
| home-owner.html | App bar | button | Owner dashboard | stage 12, the same |
| home-operator.html | Hero | button | Go to your dashboard | |
| home-operator.html | Final CTA | heading | Your dashboard is one tap away. | |
| home-operator.html | Final CTA | body | See your team pulse and what to do next. | |
| home-operator.html | Final CTA | button | Go to your dashboard | |
| home-owner.html | Hero | eyebrow | Welcome back | |
| home-owner.html | Hero | body | You are logged in as an owner. See your team's aggregate read, or keep reading about how Brio works. You see a team-level signal only, never any individual's answers. | |
| home-owner.html | Hero | button | Go to the owner dashboard | |
| home-owner.html | Card 1 | body | Brio recommends a first program by team size. Your operator launches it, no building required. | owner variant |
| home-owner.html | Card 3 | body | One number, a trend, and a plain-language read. Aggregate only, never who. | owner variant |
| home-owner.html | Privacy strip | body | Aggregate only. Brio never shows any individual's answers, to you or to your operator. A score appears only after the check-in closes, and only if at least 5 people answered. See exactly what you can and cannot see. | owner variant |
| home-owner.html | Privacy strip | link | See exactly what you can and cannot see | owner variant of the operator link |
| home-owner.html | Final CTA | heading | See where your team stands | |
| home-owner.html | Final CTA | body | A two-minute read, once a month. | |
| home-owner.html | Final CTA | button | Go to the owner dashboard | |

### Cluster 1. Public marketing and acquisition

#### 1.0 Pricing (pricing.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | See Brio's simple per-seat pricing for employee wellbeing at a small company with no HR. Start free, upgrade for the owner dashboard, and individual answers stay private. | |
| Hero | eyebrow | Pricing | |
| Hero | heading | Simple pricing for team wellbeing | H1 |
| Hero | body | Simple, transparent pricing for employee wellbeing, per seat. Start free for up to 10 people with one program and a weekly check-in. Upgrade for the full program library, trends, and the owner dashboard. No demo and no sales call. | |
| Hero | button | Start free | |
| Hero | helper | No demo, no card. | |
| Compare | heading | Compare plans | |
| Card Free | subhead | Free | plan-name |
| Card Free | metric | $0 | |
| Card Free | metric | / month | |
| Card Free | list-item | ✓ Up to 10 people | |
| Card Free | list-item | ✓ One program, weekly check-in | |
| Card Free | list-item | ✓ Aggregate score for the operator | |
| Card Free | list-item | × No owner dashboard | |
| Card Free | button | Start free | |
| Card Starter | subhead | Starter | plan-name |
| Card Starter | eyebrow | Recommended | |
| Card Starter | metric | $5 | |
| Card Starter | metric | / seat / month | |
| Card Starter | list-item | ✓ Up to 50 people | |
| Card Starter | list-item | ✓ Full program library and trends | |
| Card Starter | list-item | ✓ Owner dashboard, aggregate only | |
| Card Starter | button | Choose Starter | |
| Card Growth | subhead | Growth | plan-name |
| Card Growth | metric | $9 | |
| Card Growth | metric | / seat / month | |
| Card Growth | list-item | ✓ Made for 51 to 200+ people, open to any team size | |
| Card Growth | list-item | ✓ Multi-team aggregation | |
| Card Growth | list-item | ✓ Advanced trend analytics | |
| Card Growth | list-item | ✓ Integrations and priority support | |
| Card Growth | button | Choose Growth | |
| Compare | helper | Pricing is per seat and billed monthly. | stage 12: the price note is off the screen |
| Owner-paid | heading | Why the owner dashboard is paid | |
| Owner-paid | body | Free gives you, the operator, the team aggregate. The owner dashboard, the honest read of the team your owner wants, is what a paid plan adds. You upgrade to give the owner an aggregate-only read, never a per-person one. | |
| Privacy strip | heading | Your team's answers stay private | |
| Privacy strip | body | The subscription pays for the aggregate. Individual answers are never shown or sold, because the privacy boundary is the product, not a setting. See exactly what the owner can and cannot see. | |
| Privacy strip | link | See exactly what the owner can and cannot see | |
| FAQ | heading | Pricing questions | |
| FAQ row 1 | list-item | Is there really a free plan? | |
| FAQ row 2 | list-item | What counts as a seat? | |
| FAQ row 3 | list-item | Can I change or cancel anytime? | |
| FAQ rows | link | Read | repeated per row |
| FAQ | helper | More answers in the Help center. | |
| FAQ | link | Help center | |
| Final CTA | heading | Start free in five minutes | |
| Final CTA | body | No credit card. Free for up to 10 people. | |
| Final CTA | button | Start free | |

#### 1.1 Security and privacy (security-privacy.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | How Brio keeps employee wellbeing private: aggregate-only results, no score until the check-in closes with at least 5 answers, no live count, and never an individual response. See how it works. | |
| Hero | eyebrow | Security and privacy | |
| Hero | heading | Your team's answers stay private | H1 |
| Hero | body | No one, not a manager and not the owner, sees an individual answer. A score appears only after the check-in closes, and only if at least 5 people answered. While a check-in is open, no one sees a live count. | |
| Hero | button | Start free | |
| Hero | button | Read the Privacy Policy | |
| How it works | heading | How the aggregate-only model works | |
| Step 1 | subhead | You answer | |
| Step 1 | body | Your name is never shown with your answer, and the answer joins a team aggregate. | |
| Step 2 | subhead | It aggregates | |
| Step 2 | body | A score appears only after the check-in closes, and only if at least 5 people answered, so no one stands out. | |
| Step 3 | subhead | The owner reads | |
| Step 3 | body | The owner sees a team score and a trend, never an individual. | |
| How it works | helper | If fewer than 5 people answer, no results are shown at all. On a small team, that is the point: no one can be singled out. | |
| Five promises | heading | The five things we promise | |
| Promise 1 | list-item | 1 Aggregate only. No one, not a manager and not the owner, ever sees an individual answer. | |
| Promise 2 | list-item | 2 A minimum of 5. A score appears only after the check-in closes, and only if at least 5 people answered. | |
| Promise 3 | list-item | 3 No live count. While a check-in is open, no one sees a running tally. | |
| Promise 4 | list-item | 4 Subscription as privacy. The subscription pays for the aggregate; individual data is never shown or sold. | |
| Promise 5 | list-item | 5 What the owner sees. A team score, a trend, and participation, listed in full below. | |
| Can/cannot | heading | What the owner can and cannot see | |
| Can/cannot | subhead | Can see | |
| Can list | list-item | + The team wellbeing score and its trend | |
| Can list | list-item | + The share of the team that answered | |
| Can/cannot | subhead | Cannot see | |
| Cannot list | list-item | × Any individual response, name, or who answered | |
| Cannot list | list-item | × Any group smaller than 5 | |
| FAQ | heading | Privacy questions | |
| FAQ row 1 | list-item | Can my manager see my answer? | |
| FAQ row 1 | body | No. Answers are only ever shown as a team aggregate, after the check-in closes, and only if at least 5 people answered. Your manager also sees who was invited, never who answered. | |
| FAQ row 2 | list-item | What if my team is small? | |
| FAQ row 2 | body | If fewer than 5 answer, no results are shown at all, so no one can be singled out. | |
| FAQ row 3 | list-item | Do you sell my data? | |
| FAQ row 3 | body | No. Individual data is never shown or sold; the subscription pays for the aggregate. | |
| FAQ | helper | More answers in the Help center. | |
| FAQ | link | Help center | |
| Final CTA | heading | Start free in five minutes | |
| Final CTA | body | No credit card. The full Privacy Policy is in the legal documents. | |
| Final CTA | link | legal documents | |
| Final CTA | button | Start free | |

#### 1.2 About (about.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | Brio helps small companies with no HR run real employee wellbeing without surveillance. The belief behind aggregate-only, privacy-first wellbeing. | |
| Hero | eyebrow | About Brio | |
| Hero | heading | Wellbeing without surveillance | H1 |
| Hero | body | Brio exists because small companies get handed people work with no HR and no playbook. We build employee wellbeing software a non-expert can run, and it never shows an individual answer to anyone. Wellbeing should never mean watching people. | |
| Hero | button | Start free | |
| Hero | button | Get in touch | |
| Mission | heading | Our mission | |
| Mission | body | Small companies get handed people work with no HR and no training. Someone becomes responsible for wellbeing overnight, an office manager, an ops lead, or the founder. Brio gives that person a guided way to run real wellbeing, and gives the business an honest read of how the team is doing, without ever watching a single individual. The privacy boundary is not a feature we added; it is the belief the whole product is built on. | |
| Believe | heading | What we believe | |
| Believe 1 | subhead | Privacy is the product | |
| Believe 1 | body | The operator and owner never see named individuals. Aggregation is structural, not a setting you can switch off. | |
| Believe 2 | subhead | Make the non-expert competent | |
| Believe 2 | body | Every step says what to do next, confirms it was done right, and shows that it mattered. No HR jargon. | |
| Believe 3 | subhead | Honest signals over flattering ones | |
| Believe 3 | body | The owner gets an honest read of how the team is doing, not a vanity metric. If things trend down, the product says so plainly. | |
| Get in touch | heading | Get in touch | |
| Get in touch | body | Questions about Brio, or about the privacy model? Get in touch, or read how privacy works. | |
| Get in touch | link | Get in touch | |
| Get in touch | link | how privacy works | |
| Final CTA | heading | Start free in five minutes | |
| Final CTA | body | No credit card. Free for up to 10 people. | |
| Final CTA | button | Start free | |

#### 1.3 Contact / Support (contact.html, -error, -sent)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| contact.html | Head | meta-description | Contact Brio support. Check Help for quick answers, or send a message and we will reply to your email, usually within one business day. | |
| contact.html | Hero | eyebrow | Contact and support | |
| contact.html | Hero | heading | Get in touch | H1 |
| contact.html | Hero | body | Have a question about Brio? Many answers are in Help, from setup to privacy to billing, so it is worth a look first. If you still need us, send a message with the form or email support directly, and we will reply to your email, usually within one business day. Messages here are support requests, not wellbeing data; they are handled separately from the private, aggregate-only check-ins. | |
| contact.html | Check Help | heading | Check Help first | |
| contact.html | Check Help | body | Most answers are in Help, and it is faster than waiting on a reply. Browse the Help center. | |
| contact.html | Check Help | link | Browse the Help center | |
| contact.html | Form | heading | Send us a message | |
| contact.html | Form | field-label | Your name | |
| contact.html | Form | placeholder | Jane Doe | placeholder-attr (illustrative name) |
| contact.html | Form | field-label | Email | |
| contact.html | Form | placeholder | you@company.com | placeholder-attr |
| contact.html | Form | field-label | Message | |
| contact.html | Form | placeholder | How can we help? | placeholder-attr |
| contact.html | Form | button | Send message | |
| contact.html | Form | helper | Name, a valid email, and a message are required. | |
| contact.html | Aside 1 | subhead | Email us directly | |
| contact.html | Aside 1 | body | Prefer email? Reach support at support@brio.example. | pending (support@brio.example) |
| contact.html | Aside 2 | subhead | When we reply | |
| contact.html | Aside 2 | body | We reply to your email, usually within about one business day. | |
| contact.html | Aside 3 | subhead | A note on privacy | |
| contact.html | Aside 3 | body | Messages here are support requests, not wellbeing data. They are never mixed with the private, aggregate-only check-ins. | |
| contact.html | Final CTA | heading | Start free in five minutes | |
| contact.html | Final CTA | button | Start free | |
| contact-error.html | Error banner | state-message | Could not send. Try again, or email us directly at support@brio.example. | |
| contact-error.html | Form | button | Try again | divergence: "Try again" vs "Retry" |
| contact-error.html | Form | button | Email us directly | |
| contact-error.html | Form | helper | Your message is kept as you wrote it. | |
| contact-error.html | Form | placeholder | Priya / priya@acme.co / How do I invite my team? | UGC (prefilled example values) |
| contact-sent.html | Head | meta-description | Your message to Brio support has been sent. We will reply to your email, usually within about one business day. | |
| contact-sent.html | Confirm | heading | Message sent | |
| contact-sent.html | Confirm | body | Thanks for reaching out. We will reply to your email, usually within about one business day. | tone: "Thanks for reaching out" |
| contact-sent.html | Confirm | button | Browse Help | |
| contact-sent.html | Confirm | button | Back to home | |
| contact-sent.html | Confirm | helper | Need to add something? Send another message. | |
| contact-sent.html | Confirm | link | Send another message | |

#### 1.4 Help / FAQ (help.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | Answers to common Brio questions: getting set up, how privacy works, and billing. Search the help center or contact support if you are still stuck. | |
| Hero | eyebrow | Help center | |
| Hero | heading | How can we help? | H1 |
| Hero | body | The Brio help center answers the questions operators ask most: how to set up your first program and invite your team, how the aggregate-only privacy model protects individual answers, and how plans and billing work. Search for a topic, or browse the groups below. If you are still stuck, contact support and we will reply to your email, usually within one business day. | |
| Search | field-label | Search help | |
| Search | placeholder | Search help | placeholder-attr |
| Search | button | Search | |
| Setting up | heading | Setting up Brio | |
| Setting up 1 | list-item | How do I get started with Brio? | |
| Setting up 1 | body | Sign up, tell us your company size, and Brio pre-selects a first program for you; setup takes about five minutes. | |
| Setting up 2 | list-item | How do I invite my team? | |
| Setting up 2 | body | From the Team tab, share an invite link or a join code. No account is needed to answer. | |
| Setting up 3 | list-item | How long does a check-in take? | |
| Setting up 3 | body | Under 30 seconds, one to three quick questions. No account is needed. | |
| Setting up, added | list-item | Do employees need an account? | the row on 0.0 leads here |
| Setting up, added | body | No. They open the check-in from the link or with a join code, and no account is needed. | |
| Privacy | heading | Privacy and your data | |
| Privacy 1 | list-item | Can my manager see my answer? | |
| Privacy 1 | body | No. Answers are only ever shown as a team aggregate, after the check-in closes, and only if at least 5 people answered. Your manager also sees who was invited, never who answered. | |
| Privacy, added | list-item | What does the owner actually see? | |
| Privacy, added | body | The team score, its trend, and the share of the team that answered. Never a name and never an answer. | |
| Privacy 2 | list-item | What if my team is small? | |
| Privacy 2 | body | If fewer than 5 answer, no results are shown at all, so no one can be singled out. | |
| Privacy 3 | list-item | Do you sell my data? | |
| Privacy 3 | body | No. Individual data is never shown or sold; the subscription pays for the aggregate. | |
| Privacy | helper | Read the full explainer on how privacy works. | |
| Privacy | link | how privacy works | |
| Billing | heading | Plans and billing | |
| Billing 1 | list-item | Is there a free plan? | |
| Billing 1 | body | Yes. The free plan covers up to 10 people with one active program and a basic weekly check-in. | |
| Billing, added | list-item | What counts as a seat? | |
| Billing, added | body | Each person on your team roster is one seat. | |
| Billing 2 | list-item | What do I get when I upgrade? | |
| Billing 2 | body | Paid plans add the full program library, trends, and the owner dashboard; pricing is per seat. | |
| Billing 3 | list-item | Can I change or cancel anytime? | |
| Billing 3 | body | Yes, from Settings then Plan. To cancel, move to Free, which covers up to 10 people. With a larger team, new check-ins stop until it fits. Moving from Free to a paid plan is charged at once. Other changes take effect from the next billing cycle. | |
| Billing | helper | See the full breakdown on pricing. | |
| Billing | link | pricing | |
| Still | heading | Still need help? | |
| Still | body | Did not find your answer? Contact support and we will reply to your email, usually within one business day. | |
| Still | link | Contact support | |
| Final CTA | heading | Start free in five minutes | |
| Final CTA | button | Start free | |

#### 1.5 Category / segment landing (segment-landing.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | Mental health wellbeing programs for small teams with no HR. Brio runs guided, aggregate-only check-ins, private by design. Start free in five minutes. | |
| Hero | eyebrow | Programs / Mental health | breadcrumb |
| Hero | heading | Mental health programs for small teams | H1 |
| Hero | body | Mental health programs for small teams with no HR: Brio gives you a weekly mental wellbeing check-in, runs it for you, and shows an honest team signal that is aggregate-only, so no one ever sees an individual answer. Start free and run your first program in about five minutes. | |
| Hero | button | Start free | |
| Hero | button | See how privacy works | |
| Included | heading | What is included | |
| Included 1 | list-item | Steady Weeks | program-name |
| Included 1 | helper | Mental health, weekly, one question, under 30 seconds | |
| Included 1 | status-badge | First program | |
| Included 2 | list-item | Guided check-in cadence | |
| Included 2 | helper | Brio schedules and runs the weekly check-in for you | |
| Included 2 | status-badge | Included | |
| Included 3 | list-item | Aggregate team pulse | |
| Included 3 | helper | A plain-language score, after the check-in closes, if at least 5 people answered | |
| Included 3 | status-badge | Included | |
| Included | helper | The full program library across mental, physical, financial, and social wellbeing arrives on paid plans. See pricing. | |
| Included | link | See pricing | |
| Why Brio | heading | Why Brio for mental health programs for small teams | |
| Why 1 | subhead | Private by design | |
| Why 1 | body | Individual answers are never shown to anyone. A score appears only after the check-in closes, and only if at least 5 people answered. | |
| Why 2 | subhead | Guided for a non-expert | |
| Why 2 | body | Brio tells you what to run and when, so you do not need HR training to run real wellbeing. | |
| Why 3 | subhead | Low effort for everyone | |
| Why 3 | body | A weekly check-in takes under 30 seconds, and setup takes under five minutes. | |
| Private strip | heading | Private by design | |
| Private strip | body | The subscription pays for the aggregate. Individual answers are never shown or sold, because the privacy boundary is the product. See exactly what the owner can and cannot see. | |
| Private strip | link | See exactly what the owner can and cannot see | |
| Explore | heading | Explore more | |
| Explore | link | Pricing | |
| Explore | link | Security and privacy | |
| Explore | link | Home | |
| Final CTA | heading | Start free in five minutes | |
| Final CTA | button | Start free | |

#### 1.6 Legal documents (legal.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | meta-description | How Brio handles your data: employee wellbeing answers are aggregate-only, never shown per individual. Read Brio's privacy policy. | |
| Header | eyebrow | Legal | |
| Header | heading | Privacy Policy | H1 |
| Header | legal | Draft, not legal advice | stage 12: one note for the page; the text is not checked by a lawyer |
| TOC | subhead | On this page | |
| TOC | link | What information we collect | |
| TOC | link | How wellbeing answers are handled | |
| TOC | link | How we use information | |
| TOC | link | Your rights | |
| TOC | link | Data retention and security | |
| TOC | link | How to contact us | |
| Collect | heading | What information we collect | |
| Collect | legal | Brio collects what it needs to run the service: the operator's name, email, and login details, the company name and size, the emails of the people the operator invites, the owner's email, and payment details on a paid plan. It also collects the answers people give in check-ins. The questions are about how the week feels. They never ask about medical history, a diagnosis, or genetic information. | draft |
| Answers | heading | How wellbeing answers are handled | |
| Answers | legal | Employee wellbeing answers are aggregate only. A score appears only after the check-in closes, and only if at least 5 people answered. There is no live count while a check-in is open. Individual data is never shown to a manager or the owner, and is never sold. | |
| Use | heading | How we use information | |
| Use | legal | Account details are used to run your account, send check-ins and invites, and bill a paid plan. Check-in answers are used for the team score, its trend, and the share of the team that answered. The subscription pays for Brio. Individual data is never sold. | draft |
| Rights | heading | Your rights | |
| Rights | legal | You can ask to see, correct, or delete the information Brio holds about you, and that includes your own check-in answers. Taking part in a check-in is voluntary. People in the European Union and the United Kingdom also have rights under the GDPR and the UK GDPR. To use any of them, write to Brio support. | draft |
| Retention | heading | Data retention and security | |
| Retention | legal | Brio keeps your information while the account is open. When the operator deletes the account, the company's programs, its history, and the team's answers are erased too. A score is shown only to the operator and the owner, after they log in or in the monthly email to the owner. Brio never shows an individual answer. | draft |
| Contact | heading | How to contact us | |
| Contact | legal | Questions about this policy can be sent to Brio support. See the Contact page for how to reach us. | |
| Contact | link | Contact page | |
| Cookie card | subhead | Cookie settings | |
| Cookie card | body | You can change your cookie choices at any time. | |
| Cookie card | button | Manage cookie settings | |

*Repeated across cluster 1: every page ends with a "Start free in five minutes" / "No credit card. Free for up to 10 people." / "Start free" final CTA. Canon candidate.*

### Cluster 2. Authentication

*Noindex zone. Every auth page carries the same privacy strip "Aggregate only. Brio never shows any individual's answers." Prefilled example emails (priya@acme.co) are UGC.*

#### 2.0 Sign up (signup.html, -error, -loading)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| signup.html | Header | heading | Start free | H1; same words as public CTA |
| signup.html | Header | subhead | Run real wellbeing for your team, even with no HR. No credit card, and no individual answers are ever shown to anyone. | |
| signup.html | Form | field-label | Work email | |
| signup.html | Form | placeholder | you@company.com | placeholder-attr |
| signup.html | Form | field-label | Password | |
| signup.html | Form | placeholder | At least 12 characters | placeholder-attr |
| signup.html | Form | button | Create account | divergence: signup submit vs "Start free" CTA |
| signup.html | Below | link | Email me a link instead | |
| signup.html | Below | legal | By continuing you agree to the Privacy Policy. | Privacy Policy inline link |
| signup.html | Below | body | Already have an account? Log in | Log in inline link |
| signup.html | Below | privacy-strip | Aggregate only. Brio never shows any individual's answers. | |
| signup-error.html | Error | state-message | This email already has an account. | inline field error |
| signup-error.html | Error | state-message | Use at least 12 characters. | inline field error |
| signup-error.html | Form | button | Log in instead | CTA swaps from "Create account" |
| signup-error.html | Form | body | priya@acme.co | UGC (prefilled) |
| signup-loading.html | Form | button | Creating account... | busy state |
| signup-loading.html | Form | body | priya@acme.co | UGC (prefilled, disabled) |

#### 2.1 Log in (login.html, -error, -loading)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| login.html | Header | heading | Log in to Brio | H1 |
| login.html | Header | subhead | Welcome back. Pick up where you left off with your team. | |
| login-deleted.html | Header | subhead | Your account and company data are deleted. | in place of the welcome, after 8.4; the rest as login.html |
| login.html | Form | field-label | Work email | |
| login.html | Form | placeholder | you@company.com | placeholder-attr |
| login.html | Form | field-label | Password | |
| login.html | Form | placeholder | Your password | placeholder-attr |
| login.html | Form | link | Forgot password? | |
| login.html | Form | button | Log in | |
| login.html | Below | link | Email me a link instead | |
| login.html | Below | body | New to Brio? Create an account | Create an account inline link; cf signup "Already have an account? Log in" |
| login-error.html | Error | state-message | Your email or password is incorrect. Check both and try again. | |
| login-error.html | Form | body | priya@acme.co / incorrect-password | UGC (prefilled) |
| login-loading.html | Form | button | Logging in... | busy state;  |
| login-loading.html | Below | state-message | Logging you in and taking you to your dashboard. |  |

#### 2.2 Magic-link sent (magic-link-sent.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | Check your email | H1 |
| Header | subhead | Check priya@acme.co for a link from Brio. Open it to continue. | UGC (email) |
| Body | helper | Open your email app to continue. | |
| Body | helper | The link expires in about 15 minutes. | |
| Body | button | Did not get it? Resend |  |
| Below | link | Use a different email | |
| Below | body | Opened the link already? Continue to your dashboard. | dashboard inline link |

#### 2.3 Invalid or expired link (link-expired.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | This link has expired | H1 |
| Header | subhead | For your security, login links expire after about 15 minutes and can be used only once. | |
| Body | body | Your account is fine and nothing was lost. | reassurance pattern, cf error states |
| Body | button | Request a new link | |
| Below | body | Still stuck? Contact support | Contact support inline link |

#### 2.4 Reset password (reset-password.html, -error, -loading, -success, -request, -request-error, -request-loading, -request-sent)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| reset-password-request.html | Header | heading | Reset your password | H1 |
| reset-password-request.html | Header | subhead | Enter your work email, and Brio sends you a link to set a new password. | |
| reset-password-request.html | Form | field-label | Work email | as on login.html |
| reset-password-request.html | Form | placeholder | you@company.com | placeholder-attr |
| reset-password-request.html | Form | button | Send reset link | |
| reset-password-request.html | Below | body | You can also log in with a link, no password needed. Back to log in | Back to log in inline link; as on reset-password-error.html |
| reset-password-request-error.html | Error | state-message | Check the email for a typo. It should look like you@company.com. | inline field error |
| reset-password-request.html | Sending failed | state-message | The reset link was not sent. Your email is still here. Try again. | not drawn: stands first in the form, the button says Try again; built like contact-error.html |
| reset-password-request-error.html | Form | body | priya@acme,co | UGC (prefilled, the mistyped address) |
| reset-password-request-loading.html | Form | button | Sending reset link... | busy state |
| reset-password-request-loading.html | Form | body | priya@acme.co | UGC (prefilled, disabled) |
| reset-password-request-loading.html | Below | state-message | This finishes on its own, then tells you what to do next. | "what to do next" is the link of the prototype |
| reset-password-request-sent.html | Header | heading | Check your email | H1; as on 2.2 |
| reset-password-request-sent.html | Header | subhead | If priya@acme.co has a Brio account, a link to reset your password is on its way. | UGC (email); the same for every address, so the screen never says who has an account (D-42); "reset your password" is a link of the prototype, it stands for the link in the email |
| reset-password-request-sent.html | Body | helper | The link expires in about 15 minutes. | as on 2.2 |
| reset-password-request-sent.html | Body | helper | Not in your inbox? Look in spam, or try the email you use for Brio. | true for every address, D-42 |
| reset-password-request-sent.html | Body | button | Did not get it? Resend | as on 2.2 |
| reset-password-request-sent.html | Below | link | Use a different email | as on 2.2; back to the request form |
| reset-password.html | Header | heading | Set a new password | H1 |
| reset-password.html | Header | subhead | Choose a new password for priya@acme.co. | UGC (email); the same on -loading |
| reset-password.html | Form | field-label | New password | |
| reset-password.html | Form | button | Show | reveal toggle |
| reset-password.html | Form | placeholder | At least 12 characters | placeholder-attr |
| reset-password.html | Form | field-label | Confirm password | |
| reset-password.html | Form | placeholder | Re-enter your new password | placeholder-attr |
| reset-password.html | Requirements | helper | At least 12 characters | |
| reset-password.html | Requirements | helper | Not a commonly breached password | |
| reset-password.html | Requirements | helper | Both entries match | |
| reset-password.html | Form | button | Set new password | |
| reset-password.html | Below | helper | Setting a new password logs you out on all other devices. | |
| reset-password-error.html | Header | heading | This reset link is no longer valid | H1 |
| reset-password-error.html | Header | subhead | For your security, password-reset links expire after about 15 minutes and can be used only once. | near-dup of 2.3 subhead |
| reset-password-error.html | Body | body | If you asked more than once, open the newest email. Your account is fine and nothing was lost. | the second half as on 2.3 |
| reset-password-error.html | Body | button | Request a new link | |
| reset-password-error.html | Below | body | You can also log in with a link, no password needed. Back to log in | Back to log in inline link |
| reset-password-loading.html | Form | button | Setting new password... | busy state |
| reset-password-loading.html | Below | state-message | This finishes on its own, then confirms your new password is set. | |
| reset-password-loading.html | Form | body | correcthorsebatterystaple | illustrative (disabled value) |
| reset-password-success.html | Header | heading | Password updated | H1 |
| reset-password-success.html | Header | subhead | Your new password is set. For your security, you have been logged out on all other devices. | |
| reset-password-success.html | Body | button | Log in | |
| reset-password-success.html | Below | helper | Use your new password to log back in. | |

### Cluster 3. Onboarding wizard

*The "Step X of 3" eyebrow appears both in the body and injected into the app bar by `_nav.js`. Typed company name (Acme Co.) and invited emails are UGC.*

#### 3.0 Company setup (onboarding-company.html, -error, -loading)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| onboarding-company.html | Header | eyebrow | Step 1 of 3 | |
| onboarding-company.html | Header | heading | Set up your company | H1 |
| onboarding-company.html | Header | body | This takes about a minute. Your company size lets Brio recommend the right first program, so you do not have to decide alone. | |
| onboarding-company.html | Form | field-label | Company name | |
| onboarding-company.html | Form | placeholder | Acme Co. | placeholder-attr |
| onboarding-company.html | Form | field-label | Company size | |
| onboarding-company.html | Form | field-label | 10 to 24 people | radio; also Under 10 / 25 to 49 / 50 to 99 / 100 to 200 people |
| onboarding-company.html | Form | button | Save and continue | |
| onboarding-company-error.html | Header | body | This takes about a minute. Your company size lets Brio recommend the right first program. | divergence: shorter lead than base |
| onboarding-company-error.html | Error | state-message | Could not save. Your details are kept. Try again. | |
| onboarding-company-error.html | Form | button | Try again | divergence: "Try again" vs "Retry" |
| onboarding-company-error.html | Form | body | Acme Co. | UGC (typed) |
| onboarding-company-loading.html | Form | button | Saving... | busy state |
| onboarding-company-loading.html | Form | body | Acme Co. | UGC (typed, disabled) |

#### 3.1 First program confirm (onboarding-program.html, -loading, -error)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| onboarding-program.html | Header | eyebrow | Back / Step 2 of 3 | |
| onboarding-program.html | Header | heading | Your recommended program | H1 |
| onboarding-program.html | Header | body | Based on a team of 10 to 24, Brio suggests starting here. Confirm it, or browse other programs. | |
| onboarding-program.html | Card | status-badge | Recommended for your size | |
| onboarding-program.html | Card | program-name | Mental health | category |
| onboarding-program.html | Card | program-name | Steady Weeks | |
| onboarding-program.html | Card | program-desc | Weekly check-in, 1 question, runs continuously | |
| onboarding-program.html | Card | program-desc | A gentle weekly pulse on how the team is really doing. You get a plain-language read; no individual answers are ever shown to anyone. | |
| onboarding-program.html | Card | helper | What it runs: one short check-in each week. You see an aggregate read, employees answer in under 30 seconds. | |
| onboarding-program.html | Actions | button | Confirm and continue | |
| onboarding-program.html | Actions | button | Browse programs | |
| onboarding-program-loading.html | Header | heading | Your recommended program | |
| onboarding-program-loading.html | Header | body | Picking a starting program for a team of 10 to 24. | |
| onboarding-program-error.html | Header | heading | Pick your first program | |
| onboarding-program-error.html | State | state-message | Could not pick one automatically | |
| onboarding-program-error.html | State | body | Pick your first program. Brio still marks the ones that fit a team of 10 to 24. | |
| onboarding-program-error.html | State | button | Browse programs | |

#### 3.2 Invite team (onboarding-invite.html, -loading)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| onboarding-invite.html | Header | eyebrow | Back / Step 3 of 3 | |
| onboarding-invite.html | Header | heading | Invite your team | H1 |
| onboarding-invite.html | Header | body | Share the link or code, or send email invites. You can always invite more later. | |
| onboarding-invite.html | Join link | field-label | Join link | |
| onboarding-invite.html | Join link | body | brio.app/join/steady-otter | illustrative (generated link) |
| onboarding-invite.html | Join link | button | Copy | |
| onboarding-invite.html | Join code | helper | Or share the join code: STEADY-OTTER | illustrative |
| onboarding-invite.html | Email | field-label | Invite by email | |
| onboarding-invite.html | Email | placeholder | name@company.com | placeholder-attr |
| onboarding-invite.html | Email | button | Send invites | divergence: "Send invites" vs roster "Send" |
| onboarding-invite.html | Email | helper | The roster is who you invited. It is never linked to who answered what. | reused on roster |
| onboarding-invite.html, -loading | Limit of Free | helper | Free covers up to 10 people. With a larger team, new check-ins stop until it fits or you move to a paid plan. | D-41 |
| onboarding-invite.html | Footer | button | Finish and go to your dashboard | |
| onboarding-invite.html | Footer | link | Invite later | cf home "invite the team" |
| onboarding-invite-loading.html | Email | button | Sending... | busy state |
| onboarding-invite-loading.html | Email | helper | Sending your invites. This finishes on its own; you can go to your dashboard now. | |
| onboarding-invite-loading.html | Email | body | yemi@acme.co, sam@acme.co | UGC (typed invites, disabled) |

#### 3.3 Invite-send error (invite-send-error.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Step 3 of 3 | |
| Header | heading | Some invites did not send | H1 |
| Header | body | Two of three email invites failed, usually a mistyped address. Your join link and code still work, so this never blocks you. | |
| Fields | field-label | Email 1 / Email 2 | stage 12: the address is corrected in place |
| Rows | body | dev@company,com / ana@compnay.com | UGC (failed typed invites) |
| Rows | helper | Looks mistyped | per-row status |
| Rows | helper | Could not deliver | per-row status |
| Actions | button | Try again on the failed ones | |
| Actions | button | Skip for now | |
| Fallback | helper | These always work, no email needed: | |
| Fallback | body | brio.app/join/steady-otter | illustrative |
| Fallback | button | Copy | |
| Fallback | helper | Join code: STEADY-OTTER | illustrative; cf "Or share the join code: STEADY-OTTER" |

### Cluster 4. Dashboard and pulse

*The etalon. The eyebrow "Welcome back, Priya" (UGC name) and the privacy strip "Aggregate only. You never see who answered." repeat across all 7 dashboard states; listed once, variants noted. Numbers (Steady, 72%, 7.4) are illustrative.*

#### 4.0 Dashboard (dashboard.html + 6 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| dashboard.html | Header | eyebrow | Welcome back, Priya | UGC (injected name); on all states |
| dashboard.html | Header | heading | Your team pulse | H1; on all states |
| dashboard.html | Pulse | pulse-read | Steady | illustrative |
| dashboard.html | Pulse | interpretation | The team is holding steady this week, in line with last. | |
| dashboard.html | Pulse | act-label | Suggested next step | |
| dashboard.html | Pulse | button | Share this with your owner | cf 4.1 "Share with your owner", 7.0 "Invite your owner" |
| dashboard.html | Pulse | button | View full pulse | |
| dashboard.html | Pulse | button | Programs | divergence: bare "Programs" vs "Browse programs" / "See your programs" |
| dashboard.html | Trend | heading | This week | |
| dashboard.html | Trend | metric | 72% of the team answered | illustrative |
| dashboard.html | Trend | helper | Holding steady over the last five cycles. Aggregate only, never who. | |
| dashboard.html | Privacy | privacy-strip | Aggregate only. You never see who answered. | on all states |
| dashboard.html | Privacy | link | What your owner can and cannot see | on all states; to 8.2 |
| dashboard-empty.html | State | state-message | No score for this cycle | stage 12: shown only after the cycle has closed |
| dashboard-empty.html | State | state-message | This cycle closed with fewer than 5 answers, so there is no score. That way no single answer can be singled out. | |
| dashboard-empty.html | State | button | Edit check-in | stage 12, was Nudge the team |
| dashboard-empty.html | State | link | Invite the team | quiet, to 6.0 |
| dashboard-open.html | State | state-message | This cycle is open | |
| dashboard-open.html | State | state-message | It closes at the end of Friday, and the score appears after that. There is no live count, for anyone, so no one can work out who answered or when. | the send day is always Monday |
| dashboard-open.html | State | button | See your programs | divergence: vs "Programs" / "Browse programs" |
| dashboard-error.html | State | state-message | Could not load your pulse | |
| dashboard-error.html | State | state-message | Something went wrong on our side. Your team data is safe. Try again, or head to your programs in the meantime. | reassurance pattern |
| dashboard-error.html | State | button | Retry | divergence: "Retry" vs "Try again" |
| dashboard-error.html | State | button | Go to Programs | divergence: "Go to Programs" vs "See your programs" |
| dashboard-noprogram.html | State | state-message | No active program yet | dup of program-library-empty message |
| dashboard-noprogram.html | State | state-message | Pick a wellbeing program to start your first check-in. Brio recommends one for your team size, so you do not have to decide alone. | |
| dashboard-noprogram.html | State | button | Browse programs | |
| dashboard-alert.html | Banner | status-badge | Alert | banner tag |
| dashboard-alert.html | Banner | state-message | Wellbeing dipped this week. | |
| dashboard-alert.html | Banner | button | See what changed | |
| dashboard-alert.html | Pulse | pulse-read | Dipping | illustrative |
| dashboard-alert.html | Trend | helper | Participation held steady; the score is what dipped. Aggregate only, never who. | |

#### 4.1 Team pulse detail (team-pulse.html + 5 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| team-pulse.html | Header | eyebrow | Dashboard | breadcrumb |
| team-pulse.html | Header | heading | Team pulse | H1 |
| team-pulse.html | Pulse | pulse-read | Steady | illustrative |
| team-pulse.html | Pulse | metric | 7.4 out of 10, up 0.1 on last week | illustrative |
| team-pulse.html | Pulse | interpretation | The team is holding steady this week, in line with last. Nothing needs your attention right now. | |
| team-pulse.html | Pulse | act-label | Suggested next step | |
| team-pulse.html | Pulse | button | Share with your owner | divergence vs dashboard "Share this with your owner" |
| team-pulse.html | Pulse | button | Edit check-in | |
| team-pulse.html | Trend | heading | Trend | |
| team-pulse.html | Trend | helper | Last eight cycles. Aggregate only, never who. | |
| team-pulse.html | Participation | heading | Participation | |
| team-pulse.html | Participation | metric | 72% of the team answered | illustrative |
| team-pulse.html | Participation | helper | Above the minimum of 5, so a score can be shown. You never see who answered. | |
| team-pulse-empty.html | State | state-message | No score for this cycle | stage 12: shown only after the cycle has closed |
| team-pulse-empty.html | State | state-message | This cycle closed with fewer than 5 answers, so there is no score. That way no single answer can be singled out. | |
| team-pulse-empty.html | State | button | Edit check-in | stage 12, was Nudge the team |
| team-pulse-empty.html | State | link | Invite the team | quiet, to 6.0 |
| team-pulse-empty.html | Trend | helper | Past cycles that met the minimum still show. This one has no score. | |
| team-pulse-open.html | State | state-message | This cycle is open | |
| team-pulse-open.html | State | state-message | It closes at the end of Friday, and the current score appears after that. There is no live count, for anyone, so no one can work out who answered or when. | near-dup of dashboard-open |
| team-pulse-open.html | State | button | Edit check-in | |
| team-pulse-open.html | Trend | helper | Closed cycles still show. The open one appears once it closes. | |
| team-pulse-error.html | State | state-message | Could not load the pulse | cf dashboard "Could not load your pulse" |
| team-pulse-error.html | State | state-message | Something went wrong on our side. Your team data is safe. Try again, or go back to your dashboard. | |
| team-pulse-error.html | State | button | Try again | |
| team-pulse-error.html | State | button | Back to dashboard | divergence: "Back to dashboard" vs "Go to..." |
| team-pulse-nodata.html | State | state-message | No pulse yet | |
| team-pulse-nodata.html | State | state-message | Once a program is running and your team has been invited, the first check-in fills this in. Start with a program, then invite the team. | |
| team-pulse-nodata.html | State | button | Pick a program | divergence: "Pick a program" vs "Browse programs" |
| team-pulse-nodata.html | State | button | Invite the team | divergence: "Invite the team" vs "Nudge the team" |

#### 4.2 Threshold alert detail (threshold-alert.html + 3 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| threshold-alert.html | Header | eyebrow | Dashboard / Alert | breadcrumb |
| threshold-alert.html | Header | heading | What changed | H1 |
| threshold-alert.html | Banner | status-badge | Alert | |
| threshold-alert.html | What dropped | heading | What dropped | |
| threshold-alert.html | What dropped | metric | Steady to Dipping over the last two cycles | illustrative |
| threshold-alert.html | What dropped | helper | Aggregate only, never who. A team-level move, not a read on any one person. | |
| threshold-alert.html | What means | heading | What this means | |
| threshold-alert.html | What means | interpretation | The team is dipping as a group this fortnight. This is a prompt to check in with everyone, not a read on any individual, and it is not a diagnosis of anyone. Acting early is the point: a short, warm message to the whole team usually helps. | |
| threshold-alert.html | Do next | heading | Do this next | |
| threshold-alert.html | Do next | field-label | A message you can send to the whole team | stage 12 |
| threshold-alert.html | Do next | body | Hi everyone. The last two weeks look heavier than usual for the team. I am checking in with all of us, not with anyone in particular. If something would make your week easier, tell me. You do not have to explain why. | stage 12, ready to send |
| threshold-alert.html | Do next | button | Copy message | stage 12, the main action |
| threshold-alert.html | Do next | button | See the program that feeds this | |
| threshold-alert.html | Do next | button | View full pulse | |
| threshold-alert.html | Do next | helper | This alert comes from Steady Weeks, your weekly Mental health check-in. | program-name |
| threshold-alert.html | Privacy | privacy-strip | This alert never names or points at an individual. It reports a team-level move only. | |
| threshold-alert.html | Privacy | link | What your owner can and cannot see | |
| threshold-alert-error.html | State | state-message | Could not load this alert | |
| threshold-alert-error.html | State | state-message | Something went wrong on our side, or this alert no longer exists. Your team data is safe. Try again, or go back to your dashboard. | |
| threshold-alert-error.html | State | button | Try again | |
| threshold-alert-error.html | State | button | Back to dashboard | |
| threshold-alert-recovered.html | Banner | status-badge | Recovered | |
| threshold-alert-recovered.html | Banner | state-message | This dip has since recovered. The record is kept, not hidden. | |
| threshold-alert-recovered.html | Card | heading | This has since recovered | |
| threshold-alert-recovered.html | Card | interpretation | The team pulse that set off this alert has come back up. Nothing needs action now. Brio keeps the alert on record so you can see what happened and when, rather than hiding it. | |
| threshold-alert-recovered.html | Card | button | View full pulse | |
| threshold-alert-recovered.html | Card | button | Back to dashboard | |

### Cluster 5. Programs

*Program names and category labels (Steady Weeks, Move More, Money Calm, Team Ties; Mental health, Physical, Financial, Social) are curated-library content authored by the product, not UGC. Privacy strip "You see aggregate only, never who answered." repeats on program-detail states.*

#### 5.0 Program library (program-library.html + 3 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| program-library.html | Header | eyebrow | Programs | |
| program-library.html | Header | heading | Programs | H1 |
| program-library.html | Header | subhead | Pick a program. Brio runs it and reads the team pulse for you. | |
| program-library.html | Recommended | status-badge | Recommended for your size | |
| program-library.html | Recommended | status-badge | Active | |
| program-library.html | Recommended | eyebrow | Mental health | category |
| program-library.html | Recommended | program-name | Steady Weeks | |
| program-library.html | Recommended | program-desc | Weekly check-in, 1 question, runs continuously | |
| program-library.html | Recommended | program-desc | A gentle weekly pulse on how the team is really doing. You get a plain-language read; no individual answers are ever shown to anyone. | |
| program-library.html | Recommended | button | Manage | divergence: "Manage" here vs "Select" on library cards |
| program-library.html | Filters | nav-pill | All | also Mental health / Physical / Financial / Social |
| program-library.html | Grid | eyebrow | Physical | category |
| program-library.html | Grid | program-name | Move More | |
| program-library.html | Grid | program-desc | Weekly check-in, 1 question | |
| program-library.html | Grid | program-desc | Small movement goals the team shares in aggregate. Encouragement, never a leaderboard. | |
| program-library.html | Grid | eyebrow | Financial | category |
| program-library.html | Grid | program-name | Money Calm | |
| program-library.html | Grid | program-desc | A low-pressure read on how settled the team feels about money stress this week. | |
| program-library.html | Grid | eyebrow | Social | category |
| program-library.html | Grid | program-name | Team Ties | |
| program-library.html | Grid | program-desc | A sense of how connected people feel to the team, reported as a share, never as who. | |
| program-library.html | Grid | button | Select | on each library card |
| program-library.html | Recommended | helper | One program runs at a time. To start another one, end Steady Weeks first. | in the card of the running program |
| program-library-empty.html | State | state-message | No active program yet | dup of dashboard-noprogram |
| program-library-empty.html | State | state-message | Start with the one we recommend for your size. You can always browse the four categories and switch later. | |
| program-library-error.html | State | state-message | Could not load programs | |
| program-library-error.html | State | state-message | Something went wrong on our side. Your programs are safe. Try again, or go back to your dashboard. | |
| program-library-error.html | State | button | Retry | |
| program-library-error.html | State | button | Back to dashboard | |

#### 5.1 Program detail / manage (program-detail.html + 6 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| program-detail.html | Header | eyebrow | Programs / Steady Weeks | breadcrumb |
| program-detail.html | Header | status-badge | Active | |
| program-detail.html | Header | eyebrow | Mental health | category |
| program-detail.html | Header | heading | Steady Weeks | H1 |
| program-detail.html | Header | program-desc | Weekly check-in, 1 question, runs continuously | |
| program-detail.html | Status | subhead | Status | |
| program-detail.html | Status | metric | Active | |
| program-detail.html | Status | helper | next check-in goes out Monday | the send day is always Monday |
| program-detail-saved.html | Status | state-message | Saved. Applies from the next cycle. | after Save on 5.2; the rest as program-detail.html |
| program-detail.html | Status | button | Edit check-in | divergence: "Edit check-in" vs "Adjust check-in" (4.1) |
| program-detail.html | Status | button | End program | |
| program-detail.html | What runs | subhead | What it runs | |
| program-detail.html | What runs | body | One short check-in each week, in the Mental health category. The team answers in under 30 seconds. You read an aggregate pulse; no individual answers are ever shown to anyone. | |
| program-detail.html | Questions | subhead | Check-in questions | |
| program-detail.html | Questions | body | How has work felt this week? | question; the same words as 10.2 |
| program-detail.html | Questions | status-badge | Word scale | answer type |
| program-detail.html | Questions | helper | This program carries 1 question. Edit check-in to change the questions or type. | |
| program-detail.html | Status | helper | Ending a program stops future check-ins. Past aggregate results stay available. | |
| program-detail.html | Privacy | privacy-strip | You see aggregate only, never who answered. | |
| program-detail.html | Privacy | link | What your owner can and cannot see | |
| program-detail-draft.html | Header | status-badge | Draft | |
| program-detail-draft.html | Header | program-desc | Weekly check-in, 1 question, not started | |
| program-detail-draft.html | Status | metric | Draft | |
| program-detail-draft.html | Status | helper | finish the check-in to activate | |
| program-detail-draft.html | Status | button | Finish setup | |
| program-detail-draft.html | Questions | body | Not set up yet. Choose 1 to 3 questions and how the team answers. | |
| program-detail-draft.html | Status | helper | A draft never sends anything to the team until you activate it. | |
| program-detail-draft-move.html, -money, -ties | Status | helper | One program runs at a time. If Steady Weeks is running, end it before you start Move More. | the name of the program changes; the rest as program-detail-draft.html |
| program-detail-draft-move.html, -money, -ties | What runs | body | Small movement goals the team shares in aggregate. Encouragement, never a leaderboard. One short check-in each week, in the Physical category. The team answers in under 30 seconds. You read an aggregate pulse; no individual answers are ever shown to anyone. | the first sentences are the card of the program on 5.0 |
| program-detail-end.html | Dialog | heading | End this program? | danger-confirm; cf toast "End this program?" |
| program-detail-end.html | Dialog | body | Ending Steady Weeks stops all future check-ins. A check-in that is already open still runs to its close, and gives a score if at least 5 people answered. Past aggregate results stay available on the team pulse. This does not change anyone's privacy; no individual answers are ever revealed. | |
| program-detail-end.html | Dialog | button | Keep running | |
| program-detail-end.html | Dialog | button | End program | |
| program-detail-ended.html | Header | status-badge | Ended | |
| program-detail-ended.html | Header | program-desc | Weekly check-in, 1 question | |
| program-detail-ended.html | Status | metric | Ended | |
| program-detail-ended.html | Status | helper | no new check-ins go out | |
| program-detail-ended.html | Status | helper | A check-in that is already open still runs to its close, and gives a score if at least 5 people answered. | the sentence of the End dialog |
| program-detail-ended.html | Status | button | View results | |
| program-detail-ended.html | Status | button | Reactivate | |
| program-detail-ended.html | What ran | subhead | What it ran | past tense variant |
| program-detail-ended.html | What ran | body | A weekly check-in in the Mental health category. Its aggregate results stay available on the team pulse. No individual answers were ever shown to anyone. | |
| program-detail-ended.html | Questions | helper | Reactivate to run this check-in again. | |
| program-detail-error.html | State | heading | Could not load this program | H1 |
| program-detail-error.html | State | state-message | Something went wrong on our side. Your program is safe. Try again, or go back to the library. | |
| program-detail-error.html | State | button | Try again | |
| program-detail-error.html | State | button | Browse programs | |
| program-detail-loading.html | Header | heading | Program | H1 (skeleton) |
| program-detail-notfound.html | State | heading | Program not found | H1 |
| program-detail-notfound.html | State | state-message | This program may have ended or the link may be out of date. Head back to the library to pick one. | |
| program-detail-notfound.html | State | button | Browse programs | |
| program-detail-notfound.html | State | button | Back to dashboard | |

#### 5.2 Check-in setup (check-in-setup.html + 2 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| check-in-setup.html | Header | eyebrow | Programs / Steady Weeks / Check-in | breadcrumb |
| check-in-setup.html | Header | heading | Set up the check-in | H1 |
| check-in-setup.html | Header | subhead | For Steady Weeks. Pick 1 to 3 questions the team answers each week, in under 30 seconds. | |
| check-in-setup.html | Questions | field-label | Questions, pick 1 to 3 | legend |
| check-in-setup.html | Questions | helper | 1 of 3 selected | |
| check-in-setup.html | Questions | field-label | How has work felt this week? | q1; matches program-detail question |
| check-in-setup.html | Questions | field-label | How manageable was your workload? | q2 |
| check-in-setup.html | Questions | field-label | Did you feel supported this week? | q3 |
| check-in-setup.html | Questions | field-label | How connected did you feel to the team? | q4 |
| check-in-setup.html | Questions | list-item | Word scale / Slider | answer-type options per question |
| check-in-setup.html | Questions | helper | You can pick up to 3. A fourth is blocked to keep the check-in under 30 seconds. | |
| check-in-setup.html | Cadence | field-label | Cadence | legend |
| check-in-setup.html | Cadence | field-label | Weekly | radio |
| check-in-setup.html | Cadence | helper | Weekly in the current plan. Heavier cadences come later. | |
| check-in-setup.html | Cadence | body | The check-in goes out every Monday and closes at the end of Friday. | the day is not chosen in this version |
| check-in-setup.html | Privacy aside | subhead | How privacy stays protected | |
| check-in-setup.html | Privacy aside | status-badge | Always on | x2 |
| check-in-setup.html | Privacy aside | body | A score appears only after the check-in closes, and only if at least 5 people answered. | |
| check-in-setup.html | Privacy aside | body | While a cycle is open, no one, not you and not the team, sees a running count of who has answered. | |
| check-in-setup.html | Privacy aside | helper | These are built in, not settings. Privacy is not a switch you can turn off. | |
| check-in-setup.html | Preview aside | subhead | What the team sees | |
| check-in-setup.html | Preview aside | body | Your name is never shown with your answers. 1 question, under 30 seconds, with the privacy note before the first question. | |
| check-in-setup.html | Preview aside | link | Preview the employee check-in | |
| check-in-setup.html | Save bar | button | Save | program already active |
| check-in-setup.html | Save bar | button | Save and activate | opened from a draft or an ended program |
| check-in-setup.html | Save bar | button | Back to program | |
| check-in-setup.html | Save bar | helper | Your changes apply from the next cycle, not the open one. | program already active |
| check-in-setup.html | Save bar | helper | This starts the program. The first check-in goes out now, or on Monday if you start on a Friday or at the weekend. | opened from a draft or an ended program |
| check-in-setup-error.html | Error | state-message | Could not save. Your setup is kept. Try again. | cf company "Could not save. Your details are kept, please try again." |
| check-in-setup-error.html | Save bar | button | Try again | divergence: "Try again" vs "Retry" |
| check-in-setup-error.html | Save bar | helper | Your questions and cadence are kept as you left them. | |
| check-in-setup-loading.html | Save bar | button | Saving... | busy state |
| check-in-setup-loading.html | Save bar | helper | Applying your check-in. This takes a moment. | |

### Cluster 6. Team

*Member rows (Yemi O. / Sam K. / Ana R. / Dev P. and their emails) are UGC. Join link, code, and participation numbers are illustrative. The invite panel repeats across states; listed under the base, variants noted.*

#### 6.0 Team roster (team-roster.html + 6 states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| team-roster.html | Header | eyebrow | Team | |
| team-roster.html | Header | heading | Your team | H1 |
| team-roster.html | Invite | subhead | Invite your team | |
| team-roster.html | Invite | field-label | Join link | |
| team-roster.html | Invite | body | brio.app/join/steady-otter | illustrative |
| team-roster.html | Invite | button | Copy | |
| team-roster.html | Invite | button | Copied | added at stage 11: the same button for two seconds after the press, on every screen with a copy field |
| team-roster.html | Invite | helper | Or share the join code: STEADY-OTTER | illustrative |
| team-roster.html | Invite | field-label | Invite by email | |
| team-roster.html | Invite | placeholder | name@company.com | placeholder-attr |
| team-roster.html | Invite | button | Send invites | |
| team-roster.html | Invite | helper | The roster is who you invited. It is never linked to who answered what. | reused from onboarding |
| team-roster.html | Participation | subhead | Participation | |
| team-roster.html | Participation | metric | 72% | illustrative |
| team-roster.html | Participation | helper | of 18 answered last cycle | illustrative |
| team-roster.html | Participation | helper | A share, never who. You never see individual answers. | cf "A share of the team, never who." |
| team-roster.html | Members | subhead | Members | |
| team-roster.html | Members | list-item | Yemi O. yemi@acme.co | UGC (also Sam K., Ana R., Dev P.) |
| team-roster.html | Members | status-badge | Active | |
| team-roster.html | Members | status-badge | Invited | on Dev P. row |
| team-roster.html | Members | link | Manage | on Active rows |
| team-roster.html | Members | link | Manage | on Invited rows too; said to a screen reader as "Manage invite" with the name; Resend invite is in the dialog |
| team-roster.html | Members | list-item | 14 more team members | illustrative truncation |
| team-roster.html | Members | helper | identity used for the invite only | |
| team-roster-empty.html | Invite | subhead | Invite your team to get started | divergence: vs "Invite your team" |
| team-roster-empty.html | Invite | body | No one has joined yet. Share the join link or code, or send email invites. Your team pulse appears after a cycle closes with at least 5 answers. | |
| team-roster-pending.html | Participation | metric | Waiting | |
| team-roster-pending.html | Participation | helper | for the first answers | |
| team-roster-pending.html | Participation | helper | Invites are out. A score appears after the cycle closes, if at least 5 people have answered. | |
| team-roster-pending.html | Members | status-badge | Invited | all rows Invited |
| team-roster-open.html | Participation | metric | Cycle open | |
| team-roster-open.html | Participation | helper | The participation share appears after the cycle closes. There is no live count, for anyone. | |
| team-roster-loading.html | Header | heading | Your team | H1 (skeleton) |
| team-roster-error.html | State | state-message | Could not load your team | |
| team-roster-error.html | State | state-message | Something went wrong on our side. Your roster is safe. Try again, or go back to your dashboard. | |
| team-roster-error.html | State | button | Try again | |
| team-roster-error.html | State | button | Back to dashboard | |
| team-roster-manage.html | Dialog | heading | Manage invite | |
| team-roster-manage.html | Dialog | body | Dev P. - dev@acme.co - Invited | UGC |
| team-roster-manage.html | Dialog | button | Resend | |
| team-roster-manage.html | Dialog | button | Copy join link | |
| team-roster.html | Invite | button | Regenerate code | |
| team-roster-code.html | Dialog | heading | Regenerate the join code? | |
| team-roster-code.html | Dialog | body | The code STEADY-OTTER and its join link stop working now. Share the new ones with people who have not joined yet. Everyone on your team stays on it, and invites sent by email keep working. | illustrative code |
| team-roster-code.html | Dialog | button | Regenerate code / Keep this code | |
| team-roster.html | Invite | state-message | The new code and join link are ready. The old ones no longer work. | after the dialog |
| team-roster-manage.html | Dialog | button | Revoke invite | |
| team-roster-manage.html | Dialog | link | Close | |

### Cluster 7. Owner share and upgrade

*Owner email (marcus@acme.co) is UGC. Prices ($5, $9, $90) and seat counts are illustrative and carry hypothesis hedges. Upgrade and payment-failed dialogs sit over a dimmed backdrop that repeats the invite-owner form; backdrop copy not re-listed.*

#### 7.0 Share with owner (share-owner.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Owner | |
| Header | heading | Give your owner the team read | H1 |
| Header | subhead | Your team's pulse is holding steady, a good moment to share this with your owner. | stage 12: matches the read |
| Owner-view | subhead | What your owner will see | |
| Owner-view | body | Steady | pulse-read |
| Owner-view | metric | 7.4 out of 10, holding steady | illustrative |
| Owner-view | body | Team wellbeing is steady this week. Your owner sees this read, the trend, and how much of the team answered. | |
| Owner-view | metric | 72% of the team answered | illustrative |
| Owner-view | helper | This is the owner's view. Aggregate only, never who. | |
| Owner sees | subhead | Your owner sees | |
| Owner sees | body | The team wellbeing score | |
| Owner sees | body | The trend | |
| Owner sees | body | Participation as a share of the team | |
| Owner never sees | subhead | Your owner never sees | |
| Owner never sees | body | Any individual's responses | |
| Owner never sees | body | Names, or who answered | |
| Owner never sees | body | Any drill-down into a person | |
| Invite | heading | Invite your owner | |
| Invite | subhead | The owner dashboard is a paid feature. You turn it on when you invite your owner. | |
| Invite | privacy-strip | Your owner sees a team-level signal only, never any individual's answers. | |
| Invite | button | Invite your owner | |
| Invite | button | Back to dashboard | |

#### 7.1 Invite owner + upgrade (invite-owner.html, -sent)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| invite-owner.html | Header | heading | Invite your owner | H1 |
| invite-owner.html | Header | subhead | Enter your owner's email. The owner dashboard is a paid feature, so on the Free plan you will turn it on before the invite sends. | |
| invite-owner.html | Form | field-label | Owner email | |
| invite-owner.html | Form | placeholder | marcus@acme.co | placeholder-attr |
| invite-owner.html | Form | state-message | Enter a valid email so the invite reaches your owner. | validation |
| invite-owner.html | Form | field-label | Owner name (optional) | |
| invite-owner.html | Form | placeholder | Marcus | placeholder-attr |
| invite-owner.html | Form | privacy-strip | Your owner sees aggregate only, never individual data. | |
| invite-owner.html | Form | button | Upgrade and invite | |
| invite-owner.html | Form | button | Back | |
| invite-owner.html | Compare | subhead | Owner dashboard = paid | |
| invite-owner.html | Compare Free | status-badge | Current | |
| invite-owner.html | Compare Free | plan-name | Free / Up to 10 people / Aggregate score for you / No owner dashboard | |
| invite-owner.html | Compare Starter | status-badge | Your upgrade | |
| invite-owner.html | Compare Starter | plan-name | Starter, $5 / seat / month / Up to 50 people / Full pulse with trends / Owner dashboard included | illustrative price |
| invite-owner.html | Compare | helper | Free covers up to 10 people. Your team has 18, so Starter is $90 / month for 18 seats. | illustrative |
| invite-owner-sent.html | Header | heading | Invite sent | H1 |
| invite-owner-sent.html | Header | subhead | Starter is on, $90 / month for 18 seats. The invite went to marcus@acme.co. Your owner sees a team-level signal only, never any individual's answers. | |
| invite-owner-sent.html | Actions | button | Preview the owner dashboard | opens `owner-dashboard-preview.html` |
| invite-owner-sent.html | Actions | button | Preview the monthly digest they receive | |
| invite-owner-sent.html | Actions | button | Back to dashboard | |

#### 7.2 Upgrade / paywall (upgrade.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Dialog | heading | Upgrade to Starter | H1 |
| Dialog | link | Close | aria-label "Close, stay on Free" |
| Dialog | helper | Turns on the owner dashboard. You can leave without being charged. | |
| Dialog plan | plan-name | Starter / $5 / seat / month / Owner dashboard included / Up to 50 people, full pulse with trends | illustrative |
| Dialog | field-label | Seats (your team size) | |
| Dialog seats | helper | Free covers up to 10 people. Your team has 18. | illustrative team size |
| Dialog total | metric | 18 seats × $5, billed monthly | illustrative |
| Dialog total | metric | $90 / month | illustrative |
| Payment | subhead | Payment | |
| Payment | field-label | Card number | |
| Payment | placeholder | 1234 1234 1234 1234 | placeholder-attr |
| Payment | field-label | Expiry | |
| Payment | placeholder | MM / YY | placeholder-attr |
| Payment | field-label | Security code | |
| Payment | placeholder | CVC | placeholder-attr |
| Dialog | button | Upgrade now | |
| Dialog | button | Stay on Free | |
| Backdrop | body | marcus@acme.co | UGC (readonly, dimmed) |

#### 7.3 Payment failed (payment-failed.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Dialog | heading | Payment did not go through | H1 |
| Dialog | link | Close | aria-label "Close, stay on the Free plan" |
| Dialog | state-message | Your card was declined. | |
| Dialog | helper | You have not been charged, and your team stays on the Free plan. The invite was not sent. | |
| Dialog | button | Try again | |
| Dialog | button | Stay on the Free plan and try again later | |

### Cluster 8. Settings

*Operator identity (Acme Co., Priya Nair, priya@acme.co) and Marcus are UGC/illustrative. Dates, seat counts, invoice amounts are illustrative.*

#### 8.0 Settings shell (settings.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Acme Co. | UGC (company name) |
| Header | heading | Settings | H1 |
| Header | subhead | Your account and how Brio runs for your team. | |
| Header | helper | Logged in as priya@acme.co | UGC (operator email) |
| Nav | link | Plan | row; helper "Your tier, seats, and invoices" |
| Nav | link | Privacy center | row; helper "What the owner can and cannot see" |
| Nav | link | Notifications | row; helper "Reminders and digests" |
| Nav | link | Account | row; helper "Name, email, password, sign out" |
| Nav | link | Open | per-row link |
| Footer | body | Privacy center shows exactly what the owner can and cannot see. You can check it here, and show it to your team. | |

#### 8.1 Plan / subscription (settings-plan.html, -confirm, -loading, -error, -downgrade, -scheduled, -scheduled-free, -growth and its states)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| settings-plan.html | Header | eyebrow | Settings | breadcrumb |
| settings-plan.html | Header | heading | Plan | H1 |
| settings-plan.html | Current | eyebrow | Current plan | |
| settings-plan.html | Current | plan-name | Starter | |
| settings-plan.html | Current | plan-name | $5 / seat / month, billed monthly | illustrative |
| settings-plan.html | Current | helper | Renews Aug 12, 2026. Includes the owner dashboard. | illustrative |
| settings-plan.html | Seats | heading | Seats and usage | |
| settings-plan.html | Seats | metric | 18 of 50 | illustrative |
| settings-plan.html | Seats | metric | seats used | |
| settings-plan.html | Seats | helper | Tied to your team size. If your team passes 50, Brio prompts you to change plan. An open check-in runs to its end, and new ones wait until your team fits or you change plan. | |
| settings-plan.html | Seats | button | Change plan | |
| settings-plan.html | Compare | heading | Compare plans | |
| settings-plan.html | Compare Free | plan-name | Free | helper "Up to 10 seats. No owner dashboard." |
| settings-plan.html | Compare Free | link | Change | said to a screen reader as "Change to Free" |
| settings-plan.html | Compare Starter | plan-name | Starter | helper "$5 / seat, up to 50. Owner dashboard, full pulse." |
| settings-plan.html | Compare Starter | status-badge | Current | |
| settings-plan.html | Compare Growth | plan-name | Growth | helper "$9 / seat, made for 51 to 200+, open to any team size. Multi-team, integrations." |
| settings-plan.html | Compare Growth | link | Change | said to a screen reader as "Change to Growth" |
| settings-plan.html | Compare | helper | To cancel your paid plan, change to Free. You can do this at any time. | not on -scheduled-free |
| settings-plan.html | Invoices | heading | Invoices | |
| settings-plan.html | Invoices | body | Jul 12, 2026 / Jun 12, 2026 | illustrative |
| settings-plan.html | Invoices | helper | Starter, 18 seats / Starter, 17 seats | illustrative |
| settings-plan.html | Invoices | metric | $90.00 / $85.00 | illustrative |
| settings-plan.html | Invoices | button | Download | |
| settings-plan-confirm.html | Dialog | heading | Change to Growth? | the list is named "What changes" for a screen reader |
| settings-plan-confirm.html | Dialog | body | Growth starts on Aug 12, 2026, with the next billing cycle. Until then your team stays on Starter. | illustrative date |
| settings-plan-confirm.html | Dialog | list-item | Starter, now | helper "18 seats × $5, billed monthly"; illustrative |
| settings-plan-confirm.html | Dialog | metric | $90 / month | illustrative |
| settings-plan-confirm.html | Dialog | list-item | Growth, from Aug 12, 2026 | helper "18 seats × $9, billed monthly"; illustrative |
| settings-plan-confirm.html | Dialog | metric | $162 / month | illustrative, 18 seats × $9 |
| settings-plan-confirm.html | Dialog | helper | You are not charged today. The first Growth charge is on Aug 12, 2026: $162 for 18 seats. To cancel or pay less, change to Free. | illustrative; "change to Free" is a link |
| settings-plan-confirm.html | Dialog, replaced | helper | This replaces your change to Free. | only when another change waits for its date; the name of that plan; the same on -downgrade; not drawn, D-42 |
| settings-plan-confirm.html | Dialog | button | Change to Growth | |
| settings-plan-confirm.html | Dialog | button | Stay on Starter | |
| settings-plan-loading.html | Dialog | heading | Change to Growth? | the same dialog |
| settings-plan-loading.html | Dialog | body | Growth starts on Aug 12, 2026, with the next billing cycle. Until then your team stays on Starter. | illustrative date |
| settings-plan-loading.html | Dialog | list-item | Starter, now | helper "18 seats × $5, billed monthly"; illustrative |
| settings-plan-loading.html | Dialog | metric | $90 / month | illustrative |
| settings-plan-loading.html | Dialog | list-item | Growth, from Aug 12, 2026 | helper "18 seats × $9, billed monthly"; illustrative |
| settings-plan-loading.html | Dialog | metric | $162 / month | illustrative, 18 seats × $9 |
| settings-plan-loading.html | Dialog | state-message | Changing your plan. This finishes on its own, then tells you when Growth starts. | said to a screen reader as well |
| settings-plan-loading.html | Dialog | button | Changing plan... | disabled |
| settings-plan-loading.html | Dialog | button | Stay on Starter | disabled |
| settings-plan-error.html | Dialog | heading | Change to Growth? | the same dialog |
| settings-plan-error.html | Dialog | body | Growth starts on Aug 12, 2026, with the next billing cycle. Until then your team stays on Starter. | illustrative date |
| settings-plan-error.html | Dialog | list-item | Starter, now | helper "18 seats × $5, billed monthly"; illustrative |
| settings-plan-error.html | Dialog | metric | $90 / month | illustrative |
| settings-plan-error.html | Dialog | list-item | Growth, from Aug 12, 2026 | helper "18 seats × $9, billed monthly"; illustrative |
| settings-plan-error.html | Dialog | metric | $162 / month | illustrative, 18 seats × $9 |
| settings-plan-error.html | Dialog | state-message | Could not change your plan. You have not been charged, and your team stays on the Starter plan. Try again. | cf payment-failed.html |
| settings-plan-error.html | Dialog | button | Try again | |
| settings-plan-error.html | Dialog | button | Stay on Starter | |
| settings-plan-downgrade.html | Dialog | heading | Change to Free? | the list is named "What changes" for a screen reader |
| settings-plan-downgrade.html | Dialog | body | Free starts on Aug 12, 2026. Until then your team stays on Starter. You are not charged again. | illustrative date |
| settings-plan-downgrade.html | Dialog | list-item | Starter, now | helper "18 seats × $5, billed monthly"; illustrative |
| settings-plan-downgrade.html | Dialog | metric | $90 / month | illustrative |
| settings-plan-downgrade.html | Dialog | list-item | Free, from Aug 12, 2026 | helper "One program, up to 10 seats. Trends and the owner dashboard are hidden until you are on a paid plan again." |
| settings-plan-downgrade.html | Dialog | metric | $0 / month | |
| settings-plan-downgrade.html | Dialog | list-item | New check-ins stop on Aug 12, 2026 | helper "Your team has 18 people and Free covers up to 10. They start again when your team roster has 10 people or fewer. Nobody is removed automatically."; only when the team is larger than the plan; "team roster" is a link; D-41 |
| settings-plan-downgrade.html | Dialog | button | Change to Free | |
| settings-plan-downgrade.html | Dialog | button | Stay on Starter | |
| settings-plan-scheduled.html | Current | state-message | Growth starts on Aug 12, 2026: $162 / month for 18 seats. Until then your team stays on Starter. | illustrative date; the rest of the page as on settings-plan.html |
| settings-plan-scheduled.html | Seats | button | Cancel the change to Growth | |
| settings-plan-scheduled.html | Compare Growth | status-badge | From Aug 12 | illustrative date |
| settings-plan-scheduled-free.html | Current | state-message | Free starts on Aug 12, 2026. Until then your team stays on Starter. You are not charged again. New check-ins stop on that date until your team roster has 10 people or fewer. | illustrative date; "team roster" is a link; the second half only for a larger team |
| settings-plan-scheduled-free.html | Seats | button | Cancel the change to Free | |
| settings-plan-scheduled-free.html | Compare Free | status-badge | From Aug 12 | illustrative date |
| settings-plan-growth.html | Current | plan-name | Growth | $9 / seat / month, billed monthly; the rest of the page as on settings-plan.html |
| settings-plan-growth.html | Current | helper | Renews Sep 12, 2026. Includes the owner dashboard, multi-team, and integrations. | illustrative date |
| settings-plan-growth.html | Seats | metric | 18 seats | helper "Tied to your team size." |
| settings-plan-growth-starter.html | Dialog | heading | Change to Starter? |  |
| settings-plan-growth-starter.html | Dialog | body | Starter starts on Sep 12, 2026. Until then your team stays on Growth. | illustrative date |
| settings-plan-growth-starter.html | Dialog | list-item | Growth, now | helper "18 seats × $9, billed monthly"; $162 / month; the same on -free |
| settings-plan-growth-starter.html | Dialog | list-item | Starter, from Sep 12, 2026 | helper "18 seats × $5, billed monthly. Up to 50 seats. Trends and the owner dashboard stay. Multi-team and integrations are not included."; $90 / month; never more than 50 seats, D-57 |
| settings-plan-growth-starter.html | Dialog | list-item | New check-ins stop on Sep 12, 2026 | helper "Your team has {n} people and Starter covers up to 50. They start again when your team roster has 50 people or fewer. Nobody is removed automatically."; only for a team over 50; D-41 |
| settings-plan-growth-starter.html | Dialog | helper | You are not charged today. The first Starter charge is on Sep 12, 2026: $90 for 18 seats. | illustrative |
| settings-plan-growth-starter.html | Dialog | button | Change to Starter / Stay on Growth |  |
| settings-plan-growth-free.html | Dialog | body | Free starts on Sep 12, 2026. Until then your team stays on Growth. You are not charged again. | the rest as on settings-plan-downgrade.html, with Sep 12 |
| settings-plan-growth-free.html | Dialog | button | Change to Free / Stay on Growth |  |
| settings-plan-growth-scheduled-starter.html | Current | state-message | Starter starts on Sep 12, 2026: $90 / month for 18 seats. Until then your team stays on Growth. | button "Cancel the change to Starter" |
| settings-plan-growth-scheduled-free.html | Current | state-message | Free starts on Sep 12, 2026. Until then your team stays on Growth. You are not charged again. New check-ins stop on that date until your team roster has 10 people or fewer. | button "Cancel the change to Free" |

#### 8.2 Privacy center (settings-privacy.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Settings | breadcrumb |
| Header | heading | Privacy center | H1 |
| Header | subhead | This is exactly what you and your owner can and cannot see. It is how Brio is built, so it is the same for every plan and team size. | |
| Header | status-badge | Structural, not a setting | |
| Claims | heading | How your team's answers stay private | |
| Claims | body | Aggregate only. You see the team aggregate, never an individual response, and there is no drill-down. | canon: the four privacy pillars |
| Claims | body | Minimum of 5. A score appears only after the check-in closes, and only if at least 5 people answered. | |
| Claims | body | No live count. While a cycle is open, no one sees a live count of who has answered. | |
| Claims | body | Subscription as privacy. The subscription pays for the aggregate; the business never exposes an individual. | |
| Claims | helper | This is the same promise your team sees before they answer (what your team sees) and on the public Security and privacy page. | |
| Can see | subhead | What you and the owner can see | |
| Can see | body | The team wellbeing score and its trend | |
| Can see | body | Participation as a share of the team | |
| Can see | body | You also see who was invited, never who answered | |
| Cannot see | subhead | What no one can see | |
| Cannot see | body | Any individual response, a name beside an answer, or who answered | |
| Cannot see | body | Any drill-down to a person | |
| Cannot see | body | Any sub-group below 5 | |
| Cannot see | privacy-strip | Nothing on this page is a setting. The boundary is built into how Brio works. | |

#### 8.3 Notifications (settings-notifications.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Settings | breadcrumb |
| Header | heading | Notifications | H1 |
| Header | subhead | Decide what Brio sends. | |
| Header | helper | Channel: email. | |
| Toggle | toggle-label | Check-in reminders | helper "A gentle nudge so the team completes the check-in. Weekly, sent Mondays." |
| Toggle | toggle-label | Weekly team digest, to you | helper "Your weekly summary of the team pulse." |
| Toggle | toggle-label | Monthly owner digest | helper "The monthly email Marcus receives, aggregate only." (Marcus illustrative) |
| Toggle | toggle-label | Alert when the team dips | helper "Emails you when the team pulse drops meaningfully." |
| Toggle | toggle-label | On | switch state, each row |
| Footer | privacy-strip | Notifications never include individual data, only aggregate results. | |

#### 8.4 Account settings (settings-account.html, -email, -password and their states, -delete)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| settings-account.html | Header | eyebrow | Settings | breadcrumb |
| settings-account.html | Header | heading | Account | H1 |
| settings-account.html | Form | field-label | Name | |
| settings-account.html | Form | body | Priya Nair | UGC (operator name) |
| settings-account.html | Form | button | Save | |
| settings-account.html | Form | field-label | Email | |
| settings-account.html | Form | body | priya@acme.co | UGC |
| settings-account.html | Form | button | Change | on Email and Password |
| settings-account.html | Form | helper | A new email must be confirmed before it takes effect, so a typo cannot lock you out. | |
| settings-account.html | Form | field-label | Password | |
| settings-account.html | Form, name | state-message | Saved. | after Save; Save waits until the name has changed |
| settings-account-email.html | Dialog | heading | Change your email |  |
| settings-account-email.html | Dialog | body | Brio sends a link to the new address. Until you open it, you log in with priya@acme.co. | UGC (email) |
| settings-account-email.html | Dialog | field-label | New email | placeholder "you@company.com" |
| settings-account-email.html | Dialog | button | Send confirmation link |  |
| settings-account-email.html | Dialog | button | Cancel | the same on -password |
| settings-account-email-error.html | Dialog | error | Check the email for a typo. It should look like you@company.com. | as on 2.4 |
| settings-account-email.html | Dialog | error | This is already your email. | in the prototype, by script |
| settings-account-email-sent.html | Form, email | state-message | Brio sent a link to priya.nair@acme.co. Open it to confirm your new email. Until then you log in with priya@acme.co. | UGC (emails) |
| settings-account-email-sent.html | Form, email | helper | The link expires in about 15 minutes. | as on 2.2; the same on -password-sent |
| settings-account-email-sent.html | Form, email | button | Resend / Cancel the change | then "The link went to {email} again."; Resend also on -password-sent |
| settings-account-email-changed.html | Form, email | state-message | Your email is changed. From now on you log in with priya.nair@acme.co. | UGC (email) |
| settings-account-password.html | Dialog | heading | Change your password |  |
| settings-account-password.html | Dialog | body | Brio sends a link to priya@acme.co. Open it to set a new password. Until then your password stays the same. | UGC (email) |
| settings-account-password.html | Dialog | button | Send reset link | as on 2.4 |
| settings-account-password-sent.html | Form, password | state-message | Brio sent a link to priya@acme.co. Open it to set a new password. Until then your password stays the same. | UGC (email) |
| settings-account.html | Magic link | toggle-label | Log in with a magic link | |
| settings-account.html | Magic link | helper | Passwordless email log-in. | |
| settings-account.html | Magic link | toggle-label | On | switch state |
| settings-account.html | Log out | button | Log out | |
| settings-account.html | Danger | heading | Delete account | |
| settings-account.html | Danger | helper | Permanently erase your account and your company's data. This cannot be undone (GDPR erasure). | |
| settings-account.html | Danger | button | Delete account | |
| settings-account-delete.html | Dialog | danger-confirm | Delete your account? | |
| settings-account-delete.html | Dialog | danger-confirm | This permanently erases your account and your company's data. It cannot be undone (GDPR erasure). | |
| settings-account-delete.html | Dialog | danger-confirm | Your operator account and login | erased item |
| settings-account-delete.html | Dialog | danger-confirm | Your company's programs and aggregate history | erased item |
| settings-account-delete.html | Dialog | body | Your team's answers are erased too. They were never shown by person. | privacy reassurance |
| settings-account-delete.html | Dialog | field-label | Type DELETE to confirm | |
| settings-account-delete.html | Dialog | placeholder | DELETE | placeholder-attr |
| settings-account-delete.html | Dialog | button | Cancel | |
| settings-account-delete.html | Dialog | danger-confirm | Delete account | confirm button |

### Cluster 9. Owner surface

*Owner shell renders "Owner view, aggregate only". Company name (Acme) is UGC; scores are illustrative.*

#### 9.0 Owner dashboard (owner-dashboard.html, -empty)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| owner-dashboard.html | Header | eyebrow | Acme Co. - Owner view | UGC (company name) |
| owner-dashboard.html | Pulse | body | Steady | pulse-read |
| owner-dashboard.html | Pulse | metric | 7.4 out of 10 | illustrative |
| owner-dashboard.html | Pulse | body | The team score is in line with recent cycles. This is the whole team read, not any one person. | "read" |
| owner-dashboard.html | Trend | heading | Trend | divergence: "Trend" vs "Trend over time" (4.1) |
| owner-dashboard.html | Trend | helper | Holding steady over recent cycles. | |
| owner-dashboard.html | Participation | heading | Participation | |
| owner-dashboard.html | Participation | metric | 72% of the team answered | illustrative |
| owner-dashboard.html | Participation | helper | A share of the team, never who. | |
| owner-dashboard.html | Visibility | subhead | What you can and cannot see | |
| owner-dashboard.html | Visibility | body | Can see | |
| owner-dashboard.html | Visibility | body | The aggregate score, the trend, participation as a share | |
| owner-dashboard.html | Visibility | body | Cannot see | |
| owner-dashboard.html | Visibility | body | Individual responses, names, who answered, any drill-down, or any sub-group below 5 | |
| owner-dashboard.html | Footer | helper | Updated this cycle. This read takes under two minutes. See the latest monthly digest. | |
| owner-dashboard.html | Footer | link | monthly digest | |
| owner-dashboard-empty.html | Header | heading | A score is not available yet | H1 |
| owner-dashboard-empty.html | State | state-message | Waiting for a minimum of 5 answers | |
| owner-dashboard-empty.html | State | state-message | A score appears after a cycle closes with at least 5 answers. There is no partial number and no individual data. | |

#### 9.2 Monthly owner digest (owner-digest.html)

*An email layout, not an app screen.*

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | body | Brio <wellbeing@brio.app> | sender |
| Head | heading | Your Acme team wellbeing, July | UGC (company); illustrative (month) |
| Pulse | body | Steady | pulse-read |
| Pulse | metric | 7.4 out of 10 | illustrative |
| Pulse | body | The team score is in line with recent cycles. | |
| Trend | heading | Trend | |
| Trend | helper | up from 6.5 in June | illustrative |
| Participation | heading | Participation | |
| Participation | metric | 72% of the team answered | illustrative |
| Participation | helper | A share of the team, never who. | |
| Privacy | privacy-disclosure | You only ever see the team aggregate, never individual data. | |
| CTA | button | Open your dashboard | |
| Foot | helper | Sent monthly. | |
| Foot | link | Manage email frequency | |
| Foot | link | Unsubscribe | |
| Foot | link | View in browser | |

### Cluster 10. Employee check-in

*Yemi's flow. Employee shell renders "Your name is never shown with your answers". This is the highest-stakes voice surface: the pre-Q1 disclosure. Company name (Acme Co.) is UGC. Note the boss is called "your manager" here but "your operator" on entry and expired, see divergences.*

#### 10.0 Check-in entry (checkin-entry.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Privacy strip | privacy-disclosure | Your name is never shown with your answers. No named responses, no individual timeline. | in-body strip |
| Intro | heading | Acme Co. wellbeing check-in | UGC (company); H1 |
| Intro | body | Acme Co. is running a quick wellbeing check-in. It takes under 30 seconds, and no account is needed. | UGC (company) |
| Intro | button | Start | |
| Code form | field-label | Have a code instead? | |
| Code form | field-label | Enter your join code | placeholder |
| Code form | button | Continue | |
| Help | helper | Link not working? If it has expired, the next check-in brings a new one. | plain text, no link |

#### 10.1 Pre-Q1 privacy disclosure (checkin-privacy.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | Before you answer | H1 |
| Header | body | Here is exactly how your answer is protected. This is how it works, not just a promise. | |
| Claims | privacy-disclosure | No one sees your individual response. | |
| Claims | privacy-disclosure | Not your manager, not the owner, no one. There is no list of who answered and no individual timeline. | "your manager" vs "your operator" (10.0) |
| Claims | privacy-disclosure | Your answer joins an aggregate of at least 5. | |
| Claims | privacy-disclosure | Nothing is shown until the check-in closes, and only if at least 5 people answered, so no single response can be picked out. | |
| Claims | privacy-disclosure | No running count while the check-in is open. | |
| Claims | privacy-disclosure | No one watches answers arrive, so no one can guess who answered when. | |
| Claims | privacy-disclosure | The owner pays for the team view, never for your answers. | |
| Claims | privacy-disclosure | The subscription buys an aggregate read of team wellbeing. The business is built on never exposing an individual. | |
| Claims | privacy-disclosure | Results appear only after the cycle closes, and only as a team score. | |
| Claims | privacy-disclosure | The owner sees the team score, the trend, and what share of the team took part. Never any individual, any answer, or any group smaller than 5. | |
| Toggle | button | See exactly what your manager sees | "your manager" |
| Disclosure | helper | Your manager and the owner see the team score, its trend, and the share of the team that answered. Your manager also sees who was invited, never who answered. | |
| Disclosure | subhead | Acme Co. team pulse | UGC (company) |
| Disclosure | body | Steady | pulse-read |
| Disclosure | body | The team is holding steady this week. | |
| Disclosure | metric | 72% of the team answered | illustrative |
| Disclosure | privacy-disclosure | They never see: your name beside an answer, your answer, or any group smaller than 5. | |
| CTA | button | Continue | |
| Opt-out | helper | Rather not answer? Leave, nothing has been recorded. | |
| Opt-out | link | Leave, nothing has been recorded | |

#### 10.2 Questions (checkin-questions.html, -loading)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| checkin-questions.html | Progress | eyebrow | Question 1 of 1 | |
| checkin-questions.html | Question | question | How has work felt this week? | the same words as 5.1 and 5.2 |
| checkin-questions.html | Answers | scale-label | Rough | product scale label |
| checkin-questions.html | Answers | scale-label | Okay | |
| checkin-questions.html | Answers | scale-label | Good | |
| checkin-questions.html | Submit | button | Submit | |
| checkin-questions.html | Privacy strip | privacy-disclosure | Your answer joins a team aggregate. A score appears only after the check-in closes, and only if at least 5 people answered. There is no live count. | |
| checkin-questions-loading.html | Header | heading | Sending your answer | H1 |
| checkin-questions-loading.html | Header | body | This takes a moment. It finishes on its own, and your answer is only recorded once. | |
| checkin-questions-loading.html | Submit | button | Sending... | busy state |
| checkin-questions-loading.html | Nav | button | Continue to confirmation | wireframe nav aid, not product copy |

#### 10.3 Check-in complete (checkin-complete.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | Thanks, you're done | H1; contraction "you're"; cf "Thanks for reaching out" |
| Header | body | Your answer joined your team's aggregate. It is never shown on its own. | |
| Privacy strip | privacy-disclosure | You will not see a personal score. Results are team-level only, and this screen never shows an individual number. | |
| Footer | helper | You can close this tab. Want to read more? How your privacy is protected. | reused on 10.5 |
| Footer | link | How your privacy is protected | |

#### 10.4 Invite link expired (checkin-expired.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | This check-in link has expired | H1; cf 2.3 "This link has expired" |
| Header | body | Check-in links are per cycle and expire when the cycle closes. Nothing personal is exposed, and nothing was recorded. | |
| Code form | field-label | Have a fresh code? | |
| Code form | field-label | Enter the new join code | placeholder |
| Code form | button | Continue | |
| Footer | helper | Not sure who to ask? It is whoever set up this check-in for your team. | |

#### 10.5 Already submitted (checkin-already.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | You have already checked in | H1 |
| Header | body | You are done for this cycle. | |
| Privacy strip | privacy-disclosure | Your earlier answer is already in your team's aggregate. No one is counted twice, and nothing individual is shown. | |
| Footer | helper | You will be invited again next cycle. | |
| Footer | helper | You can close this tab. Want to read more? How your privacy is protected. | reused from 10.3 |

#### 10.6 Submit error (checkin-submit-error.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | heading | We could not send your answers | H1 |
| Header | body | This looks like a connection problem, or something on our side. It was not anything you did. | |
| Saved strip | state-message | Your answers are saved on this screen. Nothing was lost, and you will not have to answer again. | |
| Saved badge | state-message | Answers saved | cf "successfully" ban |
| CTA | button | Try again | divergence: "Try again" vs "Retry" |
| Footer | helper | Still not working? Give it a moment and try again. Your answers stay saved, so you can come back to this link. | |

### Cluster 11. System and global

*Error, maintenance, cookie, and the toast/notification component reference page. `toast.html` is a component spec surface, not a real product screen; its labels ("Component", "When to use which", "aria-live", "role=dialog") are documentation, flagged accordingly.*

#### 11.0 404 Not found (not-found.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Error | body | 404 | code |
| Error | heading | Page not found | H1 |
| Error | body | The page may have moved, or the link may be wrong. | |
| Search | field-label | Search Brio help | |
| Search | placeholder | Search help and pages | placeholder-attr |
| Search | button | Search | |
| Quick links | button | Home / Help / Pricing / Security and privacy | |
| Footer | helper | Still cannot find it? Contact support. | |
| Footer | link | Contact support | |

#### 11.1 500 Server error (server-error.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | body | Brio | wordmark (no shell) |
| Error | body | 500 | code |
| Error | heading | Something went wrong | H1; cf dashboard "Something went wrong on our side." |
| Error | body | This is on our side, not you. | |
| Strip | state-message | We have been notified and are looking into it. If you were saving something, check it after you try again. | |
| Actions | button | Try again | divergence: "Try again" vs "Retry" |
| Actions | button | Go to homepage | |
| Footer | helper | Need help? Contact support. | |
| Footer | link | Contact support | |

#### 11.2 Maintenance (maintenance.html)

| Zone | Type | Text | Note |
|------|------|------|------|
| Head | body | Brio | wordmark |
| Status | eyebrow | Scheduled maintenance | |
| Header | heading | Brio is down for planned maintenance | H1 |
| Header | body | There is nothing you need to do. Try again after the time below. | |
| ETA | state-message | Expected back by about 14:00 UTC | illustrative |
| Actions | button | Try again | |
| Footer | helper | Follow live status at status.brio.app. | |

#### 11.3 Cookie consent (cookie-consent.html, -manage)

| State | Zone | Type | Text | Note |
|-------|------|------|------|------|
| cookie-consent.html | Banner | legal | Brio uses essential cookies to run the site. With your consent we also use analytics to improve it. We never sell your data. Read the Privacy Policy. | |
| cookie-consent.html | Banner | link | Read the Privacy Policy | |
| cookie-consent.html | Banner | button | Reject all | |
| cookie-consent.html | Banner | button | Accept all | |
| cookie-consent.html | Banner | button | Manage | |
| cookie-consent-manage.html | Dialog | heading | Manage cookie preferences | |
| cookie-consent-manage.html | Dialog | legal | Choose which cookies Brio may use. Essential cookies are always on. Read the Privacy Policy. | |
| cookie-consent-manage.html | Category | field-label | Strictly necessary | body "Required to run the site and keep you logged in. Cannot be switched off." |
| cookie-consent-manage.html | Category | state-message | Always on | |
| cookie-consent-manage.html | Category | field-label | Analytics | body "Helps us understand how the site is used, so we can improve it." |
| cookie-consent-manage.html | Category | state-message | Off | on Analytics; "On" when ticked |
| cookie-consent-manage.html | Actions | button | Reject all / Save choices / Accept all / Cancel | |

*Note: both cookie states render behind the live marketing hero (eyebrow "Employee wellbeing, without surveillance", H1 "Employee wellbeing for teams with no HR"), which duplicates index.html (node 0.0 Home); captured under 0.0.*

#### 11.4 Toast / inline notification (toast.html) - component reference

| Zone | Type | Text | Note |
|------|------|------|------|
| Header | eyebrow | Component | doc surface, not product copy |
| Header | heading | Feedback and notifications | H1 (doc) |
| Header | body | Three feedback surfaces, one for each job. Each is marked by shape and text, never by color alone. | doc |
| Toast | heading | Toast | doc |
| Toast | helper | Non-blocking, transient, auto-dismisses. For quick confirmations and light, recoverable failures (sent, saved, copied). Announced with aria-live. | doc |
| Toast success | state-message | Invite sent | real example string |
| Toast success | state-message | 3 teammates invited | illustrative |
| Toast | button | Dismiss | |
| Toast error | state-message | Could not send | real example string |
| Toast error | state-message | Check the address and try again. | |
| Toast error | button | Try again | |
| Toast undo | state-message | Program ended | |
| Inline | heading | Inline message | doc |
| Inline | state-message | Some invites did not send. Your join link and code still work, so this never blocks you. | matches 3.3 body |
| Dialog | heading | Dialog | doc |
| Dialog example | heading | End this program? | matches 5.1 dialog |
| Dialog example | body | Ending Steady Weeks stops all future check-ins. A check-in that is already open still runs to its close, and gives a score if at least 5 people answered. Past aggregate results stay available on the team pulse. This does not change anyone's privacy; no individual answers are ever revealed. | as on 5.1 |
| Dialog example | button | End program | |
| Dialog example | button | Keep running | |
| When to use | heading | When to use which | doc |
| Footer | helper | Back to Dashboard. | the prototype link is off since stage 12 |

---

## Section C. Divergences to resolve (input to Steps 2 to 4)

*This is what the single-table view reveals that no single screen shows: the same thing named more than one way, the same action wearing different button labels, tone that drifted, and strings that are still stubs. Nothing here is fixed yet. Step 3 (dictionary) resolves the naming, Step 4 (microcopy rules) resolves the action labels and tone, Step 8 audits the result. A pick is proposed only as a starting point for that discussion, not a decision.*

### C1. One thing, many names (resolve in the Dictionary, Step 3)

| Concept | Variants found in the prototype | Where |
|---------|--------------------------------|-------|
| The aggregate result | team pulse, pulse, score, read, reading, team wellbeing score, team number, team-level signal, aggregate read | dashboard, team-pulse, owner-dashboard, share-owner, home, security-privacy |
| Participation | of the team answered, of the team took part, how much of the team is taking part, what share of the team took part, participation as a share | dashboard, team-pulse, owner-dashboard, digest, share-owner |
| The boss, to the employee | your manager, your operator, a manager, the owner | checkin-privacy ("your manager") vs checkin-entry / checkin-expired ("your operator") |
| Trend section title | Trend, Trend over time | owner-dashboard / digest ("Trend") vs team-pulse ("Trend over time") |
| The paid tier state | Free plan, free plan, free tier, Stay on Free | pricing, payment-failed ("free tier"), upgrade ("Stay on Free") |
| Sign-in verb | Log in, Logging in, Signing you in, Sign in with a magic link, Sign out | login vs login-loading ("Signing you in") vs account ("Sign in", "Sign out") |
| Privacy promise phrasing | Aggregate only, never who / never who answered / never any individual's answers / never individual data / A share, never who | recurs on nearly every screen with different tails |
| The check-in question | How has this week felt for you? (program) vs How has work felt this week? (employee check-in) | program-detail / check-in-setup vs checkin-questions |
| GPC | Global Privacy Control (GPC) vs GPC | cookie-consent banner vs manage dialog |

### C2. One action, many button labels (resolve in Microcopy rules, Step 4)

| Action | Labels found | Note |
|--------|--------------|------|
| Recover from an error | **Retry** (dashboard, team-pulse, program, threshold, roster, toast, invite-send) vs **Try again** (onboarding-company, check-in-setup, contact, payment-failed, checkin-submit, server-error, maintenance) | the single biggest inconsistency: the same error action splits almost 50/50 across two words |
| Go to Programs | Programs, Browse programs, See your programs, Go to Programs, Pick a program, Start with Steady Weeks, Browse the library, Pick another | 8 labels for "open the program library" |
| Go back to the dashboard | Back to dashboard, Back to your dashboard, Dashboard (bare), Go to homepage | |
| Edit the check-in | Edit check-in (program-detail) vs Adjust check-in (team-pulse) | same destination |
| Send email invites | Send invites (onboarding) vs Send (roster) vs Send invite (invite-owner helper) | |
| Share with the owner | Share this with your owner (dashboard) vs Share with your owner (team-pulse) vs Invite your owner (share-owner) | |
| Prompt the team | Nudge the team (dashboard, team-pulse) vs Invite the team (team-pulse-nodata) vs Resend (roster) | "nudge" vs "invite" are different acts, worth separating deliberately |
| Prompt the team, stage 12 | No screen says "Nudge the team" now: the state it stood on opens after the cycle has closed |
| Open the full pulse | View full pulse (dashboard) vs Review the full pulse (threshold) vs See the current pulse (threshold-recovered) | |
| Reach support | Contact support (help, server-error, link-expired) vs Contact us (not-found) vs Get in touch (about, contact) | |
| Start an account | Start free (public CTA) vs Create account (signup submit) vs Start with Steady Weeks (library) | the CTA and the button it leads to disagree |

### C3. Tone and cliche watch (decide the rule in Steps 3 to 4)

*Good news first: the prototype is already clean of the worst defaults. No exclamation marks in copy, no emoji in system messages (the answer type once labelled "Emoji" is "Word scale" since v1.0), no "Welcome!", no "successfully", no em dash. The audit below is about the subtler drift.*

| Item | Where | Question for the rule |
|------|-------|-----------------------|
| "Thanks, you're done" | checkin-complete | success that thanks and uses a contraction; does success celebrate or just state the fact? |
| "Thanks for reaching out" | contact-sent | same question on the support surface |
| "No problem." | onboarding-program-error | casual filler on an error; keep or cut? |
| "Ready when you are" | home-operator final CTA | cutesy; does the operator voice allow it? |
| "Give your owner the big picture" / "loop in your owner" | share-owner | idioms; plain-language rule may prefer literal |
| "Need a hand?" / "Still need a hand?" | server-error / help | friendly idiom for "need help" |
| "Give it a moment" | checkin-submit-error | conversational instruction |
| Contractions: you're, Didn't, cannot/do not/you are | checkin-complete, magic-link-sent vs most screens | product mostly spells out (do not, cannot, you are) but a few contract; pick one and hold it |
| Owner voice person | owner-dashboard "What I can and cannot see" (first person) vs everywhere else second person | is the owner surface first person on purpose? |

### C4. Placeholders and stubs (not final copy; flagged, not rewritten)

- **Taken off at stage 12, by the decision of the user.** The hedges and prototype notes below stand in the grey files only. That a price is a hypothesis is said in the documents.
- **Hypothesis hedges:** "Pricing is a working figure [?]" (invite-owner, upgrade); "Hypothesis" / "Hypothesis pricing" badges (pricing, settings-plan); "All pricing is a hypothesis". The `[?]` marker must not ship.
- **Pending legal / contact:** "Last updated: pending legal review", "Final wording is pending legal review" (x5, legal), "Exact address pending", "support@brio.example", "Exact response times are being finalized" (contact).
- **Prototype notes:** "Amounts are a hypothesis. Download is not wired up in this prototype." (settings-plan, the grey screen).
- **Wireframe nav aids (not product copy):** "Continue to confirmation" (checkin-questions-loading; "If sending fails" was removed after v1.0); "Back to Dashboard, or see the all screens hub" and the whole `toast.html` component-reference surface ("Component", "When to use which", "aria-live", "role=dialog").

### C5. Near-duplicate state messages worded differently

The empty and cycle-open states say the same thing on Dashboard (4.0) and Team pulse (4.1) but with different sentences (e.g. dashboard-empty "No score yet, and no live count while the cycle is open..." vs team-pulse-empty "This cycle does not have enough answers to show a score yet..."). Same meaning, two drafts. Decide one canonical phrasing per state and reuse.

---

## Section D. User content and illustrative data (never rewritten)

*These strings are content the user or their data supply, or fixed identifiers. The Voice stage does not rewrite them. Three buckets:*

### D1. User content (identities the user enters, never rewritten)

| String(s) | Screens | Kind |
|-----------|---------|------|
| Acme Co., Acme | onboarding-company (typed), settings, owner-dashboard, owner-digest, checkin-entry, checkin-privacy | company name the operator types; injected into headings |
| Priya, Priya Nair, priya@acme.co | home-operator eyebrow, signup/login prefill, settings, account | operator identity |
| Marcus, marcus@acme.co | invite-owner placeholder/typed, upgrade/payment-failed backdrop, notifications helper | owner identity |
| Yemi O. / yemi@acme.co, Sam K. / sam@acme.co, Ana R. / ana@acme.co, Dev P. / dev@acme.co | onboarding-invite, team-roster (all states), invite-send-error | invited teammates the operator adds |
| dev@company,com, ana@compnay.com | invite-send-error | deliberately mistyped invites (the error demo) |
| Contact prefill: Priya / priya@acme.co / "How do I invite my team?" | contact-error | the visitor's own message |

*Rule for the rewrite: leave these values untouched. What IS ours is the frame around them: "Welcome back, {name}", "Signed in as {email}", "Your {company} team wellbeing, {month}". The template wording is voice-governed; the substituted value is not.*

### D2. Product-authored placeholders (greyed hint text; style is ours, keep in scope)

These look like user data but are product-written hints inside empty inputs, so the Voice stage MAY standardize their style (format, example domain) even though the specific example is illustrative:
`you@company.com`, `name@company.com`, `marcus@acme.co`, `Marcus`, `Acme Co.`, `Jane Doe`, `At least 8 characters`, `At least 12 characters`, `Your password`, `Re-enter your new password`, `Search help`, `How can we help?`, `1234 1234 1234 1234`, `MM / YY`, `CVC`, `DELETE`, `Enter your join code`.
*Divergence to note: the example email domain drifts (`company.com` vs `acme.co`), and password minimums disagree (8 on signup, 12 on reset).*

### D3. Illustrative data (fixed at wireframe stage; values fake, labels ours)

Scores and numbers are canonical illustrative data threaded through the prototype so neighboring screens agree: **Steady / Dipping / Low** (pulse read), **7.4 out of 10**, **72%**, **18 of 50 seats**, **$5 / $9 / $90**, **Steady Weeks / Move More / Money Calm / Team Ties** (program names), join link **brio.app/join/steady-otter**, code **STEADY-OTTER**, dates (Jul 12 2026, Aug 12 2026, June), **14 more team members**, **14:00 UTC**.
*The Voice stage does not invent new numbers, but it does govern the words wrapped around them ("out of 10", "of the team answered", "seats used", "billed monthly"). Program names and the four category labels (Mental health, Physical, Financial, Social) are curated-library copy and ARE in voice scope.*

---

## Rewrite log (was / now)

*Filled from Step 6 on. Each row is a product line changed to match `voice.md`. User content and illustrative data are never rewritten. Where a screen's text was already voice-compliant, it is listed as confirmed, not changed.*

### Step 6, etalon: 4.0 Dashboard (dashboard.html and 6 states)

*Changed lines:*

| State | Zone | Type | Was | Now | Rule |
|-------|------|------|-----|-----|------|
| dashboard.html | Pulse | button | Share this with your owner | Share with your owner | Dictionary, one action one label |
| dashboard.html | Pulse | button | Programs | Browse programs | Dictionary, open the library = Browse programs |
| dashboard-open.html | Cycle open | state-message | Results appear after it closes. There is no running tally, for anyone, so no one can work out who answered or when. | Results appear after it closes. There is no live count, for anyone, so no one can work out who answered or when. | Dictionary, running tally becomes live count |
| dashboard-open.html | Cycle open | button | See your programs | Browse programs | Dictionary, one action one label |
| dashboard-error.html | Error | button | Retry | Try again | Dictionary, the biggest split; Try again wins |
| dashboard-error.html | Error | button | Go to Programs | Browse programs | Dictionary, one action one label |
| dashboard-alert.html | Pulse | button | Programs | Browse programs | Dictionary, one action one label |

*Confirmed already voice-compliant, no change (the etalon was written carefully at Stage 04):*
- **dashboard.html:** H1 "Your team pulse," pulse read "Steady," interpretation, "Suggested next step," "View full pulse," "This week," "72% of the team answered," the trend helper, the privacy strip "Aggregate only. You never see who answered," and the link "What your owner can and cannot see."
- **dashboard-empty.html:** "Waiting for at least 5 responses," the no-live-count sentence, "Nudge the team." All canon.
- **dashboard-loading.html:** no product text (skeleton).
- **dashboard-noprogram.html:** "No active program yet," the guidance sentence, "Browse programs." All canon.
- **dashboard-alert.html:** "Wellbeing dipped this week," "See what changed," "Dipping," the interpretation, the trend helper. Honest-signal tone already correct (P3).
- **Not touched (user content and frame):** the eyebrow "Welcome back, Priya" (the frame is ours, the name is UGC), and all structure and markup.

*Read on the etalon: the Stage 04 wireframe was already close to the voice, so the rewrite is small and surgical. The whole change is the Dictionary, one action one label. This sets the bar: most screens will need the same handful of label swaps (Retry to Try again, the eight program-library labels to Browse programs, Adjust to Edit check-in, Send to Send invites), not a full rewrite.*

### Step 7, rollout: the rest of the product (56 files rewritten by 7 subagents, plus 2 residual fixes)

*Consolidated by canon rule, since almost every change is the same handful of Dictionary swaps applied across many screens. Total: 60 files changed since Step 6 (including the etalon), 97 lines, each a one-for-one text swap (git diff 97 insertions / 97 deletions, no markup touched).*

| Canon swap (was to now) | Applied on | Rule |
|-------------------------|-----------|------|
| Retry to Try again | team-pulse-error, threshold-alert-error, invite-send-error (2 rows + "Retry failed" to "Try again on the failed ones"), program-library-error, program-detail-error, team-roster-error, upgrade, toast | Dictionary, the biggest split |
| any library-open label to Browse programs | onboarding-program (button + "pick another from the library" to "browse other programs"), onboarding-program-error | Dictionary |
| Adjust check-in to Edit check-in | team-pulse, team-pulse-open | Dictionary |
| bare Send to Send invites | team-roster, team-roster-empty, team-roster-pending, team-roster-open | Dictionary |
| Sign in / Sign out / Signing to Log in / Log out / Logging | login-loading, reset-password, reset-password-error, reset-password-success, link-expired ("sign-in links" to "login links"), home-operator, home-owner, settings (2), settings-account (2), settings-account-delete (2), cookie-consent-manage | Dictionary |
| running tally / running count to live count | team-pulse-open, team-roster-open, security-privacy (2), check-in-setup, settings-privacy, checkin-privacy | Dictionary |
| Trend over time to Trend | team-pulse, team-pulse-empty, team-pulse-open, share-owner | Dictionary (brevity, P5) |
| took part / taking part to answered | security-privacy (2), owner-dashboard, owner-digest, checkin-privacy, share-owner | Dictionary |
| free tier to Free plan; "tier" to "subscription" | payment-failed (3), share-owner, invite-owner, upgrade, settings | Dictionary |
| "we" in app chrome to Brio | program-library-empty ("we recommend" to "Brio recommends"), settings-plan ("we prompt" to "Brio prompts") | Dictionary |
| buzzwords insight / unlock to plain | pricing (insight to "the aggregate", unlock to "what a paid plan adds"), invite-owner (unlock x2 to "turn on" / "Your upgrade"), upgrade (unlock x2 to "turn on"), share-owner (unlock to "turn on") | P5 / Forbidden |
| idioms big picture / loop in to plain | share-owner ("big picture" to "the team read", "loop in" to "share this with") | Forbidden / P1 |
| cheerful and cute to plain | home-operator ("Ready when you are" to "Your dashboard is one tap away."), contact-sent ("Thanks for reaching out." cut), checkin-complete ("Thanks, you're done" to "You are done. Your answer is in your team's aggregate."), help ("Still need a hand?" to "Still need help?") | Forbidden (P3, P5) |
| contractions spelled out | magic-link-sent ("Didn't" to "Did not") | Dictionary |
| "operator" to "whoever set up this check-in" (employee copy) | checkin-entry, checkin-expired (2) | Dictionary (never "operator" to an employee) |
| Contact us to Contact support | not-found | Dictionary |
| bare Dashboard / "Back to your dashboard" to Back to dashboard | program-detail-notfound, invite-owner-sent | Dictionary |
| [?] hypothesis marker removed (hedge kept) | invite-owner, upgrade | Forbidden (stub marker must not ship) |
| reading to read; in-app "signal" to "alert" | share-owner (reading to read), threshold-alert ("This signal comes from" to "This alert comes from") | Dictionary |
| Continue to Save and continue | onboarding-company | Microcopy, button = verb + object |
| H1 stability (node 3.1) | onboarding-program-loading ("Finding your program" to "Your recommended program"), onboarding-program-error ("Choose your first program" to "Pick your first program") | Microcopy, H1 stable across states |

*Already voice-compliant, no change: index.html (0.0 Home), about.html, contact.html, contact-error.html, segment-landing.html, legal.html, signup*.html, login.html, login-error.html, reset-password-loading.html, onboarding-company-loading.html, onboarding-invite*.html, team-pulse-nodata.html, loading skeletons, program-detail (base/draft/end/ended/loading), check-in-setup-error/loading, team-roster-loading/manage, checkin-questions/already/submit-error, server-error, maintenance, cookie-consent, settings-notifications, and more. The etalon was close, and the wireframe stage was written carefully, so most screens needed nothing.*

### Residual divergences to resolve in Step 8

| Item | Where | Proposed fix |
|------|-------|--------------|
| Password minimum disagrees | signup.html "At least 8 characters" vs reset-password.html "At least 12 characters" (and its requirements list) | align both to one number (illustrative rule); recommend 12 to keep the stronger requirement |
| Success H1 duplicates the lead below it | checkin-complete.html H1 "You are done. Your answer is in your team's aggregate." vs lead "Your answer joined your team's aggregate. It is never shown on its own." | trim H1 to "You are done." and let the lead carry the aggregate detail |
| "your operator" on an owner surface | home-owner.html privacy strip "to you or to your operator" | kept on purpose (owner-facing; the owner knows what an operator is; the ban is for employee copy). Flag for confirmation |

### Step 8, audit fixes

*An adversarial audit of all 99 screens against `voice.md` surfaced a short defect list (mechanical sweep was already clean: 0 exclamation, emoji, "successfully", contractions, buzzwords; canon labels uniform). The Group A fixes below were applied; the Group B judgment calls were confirmed as deliberate keeps.*

| File | Was | Now | Rule |
|------|-----|-----|------|
| checkin-questions.html | Submit | Send answers | Button = verb + object; ban bare "Submit" |
| home-owner.html | a plain-language reading | a plain-language read | Dictionary: read, not reading |
| server-error.html | Need a hand? | Need help? | Forbidden idiom (consistency with help.html) |
| signup.html, signup-error.html | At least 8 characters (placeholder + "Use at least 8 characters.") | At least 12 characters | align to reset-password (the stronger requirement) |
| checkin-complete.html | H1 "You are done. Your answer is in your team's aggregate." | H1 "You are done." | Screen heading is a place-name, not a two-sentence success line; the lead carries the aggregate detail |
| payment-failed.html | Stay on the Free plan, retry later | Stay on the Free plan and try again later | Dictionary: ban "retry" |
| checkin-submit-error.html | Give it a moment and try again. | Wait a moment, then try again. | Forbidden: conversational filler |
| settings-notifications.html | only aggregate signals | only aggregate results | Dictionary: "signal" reserved for owner/marketing |
| threshold-alert.html | This is a signal to check in with everyone | This is a prompt to check in with everyone | Dictionary: in-app "signal" |
| team-pulse.html | aria-label "Score, reading and next step" | aria-label "Score, read and next step" | Dictionary: read; accessibility copy is voice-governed |
| help.html | aria-label "Still need a hand?" | aria-label "Still need help?" | consistency with the visible H2 |
| owner-dashboard.html, owner-dashboard-empty.html | What I can and cannot see | What you can and cannot see | reader is "you" (Step 7 fix, logged here for the record) |

*Group B, confirmed deliberate (no change): node 3.1 error H1 stays "Pick your first program" (the error is a library fallback, genuinely a different place); "Select" on library cards stays distinct from the "Pick a program" navigate CTA; bare "Save" / "Change" / "Continue" stay in their form and linear-flow contexts; home-owner "to your operator" stays (owner-facing, where the term is understood).*

*aria-labels are now in voice scope. Two were fixed above; the inventory (Section B) captured visible copy only, so aria-label coverage begins here.*

---

### Stage 12, lines the grey screens carry and the inventory missed

The grey screen is the source: it passed the voice pass (the user's decision, stage 12 step 2). A line cut by a link is listed up to the link.

| Screen | Text |
|---|---|
| check-in-setup.html | While a cycle is open, no one, not you and not the team, sees a live count of who has answered. |
| contact-error.html | Have a question about Brio? Many answers are in Help. If you still need us, send a message or email support directly, and we will reply to your email, usually within one business day. |
| cookie-consent-manage.html | Brio gives whoever got handed people work a guided way to run real wellbeing, and gives the owner an honest read of how the team is doing. Individual answers are never shown to anyone. |
| cookie-consent-manage.html | Required to run the site and keep you logged in. Cannot be switched off. |
| cookie-consent.html | Brio gives whoever got handed people work a guided way to run real wellbeing, and gives the owner an honest read of how the team is doing. Individual answers are never shown to anyone. |
| home-operator.html | You are logged in. Jump back to your team pulse, or keep reading about how Brio works. Individual answers are never shown to anyone, because the privacy boundary is the product, not a setting you can switch off. |
| home-operator.html | See your team pulse and what to do next. |
| home-owner.html | You are logged in as an owner. See your team's aggregate read, or keep reading about how Brio works. You see a team-level signal only, never any individual's answers. |
| home-owner.html | One number, a trend, and a plain-language read. Aggregate only, never who. |
| invite-owner.html | Enter your owner's email. The owner dashboard is a paid feature, so on the Free plan you will turn it on before the invite sends. |
| link-expired.html | For your security, login links expire after about 15 minutes and can be used only once. |
| login-loading.html | Logging you in and taking you to your |
| login.html | No individual answers, ever |
| magic-link-sent.html | Did not get it? Resend |
| onboarding-company-error.html | 25 to 49 people |
| onboarding-company-error.html | 50 to 99 people |
| onboarding-company-error.html | Could not save. Your details are kept. Try again. |
| onboarding-company-loading.html | 25 to 49 people |
| onboarding-company.html | 25 to 49 people |
| onboarding-company.html | 50 to 99 people |
| onboarding-program-error.html | Pick your first program. Brio still marks the ones that fit a team of 10 to 24. |
| onboarding-program.html | Based on a team of 10 to 24, Brio suggests starting here. Confirm it, or browse other programs. |
| owner-dashboard-empty.html | The aggregate score, the trend, participation as a share, after a cycle closes with at least 5 answers |
| payment-failed.html | Enter your owner's email. The owner dashboard is a paid feature, so on the Free plan you will turn it on before the invite sends. |
| pricing.html | Simple, transparent pricing for employee wellbeing, per seat. Start free for up to 10 people with one program and a weekly check-in. Upgrade for the full program library, trends, and the owner dashboard. No demo and no sales call. |
| pricing.html | Free gives you, the operator, the team aggregate. The owner dashboard, the honest proof of value your owner wants, is what a paid plan adds. You upgrade to give the owner an aggregate-only read, never a per-person one. |
| reset-password-error.html | Prefer to log in another way? |
| reset-password-success.html | Your new password is set. For your security, you have been logged out on all other devices. |
| reset-password.html | Setting a new password logs you out on all other devices. |
| security-privacy.html | No one, not a manager and not the owner, sees an individual answer. A score appears only after the check-in closes, and only if at least 5 people answered. While a check-in is open, no one sees a live count. |
| security-privacy.html | No live count. While a check-in is open, no one sees a live count. |
| security-privacy.html | The share of the team that answered |
| settings-account-delete.html | Log in with a magic link |
| settings-account-delete.html | Passwordless email log-in. |
| settings-account.html | Log in with a magic link |
| settings-account.html | Passwordless email log-in. |
| settings-notifications.html | Notifications never include individual data, only aggregate results. |
| settings-plan.html | Tied to your team size. If your team passes 50, Brio prompts you to change plan. An open check-in runs to its end, and new ones wait until your team fits or you change plan. |
| settings-privacy.html | No live count. While a cycle is open, no one sees a live count of who has answered. |
| settings.html | Logged in as priya@acme.co |
| settings.html | Your subscription, seats, and invoices |
| settings.html | Name, email, password, log out |
| team-pulse-open.html | It closes at the end of Friday, and the current score appears after that. There is no live count, for anyone, so no one can work out who answered or when. |
| threshold-alert.html | The team is dipping as a group this fortnight. This is a prompt to check in with everyone, not a read on any individual, and it is not a diagnosis of anyone. Acting early is the point: a short, warm message to the whole team usually helps. |
| toast.html | Non-blocking but persistent, next to the thing that failed, keeping the form filled. For errors the user must act on in place, such as an invite-send or submit failure. |
| toast.html | Blocking and modal, until dismissed. For decisions and confirmations, such as ending a program, upgrading, or cookie consent. |
| toast.html | Non-blocking, transient. Sent, saved, copied, and light failures. |
| toast.html | Persistent, in the flow, next to the failure. Form stays filled. |
| toast.html | Blocking, modal. Decisions and confirmations. |
| upgrade.html | Enter your owner's email. The owner dashboard is a paid feature, so on the Free plan you will turn it on before the invite sends. |
| upgrade.html | Turns on the owner dashboard. You can leave without being charged. |

### Stage 12, said to a screen reader on loading screens

| Screen | Text |
|---|---|
| checkin-questions-loading.html | Sending your answers. |
| dashboard-loading.html | Loading your dashboard. |
| team-pulse-loading.html | Loading the team pulse. |
| threshold-alert-loading.html | Loading this alert. |
| onboarding-company-loading.html | Saving your company details. |
| signup-loading.html | Creating your account. |
| program-library-loading.html | Loading the programs. |
| program-detail-loading.html | Loading this program. |
| team-roster-loading.html | Loading your team. |

### After v1.0, audit round 1

*The findings and their numbers are in `design/kit/docs/audit-rounds.md`. Changed in colour only.*

| Finding | File | Was | Now |
|---|---|---|---|
| R2 | checkin-privacy.html | This is the whole of what your manager and the owner ever see: | Your manager and the owner see the team score, its trend, and the share of the team that answered. Your manager also sees who was invited, never who answered. |
| R2 | checkin-privacy.html | They never see: your name, your answer, or any group smaller than 5. | They never see: your name beside an answer, your answer, or any group smaller than 5. |
| R4 | dashboard-open.html | Results appear after it closes. | It closes at the end of Friday, and results appear after that. |
| R4 | team-pulse-open.html | The current score appears after the cycle closes. | It closes at the end of Friday, and the current score appears after that. |
| R5 | dashboard-empty.html, team-pulse-empty.html | none | Invite the team |
| R7 | settings-plan-loading.html | This finishes on its own. | This finishes on its own, then tells you when Growth starts. |
| R8 | program-detail-end.html, toast.html | none | A check-in that is already open still runs to its close, and gives a score if at least 5 people answered. |
| R10 | index.html, home-operator.html, home-owner.html | No account is needed for the first one. | No account is needed. |
| R10 | help.html | people can take their first check-in without creating an account | No account is needed to answer. |
| R10 | help.html | with no account needed the first time | No account is needed. |
| R11 | security-privacy.html, help.html, legal.html | how many people answered | the share of the team that answered |
| R13 | pricing.html | 51 to 200+ people | Made for 51 to 200+ people, open to any team size |
| R14 | check-in-setup.html, -error, program-detail.html, -end, -ended | Emoji | Word scale |
| R15 | checkin-privacy.html, security-privacy.html | team number | team score |
| R16 | checkin-questions-loading.html | On success you go to the confirmation. (and the rest), If sending fails | removed |
| R16 | upgrade.html | If the card is declined, you will not be charged and can try again. | removed |
| R17 | checkin-entry.html | a link in the line | the same words as plain text |
| R18 | payment-failed.html | none | The invite was not sent. |
| R19 | help.html | none | Do employees need an account? No. They open the check-in from the link or with a join code, and no account is needed. |
| R19 | contact.html | Email us directly, When we reply, each said twice | each said once, in the cards beside the form |
| R19 | team-roster.html, -open, -pending, -manage | Resend | Manage, said to a screen reader as "Manage invite" with the name |

### After v1.0, audit round 2

*The findings and their numbers are in `design/kit/docs/audit-rounds.md`. Changed in colour only.*

| Finding | File | Was | Now |
|---|---|---|---|
| R45 | upgrade.html | 10 seats × $5, billed monthly; $50 / month | 18 seats × $5, billed monthly; $90 / month |
| R45 | upgrade.html | none | Free covers up to 10 people. Your team has 18. |
| R45 | invite-owner.html | none | Free covers up to 10 people. Your team has 18, so Starter is $90 / month for 18 seats. |
| R45 | invite-owner-sent.html | Starter is on, $50 / month for 10 seats. | Starter is on, $90 / month for 18 seats. |
| R46 | check-in-setup.html, -error | Send day, optional, with Monday to Friday | The check-in goes out every Monday and closes at the end of Friday. |
| R47 | check-in-setup.html, from a draft or an ended program | The first check-in goes out to your team on the send day you chose. | The first check-in goes out to your team now. |
| R47 | program-detail-ended.html | Reactivate to run this check-in again from the next cycle. | Reactivate to run this check-in again. |
| R48 | program-detail-saved.html | none | Saved. Applies from the next cycle. |
| R51 | program-library.html | none | One program runs at a time. To start another one, end Steady Weeks first. |
| R51 | program-detail-draft-move.html, -money, -ties | none | One program runs at a time. If Steady Weeks is running, end it before you start Move More. (and the other two names) |
| R52 | program-detail-ended.html | this program has finished; Weekly check-in, 1 question, completed | no new check-ins go out; Weekly check-in, 1 question |
| R52 | program-detail-ended.html | none | A check-in that is already open still runs to its close, and gives a score if at least 5 people answered. |
| R53 | settings-privacy.html | none | You also see who was invited, never who answered |
| R53 | settings-privacy.html | Any individual response, name, or who answered | Any individual response, a name beside an answer, or who answered |
| R53 | security-privacy.html, help.html | none | Your manager also sees who was invited, never who answered. |
| R54 | checkin-privacy.html | There is no named list and no individual timeline. | There is no list of who answered and no individual timeline. |
| R55 | onboarding-invite.html, -loading | none | Free covers up to 10 people. With a larger team, new check-ins stop until it fits or you move to a paid plan. |
| R56 | invite-owner-sent.html | Open the owner dashboard | Preview the owner dashboard |
| R56 | owner-dashboard-preview.html | Owner view, aggregate only; Acme Co. - Owner view | Back to dashboard; Preview, what your owner sees |
| R56 | owner-dashboard-preview.html | See the latest monthly digest. | removed on the preview only |
| R58 | help.html | Changes take effect from the next billing cycle. | Moving from Free to a paid plan is charged at once. Other changes take effect from the next billing cycle. |
| R63 | login-deleted.html | Welcome back. Pick up where you left off with your team. | Your account and company data are deleted. |
| R64 | toast.html | Undo | removed |
| R65 | team-roster-manage.html | Resend invite | Resend |
| R66 | program-detail-error.html, -notfound | Back to programs | Browse programs |

## Status

**Voice stage (05) complete.** All 99 product screens speak one voice, written against `voice.md`, audited, and fixed. Global state: 0 em dash, no banned terms, one H1 per page, markup and user content untouched (every wireframe change is a one-for-one text swap). The voice document (Tone, 5 Principles, Dictionary, Forbidden, Microcopy) is the source of truth; this file is the inventory plus the was / now record. `voice.html` is live in the roadmap (active), the Next badge has moved to Concept, and CLAUDE.md and README.md carry the Voice section with Voice = Done.

### Horizon, the first six screens

*D-43. The strings below are what the screens say now. For these six files they replace the rows above.*

| File | String |
|---|---|
| index.html | Employee wellbeing for teams with no HR |
| index.html | See how the team is, not who said it. |
| index.html | Brio runs a weekly check-in for small companies with no HR team. Every answer sinks into one landscape, and that is all anyone can see. |
| index.html | Start free |
| index.html | See how privacy works |
| index.html | One question a week. One honest word back. |
| index.html | You do not need an HR background. Brio recommends a first program, sends the question, reads the answers as a group, and tells you what to do next. |
| index.html | How a week works |
| index.html | Monday |
| index.html | The question goes out. |
| index.html | The team answers from a link in under 30 seconds. No account is needed. |
| index.html | Until Friday |
| index.html | Only fog. |
| index.html | There is no live count, for you or for the owner. No one can work out who answered. |
| index.html | After Friday |
| index.html | The fog lifts. |
| index.html | You get a word, a score, and what it means. It takes at least 5 answers. Under that, the fog stays. |
| index.html | In a hard week |
| index.html | You see the weather turn. |
| index.html | Brio tells you the team is dipping and gives you a message you can send to everyone. |
| index.html | Above the horizon |
| index.html | What you and the owner see. |
| index.html | The team score |
| index.html | Its trend |
| index.html | The share that answered |
| index.html | Under the ground |
| index.html | What no one sees, on any plan. |
| index.html | See exactly what the owner can and cannot see |
| index.html | A name beside an answer |
| index.html | A single answer |
| index.html | Any group smaller than 5 |
| index.html | Start with one program. Each has its own ground. |
| index.html | Steady Weeks |
| index.html | Mental health. A gentle weekly pulse on how the team is really doing. |
| index.html | Move More |
| index.html | Physical. Small movement goals the team shares. Encouragement, never a leaderboard. |
| index.html | Money Calm |
| index.html | Financial. A low-pressure read on how settled the team feels about money. |
| index.html | Team Ties |
| index.html | Social. A sense of how connected people feel to the team. |
| index.html | Start free, upgrade when you are ready |
| index.html | Paid plans add the owner dashboard and the full program library. |
| index.html | See pricing |
| index.html | Free |
| index.html | Up to 10 people, one program |
| index.html | Starter |
| index.html | All programs, trends, and the owner dashboard |
| index.html | $5 / seat / month |
| index.html | Growth |
| index.html | Made for 51 to 200+, open to any team size |
| index.html | $9 / seat / month |
| index.html | Questions people ask |
| index.html | Can my manager see my answer? |
| index.html | Read |
| index.html | Do employees need an account? |
| index.html | What does the owner actually see? |
| index.html | Look up on Friday. |
| index.html | No credit card. Free for up to 10 people. |
| dashboard.html | Your team pulse, week of Aug 3 |
| dashboard.html | Steady |
| dashboard.html | out of 10, up 0.1 from last week |
| dashboard.html | The team is holding steady this week, in line with last. |
| dashboard.html | Share with your owner |
| dashboard.html | View full pulse |
| dashboard.html | Took part |
| dashboard.html | of the team answered. Holding steady over the last five cycles. Aggregate only, never who. |
| dashboard.html | Running now |
| dashboard.html | Steady Weeks |
| dashboard.html | One question, sent on Monday, closed at the end of Friday |
| dashboard.html | Manage |
| dashboard.html | Program library |
| dashboard.html | Browse programs |
| dashboard.html | What your owner sees |
| dashboard.html | Aggregate only. You never see who answered, and neither does your owner. |
| dashboard.html | What your owner can and cannot see |
| dashboard-alert.html | Your team pulse, week of Aug 3 |
| dashboard-alert.html | Dipping |
| dashboard-alert.html | out of 10, down 0.8 from last week |
| dashboard-alert.html | The team has dropped for two weeks in a row. It is worth a look now, before it settles into a pattern. |
| dashboard-alert.html | See what changed |
| dashboard-alert.html | View full pulse |
| dashboard-alert.html | Took part |
| dashboard-alert.html | of the team answered. Participation held steady; the score is what dipped. Aggregate only, never who. |
| dashboard-alert.html | Running now |
| dashboard-alert.html | Steady Weeks |
| dashboard-alert.html | One question, sent on Monday, closed at the end of Friday |
| dashboard-alert.html | Manage |
| dashboard-alert.html | Program library |
| dashboard-alert.html | Browse programs |
| dashboard-alert.html | What your owner sees |
| dashboard-alert.html | Aggregate only. You never see who answered, and neither does your owner. |
| dashboard-alert.html | What your owner can and cannot see |
| dashboard-open.html | Your team pulse, week of Aug 3 |
| dashboard-open.html | Open week |
| dashboard-open.html | This cycle is open. It closes at the end of Friday, and the score appears after that. There is no live count, for anyone, so no one can work out who answered or when. |
| dashboard-open.html | Browse programs |
| dashboard-open.html | What your owner sees |
| dashboard-open.html | Aggregate only. You never see who answered, and neither does your owner. |
| dashboard-open.html | What your owner can and cannot see |
| checkin-questions.html | Question 1 of 1 |
| checkin-questions.html | How has work felt this week? |
| checkin-questions.html | Send answers |
| checkin-questions.html | Your answer joins a team aggregate. A score appears only after the check-in closes, and only if at least 5 people answered. There is no live count. |
| team-roster.html | Your team |
| team-roster.html | Invite your team |
| team-roster.html | Join link |
| team-roster.html | Copy |
| team-roster.html | Or share the join code: |
| team-roster.html | STEADY-OTTER |
| team-roster.html | Invite by email |
| team-roster.html | Send invites |
| team-roster.html | 18 people |
| team-roster.html | The roster is who you invited. It is never linked to who answered what. |
| team-roster.html | Yemi O. |
| team-roster.html | yemi@acme.co |
| team-roster.html | Active |
| team-roster.html | Manage |
| team-roster.html | Sam K. |
| team-roster.html | sam@acme.co |
| team-roster.html | Ana R. |
| team-roster.html | ana@acme.co |
| team-roster.html | Dev P. |
| team-roster.html | dev@acme.co |
| team-roster.html | Invited |
| team-roster.html | 14 more team members |
| team-roster.html | identity used for the invite only |
| team-roster.html | Took part |
| team-roster.html | of 18 answered last cycle. A share, never who. You never see individual answers. |

### Horizon, the second batch

*D-44, 23 December 2026. Strings of these files that are new or reworded. What is not listed is said as before.*

| File | String |
|---|---|
| index.html | Your team pulse, week of Aug 3 |
| index.html | out of 10, up 0.1 from last week |
| index.html | The team is holding steady this week, in line with last. |
| index.html | An example of what you see when a week closes: a word, a score, and the last five weeks. |
| index.html | Set up in under 5 minutes. No credit card. |
| index.html | What no one sees, on any plan. See exactly what the owner can and cannot see |
| index.html | Start with Steady Weeks |
| index.html | Start with Move More |
| index.html | Start with Money Calm |
| index.html | Start with Team Ties |
| index.html | Every plan starts with one program. Starter and Growth open all four. |
| index.html | How many people are on your team? |
| index.html | Covers up to 10 people, your team has 18 |
| index.html | One program, weekly check-in |
| index.html | Aggregate score for the operator |
| index.html | No owner dashboard |
| index.html | Fits your team |
| index.html | $90 a month for 18 people |
| index.html | Choose Starter |
| index.html | Up to 50 people |
| index.html | Full program library and trends |
| index.html | Owner dashboard, aggregate only |
| index.html | $162 a month for 18 people |
| index.html | Choose Growth |
| index.html | Made for 51 to 200+ people, open to any team size |
| index.html | Multi-team aggregation |
| index.html | Advanced trend analytics |
| index.html | Integrations and priority support |
| index.html | Pricing is per seat and billed monthly. The owner does not take a seat. |
| pricing.html | How many people are on your team? |
| pricing.html | Covers up to 10 people, your team has 18 |
| pricing.html | Fits your team |
| pricing.html | $90 a month for 18 people |
| pricing.html | $162 a month for 18 people |
| pricing.html | Pricing is per seat and billed monthly. The owner does not take a seat. |
| pricing.html | What you pay for |
| pricing.html | More answers in the Help center |
| dashboard.html | The team is holding steady this week, in line with last. Nothing needs fixing, so the next step is to show your owner. |
| dashboard-empty.html | Your team pulse, week of Aug 3 |
| dashboard-empty.html | What your owner sees |
| dashboard-empty.html | Aggregate only. You never see who answered, and neither does your owner. |
| dashboard-error.html | What your owner sees |
| dashboard-error.html | Aggregate only. You never see who answered, and neither does your owner. |
| dashboard-error.html | What your owner can and cannot see |
| dashboard-noprogram.html | What your owner sees |
| dashboard-noprogram.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse.html | Team pulse, week of Aug 3 |
| team-pulse.html | out of 10, up 0.1 from last week |
| team-pulse.html | Week by week |
| team-pulse.html | Week of Aug 3 |
| team-pulse.html | Week of Jul 27 |
| team-pulse.html | down 0.2 |
| team-pulse.html | Week of Jul 20 |
| team-pulse.html | up 0.3 |
| team-pulse.html | Week of Jul 13 |
| team-pulse.html | down 0.5 |
| team-pulse.html | Week of Jul 6 |
| team-pulse.html | up 1.2 |
| team-pulse.html | Week of Jun 29 |
| team-pulse.html | down 0.4 |
| team-pulse.html | Week of Jun 22 |
| team-pulse.html | up 0.8 |
| team-pulse.html | Week of Jun 15 |
| team-pulse.html | first check-in |
| team-pulse.html | Took part |
| team-pulse.html | of the team answered. That is above the minimum of 5, so a score can be shown. You never see who answered. |
| team-pulse.html | What your owner sees |
| team-pulse.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse.html | What your owner can and cannot see |
| team-pulse-open.html | Team pulse, week of Aug 3 |
| team-pulse-open.html | Open week |
| team-pulse-open.html | This cycle is open. It closes at the end of Friday, and the current score appears after that. There is no live count, for anyone, so no one can work out who answered or when. |
| team-pulse-open.html | Week by week |
| team-pulse-open.html | Week of Aug 3 |
| team-pulse-open.html | open until the end of Friday |
| team-pulse-open.html | Week of Jul 27 |
| team-pulse-open.html | down 0.2 |
| team-pulse-open.html | Week of Jul 20 |
| team-pulse-open.html | up 0.3 |
| team-pulse-open.html | Week of Jul 13 |
| team-pulse-open.html | down 0.5 |
| team-pulse-open.html | Week of Jul 6 |
| team-pulse-open.html | up 1.2 |
| team-pulse-open.html | Week of Jun 29 |
| team-pulse-open.html | down 0.4 |
| team-pulse-open.html | Week of Jun 22 |
| team-pulse-open.html | up 0.8 |
| team-pulse-open.html | Week of Jun 15 |
| team-pulse-open.html | first check-in |
| team-pulse-open.html | Aggregate only, never who. |
| team-pulse-open.html | What your owner sees |
| team-pulse-open.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse-open.html | What your owner can and cannot see |
| team-pulse-empty.html | Team pulse, week of Aug 3 |
| team-pulse-empty.html | Week by week |
| team-pulse-empty.html | Week of Aug 3 |
| team-pulse-empty.html | fewer than 5 answers, no score |
| team-pulse-empty.html | Week of Jul 27 |
| team-pulse-empty.html | down 0.2 |
| team-pulse-empty.html | Week of Jul 20 |
| team-pulse-empty.html | up 0.3 |
| team-pulse-empty.html | Week of Jul 13 |
| team-pulse-empty.html | down 0.5 |
| team-pulse-empty.html | Week of Jul 6 |
| team-pulse-empty.html | up 1.2 |
| team-pulse-empty.html | Week of Jun 29 |
| team-pulse-empty.html | down 0.4 |
| team-pulse-empty.html | Week of Jun 22 |
| team-pulse-empty.html | up 0.8 |
| team-pulse-empty.html | Week of Jun 15 |
| team-pulse-empty.html | first check-in |
| team-pulse-empty.html | Aggregate only, never who. |
| team-pulse-empty.html | What your owner sees |
| team-pulse-empty.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse-empty.html | What your owner can and cannot see |
| team-pulse-nodata.html | What your owner sees |
| team-pulse-nodata.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse-error.html | What your owner sees |
| team-pulse-error.html | Aggregate only. You never see who answered, and neither does your owner. |
| team-pulse-error.html | What your owner can and cannot see |
| threshold-alert.html | out of 10, down from 7.3 two weeks ago |
| threshold-alert.html | The team went from Steady to Dipping over the last two cycles. A short, warm message to the whole team usually helps. |
| threshold-alert.html | Go to the message |
| threshold-alert.html | Where it comes from |
| threshold-alert.html | Your weekly Mental health check-in |
| threshold-alert.html | Manage |
| threshold-alert.html | What this alert never does |
| threshold-alert-recovered.html | What this alert never does |
| program-library.html | Mental health. A gentle weekly pulse on how the team is really doing. You get a plain-language read; no individual answers are ever shown to anyone. |
| program-library.html | Weekly check-in, 1 question, runs continuously. |
| program-library.html | Three more to choose from |
| program-library.html | Physical. Small movement goals the team shares in aggregate. Encouragement, never a leaderboard. |
| program-library.html | Weekly check-in, 1 question. |
| program-library.html | Financial. A low-pressure read on how settled the team feels about money stress this week. |
| program-library.html | Social. A sense of how connected people feel to the team, reported as a share, never as who. |
| program-library-empty.html | No active program yet. Start with the one Brio recommends for your size. You can switch later. |
| program-library-empty.html | Mental health. A gentle weekly pulse on how the team is really doing. You get a plain-language read; no individual answers are ever shown to anyone. |
| program-library-empty.html | Weekly check-in, 1 question, runs continuously. |
| program-library-empty.html | Three more to choose from |
| program-library-empty.html | Physical. Small movement goals the team shares in aggregate. Encouragement, never a leaderboard. |
| program-library-empty.html | Weekly check-in, 1 question. |
| program-library-empty.html | Financial. A low-pressure read on how settled the team feels about money stress this week. |
| program-library-empty.html | Social. A sense of how connected people feel to the team, reported as a share, never as who. |
| program-detail.html | Mental health. Weekly check-in, 1 question, runs continuously. |
| program-detail.html | The next check-in goes out Monday. |
| program-detail.html | This program carries 1 question. Edit check-in |
| program-detail-saved.html | Mental health. Weekly check-in, 1 question, runs continuously. |
| program-detail-saved.html | The next check-in goes out Monday. |
| program-detail-saved.html | This program carries 1 question. Edit check-in |
| program-detail-ended.html | Mental health. Weekly check-in, 1 question. |
| program-detail-ended.html | No new check-ins go out. |
| program-detail-draft.html | Mental health. Weekly check-in, 1 question, not started. |
| program-detail-draft.html | Finish the check-in to activate. |
| program-detail-draft-move.html | Physical. Weekly check-in, 1 question, not started. |
| program-detail-draft-move.html | Finish the check-in to activate. |
| program-detail-draft-move.html | A draft never sends anything to the team until you activate it. One program runs at a time. If Steady Weeks is running, end it before you start Move More. |
| program-detail-draft-money.html | Financial. Weekly check-in, 1 question, not started. |
| program-detail-draft-money.html | Finish the check-in to activate. |
| program-detail-draft-money.html | A draft never sends anything to the team until you activate it. One program runs at a time. If Steady Weeks is running, end it before you start Money Calm. |
| program-detail-draft-ties.html | Social. Weekly check-in, 1 question, not started. |
| program-detail-draft-ties.html | Finish the check-in to activate. |
| program-detail-draft-ties.html | A draft never sends anything to the team until you activate it. One program runs at a time. If Steady Weeks is running, end it before you start Team Ties. |
| team-roster-open.html | 18 people |
| team-roster-open.html | Took part |
| team-roster-open.html | Open |
| team-roster-pending.html | 4 invited |
| team-roster-pending.html | Took part |
| team-roster-pending.html | for the first answers. Invites are out. A score appears after the cycle closes, if at least 5 people have answered. |
| team-roster-empty.html | No one has joined yet. Your team pulse appears after a cycle closes with at least 5 answers. |
| team-roster-empty.html | Who sees this |
| index.html, pricing.html | Covers your whole team |
| index.html, pricing.html | Covers up to 50 people, your team has 51 |

### Horizon, the third batch

*D-45, 23 December 2026. Strings of these files that are new or reworded. What is not listed is said as before.*

| File | String |
|---|---|
| checkin-already.html | You are done for this cycle. You will be invited again next cycle. |
| checkin-entry.html, checkin-expired.html | Join code |
| checkin-privacy.html, owner-dashboard-preview.html, owner-dashboard.html, owner-digest.html, share-owner.html | 7.7 Jul 6 |
| checkin-privacy.html, owner-dashboard-preview.html, owner-dashboard.html, owner-digest.html, share-owner.html | 7.2 Jul 13 |
| checkin-privacy.html, owner-dashboard-preview.html, owner-dashboard.html, owner-digest.html, share-owner.html | 7.5 Jul 20 |
| checkin-privacy.html, owner-dashboard-preview.html, owner-dashboard.html, owner-digest.html, share-owner.html | 7.3 Jul 27 |
| checkin-privacy.html, owner-dashboard-preview.html, owner-dashboard.html, share-owner.html | 7.4 Aug 3 |
| checkin-submit-error.html | Still not working? |
| checkin-submit-error.html | Wait a moment, then try again. Your answers stay saved, so you can come back to this link. |
| invite-send-error.html, onboarding-invite-loading.html, onboarding-invite.html | A score needs at least 5 answers. |
| link-expired.html, login-deleted.html, login-error.html, login-loading.html, login.html, magic-link-sent.html, reset-password-error.html, reset-password-loading.html, reset-password-request-error.html, reset-password-request-loading.html, reset-password-request-sent.html, reset-password-request.html, reset-password-success.html, reset-password.html, signup-error.html, signup-loading.html, signup.html | You see the team. Never a person. |
| onboarding-company-error.html, onboarding-company-loading.html, onboarding-company.html, onboarding-program-error.html | Set up in under 5 minutes. |
| onboarding-program-error.html | Could not pick one automatically. Brio still marks the ones that fit a team of 10 to 24. |
| onboarding-program.html | Mental health. A gentle weekly pulse on how the team is really doing. You get a plain-language read; no individual answers are ever shown to anyone. |
| onboarding-program.html | Weekly check-in, 1 question, runs continuously. Employees answer in under 30 seconds. |
| owner-dashboard-empty.html, owner-dashboard-preview.html, owner-dashboard.html | What you can see |
| owner-dashboard-empty.html | The aggregate score, the trend, participation as a share, after a cycle closes with at least 5 answers. |
| owner-dashboard-empty.html, owner-dashboard-preview.html, owner-dashboard.html | What you cannot see |
| owner-dashboard-empty.html, owner-dashboard-preview.html, owner-dashboard.html | Individual responses, names, who answered, any drill-down, or any sub-group below 5. |
| owner-dashboard-preview.html, owner-dashboard.html | Team wellbeing is steady this week, in line with recent weeks. This is the whole team read, not any one person. |
| owner-dashboard-preview.html, owner-dashboard.html | Took part |
| owner-dashboard-preview.html, owner-dashboard.html | of the team answered. A share of the team, never who. |
| owner-dashboard-preview.html, owner-dashboard.html | The aggregate score, the trend, participation as a share. |
| owner-dashboard.html | Every month |
| owner-dashboard.html | Updated this cycle. This read takes under two minutes. |
| owner-dashboard.html | See the latest monthly digest |
| owner-digest.html | Your Acme team wellbeing, July |
| owner-digest.html | Team wellbeing, July |
| owner-digest.html | 7.4 out of 10, up from 6.5 in June |
| owner-digest.html | The team held steady through July. |
| owner-digest.html | 6.5 Jun 29 |
| share-owner.html | Your team's pulse is holding steady, a good moment to share this with your owner. The owner dashboard is a paid feature. You turn it on when you invite your owner. |
| share-owner.html | Acme Co. - Owner view |
| share-owner.html | 7.4 out of 10 |
| checkin-entry.html | It takes under 30 seconds, and no account is needed. Your name is never shown with your answers. No named responses, no individual timeline. |

### Horizon, the fourth batch

*D-46, 23 December 2026. Strings of these files that are new or reworded. What is not listed is said as before, though a sentence may stand in another place: on 0.0 for a logged-in person, 1.3, 1.5 and 1.8 the hero keeps one short sentence and the rest of it opens the first section.*

| File | String |
|---|---|
| home-operator.html, home-owner.html, cookie-consent.html, cookie-consent-manage.html | See how the team is, not who said it. |
| home-operator.html | Steady Weeks |
| home-operator.html | Mental health. A gentle weekly pulse on how the team is really doing. |
| home-operator.html | Move More |
| home-operator.html | Physical. Small movement goals the team shares. Encouragement, never a leaderboard. |
| home-operator.html | Money Calm |
| home-operator.html | Financial. A low-pressure read on how settled the team feels about money. |
| home-operator.html | Team Ties |
| home-operator.html | Social. A sense of how connected people feel to the team. |
| home-operator.html | Browse programs |
| contact.html | Other ways to reach us |
| contact-sent.html | You see the team. Never a person. |
| contact-error.html | Check Help first |
| security-privacy.html | 5 What the owner sees. A team score, a trend, and participation, listed in full above. |
| segment-landing.html | Start with Steady Weeks |
| cookie-consent.html, cookie-consent-manage.html | Brio runs a weekly check-in for small companies with no HR team. Every answer sinks into one landscape, and that is all anyone can see. |
| cookie-consent.html, cookie-consent-manage.html | Start free See how privacy works |
| cookie-consent.html, cookie-consent-manage.html | One question a week. One honest word back. |
| cookie-consent.html, cookie-consent-manage.html | You do not need an HR background. Brio recommends a first program, sends the question, reads the answers as a group, and tells you what to do next. |
| settings-account.html, settings-account-delete.html | Account details |
| check-in-setup-loading.html | Questions, pick 1 to 3 |
| check-in-setup-loading.html | Cadence |

Gone with the old look: "Employee wellbeing, without surveillance" and its paragraph behind the cookie banner (the banner now stands over 0.0 as it is), the eyebrows "Help center" and "Contact and support", which repeated the H1, and "Employee wellbeing for teams with no HR" on the home of a logged-in person, where the greeting stands.

### Audit round 3

*D-49, 23 December 2026. Strings that are new or reworded.*

| File | String |
|---|---|
| dashboard-open.html | and the score appears after that. |
| dashboard-first.html | First week. The first check-in is out. It closes at the end of Friday, and your first score appears after that, if at least 5 people answer. There is no live count, for anyone. / See who is invited |
| dashboard-first-noinvite.html | No invites. Your program is ready, and nobody has been invited yet. Invite at least 5 people, so that a score can be shown. / Invite the team |
| dashboard-shared.html | Nothing needs fixing, and your owner sees the same read. |
| team-pulse-dip.html | The team has dropped for two weeks in a row. A short, warm message to everyone usually helps. |
| threshold-alert-recovered.html | The team pulse has come back up since the alert of Aug 3. Nothing needs action now. |
| share-owner-dip.html | The team is dipping. Your owner can hear it from you now, with what you are doing about it. |
| share-owner-access.html | Your owner has access. marcus@acme.co sees the team score, the trend, and what share of the team answered. Never who. / Who has access / Revoke access |
| share-owner-revoke.html | Revoke access? marcus@acme.co will no longer open the owner dashboard, and the monthly digest stops. Your plan stays as it is. You can invite an owner again at any time. / Keep access |
| owner-dashboard.html | What you see. Never individual responses, names, or who answered. Never any drill-down, or any sub-group below 5. / A short read of the month by email. It takes under two minutes. |
| owner-dashboard-dip.html | The team has dropped for two weeks in a row. Your operator has the same read and a message for everyone. This is the whole team, not any one person. |
| owner-digest-dip.html | The team dropped at the start of August and stayed low. The last week was a little higher. |
| owner-digest-preview.html | Preview, what your owner receives every month |
| settings-plan-free.html | Nothing is billed. Your team has 18 people, so new check-ins wait until it fits or you upgrade. / No invoices yet. You have not been charged. / Upgrade to Starter |
| settings-notifications.html | Weekly, sent to everyone on Thursday. |
| settings-account-delete.html | Your plan. It ends now, and there are no further charges / Your owner's access. It ends now / An open check-in. It closes now, and its link stops working |
| checkin-entry.html | If it has expired, the next check-in brings a new one. |
| checkin-expired.html | If you answered, your answer was counted with the team. / The next check-in brings a new link, on Monday. |
| checkin-privacy.html | No one sees your answer, not your manager and not the owner. It joins the answers of at least 5 people, and only the team score is ever shown. / Read the five promises |
| checkin-questions.html | Where your answer goes |
| help.html | No answer matches. Try another word, or contact support below. |
| onboarding-program.html | The program you chose. You picked Money Calm. Confirm it, or browse other programs. |
| upgrade.html | Turns on the owner dashboard and the full pulse with trends, for up to 50 people. You can leave without being charged. |
| public pages, phone | Menu |
| check-in-setup.html, Move More | Did you find time to move this week? / How easy was it to step away from your desk? / Did the shared goal feel within reach? |
| check-in-setup.html, Money Calm | How settled did you feel about money this week? / How clear is your pay and what comes with it? / Do you know who to ask about pay? |
| check-in-setup.html, Team Ties | How connected did you feel to the team? / Did you feel supported this week? / Did you talk with someone outside your usual work? |

### The team list, the owner and the setup library

*D-51, 23 December 2026. Strings that are new or reworded.*

| File | String |
|---|---|
| team-roster.html | Active means that a person has opened the invite, not that they answered. It changes on Mondays, for everyone at once. |
| team-roster.html, after an action | {name} is no longer on the team. / The invite for {name} is revoked. / The invite went to {email} again. |
| team-roster-member.html | Manage {name} / Copy join link / Remove from team |
| team-roster-remove.html | Remove {name} from the team? They get no more check-ins. Past answers stay in the team score: they were never kept by name, so Brio cannot tell which are theirs. On a paid plan, your next invoice has one seat less. You can invite them again at any time. / Keep on the team |
| team-roster-revoke.html | Revoke the invite for {name}? The invite sent to {email} stops working. You can invite them again at any time. / Keep invite |
| onboarding-library.html | Choose your first program. Four programs, and one runs at a time. You can change it later. / Choose |
| owner-invite.html | Priya gave you access to the Acme team read. You can now see how the team is: one score, its trend, and what it means. It takes under two minutes. / See the team read / The link works for 7 days. No password is needed. If you do not know Priya, ignore this email. |
| owner-welcome.html | Welcome, Marcus. Priya opened the Acme Co. team read for you. It is one page, and it takes under two minutes. / Open the dashboard / There is no password to set. Next time, enter marcus@acme.co on the log in page, and Brio emails you a link. |
| login-owner.html | You are logged out. To come back, ask for a link. / Email me a link / Log in with a password instead |
| owner-dashboard.html, -empty, -dip | Aggregate only / Log out |
| contact.html | Enter your name. / Enter an email we can reply to, like you@company.com. / Write your message. |

### The last screens of the audit

*D-52, 23 December 2026. Strings that are new or reworded.*

| File | String |
|---|---|
| checkin-preview.html | Preview, nothing is sent. Question 1 of 1 / Back to check-in setup / Back to Privacy center / What they read first / Under it, five promises say how the answer is protected. The team can leave without answering. |
| onboarding-invite.html, team-roster.html | The invite went to {email}. / Enter a work email, like name@company.com. |
| dashboard-free.html, team-pulse-free.html | The team is steady this week. / Free shows the score of the last check-in. Starter adds the trend: every week beside the ones before it, and the owner dashboard. / Upgrade to Starter / View team pulse |
| owner-email.html | Email settings / Monthly digest. One email a month: the score, its trend, and what it means. / The next digest comes at the start of September. / You are unsubscribed. The digest stops now, and the dashboard stays open to you. |
| signup.html, from a plan | You chose Starter, $5 / seat / month. / You chose Growth, $9 / seat / month. / Setup starts on Free, and you upgrade in Settings when you are ready. |
| magic-link-sent.html, from sign up | Opened the link already? Continue to setup. / Back to sign up |
| checkin-left.html | You can close this tab. No answer was recorded, and no one is told that you left. The check-in stays open until the end of Friday. / Back to the check-in |

### The audit of 29 December 2026

*D-55. Strings that are new or reworded, and strings the screens carried and this file had missed. A row with "in the prototype, by script" is written by `design/_nav.js`; in the application it is the same screen with other data.*

| File | String |
|---|---|
| index.html | Every plan runs one program at a time, and you can choose any of the four. |
| index.html, pricing.html | Full pulse with trends |
| pricing.html | Simple, transparent pricing for employee wellbeing, per seat. Start free for up to 10 people with any one program and a weekly check-in. Upgrade for trends and the owner dashboard. No demo and no sales call. |
| help.html | Paid plans add trends and the owner dashboard; pricing is per seat. |
| segment-landing.html | Four programs, for mental, physical, financial, and social wellbeing, are open on every plan. One runs at a time. See pricing. |
| home-owner.html | Dashboard |
| signup-error.html | This email already has an account. Log in instead / Create account |
| contact-sent.html | Message sent / What happens next |
| onboarding-program-error.html | Your recommended program / Could not pick one automatically. Brio still marks the ones that fit a team of 10 to 24. / Browse programs |
| dashboard-free.html | Your program |
| dashboard-free.html, team-pulse-free.html | New check-ins wait. Your team has 18 people and Free covers up to 10, so they start again when it fits or you upgrade. |
| team-pulse.html, team-pulse-dip.html, team-pulse-free.html | Team pulse out of 10, week of {date} |
| team-pulse.html / team-pulse-dip.html / team-pulse-free.html | Steady, up 0.1 from last week / Dipping, down 0.8 from last week / Steady this week |
| program-library.html, program-library-empty.html | Choose |
| share-owner.html | Team wellbeing is steady this week. Your owner sees this read, the trend, and how much of the team answered. |
| share-owner.html, share-owner-dip.html, on a paid plan, in the prototype, by script | Your plan includes the owner dashboard. |
| invite-owner.html, on a paid plan, in the prototype, by script | Enter your owner's email. Your plan includes the owner dashboard, so there is nothing more to pay. / Send invite |
| upgrade.html, to Growth, in the prototype, by script | Upgrade to Growth / Turns on the owner dashboard, the full pulse with trends, multi-team, and integrations, for a team of any size. You can leave without being charged. / {n} seats x $9, billed monthly |
| settings-plan-free.html | Upgrade / 18 people on a plan for 10 / Starter covers up to 50 people, $90 / month for 18 seats. |
| settings-plan.html and its dialogs | 18 of 50 seats used |
| settings-plan-confirm.html, -downgrade.html, -error.html, -growth-starter.html, -growth-free.html, with a change planned, in the prototype, by script | Keep the change to {plan} |
| settings-notifications.html | Alert when the team dips |
| checkin-questions-loading.html | This takes a moment. It finishes on its own, and your answer is only recorded once. When it is sent, you see the confirmation. |
| every Copy button | Copied, for two seconds, only when the text is on the clipboard |
| reset-password.html | Show / Hide |
| onboarding-invite-sent.html, team-roster-sent.html | The invite went to {email}. |
| share-owner-access.html, share-owner-revoke.html | Owner, invited on {date} / Sent to the same address / The owner dashboard is part of Starter. See your plan. |
| threshold-alert.html / threshold-alert-recovered.html | 5.9 out of 10, down from 7.3 two weeks ago / 7.3 out of 10, up from 5.9 on Aug 3 |
| dashboard-first.html, dashboard-first-noinvite.html | Your team pulse, first week |
| owner-email.html | Emails from Brio / For {email}. |
| owner-invite.html | {name} runs wellbeing at {company}. |
| owner-welcome.html | You see the team score, its trend, and what share of the team answered. |
| checkin-privacy.html | No live count while the check-in is open. The owner sees the team score, the trend, and what share of the team answered. |
| settings-privacy.html | You also see who was invited, never who answered / Any individual response, a name beside an answer, or who answered |
| legal.html | Brio uses necessary cookies to run the site and keep you logged in. With your consent it also uses analytics cookies, to see how the site is used. It does not use advertising cookies. |
| pricing.html, the card of Free for a logged-in operator, in the prototype, by script | See your plan |

### The audit of 31 December 2026

*D-59. Strings that are new or reworded, and strings the screens carried and this file had missed. "By script" means `design/_nav.js`, as above.*

| File | String |
|---|---|
| maintenance.html | Expected back on Aug 7 by about 14:00 UTC |
| share-owner-dip.html | Team wellbeing has dropped for two weeks in a row. Your owner sees this read, the trend, and how much of the team answered. |
| owner-invite.html | Priya Nair runs wellbeing at Acme Co. with Brio. You can now see how the team is: one score, its trend, and what it means. It takes under two minutes. |
| program-detail-draft-money.html | A low-pressure read on how settled the team feels about money stress this week. One short check-in each week, in the Financial category. The team answers in under 30 seconds. You read an aggregate pulse; no individual answers are ever shown to anyone. |
| program-detail-draft-ties.html | A sense of how connected people feel to the team, reported as a share, never as who. One short check-in each week, in the Social category. The team answers in under 30 seconds. You read an aggregate pulse; no individual answers are ever shown to anyone. |
| team-roster.html and its dialogs, after a cycle with fewer than 5 answers, by script | No share / The last cycle closed with fewer than 5 answers. That way no single answer can be singled out. |
| share-owner.html, with no closed read, by script | An example of the owner's view. Aggregate only, never who. |
| settings-plan-growth-scheduled-starter.html, a team of more than 50, by script | New check-ins stop on that date until your team roster has 50 people or fewer. |
| every invoice, as a PDF, by script | Brio / Invoice, {date} / Billed to: {company}, {email} / {plan}, {n} seats, one month / Total: {sum} / A sample from the Brio prototype. No payment was made. |
| threshold-alert.html and its states, title of the page | What changed - Brio |
