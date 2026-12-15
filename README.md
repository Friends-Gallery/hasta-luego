# Hasta Luego: website draft v1

Static site (no build step): `index.html`, `styles.css`, `app.js`, plus photos in `img/`. Open `index.html` in a browser.

**Direction:** "Neon cantina night". Dark, glowing red neon taken from their logo, string lights,
papel picado flags, cactus silhouettes. Czech by default, with an EN toggle (saved in localStorage).

## Where the content comes from
- Facebook page: tagline, address (Na Kocandě 47, Jesenice), phone, email, Mexican beach-bar theme,
  and the "Adiós Verano" season-closing party.
- foodora listing (Dec 2026): the full menu and prices, plus the 4.5★ rating from 39 reviews.
- Google Maps (Dec 2026): opening hours (Tue–Sat 11:30–22, Sun 12–21:30, Mon closed), kitchen until 21:00,
  happy hours Tue–Wed 14–16, and the postcode (252 42 Jesenice u Prahy). The hero badge shows open/closed live in Prague time.

## Photos (`img/`), from Google Maps
| File | Uploaded by | OK to use? |
|---|---|---|
| terasa-slunecniky.jpg | Hasta Luego (owner) | Their own photo. Confirm when selling. |
| zahrada-plachty.jpg | Hasta Luego (owner) | Their own photo. Confirm when selling. |
| tacos-nachos.jpg | Reetta P. (customer) | **Customer's photo.** Credited on the page. Replace it or get permission before going live. |
| taco-ryba.jpg | ales4159 (customer) | **Customer's photo.** Credited on the page. Replace it or get permission before going live. |

The owner's other Maps and foodora images are watermarked "Ilustrační foto" (stock), so they aren't used.
Signed out, Google Maps shows only 10 of the 48 photos. The owner can send the rest.
  - foodora lists a second "Gringa El Pastor" at 170 Kč that is really chicken tinga. It's shown here as **Gringa Tinga**.
  - Drinks are condensed. The full drinks list on foodora has 13+ items.

## Before the full version (to confirm with the owner)
- [ ] **Photos.** Swap the two customer photos for the owner's own, and add a real birria photo (the feature is still an SVG drawing). Night photos of the lights and fire would fit the neon look well.
- [ ] **Opening hours.** Taken from Google Maps. Check whether they change in winter.
- [ ] Bar / cocktail menu (margaritas etc.). foodora only lists bottled drinks.
- [ ] Events: are birthday, company and theme-night bookings real offers? What are their capacity and prices?
- [ ] Email: use a domain address (e.g. info@hastaluego.cz) instead of the personal seznam.cz one?
- [ ] Domain and hosting, Google Maps embed, Instagram link, cookie notice if analytics are added.
- [ ] Logo: get the original vector file. The nav and hero recreate it in CSS.

## v3: retention features and scroll motion

### Marketing features (why each one is there)
| Feature | Strategy | Status |
|---|---|---|
| **El Club / Taco Pasaporte**: stamp card, every 10th taco free | Loyalty loop. Visible progress (the "endowed progress" effect) brings people back to finish the card. | **Proposal.** The owner needs physical stamp cards at the bar, or a loyalty app. |
| Club sign-up (name, email, birthday month, consent) | Builds an email list they own, so they don't rely on Facebook reach. Birthday month enables the birthday-churros perk. | **Demo only.** The form validates and shows a welcome message but sends nothing. Connect it to Ecomail or Mailchimp (see `TODO` in `app.js`). GDPR consent checkbox included. |
| Churros in your birthday week, early fiesta invites | Gives people a reason to come back on a set occasion, and makes members feel like insiders. | **Proposal.** Owner to confirm. |
| **Weekly rituals** week strip, "today" highlighted | Habit forming: each day gets a reason to visit. | Mon closed and Tue/Wed happy hours are **real**. "Taco & pivo" (Thu), "Viernes de fiesta" (Fri), "Den na pláži" (Sat) and "Domingo de birria" (Sun) are **proposals**. |
| Live happy-hour countdown | Honest urgency from real hours. | Real data (Google Maps). |
| Open-now badge in the hero | Removes "are they open?" friction. | Real data. |
| **Social-proof band**: 4.5★, 39 reviews, 163 FB fans, 6 kinds of tacos (counters animate) | Trust for first-time visitors. | Real numbers as of Dec 2026. Update them now and then. |
| "Leave us a review" CTA | More reviews lift their Google ranking, which brings in more new guests. | Live link to Google Maps. |
| Mobile action bar: Call / Navigate / Delivery | One-tap conversion on phones (most of their traffic). | Live. |

### Scroll motion
- Neon progress line along the top.
- Hero parallax: stars, moon, string lights and dunes move at different speeds, and the neon sign sinks and fades as you scroll.
- Ticker driven by scroll speed: it speeds up and skews as you scroll faster, and reverses when you scroll up.
- Headings rise in word by word. The postcards fly in from three directions, and the week cards stagger in.
- The BIRRIA outline text slides sideways and the taco art turns as the feature section passes.
- Stamps land one by one on the Taco Pasaporte, then the GRATIS slot glows.

All motion respects the system **Reduce motion** setting. **For demos:** if your Mac or iPhone has Reduce motion on,
open the site with `?motion=on` (e.g. `index.html?motion=on`) to force the animations.

## v4: online reservations
New **Rezervace** section (`#rezervace`). The "Rezervovat" nav button, the Fiesty CTA and the mobile action bar now link here instead of only to the phone.

- Quick day buttons (today, tomorrow, next Friday and Saturday) plus a date picker covering the next 90 days, all in Prague time.
- Time slots come from the real hours: every 30 min from opening to **20:30** (kitchen closes at 21:00). Mondays are closed, past times today are greyed out, and happy-hour slots carry an "HH" badge.
- Party size stepper from 1 to 12. Larger groups are asked to call.
- Seating preference (anywhere / terrace / beach) and occasion (just because / birthday / date / work). The occasion lets staff prepare, for example a candle for a birthday.
- Name, phone and an optional note, with inline validation. A summary line updates live, and a confirmation card appears after sending.

**Demo only.** Nothing is sent yet (see `TODO` in `app.js`). Options for the full version:
1. **Restu.cz** or **Reservio**. Czech booking platforms with a table plan, SMS confirmations and no-show handling. Most features, small monthly fee.
2. **Form service to email/SMS** (e.g. Web3Forms or Formspree). Cheapest: the owner gets an email and confirms manually. Fits a small venue.
3. Custom backend. Not worth it at this size.

Also fixed: the "Oblíbené" (favourite) tag no longer stretches in shorter menu cards.
