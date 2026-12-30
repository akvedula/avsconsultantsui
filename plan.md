# AVS Consultants LLC: website rebuild plan

Rebuild https://www.avsconsultantsllc.com/ (Wix) as a React site hosted on AWS.

Status: **setting up AWS hosting**, without the form backend. Steps are in [infra/README.md](infra/README.md). Site reviewed 2026-12-27.

## 1. What exists today

| URL                                 | Content                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| `/`                                 | Hero, company identifiers, services, contact form, map area, newsletter signup |
| `/book-online`                      | Two bookable services, 1 hour each                                             |
| `/service-page/technology-services` | Name, duration, address, Book Now. No description                              |
| `/service-page/corporate-services`  | Same, no description                                                           |

**Content to carry over**

- Tagline: "Success Begins with a Single Choice"
- Technology Services: FPGA Porting, ASIC Verification, Web Design
- Corporate Services: Office Supplies
- Identifiers: FEIN 88-0655502, CAGE 9EDT0, CA Certification ID 2030853, DUNS 060451241
- Contact: avsconsultantsllc@gmail.com, 408-621-5125, 117 Toiyabe Ct (no city, state or ZIP shown)
- Contact form: name*, email*, phone, address, subject, message

**Problems worth fixing**

- Services are only named, never explained, so buyers can't judge fit.
- The contact form is headed "Are you interested in joining us?", which reads as recruiting.
- DUNS is outdated: the federal government replaced it with the SAM.gov Unique Entity ID (UEI) on April 4, 2022.
- FEIN is public. Buyers rarely need it before a W-9, and publishing it adds fraud risk.
- No page has a meta description, and titles read "Avs Consultants Llc".
- There is no logo, and the newsletter block is still titled "Subscribe Form".

**Domain and email**

- The domain is registered through Wix, uses Wix nameservers, and expires 2027-04-22.
- MX and SPF records point to Google, but the owner confirmed there is no email on this domain.
- No DMARC record was found.

## 2. Questions

### Needed before building

1. **Main audience:** government buyers, semiconductor companies, or local businesses? **Answered: office supplies is the main focus right now.** Technology services come second. Clients are government agencies: school districts, sheriff's offices and state government buildings. **Never name clients on the site**, only the types of agency. Deliveries are mostly in the Bay Area, and also in other parts of California, mainly Sacramento.
2. **Services:** _Office supplies answered:_ mostly stationery, plus devices (headphones, printers, flash drives), cleaning products (tissues, wipes) and, from a recent order, wheelchairs. Some orders ship directly to the client and some are delivered in person. _Still open for technology services:_ is the list still right? For each, what do you deliver, and are there past projects, tools or clients you can name?
3. **Booking:** do people use it? _Suggested: replace it with "Request a consultation" through the contact form, or link to Calendly or Google Calendar._
4. **Newsletter:** do you send one? _Suggested: remove it._
5. **"Joining us":** is that form for clients, job applicants, or both? _Assumed: clients._
6. **Identifiers:** what is your UEI? **Answered: CLCVAEQ9MCB4.** What is the CA certification (Small Business, DVBE, other), and is it current? OK to remove FEIN and DUNS?
7. **Address:** is 117 Toiyabe Ct an office or a home? _Suggested: show only city and state if it is a home._ The business card says Livermore, CA. **Answered: city and state only, and no personal names on the site.**
8. **Brand:** do you have a logo? Keep the navy, or start fresh? **Answered: the logo and colors come from the business card.** `public/logo.webp` was extracted from the card image, as there is no SVG original.

### Needed before launch

9. Do you use email at @avsconsultantsllc.com, and is Google Workspace billed through Wix? **Answered: no email on this domain.**
10. Do you already have an AWS account? Which inbox should receive form messages? **Answered: the account exists. The form comes after launch; email buttons are used until then.**
11. Is there data to export from Wix first (contacts, bookings, subscribers, form submissions)? **Answered: no.**

## 3. Proposed site

| Route                  | Purpose                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `/`                    | Clear headline, services, credentials strip, reasons to choose AVS, call to action |
| `/services/technology` | FPGA porting, ASIC verification, web design: problem, deliverables, process        |
| `/office-supplies`     | **Built.** Examples of what we deliver, how to order, delivery                     |
| `/government`          | Capability statement: UEI, CAGE, certifications, NAICS codes, PDF download         |
| `/about`               | Company story and people                                                           |
| `/contact`             | Short form, email, phone                                                           |
| `/privacy`             | How form data is used                                                              |
| 404                    | Links back to the main pages                                                       |

`/government` and `/about` ship only if there is real content for them. Missing facts will be marked as placeholders and never invented.

**Redirects (301):** `/book-online` to `/contact`; `/service-page/technology-services` to `/services/technology`; `/service-page/corporate-services` to `/office-supplies`.

## 4. Design direction

Colorful, confident and practical. Built with the `frontend-design` skill in `.claude/skills/`.

