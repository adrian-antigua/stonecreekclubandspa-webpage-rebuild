# Launch checklist: stonecreekclubandspa.com from HubSpot to Vercel Pro

Written 2026-12-23. Each item names who does it: **Club**, **Adrian**, **DNS owner** (whoever
controls the domain) or **Claude** (code changes in this repo). Work top to bottom; a phase should be
finished before the next one starts.

Already done in the repo: the new site, redirects for every old URL in HubSpot's sitemap
(`config/legacy-redirects.ts`), forms emailed to staff behind a switch (no HubSpot), Club Automation court
links, the GA4 cookie banner, and the privacy, cookie and terms pages.

---

## Phase 1: Access and decisions (start now)

- [ ] **Club**: find who holds the login for the domain account. Public records (checked
      2026-12-28) show the domain is registered at **Domain.com** (Network Solutions), with DNS on
      **Dotster** name servers (Dotster is part of Domain.com). HubSpot doesn't host the DNS; it
      only has records pointing at it. Get the login, or a person who can edit records on cutover
      day. Nothing else can launch without this.
- [ ] **Club**: **renew the domain now**. It expires **2027-01-18**. Turn on auto-renew, and confirm
      the account's contact email still reaches someone at the club.
- [ ] **Note:** club email runs through Barracuda (the MX records). Leave those records untouched.
- [ ] **Club**: create a **Vercel** Pro team (vercel.com, about $20 per seat per month plus usage)
      and a **Resend** account (resend.com, for the form emails; the free plan should cover them).
      Use a shared club address such as an office or admin email, not a personal one. Invite
      Adrian to both. The club owns the accounts and the billing. The GitHub repo stays with Adrian.
- [ ] **Club**: confirm who has admin access to the Google Analytics property G-KQHD1J7841, and add
      Adrian.
- [ ] **Club**: find out who added the insiderdata360online.com script to the current site, and
      whether anything depends on it. It is not carried over.
- [ ] **Club**: tell whoever runs Google Ads and Facebook/Instagram ads that the new site has
      no Google Ads or Meta tracking. Conversion tracking for those ads stops at launch unless the
      club decides to add it back (it would need its own consent option and a privacy policy update).
- [ ] **Club**: say how Perch would be hosted. It is a PHP CMS, and Vercel doesn't run PHP for this
      site. This doesn't block launch.

## Phase 2: Content sign-off

- [ ] **Club**: answer the remaining `[TBD]` items (listed in `README.md`). **Claude** fills them in.
- [ ] **Club (lawyer)**: review `/privacy`, `/terms` and `/cookies`, including the `[TBD]`s there
      (data retention, disclaimers, providers list).
- [ ] **Club**: approve the form success message: "Thank you. Your request was sent, and we'll be in
      touch soon."
- [ ] **Club**: supply photos, or confirm photo releases, for the placeholder blocks and staff
      photos.
- [ ] **Club**: review every page on the Vercel copy, on a phone and on a computer, and sign off.

## Phase 3: HubSpot inventory (Adrian, logged in to HubSpot)

- [ ] Export the list of website pages, landing pages and blog posts. Send Claude any live URL that
      isn't covered by `config/legacy-redirects.ts`, which was built from the 2026-12-12 sitemap.
- [ ] Export HubSpot's own URL redirects (Settings → Content → Domains & URLs → URL Redirects).
      **Claude** adds any that are missing.
- [ ] List the File Manager files people link to (PDFs, menus, schedules at
      `stonecreekclubandspa.com/hubfs/...`). Those links break when the domain moves. **Claude**
      either copies them into the site or redirects `/hubfs/` to HubSpot's file address.
- [ ] For the three HubSpot forms (Request More Information, email signup, employment), note who
      gets the notification emails today. **Club** confirms those people (or new ones) as the staff
      addresses for website requests and for job applications.
- [ ] Note any HubSpot workflows (automatic follow-up emails) that run after a form. They stop at
      launch; the club decides whether staff follow up by hand instead.
- [ ] **Export everything before HubSpot is cancelled**: contacts, the email-updates list, past
      form submissions and job applications (with résumés).
- [ ] Settings → Domains & URLs: write down which domains are connected and what each is for
      (website or email sending). Note the email-sending DNS records HubSpot lists. Those stay.
- [ ] Check HubSpot marketing emails, templates and CTAs for links to site pages that the
      redirects don't cover.

## Phase 4: Get Vercel ready (about a week before)

- [ ] **Adrian**: move the Vercel project into the club's Pro team (Project → Settings → Transfer),
      and make sure Vercel's GitHub app can still reach the repo.
- [ ] **Adrian**: in the Vercel project, Settings → Domains, add `www.stonecreekclubandspa.com` as
      primary and `stonecreekclubandspa.com` set to redirect to www. Note the DNS values Vercel shows.
      Don't change DNS yet.
