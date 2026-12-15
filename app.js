/* Hasta Luego — draft v1
   Menu data from the venue's foodora listing (Dec 2026). Prices in CZK. */
(() => {
  "use strict";

  // ?motion=on forces animations (handy when demoing on a device with "Reduce motion" enabled)
  const forceMotion = /[?&]motion=on\b/.test(location.search);
  if (forceMotion) document.documentElement.classList.add("force-motion");
  const reduceMotion = !forceMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- i18n ---------------- */
  const I18N = {
    cs: {
      skip: "Přeskočit na obsah",
      "nav.oasis": "Oáza", "nav.menu": "Menu", "nav.fiesta": "Fiesty", "nav.visit": "Kde nás najdete",
      "cta.call": "Rezervovat", "cta.menu": "Prohlédnout menu", "cta.order": "Objednat rozvoz",
      "cta.callFull": "Zavolejte nám", "cta.mail": "Napište e-mail", "cta.route": "Navigovat",
      "hero.hola": "¡Hola, amigos!",
      "hero.lead": "První ojedinělé místo v ČR. Oáza klidu, písek pod nohama a ty nejlepší tacos a drinky v Jesenici.",
      "facts.rating": "39 hodnocení · foodora", "facts.beach": "Pláž", "facts.beachSub": "s lehátky a slunečníky", "facts.near": "kousek od Prahy",
      "oasis.eyebrow": "Oáza klidu",
      "oasis.title": 'Mexiko<br><span class="outline">bez letenky.</span>',
      "oasis.p1": "Zujte boty, zabořte nohy do písku a nechte Prahu za zády. U nás najdete pláž s lehátky, stíny slunečníků, dřevěné terasy a bar, kde se míchají margarity až do západu slunce.",
      "oasis.p2": "Ve dne klidná oáza, večer světýlka, oheň a fiesta. Hasta luego, stres.",
      "pc.beach": "La Playa", "pc.beachSub": "Slunečníky, písek a dřevěné stoly",
      "pc.fire": "La Terraza", "pc.fireSub": "Plachty, světýlka a dlouhé stoly",
      "pc.drink": "La Comida", "pc.drinkSub": "Tacos, nachos a čepované",
      "pc.beachAlt": "Terasa Hasta Luego se slunečníky, dřevěnými stoly a pískem za slunečného dne",
      "pc.gardenAlt": "Zahrada se stínícími plachtami, světýlky a lavicemi",
      "pc.foodAlt": "Tacos, nachos s pico de gallo a čepované pivo na dřevěném stole",
      "menu.photoAlt": "Rybí tacos se zelím, ředkvičkou a limetkou na břidlicovém prkénku",
      "d.mon": "Pondělí", "d.tue": "Úterý", "d.wed": "Středa", "d.thu": "Čtvrtek", "d.fri": "Pátek", "d.sat": "Sobota", "d.sun": "Neděle", "d.closed": "Zavřeno",
      "visit.kitchen": "Kuchyně vaří do 21:00", "visit.happy": "Happy hours: út a st 14:00 – 16:00",
      "st.open": "Teď otevřeno · do {t}", "st.closingSoon": "Brzy zavíráme · do {t}", "st.opensToday": "Zavřeno · otevíráme dnes v {t}", "st.opensLater": "Zavřeno · otevíráme {d} v {t}",
      "dAcc": ["v neděli", "v pondělí", "v úterý", "ve středu", "ve čtvrtek", "v pátek", "v sobotu"],
      "menu.eyebrow": "La Carta",
      "menu.title": 'Co se <span class="neon-text">griluje</span> dnes',
      "menu.sub": "Poctivé mexické tacos, birria z trhaného hovězího a gringas přímo z grilu. Ceny v Kč.",
      "menu.order": "Máte chuť doma? Rozvážíme přes foodora.",
      "feature.eyebrow": "Hvězda podniku",
      "feature.title": 'Birria <span class="outline">Speciale</span>',
      "feature.p": "Trhané hovězí, roztavený sýr, karamelizovaná cibulka a koriandr. Tortillu namočte do vývaru a pak už jen zavřete oči.",
      "fiesta.eyebrow": "Fiestas", "fiesta.title": "Oslavte to po mexicku",
      "fiesta.c1": "Narozeniny & oslavy", "fiesta.c1p": "Piñata, prosecco a tacos pro celou partu. Pláž si zamluvte jen pro sebe.",
      "fiesta.c2": "Firemní akce", "fiesta.c2p": "Teambuilding u ohně místo zasedačky. Připravíme catering i bar.",
      "fiesta.c3": "Tematické večery", "fiesta.c3p": "Jako naše „Adiós Verano“, velká mexická zavíračka sezóny. Sledujte Facebook, ať vám nic neuteče.",
      "visit.eyebrow": "¿Dónde?", "visit.title": "Kde nás najdete", "visit.address": "Adresa", "visit.phone": "Telefon",
      "visit.hours": "Otevřeno", "visit.hoursVal": "Sezónně · aktuální časy na Facebooku",
      "nav.book": "Rezervace", "bar.book": "Rezervace", "cta.book": "Rezervovat online",
      "book.eyebrow": "¡Reserva tu mesa!", "book.title": 'Rezervujte <span class="outline">stůl.</span>',
      "book.lead": "Vyberte den a čas. Do pár hodin vám rezervaci potvrdíme SMS nebo telefonem.",
      "book.f1": "Út – So 11:30 – 22:00, Ne 12:00 – 21:30", "book.f2": "Poslední rezervace 20:30 (kuchyně do 21:00)",
      "book.f3": "Skupiny nad 12 osob a soukromé akce raději telefonicky", "book.prefer": "Raději voláte?",
      "book.when": "Kdy?", "book.date": "Datum", "book.guests": "Počet hostů", "book.time": "Čas",
      "book.where": "Kam a proč?", "book.aAny": "Kdekoli", "book.aTerrace": "Terasa", "book.aBeach": "Pláž",
      "book.oVisit": "Jen tak", "book.oBday": "Narozeniny", "book.oDate": "Rande", "book.oWork": "Firemní",
      "book.who": "Kdo?", "book.name": "Jméno a příjmení", "book.phone": "Telefon", "book.note": "Poznámka (nepovinné)",
      "book.notePh": "Dětská židlička, alergie, dort…", "book.cta": "Odeslat rezervaci",
      "book.qToday": "Dnes", "book.qTomorrow": "Zítra", "book.qFri": "Pátek", "book.qSat": "Sobota",
      "book.closedMon": "V pondělí máme zavřeno (siesta). Vyberte prosím jiný den.",
      "book.noSlots": "Na dnešek už volné časy online nejsou. Zkuste zítřek nebo zavolejte.",
      "book.pickDate": "Nejdřív vyberte datum.",
      "book.errDate": "Vyberte datum, kdy máme otevřeno.", "book.errTime": "Vyberte čas.",
      "book.errName": "Napište, na koho rezervaci vedeme.", "book.errPhone": "Zadejte telefon, ať vám můžeme rezervaci potvrdit.",
      "book.big": "Pro víc než 12 hostů nám prosím zavolejte, připravíme to na míru.",
      "book.okTitle": "¡Gracias, {n}!", "book.okText": "Žádost o rezervaci na {s} jsme přijali. Potvrdíme vám ji SMS nebo telefonem na {p}.",
      "g1": "host", "g2": "hosté", "g5": "hostů", "hhSlot": "Happy hours",
      "nav.club": "El Club",
      "rit.eyebrow": "Los rituales", "rit.title": 'Váš týden <span class="neon-text">u nás</span>',
      "rit.sub": "Najděte si svůj den. Stálí hosté vědí, kdy přijít.",
      "rit.cdLabel": "Další happy hours za", "rit.cdLive": "Happy hours právě běží! Končí za",
      "rit.mon": "Siesta", "rit.monP": "Zavřeno, nabíráme síly", "rit.hh": "14:00 – 16:00",
      "rit.thu": "Taco & pivo", "rit.thuP": "Po práci rovnou na terasu",
      "rit.friP": "Hudba a drinky do 22:00", "rit.sat": "Den na pláži", "rit.satP": "Lehátko, písek, margarita",
      "rit.sunP": "Rodinný oběd s vývarem", "rit.today": "Dnes",
      "club.eyebrow": "El Club Hasta Luego", "club.title": 'Staňte se <span class="outline">amigo.</span>',
      "club.cardLabel": "Taco Pasaporte: každé desáté taco zdarma", "club.cardFoot": "Za každé taco razítko. Desáté je na nás.",
      "club.p1": "Každé 10. taco zdarma", "club.p1s": "Razítko za každé taco, desáté je na nás.",
      "club.p2": "Churros k narozeninám", "club.p2s": "V týdnu vašich narozenin dezert zdarma.",
      "club.p3": "Fiesty dřív než ostatní", "club.p3s": "Pozvánky a rezervace stolů s předstihem.",
      "club.name": "Jméno", "club.email": "E-mail", "club.month": "Měsíc narozenin (nepovinné)",
      "club.consent": "Souhlasím se zasíláním novinek. Odhlásit se můžu kdykoli.", "club.cta": "Chci do klubu",
      "club.errEmail": "Zadejte e-mail ve tvaru jmeno@domena.cz.", "club.errConsent": "Bez souhlasu vám nemůžeme posílat novinky.",
      "club.ok": "¡Bienvenido, {n}! Jste v klubu. Razítkovou kartu dostanete při příští návštěvě na baru.",
      "months": ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"],
      "proof.title": "Co o nás říkají čísla", "proof.rating": "průměr na Google", "proof.reviews": "recenzí hostů",
      "proof.fans": "fanoušků na Facebooku", "proof.tacos": "druhů tacos",
      "proof.ask": "Byli jste u nás? <strong>Napište nám recenzi.</strong> Každá hvězdička pomáhá malému podniku růst.",
      "proof.cta": "Ohodnotit na Google", "proof.fb": "Sledovat na Facebooku",
      "bar.call": "Zavolat", "bar.route": "Navigovat", "bar.order": "Rozvoz",
      tag: "Oblíbené"
    },
    en: {
      skip: "Skip to content",
      "nav.oasis": "Oasis", "nav.menu": "Menu", "nav.fiesta": "Fiestas", "nav.visit": "Find us",
      "cta.call": "Book a table", "cta.menu": "See the menu", "cta.order": "Order delivery",
      "cta.callFull": "Call us", "cta.mail": "Send an email", "cta.route": "Get directions",
      "hero.hola": "¡Hola, amigos!",
      "hero.lead": "The first place of its kind in Czechia. An oasis of calm, sand under your feet and the best tacos and drinks in Jesenice.",
      "facts.rating": "39 reviews · foodora", "facts.beach": "Beach", "facts.beachSub": "with loungers & umbrellas", "facts.near": "just outside Prague",
      "oasis.eyebrow": "An oasis of calm",
      "oasis.title": 'Mexico,<br><span class="outline">no flight needed.</span>',
      "oasis.p1": "Kick off your shoes, dig your toes into the sand and leave Prague behind. You'll find a beach with loungers, shady umbrellas, wooden decks and a bar shaking margaritas until sunset.",
      "oasis.p2": "A calm oasis by day; string lights, fire and fiesta by night. Hasta luego, stress.",
      "pc.beach": "La Playa", "pc.beachSub": "Umbrellas, sand & wooden tables",
      "pc.fire": "La Terraza", "pc.fireSub": "Sail shades, string lights & long tables",
      "pc.drink": "La Comida", "pc.drinkSub": "Tacos, nachos & a cold one on tap",
      "pc.beachAlt": "Hasta Luego terrace with umbrellas, wooden tables and sand on a sunny day",
      "pc.gardenAlt": "Garden with shade sails, string lights and benches",
      "pc.foodAlt": "Tacos, nachos with pico de gallo and a draught beer on a wooden table",
      "menu.photoAlt": "Fish tacos with slaw, radish and lime on a slate board",
      "d.mon": "Monday", "d.tue": "Tuesday", "d.wed": "Wednesday", "d.thu": "Thursday", "d.fri": "Friday", "d.sat": "Saturday", "d.sun": "Sunday", "d.closed": "Closed",
      "visit.kitchen": "Kitchen serves until 9 pm", "visit.happy": "Happy hours: Tue & Wed 2–4 pm",
      "st.open": "Open now · until {t}", "st.closingSoon": "Closing soon · until {t}", "st.opensToday": "Closed · opens today at {t}", "st.opensLater": "Closed · opens {d} at {t}",
      "dAcc": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "menu.eyebrow": "La Carta",
      "menu.title": 'What\'s on the <span class="neon-text">grill</span>',
      "menu.sub": "Honest Mexican tacos, slow-cooked beef birria and gringas straight off the grill. Prices in CZK.",
      "menu.order": "Craving it at home? We deliver via foodora.",
      "feature.eyebrow": "House favourite",
      "feature.title": 'Birria <span class="outline">Speciale</span>',
      "feature.p": "Pulled beef, melted cheese, caramelised onion and coriander. Dip the tortilla in the consommé, then just close your eyes.",
      "fiesta.eyebrow": "Fiestas", "fiesta.title": "Celebrate the Mexican way",
      "fiesta.c1": "Birthdays & parties", "fiesta.c1p": "Piñata, prosecco and tacos for the whole crew. Book the beach just for you.",
      "fiesta.c2": "Company events", "fiesta.c2p": "Team-building by the fire instead of the meeting room. We'll handle catering and the bar.",
      "fiesta.c3": "Theme nights", "fiesta.c3p": "Like our “Adiós Verano”, the big Mexican season closing party. Follow us on Facebook so you don't miss the next one.",
      "visit.eyebrow": "¿Dónde?", "visit.title": "Find us", "visit.address": "Address", "visit.phone": "Phone",
      "visit.hours": "Open", "visit.hoursVal": "Seasonal · current hours on Facebook",
      "nav.book": "Book", "bar.book": "Book", "cta.book": "Book online",
      "book.eyebrow": "¡Reserva tu mesa!", "book.title": 'Book a <span class="outline">table.</span>',
      "book.lead": "Pick a day and time. We'll confirm by text or phone within a few hours.",
      "book.f1": "Tue – Sat 11:30 – 22:00, Sun 12:00 – 21:30", "book.f2": "Last booking 20:30 (kitchen until 21:00)",
      "book.f3": "Groups over 12 and private events: please call", "book.prefer": "Rather call?",
      "book.when": "When?", "book.date": "Date", "book.guests": "Guests", "book.time": "Time",
      "book.where": "Where and why?", "book.aAny": "Anywhere", "book.aTerrace": "Terrace", "book.aBeach": "Beach",
      "book.oVisit": "Just because", "book.oBday": "Birthday", "book.oDate": "Date night", "book.oWork": "Work",
      "book.who": "Who?", "book.name": "Full name", "book.phone": "Phone", "book.note": "Note (optional)",
      "book.notePh": "High chair, allergies, cake…", "book.cta": "Send booking",
      "book.qToday": "Today", "book.qTomorrow": "Tomorrow", "book.qFri": "Friday", "book.qSat": "Saturday",
      "book.closedMon": "We're closed on Mondays (siesta). Please pick another day.",
      "book.noSlots": "No more online slots today. Try tomorrow or give us a call.",
      "book.pickDate": "Pick a date first.",
      "book.errDate": "Pick a date when we're open.", "book.errTime": "Pick a time.",
      "book.errName": "Tell us whose name the booking is under.", "book.errPhone": "Enter a phone number so we can confirm.",
      "book.big": "For more than 12 guests please call us and we'll tailor it.",
      "book.okTitle": "¡Gracias, {n}!", "book.okText": "We've got your booking request for {s}. We'll confirm by text or call on {p}.",
      "g1": "guest", "g2": "guests", "g5": "guests", "hhSlot": "Happy hours",
      "nav.club": "El Club",
      "rit.eyebrow": "Los rituales", "rit.title": 'Your week <span class="neon-text">with us</span>',
      "rit.sub": "Find your day. Regulars know when to come.",
      "rit.cdLabel": "Next happy hours in", "rit.cdLive": "Happy hours are on! Ending in",
      "rit.mon": "Siesta", "rit.monP": "Closed, recharging", "rit.hh": "2 – 4 pm",
      "rit.thu": "Taco & beer", "rit.thuP": "Straight from work to the terrace",
      "rit.friP": "Music and drinks until 10 pm", "rit.sat": "Beach day", "rit.satP": "Lounger, sand, margarita",
      "rit.sunP": "Family lunch with consommé", "rit.today": "Today",
      "club.eyebrow": "El Club Hasta Luego", "club.title": 'Become an <span class="outline">amigo.</span>',
      "club.cardLabel": "Taco Pasaporte: every tenth taco free", "club.cardFoot": "A stamp for every taco. The tenth is on us.",
      "club.p1": "Every 10th taco free", "club.p1s": "A stamp for every taco, the tenth is on us.",
      "club.p2": "Birthday churros", "club.p2s": "Free dessert in your birthday week.",
      "club.p3": "Fiestas before anyone else", "club.p3s": "Early invites and table bookings.",
      "club.name": "First name", "club.email": "Email", "club.month": "Birthday month (optional)",
      "club.consent": "I agree to receive news. I can unsubscribe any time.", "club.cta": "Join the club",
      "club.errEmail": "Enter an email like name@domain.com.", "club.errConsent": "We need your consent to send you news.",
      "club.ok": "¡Bienvenido, {n}! You're in. Pick up your stamp card at the bar on your next visit.",
      "months": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      "proof.title": "What the numbers say", "proof.rating": "average on Google", "proof.reviews": "guest reviews",
      "proof.fans": "fans on Facebook", "proof.tacos": "kinds of tacos",
      "proof.ask": "Been here? <strong>Leave us a review.</strong> Every star helps a small place grow.",
      "proof.cta": "Rate us on Google", "proof.fb": "Follow on Facebook",
      "bar.call": "Call", "bar.route": "Directions", "bar.order": "Delivery",
      tag: "Favourite"
    }
  };

  /* ---------------- menu data (foodora) ---------------- */
  const MENU = [
    { id: "tacos", cs: "Tacos", en: "Tacos", items: [
      { n: "Taco el Pastor", p: 80, cs: "60 g vepřové el pastor, ananas, cibulka a koriandr", en: "60 g al pastor pork, pineapple, onion & coriander", fav: true },
      { n: "Taco Chorizo", p: 70, cs: "60 g domácího choriza, cibulka, koriandr a limetka", en: "60 g house-made chorizo, onion, coriander & lime" },
      { n: "Taco Tinga", p: 75, cs: "60 g trhaného kuřecího, cibulka, koriandr a limetka", en: "60 g pulled chicken, onion, coriander & lime" },
      { n: "Taco Birria", p: 77, cs: "60 g trhaného hovězího, cibulka, koriandr a limetka", en: "60 g pulled beef, onion, coriander & lime" },
      { n: "Taco Grill Flank", p: 95, cs: "60 g hovězího flanku, cibulka, koriandr a limetka", en: "60 g grilled beef flank, onion, coriander & lime" }
    ]},
    { id: "speciale", cs: "Speciale", en: "Speciale", items: [
      { n: "Birria Speciale", p: 240, cs: "Trhané hovězí, sýr, karamelizovaná cibulka a koriandr", en: "Pulled beef, cheese, caramelised onion & coriander", fav: true },
      { n: "Guacamole", p: 145, cs: "Avokádo, rajče, limetka a tortilla chips", en: "Avocado, tomato, lime & tortilla chips" }
    ]},
    { id: "gringas", cs: "Gringas & Quesadillas", en: "Gringas & Quesadillas", items: [
      { n: "Gringa Birria", p: 175, cs: "Grilovaná tortilla s trhaným hovězím birria, cibulkou, koriandrem a sýrem, salsa dle výběru", en: "Grilled tortilla with pulled beef birria, onion, coriander & cheese, salsa of your choice" },
      { n: "Gringa El Pastor", p: 180, cs: "Zapečená tortilla s vepřovým el pastor, cibulkou, koriandrem, sýrem a salsou", en: "Baked tortilla with al pastor pork, onion, coriander, cheese & salsa", fav: true },
      { n: "Gringa Tinga", p: 170, cs: "Zapečená tortilla s trhaným kuřecím tinga, cibulkou, koriandrem a sýrem, salsa dle výběru", en: "Baked tortilla with pulled chicken tinga, onion, coriander & cheese, salsa of your choice" },
      { n: "Quesadilla Cheese", p: 140, cs: "Křupavá tortilla z grilu s taveným sýrem a salsou dle výběru", en: "Crispy grilled tortilla with melted cheese & salsa of your choice" }
    ]},
    { id: "soups", cs: "Polévky", en: "Soups", items: [
      { n: "Grandma Soup", p: 158, cs: "Hovězí maso, vařená zelenina, rýže, 2 ks kukuřice, koriandr a limetka", en: "Beef, vegetables, rice, 2 corn cobs, coriander & lime" },
      { n: "Grandma Soup Chicken", p: 148, cs: "Kuřecí maso, vařená zelenina, rýže, 2 ks kukuřice, koriandr a limetka", en: "Chicken, vegetables, rice, 2 corn cobs, coriander & lime" }
    ]},
    { id: "sweet", cs: "Dezerty", en: "Desserts", items: [
      { n: "Churros s Nutellou", p: 140, cs: "Křupavé churros s bohatou nutellou", en: "Crispy churros with Nutella", fav: true },
      { n: "Churros s Lotusem", p: 120, cs: "Křupavé churros s krémovou lotus pomazánkou", en: "Crispy churros with Lotus biscoff spread" }
    ]},
    { id: "drinks", cs: "Pití", en: "Drinks", items: [
      { n: "Corona Extra 0,355 l", p: 78, cs: "Mexické pivo s plátkem limetky", en: "Mexican beer with a wedge of lime" },
      { n: "Jarritos 0,37 l", p: 95, cs: "Mexická limonáda: mango, ananas nebo ovocný punč", en: "Mexican soda: mango, pineapple or fruit punch", fav: true },
      { n: "Prosecco 0,75 l", p: 490, cs: "Svěží šumivé víno na oslavu", en: "Crisp sparkling wine for celebrating" },
      { n: "Moët & Chandon Imperial Brut 0,75 l", p: 2390, cs: "Prémiové šampaňské", en: "Premium champagne" },
      { n: "Espresso / Americano", p: 59, cs: "Espresso, lungo nebo americano", en: "Espresso, lungo or americano" },
      { n: "Coca-Cola, Fanta, Sprite 0,33 l", p: 66, cs: "Klasika, která nezklame", en: "The classics" }
    ]}
  ];

  let lang = "cs";
  try { const saved = localStorage.getItem("hl-lang"); if (saved === "cs" || saved === "en") lang = saved; } catch (e) { /* storage blocked */ }
  let activeTab = MENU[0].id;

  const fmt = (n) => n.toLocaleString(lang === "cs" ? "cs-CZ" : "en-GB");

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const v = dict[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { const v = dict[el.dataset.i18nAlt]; if (v) el.alt = v; });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => { const v = dict[el.dataset.i18nLabel]; if (v) el.setAttribute("aria-label", v); });
    document.querySelectorAll(".h2").forEach(splitWords);
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { const v = dict[el.dataset.i18nPh]; if (v) el.placeholder = v; });
    fillMonths(); renderWeek(); renderCountdown(); renderBooking();
    document.querySelectorAll(".lang__btn").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.title = lang === "cs" ? "Hasta Luego · Mexická oáza v Jesenici" : "Hasta Luego · A Mexican oasis in Jesenice";
    renderTabs(); renderMenu(false); renderStatus();
    try { localStorage.setItem("hl-lang", lang); } catch (e) { /* ignore */ }
  }

  /* ---------------- opening hours (Google Maps, Dec 2026) ---------------- */
  // day index: 0 = Sunday … 6 = Saturday; minutes from midnight, Prague time
  const HOURS = { 0: [720, 1290], 1: null, 2: [690, 1320], 3: [690, 1320], 4: [690, 1320], 5: [690, 1320], 6: [690, 1320] };
  const hhmm = (m) => {
    const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
    if (lang === "cs") return `${h}:${mm}`;
    const h12 = ((h + 11) % 12) + 1;
    return `${h12}${m % 60 ? ":" + mm : ""} ${h < 12 ? "am" : "pm"}`;
  };
  function pragueNow() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Prague", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
  }
  function renderStatus() {
    const el = document.getElementById("openStatus");
    if (!el) return;
    const dict = I18N[lang];
    const { day, min } = pragueNow();
    const today = HOURS[day];
    let text, open = false;
    if (today && min >= today[0] && min < today[1]) {
      open = true;
      text = (today[1] - min <= 60 ? dict["st.closingSoon"] : dict["st.open"]).replace("{t}", hhmm(today[1]));
    } else if (today && min < today[0]) {
      text = dict["st.opensToday"].replace("{t}", hhmm(today[0]));
    } else {
      let d = day;
      for (let i = 1; i <= 7; i++) { d = (day + i) % 7; if (HOURS[d]) break; }
      text = dict["st.opensLater"].replace("{d}", dict.dAcc[d]).replace("{t}", hhmm(HOURS[d][0]));
    }
    el.querySelector(".status__text").textContent = text;
    el.classList.toggle("is-open", open);
    el.hidden = false;
    document.querySelectorAll("#hours tr").forEach((tr) => tr.classList.toggle("is-today", Number(tr.dataset.day) === day));
  }
  setInterval(renderStatus, 60000);

  /* ---------------- menu render ---------------- */
  const tabsEl = document.getElementById("menuTabs");
  const panelEl = document.getElementById("menuPanel");

  function renderTabs() {
    tabsEl.innerHTML = "";
    MENU.forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "tab"; b.role = "tab";
      b.id = "tab-" + cat.id;
      b.setAttribute("aria-selected", String(cat.id === activeTab));
      b.setAttribute("aria-controls", "menuPanel");
      b.tabIndex = cat.id === activeTab ? 0 : -1;
      b.textContent = cat[lang];
      b.addEventListener("click", () => { activeTab = cat.id; renderTabs(); renderMenu(true); });
      tabsEl.appendChild(b);
    });
    panelEl.setAttribute("aria-labelledby", "tab-" + activeTab);
  }

  tabsEl.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let i = MENU.findIndex((c) => c.id === activeTab);
    if (e.key === "ArrowRight") i = (i + 1) % MENU.length;
    if (e.key === "ArrowLeft") i = (i - 1 + MENU.length) % MENU.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = MENU.length - 1;
    activeTab = MENU[i].id; renderTabs(); renderMenu(true);
    document.getElementById("tab-" + activeTab).focus();
  });

  function renderMenu(animate) {
    const cat = MENU.find((c) => c.id === activeTab);
    panelEl.innerHTML = cat.items.map((it, i) => `
      <article class="dish" style="--i:${animate ? i : 0}">
        <h3 class="dish__name">${it.n}</h3>
        <span class="dish__price">${fmt(it.p)}<small>Kč</small></span>
        <p class="dish__desc">${it[lang]}</p>
        ${it.fav ? `<span class="dish__tag">${I18N[lang].tag}</span>` : ""}
      </article>`).join("");
  }

  /* ---------------- decorative builders ---------------- */
  function buildBulbs() {
    const g = document.getElementById("bulbs");
    if (!g) return;
    const path = g.parentNode.querySelector("path");
    const len = path.getTotalLength();
    const count = 22;
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 1; i < count; i++) {
      const pt = path.getPointAtLength((len / count) * i);
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", pt.x); line.setAttribute("y1", pt.y); line.setAttribute("x2", pt.x); line.setAttribute("y2", pt.y + 8);
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y + 13); c.setAttribute("r", 5);
      c.style.animationDelay = (i % 5) * 0.35 + "s";
      g.append(line, c);
    }
  }

  function buildPicado(id, n) {
    const el = document.getElementById(id);
    if (!el) return;
    const colors = ["#ff2d3d", "#ff4fa3", "#ffb347", "#3ddc97", "#7cc6ff", "#ffe066"];
    for (let i = 0; i < n; i++) {
      const f = document.createElement("span");
      f.className = "picado__flag";
      f.style.setProperty("--c", colors[i % colors.length]);
      f.style.setProperty("--d", (i * -0.37).toFixed(2) + "s");
      el.appendChild(f);
    }
  }

  /* ---------------- nav ---------------- */
  const nav = document.querySelector(".nav");
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const closeMenu = () => { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  burger.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  // active section highlight
  const sections = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.querySelectorAll("a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------------- word split for headings ---------------- */
  function splitWords(h) {
    if (reduceMotion) return;
    let wi = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--wi", wi++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("w") && n.tagName !== "BR") {
          walk(n);
        }
      });
    };
    if (!h.hasAttribute("aria-label")) h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    else if (h.dataset.i18nHtml || h.dataset.i18n) h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    walk(h);
    h.classList.add("is-split");
  }

  /* ---------------- reveal + one-shot effects ---------------- */
  const once = (els, fn, threshold = 0.2) => {
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(fn); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { fn(en.target); io.unobserve(en.target); } });
    }, { threshold });
    els.forEach((el) => io.observe(el));
  };
  once(document.querySelectorAll(".reveal, .h2"), (el) => el.classList.add("is-in"), 0.15);

  // week cards stagger
  const week = document.querySelector(".week");
  if (week && !reduceMotion) {
    week.classList.add("is-armed");
    week.querySelectorAll(".day").forEach((d, i) => d.style.setProperty("--i", i));
    once([week], (el) => el.classList.add("is-in"), 0.2);
  }

  // count-up stats
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count), dec = Number(el.dataset.decimals || 0);
    const out = (v) => { el.textContent = v.toLocaleString(lang === "cs" ? "cs-CZ" : "en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
    if (reduceMotion) { out(target); return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      out(target * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  once(document.querySelectorAll("[data-count]"), countUp, 0.6);

  // loyalty stamps
  const stampsEl = document.getElementById("stamps");
  if (stampsEl) {
    const ink = '<svg viewBox="0 0 40 60" aria-hidden="true"><use href="#chili"/></svg>';
    for (let i = 1; i <= 10; i++) {
      const st = document.createElement("span");
      st.className = "stamp" + (i === 10 ? " stamp--free" : "");
      st.innerHTML = i === 10 ? "GRATIS" : `${i}<span class="stamp__ink">${ink}</span>`;
      stampsEl.appendChild(st);
    }
    once([stampsEl], () => {
      const list = [...stampsEl.querySelectorAll(".stamp:not(.stamp--free)")].slice(0, 7);
      list.forEach((st, i) => setTimeout(() => st.classList.add("is-stamped"), reduceMotion ? 0 : 250 + i * 220));
      setTimeout(() => stampsEl.querySelector(".stamp--free").classList.add("is-glow"), reduceMotion ? 0 : 250 + list.length * 220);
    }, 0.5);
  }

  /* ---------------- scroll engine (progress, parallax, ticker, action bar) ---------------- */
  const progress = document.getElementById("progressBar");
  const hero = document.querySelector(".hero");
  const heroInner = document.getElementById("heroInner");
  const parallax = [...document.querySelectorAll("[data-speed]")];
  const scrollX = [...document.querySelectorAll("[data-scroll-x]")];
  const scrollRot = [...document.querySelectorAll("[data-scroll-rotate]")];
  const actionbar = document.getElementById("actionbar");
  const tickerTrack = document.querySelector(".ticker__track");
  let lastY = window.scrollY, velocity = 0, tickerX = 0, ticking = false;

  if (tickerTrack && !reduceMotion) tickerTrack.style.animation = "none";

  const sectionProgress = (el) => {
    const r = el.getBoundingClientRect();
    return (window.innerHeight - r.top) / (window.innerHeight + r.height); // 0 → entering, 1 → leaving
  };

  function frame() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (actionbar) actionbar.classList.toggle("is-visible", y > window.innerHeight * 0.7);

    if (!reduceMotion) {
      const hh = hero ? hero.offsetHeight : 0;
      if (y < hh * 1.2) {
        parallax.forEach((el) => { el.style.transform = `translate3d(0, ${y * parseFloat(el.dataset.speed)}px, 0)`; });
        if (heroInner) {
          const p = Math.min(1, y / (hh * 0.8));
          heroInner.style.transform = `translate3d(0, ${p * 90}px, 0) scale(${1 - p * 0.1})`;
          heroInner.style.opacity = String(1 - p * 0.9);
        }
      }
      scrollX.forEach((el) => {
        const k = sectionProgress(el.parentElement);
        if (k > -0.2 && k < 1.2) el.style.transform = `translate3d(${(k - 0.5) * parseFloat(el.dataset.scrollX) * window.innerWidth}px, 0, 0)`;
      });
      scrollRot.forEach((el) => {
        const k = sectionProgress(el.closest("section"));
        if (k > -0.2 && k < 1.2) el.style.transform = `rotate(${(k - 0.5) * -2 * parseFloat(el.dataset.scrollRotate)}deg) scale(${0.92 + Math.min(k, 0.5) * 0.16})`;
      });
      // ticker: base drift + scroll velocity, reverses when scrolling up
      velocity = velocity * 0.9 + (y - lastY) * 0.1;
      if (tickerTrack) {
        const base = 0.6, dir = velocity < -0.5 ? -1 : 1;
        tickerX -= (base + Math.min(Math.abs(velocity) * 0.6, 14)) * dir;
        const half = tickerTrack.scrollWidth / 2;
        if (half) { if (tickerX <= -half) tickerX += half; if (tickerX > 0) tickerX -= half; }
        tickerTrack.style.transform = `translate3d(${tickerX}px, 0, 0) skewX(${Math.max(-12, Math.min(12, -velocity * 0.4))}deg)`;
      }
    }
    lastY = y;
  }
  const loop = () => { frame(); requestAnimationFrame(loop); };
  if (reduceMotion) { window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true }); frame(); }
  else requestAnimationFrame(loop);

  /* ---------------- weekly rituals + happy hour countdown ---------------- */
  function renderWeek() {
    const { day } = pragueNow();
    document.querySelectorAll(".week .day").forEach((d) => {
      const on = Number(d.dataset.day) === day;
      d.classList.toggle("is-today", on);
      if (on) d.dataset.today = I18N[lang]["rit.today"]; else delete d.dataset.today;
    });
  }
  const HAPPY = { 2: [840, 960], 3: [840, 960] }; // Tue, Wed 14:00–16:00
  function renderCountdown() {
    const box = document.getElementById("hhCountdown");
    if (!box) return;
    const dict = I18N[lang];
    const { day, min } = pragueNow();
    const label = box.querySelector(".countdown__label"), time = document.getElementById("hhTime");
    const fmtDur = (m) => {
      const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
      return (d ? `${d} d ` : "") + (d || h ? `${h} h ` : "") + `${String(mm).padStart(2, "0")} min`;
    };
    const today = HAPPY[day];
    if (today && min >= today[0] && min < today[1]) {
      box.classList.add("is-live"); label.textContent = dict["rit.cdLive"]; time.textContent = fmtDur(today[1] - min); return;
    }
    box.classList.remove("is-live"); label.textContent = dict["rit.cdLabel"];
    for (let i = 0; i <= 7; i++) {
      const d = (day + i) % 7, slot = HAPPY[d];
      if (!slot) continue;
      const until = i * 1440 + slot[0] - min;
      if (until > 0) { time.textContent = fmtDur(until); return; }
    }
  }
  setInterval(() => { renderWeek(); renderCountdown(); }, 30000);

  /* ---------------- reservation (demo — connect to Restu / Reservio / e-mail for the full version) ---------------- */
  // last seating = kitchen close (21:00) − 30 min; Monday closed
  const SEATING = { 0: [720, 1230], 1: null, 2: [690, 1230], 3: [690, 1230], 4: [690, 1230], 5: [690, 1230], 6: [690, 1230] };
  const bk = document.getElementById("booking");
  const bkState = { date: "", time: "" };
  const pad = (n) => String(n).padStart(2, "0");
  const pragueISO = (offsetDays = 0) => {
    const d = new Date(Date.now() + offsetDays * 864e5);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  };
  const isoDay = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };
  const prettyDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "cs" ? "cs-CZ" : "en-GB", { weekday: "short", day: "numeric", month: "numeric" }).format(new Date(y, m - 1, d));
  };
  const guestsLabel = (n) => { const t = I18N[lang]; return `${n} ${n === 1 ? t.g1 : n < 5 ? t.g2 : t.g5}`; };

  function slotsFor(iso) {
    const range = SEATING[isoDay(iso)];
    if (!range) return null;
    const isToday = iso === pragueISO(0);
    const nowMin = pragueNow().min;
    const out = [];
    for (let m = range[0]; m <= range[1]; m += 30) out.push({ m, label: `${Math.floor(m / 60)}:${pad(m % 60)}`, off: isToday && m < nowMin + 60, hh: !!HAPPY[isoDay(iso)] && m >= HAPPY[isoDay(iso)][0] && m < HAPPY[isoDay(iso)][1] });
    return out;
  }

  function renderBooking() {
    if (!bk) return;
    const t = I18N[lang];
    const dateIn = bk.querySelector("#bk-date");
    dateIn.min = pragueISO(0); dateIn.max = pragueISO(90);

    // quick-pick chips
    const quick = document.getElementById("bkQuick");
    const nextDow = (dow) => { for (let i = 0; i < 8; i++) { const iso = pragueISO(i); if (isoDay(iso) === dow) return iso; } };
    const picks = [["book.qToday", pragueISO(0)], ["book.qTomorrow", pragueISO(1)], ["book.qFri", nextDow(5)], ["book.qSat", nextDow(6)]];
    const seen = new Set();
    quick.innerHTML = "";
    picks.forEach(([key, iso]) => {
      if (seen.has(iso)) return; seen.add(iso);
      const slots = slotsFor(iso);
      const b = document.createElement("button");
      b.type = "button"; b.className = "qchip"; b.dataset.iso = iso;
      b.textContent = `${t[key]} · ${prettyDate(iso)}`;
      b.disabled = !slots || slots.every((x) => x.off);
      b.setAttribute("aria-pressed", String(bkState.date === iso));
      b.addEventListener("click", () => { dateIn.value = iso; setDate(iso); });
      quick.appendChild(b);
    });

    // time slots
    const box = document.getElementById("bkSlots");
    box.innerHTML = "";
    if (!bkState.date) { box.innerHTML = `<p class="slots__empty">${t["book.pickDate"]}</p>`; }
    else {
      const slots = slotsFor(bkState.date);
      if (!slots) box.innerHTML = `<p class="slots__empty">${t["book.closedMon"]}</p>`;
      else if (slots.every((x) => x.off)) box.innerHTML = `<p class="slots__empty">${t["book.noSlots"]}</p>`;
      else slots.forEach((x) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "slot" + (x.hh ? " slot--hh" : ""); b.role = "radio";
        b.textContent = x.label; b.disabled = x.off;
        if (x.hh) b.title = t.hhSlot;
        const on = bkState.time === x.label;
        b.setAttribute("aria-checked", String(on));
        b.tabIndex = on || (!bkState.time && !x.off && !box.querySelector(".slot:not(:disabled)")) ? 0 : -1;
        b.addEventListener("click", () => { bkState.time = x.label; bk.querySelector("#bk-time-err").textContent = ""; renderBooking(); box.querySelector('[aria-checked="true"]').focus(); });
        box.appendChild(b);
      });
    }
    // summary
    const g = Number(bk.querySelector("#bk-guests").value) || 2;
    const parts = [bkState.date && prettyDate(bkState.date), bkState.time, guestsLabel(g)].filter(Boolean);
    document.getElementById("bkSummary").textContent = g > 12 ? t["book.big"] : parts.join(" · ");
  }

  function setDate(iso) {
    bkState.date = iso;
    const slots = iso ? slotsFor(iso) : null;
    if (!slots || !slots.some((x) => x.label === bkState.time && !x.off)) bkState.time = "";
    bk.querySelector("#bk-date-err").textContent = "";
    renderBooking();
  }

  if (bk) {
    const dateIn = bk.querySelector("#bk-date"), guests = bk.querySelector("#bk-guests");
    dateIn.addEventListener("change", () => setDate(dateIn.value));
    bk.querySelectorAll(".stepper__btn").forEach((b) => b.addEventListener("click", () => {
      guests.value = Math.max(1, Math.min(13, (Number(guests.value) || 2) + Number(b.dataset.step))); renderBooking();
    }));
    guests.addEventListener("input", renderBooking);
    // arrow keys inside the slot radiogroup
    document.getElementById("bkSlots").addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
      const list = [...e.currentTarget.querySelectorAll(".slot:not(:disabled)")];
      let i = list.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault();
      i = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      list[i].click();
    });

    bk.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = I18N[lang];
      const name = bk.querySelector("#bk-name"), phone = bk.querySelector("#bk-phone");
      const slots = bkState.date ? slotsFor(bkState.date) : null;
      const errs = [
        [!bkState.date || !slots, "#bk-date-err", t["book.errDate"], dateIn],
        [!bkState.time, "#bk-time-err", t["book.errTime"], document.getElementById("bkSlots")],
        [name.value.trim().length < 2, "#bk-name-err", t["book.errName"], name],
        [phone.value.replace(/\D/g, "").length < 9, "#bk-phone-err", t["book.errPhone"], phone]
      ];
      let first = null;
      errs.forEach(([bad, id, msg, el]) => {
        bk.querySelector(id).textContent = bad ? msg : "";
        if (el.tagName === "INPUT") el.setAttribute("aria-invalid", String(bad));
        if (bad && !first) first = el;
      });
      if (Number(guests.value) > 12) { document.getElementById("bkSummary").textContent = t["book.big"]; return; }
      if (first) { (first.querySelector ? first.querySelector(".slot:not(:disabled)") || first : first).focus(); return; }

      // TODO(full version): send to booking provider / owner's e-mail here.
      const summary = `${prettyDate(bkState.date)} · ${bkState.time} · ${guestsLabel(Number(guests.value))}`;
      const ok = document.getElementById("bkOk");
      ok.innerHTML = `<h3></h3><p></p>`;
      ok.querySelector("h3").textContent = t["book.okTitle"].replace("{n}", name.value.trim().split(" ")[0]);
      ok.querySelector("p").textContent = t["book.okText"].replace("{s}", summary).replace("{p}", phone.value.trim());
      ok.hidden = false; bk.classList.add("is-sent"); ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- club signup (demo — not yet connected to a mailing tool) ---------------- */
  function fillMonths() {
    const sel = document.getElementById("su-month");
    if (!sel) return;
    const keep = sel.value;
    sel.length = 1;
    I18N[lang].months.forEach((m, i) => sel.add(new Option(m, String(i + 1))));
    sel.value = keep;
  }
  const form = document.getElementById("signup");
  if (form) {
    const email = form.querySelector("#su-email"), consent = form.querySelector("#su-consent");
    const errE = form.querySelector("#su-email-err"), errC = form.querySelector("#su-consent-err");
    const validEmail = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    email.addEventListener("blur", () => {
      if (!email.value) return;
      const ok = validEmail(); email.setAttribute("aria-invalid", String(!ok)); errE.textContent = ok ? "" : I18N[lang]["club.errEmail"];
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const okE = validEmail(), okC = consent.checked;
      email.setAttribute("aria-invalid", String(!okE));
      errE.textContent = okE ? "" : I18N[lang]["club.errEmail"];
      errC.textContent = okC ? "" : I18N[lang]["club.errConsent"];
      if (!okE) { email.focus(); return; }
      if (!okC) { consent.focus(); return; }
      // TODO(full version): POST to Ecomail / Mailchimp list here.
      const name = form.querySelector("#su-name").value.trim() || "amigo";
      const ok = document.getElementById("signupOk");
      ok.textContent = I18N[lang]["club.ok"].replace("{n}", name);
      ok.hidden = false;
      form.querySelectorAll("input, select, button").forEach((el) => { el.disabled = true; });
    });
  }

  /* ---------------- sign parallax (pointer) ---------------- */
  const sign = document.querySelector(".sign");
  if (sign && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    let raf = 0;
    window.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        sign.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
      });
    });
  }

  /* ---------------- init ---------------- */
  document.querySelectorAll(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  buildBulbs();
  buildPicado("picado", 14);
  buildPicado("picado2", 14);
  applyLang(lang);
})();