- **Color:** navy, blue and silver, matched to the business card. Brushed silver marks key sections and one light blue is used for highlights. No orange or purple: the owner found an earlier version too close to FedEx.
- **Type:** Mona Sans throughout, set wide and bold for headings. Self-hosted.
- **Signature visual:** an illustrated display of items we deliver, ending with "anything else your office needs". An interactive chip explains FPGA porting further down.
- **Ordering:** clients email the brand and product code, then AVS finds the item and quotes a price. No item pickers, quantities or cart: the owner rejected that approach. Items shown are examples, never a full catalog.
- **Layout:** office supplies leads, then procurement details, technology services and contact.
- **Motion:** only in response to the visitor. Disabled for visitors who prefer reduced motion.
- **Accessibility:** WCAG 2.2 AA, full keyboard support, designed for phones first.
- **Images:** existing photos are stock. Confirm licensing before reusing any outside Wix.

Dark mode is left out of the first release.

## 5. Technology

| Area    | Choice                                    | Why                                                                                   |
| ------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| App     | React, TypeScript, Vite                   | Standard, fast, easy to maintain                                                      |
| Routing | React Router with build-time prerendering | Real HTML for every page, which helps search and link previews, with no server to run |
| Styling | Tailwind CSS with design tokens           | Consistent and quick to adjust                                                        |
| Content | Typed files in `app/content/`             | Edit text without touching components                                                 |
| Tests   | Vitest, Playwright, axe                   | Covers the form, routes, redirects and accessibility                                  |

Local Node is 18.19.0. Vite needs 20.19+ or 22.12+, so **Node must be upgraded first**.

```text
app/
  components/   shared UI
  content/      services, company details
  routes/       one file per page
  styles/       tokens and global CSS
infra/          AWS CDK
services/contact/   form handler
public/         icons, fonts, capability statement PDF
tests/
```

## 6. AWS hosting

```text
Visitor -> CloudFront -> private S3 bucket (site files)
                      -> /api/contact -> API Gateway -> Lambda -> SES -> your inbox
```

- **Hosting:** S3 and CloudFront, with an ACM certificate and Route 53 DNS.
- **Cost:** CloudFront's Free flat-rate plan lists 1M requests and 100 GB per month, which should be ample. Expect little or no monthly cost beyond the domain; confirm against AWS pricing at setup.
- **Form protection:** server-side validation, a hidden spam trap field and rate limiting. Messages are emailed, not stored.
- **Deployment:** GitHub Actions tests every pull request and deploys `main`, using short-lived AWS credentials (OIDC) with no stored keys.
- **Safeguards:** billing alert, form error alarm, security headers.

**Alternative:** Amplify Hosting is simpler to set up but gives less control. Choose it if you would rather manage hosting in a console than in code.

## 7. Phases

| Phase         | Work                                         | Done when                                               |
| ------------- | -------------------------------------------- | ------------------------------------------------------- |
| 0. Decide     | Answer section 2; upgrade Node               | Scope and content agreed                                |
| 1. Foundation | Project setup, design tokens, layout, CI     | Empty site builds and passes checks                     |
| 2. Homepage   | Full homepage                                | **You approve the design**                              |
| 3. Pages      | Remaining pages, form UI, SEO, redirects     | All content reviewed by you                             |
| 4. AWS        | Infrastructure, form backend, deployment     | Preview URL works and a test message arrives            |
| 5. Quality    | Accessibility, performance, browsers, phones | Lighthouse 95+ in every category, no serious axe issues |
| 6. Launch     | Domain cutover                               | Live site, form and email all verified                  |

## 8. Launch and domain

Move DNS first and the registration later, so two risky changes don't overlap.

1. Export Wix data and all Wix DNS records.
2. Create the Route 53 zone. The domain has no email, so the Google MX records are dropped, and SPF and DMARC reject all mail. Keep the site verification record.
3. Issue the TLS certificate and test everything on the CloudFront URL.
4. Switch the domain to Route 53 nameservers in Wix. Wix says to unassign the domain from the site first and that propagation can take up to 48 hours, so pick a quiet period.
5. Verify the site, redirects and email buttons. Submit the new sitemap to Google Search Console.
6. Transfer the registration out of Wix, well before it expires on 2027-04-22. Transfers can take about 7 days. Changing registrant contact details can trigger a 60-day transfer lock, so avoid that beforehand.
7. Cancel Wix **only after** the transfer completes and email billing is confirmed separate.

**Rollback:** reset the nameservers to Wix's defaults and reassign the domain to the Wix site. Keep the Wix site until step 7.

## 9. Out of scope for the first release

Blog, CMS, user accounts, payments, online store, custom booking system.

## References

- [Wix: changing nameservers](https://support.wix.com/en/article/changing-nameserver-ns-records-for-a-wix-domain)
- [Wix: transferring a domain away](https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749)
- [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/)
- [React Router prerendering](https://reactrouter.com/how-to/pre-rendering)
- [Vite requirements](https://vite.dev/guide/)
- [GSA: switch from DUNS to UEI](https://origin-www.gsa.gov/about-us/newsroom/news-releases/gsa-systems-switch-to-unique-entity-id-sam-on-april-4-2022-03162022)