- [ ] **Adrian**: in the club's Resend account, add the
      domain `stonecreekclubandspa.com`. Resend shows a few DNS records (on a `send.` subdomain
      plus a `resend._domainkey` record). **DNS owner** adds them at Domain.com/Dotster. They don't
      touch the club's existing email records. Wait for Resend to show the domain as verified.
- [ ] **Adrian**: create a Resend API key (sending access only).
- [ ] **Claude**: handle the `/hubfs/` files and any extra redirects from Phase 3.
- [ ] **Claude**: run a redirect test of every old URL against the Vercel copy. Each should return
      the page, or a permanent redirect to the right page.
- [ ] **Claude**: once the real domain is attached, make the `.vercel.app` address redirect to it,
      so there's only one copy for Google to find.
- [ ] **DNS owner**: export or screenshot all current DNS records. This is the rollback copy.
- [ ] **DNS owner**: 48 hours before cutover, lower the TTL on the `www` and root (`@`) records to
      300 seconds.
- [ ] **Club**: pick the cutover time: a weekday morning, with someone from the club reachable.

## Phase 5: Cutover day

- [ ] **Adrian**: in Vercel → Settings → Environment Variables, **Production only**, add:
      - `NEXT_PUBLIC_FORMS_LIVE` = `true`
      - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-KQHD1J7841`
      - `NEXT_PUBLIC_SITE_URL` = `https://www.stonecreekclubandspa.com`
      - `RESEND_API_KEY` = the key from Resend (mark it Sensitive)
      - `FORMS_FROM` = `Stone Creek Website <forms@stonecreekclubandspa.com>`
      - `FORMS_TO_INTEREST` = the staff address(es) for visit requests
      - `FORMS_TO_EMPLOYMENT` = the staff address(es) for job applications

      Then redeploy production. These settings only take effect at build time.
- [ ] **DNS owner**: change only the website records to the values Vercel showed:
      - root `@`: the A record (usually `76.76.21.21`)
      - `www`: the CNAME (usually `cname.vercel-dns.com`)

      **Leave MX, SPF/TXT, and HubSpot's email records (`hs1-…._domainkey`, `hs2-…._domainkey`)
      alone**, or club email breaks.
- [ ] **Adrian**: wait for Vercel to show both domains as "Valid Configuration" with SSL issued.
      Usually minutes, sometimes an hour.
- [ ] **Adrian + Claude**: smoke test on the real domain:
      - [ ] The home page and all nav pages load, on a phone and on a computer.
      - [ ] A handful of old URLs redirect correctly (`/about-us`, `/membership-rates`, `/hours`).
      - [ ] Schedule PDFs and menus open.
      - [ ] Submit **one** test of the Schedule a Visit form, with the email box ticked. Confirm
            staff receive the email (check spam too) and that Reply goes to the visitor's address.
      - [ ] Submit one test employment application with a PDF résumé. Confirm it arrives with the
            résumé attached.
      - [ ] The cookie banner: Decline sets no `_ga` cookies. After Accept, the visit shows in GA4 →
            Realtime.
      - [ ] Reserve a Court opens Club Automation, and Member Login and spa booking links work.
- [ ] **Adrian**: in HubSpot → Settings → Domains & URLs, disconnect the domain **for website
      hosting only**. Keep the email-sending domain connected. Unpublish the old pages, but don't
      delete them.
- [ ] **Adrian**: send a test marketing email from HubSpot. Confirm it arrives and isn't marked as
      spam, which shows the email records survived.

**Rollback:** if something is badly wrong, the DNS owner restores the saved records and
Adrian reconnects the domain in HubSpot. With the TTL at 300 that takes effect in minutes. Keep the
HubSpot pages for 30 days.

## Phase 6: First month

- [ ] **Adrian**: Google Search Console. Verify the domain with a DNS TXT record, then submit
      `https://www.stonecreekclubandspa.com/sitemap.xml`.
- [ ] **Adrian**: check Search Console's "Not found (404)" report weekly for 4 weeks, and send
      misses to **Claude** to add redirects.
- [ ] **Club**: update the website, menu and booking links on the Google Business Profile.
- [ ] **Club**: update links in social bios, Yelp, TripAdvisor, the member app, HubSpot email
      footers and printed QR codes. Redirects cover old links, but direct links are cleaner.
- [ ] **DNS owner**: raise the TTL back to 3600 once things are stable.
- [ ] **Club**: cancel HubSpot once the exports are saved and HubSpot sends no club emails. Check the
      renewal date first. After cancelling, the DNS owner can remove HubSpot's `hs1-`/`hs2-`
      email records.

## Later (not needed for launch)

- [ ] **Club**: if submissions should also land in Perch's form submission tracker, share how Perch
      accepts them. **Claude** adds it in `src/app/api/forms/route.ts`.
- [ ] **Club**: choose a tool for the email-updates list (staff add people by hand until then).
- [ ] **Club**: choose an SMS provider, if wanted. **Claude** turns the text-message consent box
      back on and restores the SMS sections of the privacy and terms pages.
- [ ] **Club + Claude**: set up content editing (Perch, or an alternative that works with this site).
