/* =========================================================
   KaribuFans — editable content
   ---------------------------------------------------------
   CONFIG      : your WhatsApp number for "Get featured"
   I18N        : all interface text (en / fr / sw / ar)
   JINA        : the Swahili saying that signs each section
   LISTINGS    : sample venues, places to eat/stay, drivers
   PHRASES     : Swahili phrase cards
   TRANSPORT   : example transport prices
   RATES       : demo exchange rates for the converter
   ASSISTANT   : keywords for the scripted "Ask KaribuFans" helper
   All businesses, prices, rates and times are INVENTED DEMO DATA.
   ========================================================= */

const CONFIG = {
  /* Replace with your real number: country code + number, digits only.
     The placeholder below is not a valid Tanzanian number. */
  BUSINESS_WHATSAPP: "255000000000",
  /* Demo mode: every venue shows "Open now" so the demo never looks closed.
     Set to false to show real open/closed status from the opening hours below. */
  DEMO_MODE: true,
  SITE_URL: "https://jamestumaini370-collab.github.io/KARIBUNI/"
};

const I18N = {
  /* ======================= ENGLISH ======================= */
  en: {
    "meta.title": "KaribuFans — Your matchday in Dar es Salaam",
    "meta.desc": "Unofficial fan guide to Dar es Salaam for June–July 2027: where to watch, eat, stay and get around, plus everyday Swahili. In English, French, Swahili and Arabic.",

    "nav.matchday": "Matchday",
    "nav.watch": "Watch",
    "nav.eat": "Eat & stay",
    "nav.swahili": "Swahili",
    "nav.info": "Good to know",
    "nav.business": "Businesses",
    "nav.lang": "Language",
    "nav.menu": "Menu",
    "nav.ask": "Ask",

    "hero.kicker": "Unofficial fan guide · June–July 2027",
    "hero.title": "Your matchday in Dar es Salaam",
    "hero.sub": "Where to watch, eat, stay and get around — and the Swahili to feel at home.",
    "hero.cta1": "Plan my matchday",
    "hero.cta2": "Where to watch",
    "hero.cities": "City",
    "hero.soon": "Soon",
    "hero.photoAlt": "The Tanzanite Bridge curving across the ocean towards the Dar es Salaam skyline at sunset",

    "jina.label": "Kanga saying",
    "jina.hero": "When the guest arrives, the host thrives.",
    "jina.match": "Whoever goes slowly does not stumble.",
    "jina.watch": "One finger cannot crush a louse — we're stronger together.",
    "jina.eat": "Good things sell themselves.",
    "jina.sw": "Little by little fills the pot.",
    "jina.zan": "Slowly is the way to go.",
    "jina.info": "Whoever doesn't ask, learns nothing.",
    "jina.biz": "A stick far away can't kill the snake — act now.",

    "cd.label": "Tournament kicks off in",
    "cd.days": "days",
    "cd.hours": "hours",
    "cd.min": "min",
    "cd.dates": "19 June – 17 July 2027",
    "cd.note": "Fixtures added when officially published.",
    "cd.live": "The tournament is on — karibu!",
    "cd.over": "Thanks for visiting — kwaheri!",

    "demo.badge": "Demo content",
    "demo.prices": "Example prices only — demo content.",

    "match.kicker": "Matchday planner",
    "match.title": "Benjamin Mkapa Stadium",
    "match.intro": "Set your kick-off time. We count back from the whistle and build your day.",
    "match.planLabel": "Kick-off",
    "match.planHint": "Use the time on your ticket.",
    "match.minus": "15 minutes earlier",
    "match.plus": "15 minutes later",
    "match.t1.time": "−4 h",
    "match.t1.title": "Eat well",
    "match.t1.text": "A proper meal — pilau, chips mayai or grilled fish. Drink plenty of water; Dar is hot and humid.",
    "match.t2.time": "−3 h",
    "match.t2.title": "Leave for the stadium",
    "match.t2.text": "Traffic around Temeke builds up fast. Leave early and carry cash for transport.",
    "match.t3.time": "−90 min",
    "match.t3.title": "At the gates",
    "match.t3.text": "Allow time for queues and security checks. Keep your bag small.",
    "match.t4.time": "After",
    "match.t4.title": "After the final whistle",
    "match.t4.text": "Wait 20–30 minutes for the crowds to thin. Agree your ride's price before you get in.",
    "match.share": "Share my plan on WhatsApp",
    "match.shareTitle": "My matchday plan — Benjamin Mkapa Stadium",
    "match.shareKick": "Kick-off",
    "match.shareBy": "Planned with KaribuFans",
    "match.transport": "Getting there",
    "match.bajaji": "Bajaji",
    "match.bajajiText": "Three-wheeled tuk-tuk. Quick for short trips — agree the price first.",
    "match.taxi": "Taxi / ride app",
    "match.taxiText": "Most comfortable. Ride apps show the price before you go.",
    "match.daladala": "Daladala",
    "match.daladalaText": "Shared minibus. Cheapest option, busy on matchdays.",
    "match.from": "approx.",
    "match.photoAlt": "View from a motorbike taxi riding through Dar es Salaam",

    "watch.kicker": "Tonight",
    "watch.title": "Where to watch",
    "watch.intro": "Big screens, good food and loud, happy crowds.",
    "watch.photoAlt": "Aerial view of a football stadium in Dar es Salaam",

    "eat.kicker": "Eat, stay & drivers",
    "eat.title": "Eat, sleep, ride",
    "eat.intro": "Local food, a bed for the night and a driver who waits after the match.",
    "eat.tabEat": "Eat",
    "eat.tabStay": "Stay",
    "eat.tabDrivers": "Drivers",
    "eat.photoAlt": "Dar es Salaam city centre and harbour on a sunny day",

    "open.now": "Open now",
    "open.closed": "Closed",
    "open.always": "Open 24h",
    "filter.openOnly": "Open now",
    "empty.none": "Nothing open right now. Switch off the filter to see everything.",

    "btn.whatsapp": "Book on WhatsApp",
    "btn.whatsappChat": "Chat on WhatsApp",
    "gal.prev": "Previous photo",
    "gal.next": "Next photo",
    "gal.photos": "Photos of",
    "toast.whatsapp": "Demo: this would open WhatsApp",

    "sw.kicker": "Jifunze · Learn",
    "sw.title": "Swahili for match day",
    "sw.intro": "Tap a card for a tip. Press the speaker to hear it.",
    "sw.tap": "Tap for tip",
    "sw.listen": "Listen",
    "sw.1.meaning": "Welcome",
    "sw.1.tip": "You'll hear it everywhere. Reply with “Asante!” (thank you).",
    "sw.2.meaning": "How much?",
    "sw.2.tip": "Ask before every bajaji or market purchase — then agree the price.",
    "sw.3.meaning": "Goal!",
    "sw.3.tip": "Shout it loud. Locals stretch it: “Goooooli!”",
    "sw.4.meaning": "Where is the stadium?",
    "sw.4.tip": "Uwanja = stadium. Show this to a driver if you're lost.",
    "sw.5.meaning": "Slowly, slowly",
    "sw.5.tip": "The Tanzanian rhythm. Also useful if your driver is going too fast!",
    "sw.6.meaning": "Thank you very much",
    "sw.6.tip": "Use it often — it opens doors and earns smiles.",

    "zan.kicker": "Coming soon",
    "zan.title": "Zanzibar",
    "zan.text": "Spice island, Stone Town, turquoise water — a fast ferry from Dar. Our Zanzibar and Arusha guides arrive before the tournament.",
    "zan.badge": "Coming soon",
    "zan.photoAlt": "A wooden boat with a red canopy on clear turquoise water off Zanzibar",

    "info.kicker": "Practical",
    "info.title": "Good to know",
    "info.money": "Money",
    "info.moneyText": "Carry Tanzanian shillings (TSh) in cash for bajaji, street food and markets. Mobile money like M-Pesa is everywhere; cards work in bigger hotels and malls.",
    "info.sim": "SIM card",
    "info.simText": "Buy a local SIM at an official shop or the airport — bring your passport to register. Data bundles are cheap.",
    "info.ferry": "Zanzibar ferry",
    "info.ferryText": "Fast ferries run from Dar es Salaam port to Stone Town. Buy tickets at official counters only and arrive early.",
    "info.time": "Local time",
    "info.timeText": "East Africa Time (UTC+3) all year — no daylight saving.",
    "conv.title": "Quick converter",
    "conv.amount": "Amount in TSh",
    "conv.hint": "Demo exchange rates — check a live rate before you pay.",
    "conv.c1": "Bajaji ride",
    "conv.c2": "Street meal",
    "conv.c3": "Dinner for two",

    "biz.kicker": "For local businesses",
    "biz.title": "Own a business in Dar, Arusha or Zanzibar?",
    "biz.intro": "Thousands of football fans will search for food, rooms and rides. Be easy to find — in their language.",
    "biz.p1": "Website in English, French, Swahili and Arabic",
    "biz.p2": "WhatsApp booking button",
    "biz.p3": "Google Maps business profile set-up",
    "biz.p4": "Featured spot in this fan guide",
    "biz.cta": "Get featured",
    "biz.ctaNote": "Opens WhatsApp",
    "biz.msg": "Hello KaribuFans! I own a business and would like to be featured in the fan guide.",
    "biz.preview": "Live preview · sample business",

    "ai.open": "Ask KaribuFans",
    "ai.title": "Ask KaribuFans",
    "ai.badge": "Demo assistant · scripted answers",
    "ai.placeholder": "Ask about transport, food, money…",
    "ai.send": "Send",
    "ai.close": "Close",
    "ai.hello": "Mambo! I'm your matchday helper. Ask me about Dar — or tap a question.",
    "ai.q.transport": "How do I get to the stadium?",
    "ai.q.watch": "Where can I watch tonight?",
    "ai.q.money": "Do I need cash?",
    "ai.q.phrase": "Teach me a Swahili phrase",
    "ai.a.transport": "Bajaji is quickest for short trips (about TSh 3,000–6,000), a taxi or ride app is most comfortable, and a daladala is cheapest. Leave 3 hours before kick-off.",
    "ai.a.watch": "Tonight's sample picks: Msasani Big Screen Garden (open-air), Kariakoo Fan Corner (loud local crowd) and Oyster Bay Sunset Lounge (calmer, sea view).",
    "ai.a.money": "Yes — carry shillings for bajaji, street food and markets. M-Pesa is everywhere, and cards work in bigger hotels and malls.",
    "ai.a.phrase": "Try “Bei gani?” — it means “How much?”. Ask before every bajaji ride, then agree the price. Asante sana!",
    "ai.a.stay": "Sample stays: Harbour View Guesthouse (budget, city centre), Mikocheni Garden Apartments (groups) and Kigamboni Beach Bandas (quiet beach).",
    "ai.a.food": "Try pilau, chips mayai and grilled fish. Sample spots: Mama Zawadi's Pilau House, Coco Beach Grill and Chips Mayai Express near the stadium.",
    "ai.a.ferry": "Fast ferries run from Dar es Salaam port to Stone Town, Zanzibar. Buy tickets only at official counters and arrive early.",
    "ai.a.sim": "Buy a SIM at an official shop or the airport with your passport. Data bundles are cheap — great for maps and ride apps.",
    "ai.a.fallback": "I'm a demo with scripted answers: transport, where to watch, food, places to stay, money, SIM cards, the Zanzibar ferry and Swahili phrases. Try one of those!",
    "ai.go": "Go to section",

    "sticky.plan": "Plan my matchday",

    "footer.tagline": "Karibu — welcome to Tanzania.",
    "footer.disclaimer": "Unofficial fan guide. Not affiliated with CAF or the tournament organisers.",
    "footer.demo": "All businesses, venues, prices and times on this page are invented demo content.",
    "footer.offline": "Add to your home screen — works offline after your first visit."
  },

  /* ======================= FRANÇAIS ======================= */
  fr: {
    "meta.title": "KaribuFans — Votre jour de match à Dar es Salaam",
    "meta.desc": "Guide non officiel de Dar es Salaam pour juin–juillet 2027 : où regarder, manger, dormir et se déplacer, et le swahili du quotidien. En anglais, français, swahili et arabe.",

    "nav.matchday": "Jour de match",
    "nav.watch": "Regarder",
    "nav.eat": "Manger & dormir",
    "nav.swahili": "Swahili",
    "nav.info": "Bon à savoir",
    "nav.business": "Entreprises",
    "nav.lang": "Langue",
    "nav.menu": "Menu",
    "nav.ask": "Demander",

    "hero.kicker": "Guide de fans non officiel · juin–juillet 2027",
    "hero.title": "Votre jour de match à Dar es Salaam",
    "hero.sub": "Où regarder, manger, dormir et se déplacer — et le swahili pour vous sentir chez vous.",
    "hero.cta1": "Planifier mon match",
    "hero.cta2": "Où regarder",
    "hero.cities": "Ville",
    "hero.soon": "Bientôt",
    "hero.photoAlt": "Le pont Tanzanite traverse l'océan vers les tours de Dar es Salaam au coucher du soleil",

    "jina.label": "Proverbe du kanga",
    "jina.hero": "Quand l'invité arrive, l'hôte prospère.",
    "jina.match": "Qui va doucement ne trébuche pas.",
    "jina.watch": "Un seul doigt n'écrase pas un pou — ensemble, on est plus forts.",
    "jina.eat": "Ce qui est bon se vend tout seul.",
    "jina.sw": "Petit à petit, on remplit le pot.",
    "jina.zan": "Doucement, c'est la bonne allure.",
    "jina.info": "Qui ne demande rien n'apprend rien.",
    "jina.biz": "Un bâton au loin ne tue pas le serpent — agissez maintenant.",

    "cd.label": "Le tournoi commence dans",
    "cd.days": "jours",
    "cd.hours": "heures",
    "cd.min": "min",
    "cd.dates": "19 juin – 17 juillet 2027",
    "cd.note": "Calendrier ajouté dès sa publication officielle.",
    "cd.live": "Le tournoi a commencé — karibu !",
    "cd.over": "Merci de votre visite — kwaheri !",

    "demo.badge": "Contenu de démo",
    "demo.prices": "Prix indicatifs — contenu de démo.",

    "match.kicker": "Planificateur",
    "match.title": "Stade Benjamin Mkapa",
    "match.intro": "Indiquez l'heure du coup d'envoi. Nous planifions votre journée à rebours.",
    "match.planLabel": "Coup d'envoi",
    "match.planHint": "Utilisez l'heure inscrite sur votre billet.",
    "match.minus": "15 minutes plus tôt",
    "match.plus": "15 minutes plus tard",
    "match.t1.time": "−4 h",
    "match.t1.title": "Bien manger",
    "match.t1.text": "Un vrai repas — pilau, chips mayai ou poisson grillé. Buvez beaucoup d'eau : il fait chaud et humide.",
    "match.t2.time": "−3 h",
    "match.t2.title": "Partir au stade",
    "match.t2.text": "La circulation autour de Temeke se densifie vite. Partez tôt avec du liquide pour le transport.",
    "match.t3.time": "−90 min",
    "match.t3.title": "Aux portes",
    "match.t3.text": "Prévoyez du temps pour les files et les contrôles. Prenez un petit sac.",
    "match.t4.time": "Après",
    "match.t4.title": "Après le coup de sifflet final",
    "match.t4.text": "Attendez 20–30 minutes que la foule diminue. Fixez le prix du trajet avant de monter.",
    "match.share": "Partager mon plan sur WhatsApp",
    "match.shareTitle": "Mon plan du jour de match — Stade Benjamin Mkapa",
    "match.shareKick": "Coup d'envoi",
    "match.shareBy": "Planifié avec KaribuFans",
    "match.transport": "Comment y aller",
    "match.bajaji": "Bajaji",
    "match.bajajiText": "Tuk-tuk à trois roues. Rapide pour les courts trajets — fixez le prix avant.",
    "match.taxi": "Taxi / appli VTC",
    "match.taxiText": "Le plus confortable. Les applis affichent le prix avant le départ.",
    "match.daladala": "Daladala",
    "match.daladalaText": "Minibus partagé. Le moins cher, très chargé les jours de match.",
    "match.from": "env.",
    "match.photoAlt": "Vue depuis une moto-taxi qui roule dans Dar es Salaam",

    "watch.kicker": "Ce soir",
    "watch.title": "Où regarder",
    "watch.intro": "Grands écrans, bonne cuisine et supporters en fête.",
    "watch.photoAlt": "Vue aérienne d'un stade de football à Dar es Salaam",

    "eat.kicker": "Manger, dormir & chauffeurs",
    "eat.title": "Manger, dormir, rouler",
    "eat.intro": "Cuisine locale, un lit pour la nuit et un chauffeur qui attend après le match.",
    "eat.tabEat": "Manger",
    "eat.tabStay": "Dormir",
    "eat.tabDrivers": "Chauffeurs",
    "eat.photoAlt": "Le centre-ville et le port de Dar es Salaam par une journée ensoleillée",

    "open.now": "Ouvert",
    "open.closed": "Fermé",
    "open.always": "Ouvert 24h/24",
    "filter.openOnly": "Ouvert",
    "empty.none": "Rien d'ouvert pour l'instant. Désactivez le filtre pour tout voir.",

    "btn.whatsapp": "Réserver sur WhatsApp",
    "btn.whatsappChat": "Écrire sur WhatsApp",
    "gal.prev": "Photo précédente",
    "gal.next": "Photo suivante",
    "gal.photos": "Photos de",
    "toast.whatsapp": "Démo : ceci ouvrirait WhatsApp",

    "sw.kicker": "Jifunze · Apprendre",
    "sw.title": "Le swahili du jour de match",
    "sw.intro": "Touchez une carte pour l'astuce. Appuyez sur le haut-parleur pour écouter.",
    "sw.tap": "Touchez pour l'astuce",
    "sw.listen": "Écouter",
    "sw.1.meaning": "Bienvenue",
    "sw.1.tip": "Vous l'entendrez partout. Répondez « Asante ! » (merci).",
    "sw.2.meaning": "Combien ?",
    "sw.2.tip": "À demander avant chaque bajaji ou achat au marché — puis fixez le prix.",
    "sw.3.meaning": "But !",
    "sw.3.tip": "Criez-le fort. Ici, on l'allonge : « Goooooli ! »",
    "sw.4.meaning": "Où est le stade ?",
    "sw.4.tip": "Uwanja = stade. Montrez cette phrase à un chauffeur si vous êtes perdu.",
    "sw.5.meaning": "Doucement, doucement",
    "sw.5.tip": "Le rythme tanzanien. Utile aussi si votre chauffeur roule trop vite !",
    "sw.6.meaning": "Merci beaucoup",
    "sw.6.tip": "Dites-le souvent — il ouvre les portes et attire les sourires.",

    "zan.kicker": "Bientôt",
    "zan.title": "Zanzibar",
    "zan.text": "Île aux épices, Stone Town, eau turquoise — à un ferry rapide de Dar. Nos guides de Zanzibar et d'Arusha arrivent avant le tournoi.",
    "zan.badge": "Bientôt",
    "zan.photoAlt": "Un bateau en bois au toit rouge sur l'eau turquoise de Zanzibar",

    "info.kicker": "Pratique",
    "info.title": "Bon à savoir",
    "info.money": "Argent",
    "info.moneyText": "Ayez des shillings tanzaniens (TSh) en liquide pour les bajajis, la cuisine de rue et les marchés. Le paiement mobile (M-Pesa) est partout ; la carte passe dans les grands hôtels.",
    "info.sim": "Carte SIM",
    "info.simText": "Achetez une SIM en boutique officielle ou à l'aéroport — avec votre passeport. Les forfaits data sont bon marché.",
    "info.ferry": "Ferry pour Zanzibar",
    "info.ferryText": "Des ferries rapides relient le port de Dar es Salaam à Stone Town. Billets uniquement aux guichets officiels ; arrivez tôt.",
    "info.time": "Heure locale",
    "info.timeText": "Heure d'Afrique de l'Est (UTC+3) toute l'année, sans heure d'été.",
    "conv.title": "Convertisseur",
    "conv.amount": "Montant en TSh",
    "conv.hint": "Taux de démo — vérifiez un taux réel avant de payer.",
    "conv.c1": "Trajet en bajaji",
    "conv.c2": "Repas de rue",
    "conv.c3": "Dîner pour deux",

    "biz.kicker": "Pour les entreprises locales",
    "biz.title": "Vous avez un commerce à Dar, Arusha ou Zanzibar ?",
    "biz.intro": "Des milliers de supporters chercheront à manger, à dormir et à se déplacer. Soyez faciles à trouver — dans leur langue.",
    "biz.p1": "Site web en anglais, français, swahili et arabe",
    "biz.p2": "Bouton de réservation WhatsApp",
    "biz.p3": "Création de la fiche Google Maps",
    "biz.p4": "Mise en avant dans ce guide",
    "biz.cta": "Être mis en avant",
    "biz.ctaNote": "Ouvre WhatsApp",
    "biz.msg": "Bonjour KaribuFans ! J'ai un commerce et je souhaite être mis en avant dans le guide.",
    "biz.preview": "Aperçu en direct · commerce fictif",

    "ai.open": "Demander à KaribuFans",
    "ai.title": "Demander à KaribuFans",
    "ai.badge": "Assistant de démo · réponses préécrites",
    "ai.placeholder": "Transport, repas, argent…",
    "ai.send": "Envoyer",
    "ai.close": "Fermer",
    "ai.hello": "Mambo ! Je suis votre assistant du jour de match. Posez une question sur Dar — ou touchez une question.",
    "ai.q.transport": "Comment aller au stade ?",
    "ai.q.watch": "Où regarder ce soir ?",
    "ai.q.money": "Faut-il du liquide ?",
    "ai.q.phrase": "Une phrase en swahili ?",
    "ai.a.transport": "Le bajaji est le plus rapide pour les courts trajets (env. 3 000–6 000 TSh), le taxi ou l'appli VTC le plus confortable, et le daladala le moins cher. Partez 3 heures avant le coup d'envoi.",
    "ai.a.watch": "Sélection de démo pour ce soir : Msasani Big Screen Garden (plein air), Kariakoo Fan Corner (ambiance locale) et Oyster Bay Sunset Lounge (calme, vue mer).",
    "ai.a.money": "Oui — ayez des shillings pour les bajajis, la cuisine de rue et les marchés. M-Pesa est partout et la carte passe dans les grands hôtels.",
    "ai.a.phrase": "Essayez « Bei gani ? » — « Combien ? ». Demandez-le avant chaque bajaji, puis fixez le prix. Asante sana !",
    "ai.a.stay": "Hébergements de démo : Harbour View Guesthouse (petit budget), Mikocheni Garden Apartments (groupes) et Kigamboni Beach Bandas (plage calme).",
    "ai.a.food": "Goûtez le pilau, les chips mayai et le poisson grillé. Adresses de démo : Mama Zawadi's Pilau House, Coco Beach Grill et Chips Mayai Express près du stade.",
    "ai.a.ferry": "Des ferries rapides relient le port de Dar es Salaam à Stone Town (Zanzibar). Billets uniquement aux guichets officiels ; arrivez tôt.",
    "ai.a.sim": "Achetez une SIM en boutique officielle ou à l'aéroport avec votre passeport. Les forfaits data sont bon marché.",
    "ai.a.fallback": "Je suis une démo aux réponses préécrites : transport, où regarder, repas, hébergement, argent, carte SIM, ferry et swahili. Essayez l'un de ces sujets !",
    "ai.go": "Voir la section",

    "sticky.plan": "Planifier mon match",

    "footer.tagline": "Karibu — bienvenue en Tanzanie.",
    "footer.disclaimer": "Guide de fans non officiel. Sans lien avec la CAF ni les organisateurs du tournoi.",
    "footer.demo": "Toutes les entreprises, lieux, prix et horaires de cette page sont du contenu de démo inventé.",
    "footer.offline": "Ajoutez-le à votre écran d'accueil — fonctionne hors ligne après la première visite."
  },

  /* ======================= KISWAHILI ======================= */
  sw: {
    "meta.title": "KaribuFans — Siku yako ya mechi Dar es Salaam",
    "meta.desc": "Mwongozo usio rasmi wa Dar es Salaam kwa Juni–Julai 2027: wapi kutazama, kula, kulala na kuzunguka, pamoja na Kiswahili cha kila siku.",

    "nav.matchday": "Siku ya mechi",
    "nav.watch": "Tazama",
    "nav.eat": "Kula & lala",
    "nav.swahili": "Kiswahili",
    "nav.info": "Vizuri kujua",
    "nav.business": "Biashara",
    "nav.lang": "Lugha",
    "nav.menu": "Menyu",
    "nav.ask": "Uliza",

    "hero.kicker": "Mwongozo usio rasmi · Juni–Julai 2027",
    "hero.title": "Siku yako ya mechi Dar es Salaam",
    "hero.sub": "Wapi kutazama, kula, kulala na kuzunguka — na Kiswahili cha kujisikia nyumbani.",
    "hero.cta1": "Panga siku yangu",
    "hero.cta2": "Wapi kutazama",
    "hero.cities": "Mji",
    "hero.soon": "Karibuni",
    "hero.photoAlt": "Daraja la Tanzanite likivuka bahari kuelekea majengo ya Dar es Salaam wakati wa machweo",

    "jina.label": "Methali ya kanga",
    "jina.hero": "Mgeni akija, mwenyeji hufaidika.",
    "jina.match": "Ukienda polepole hutajikwaa.",
    "jina.watch": "Pamoja tuna nguvu zaidi.",
    "jina.eat": "Kitu kizuri hakihitaji kutangazwa sana.",
    "jina.sw": "Kidogo kidogo hujaza chombo.",
    "jina.zan": "Usiharakishe — furahia safari.",
    "jina.info": "Uliza ili ujifunze.",
    "jina.biz": "Tumia nafasi uliyo nayo sasa.",

    "cd.label": "Mashindano yanaanza baada ya",
    "cd.days": "siku",
    "cd.hours": "saa",
    "cd.min": "dak",
    "cd.dates": "19 Juni – 17 Julai 2027",
    "cd.note": "Ratiba itaongezwa ikitangazwa rasmi.",
    "cd.live": "Mashindano yanaendelea — karibu!",
    "cd.over": "Asante kwa kutembelea — kwaheri!",

    "demo.badge": "Maudhui ya mfano",
    "demo.prices": "Bei za mfano tu — maudhui ya mfano.",

    "match.kicker": "Mpangaji wa siku ya mechi",
    "match.title": "Uwanja wa Benjamin Mkapa",
    "match.intro": "Weka muda wa mechi kuanza. Tunahesabu kurudi nyuma na kupanga siku yako.",
    "match.planLabel": "Mechi inaanza",
    "match.planHint": "Tumia muda ulio kwenye tiketi yako.",
    "match.minus": "Dakika 15 mapema",
    "match.plus": "Dakika 15 baadaye",
    "match.t1.time": "−saa 4",
    "match.t1.title": "Kula vizuri",
    "match.t1.text": "Chakula kamili — pilau, chipsi mayai au samaki wa kuchoma. Kunywa maji mengi; Dar kuna joto.",
    "match.t2.time": "−saa 3",
    "match.t2.title": "Ondoka kwenda uwanjani",
    "match.t2.text": "Foleni karibu na Temeke huongezeka haraka. Ondoka mapema, beba pesa taslimu za usafiri.",
    "match.t3.time": "−dak 90",
    "match.t3.title": "Milangoni",
    "match.t3.text": "Fika mapema kwa foleni na ukaguzi wa usalama. Beba mkoba mdogo.",
    "match.t4.time": "Baadaye",
    "match.t4.title": "Baada ya filimbi ya mwisho",
    "match.t4.text": "Subiri dakika 20–30 umati upungue. Kubaliana bei ya usafiri kabla ya kupanda.",
    "match.share": "Tuma mpango wangu WhatsApp",
    "match.shareTitle": "Mpango wangu wa siku ya mechi — Uwanja wa Benjamin Mkapa",
    "match.shareKick": "Mechi inaanza",
    "match.shareBy": "Imepangwa na KaribuFans",
    "match.transport": "Jinsi ya kufika",
    "match.bajaji": "Bajaji",
    "match.bajajiText": "Gari la magurudumu matatu. Haraka kwa safari fupi — kubaliana bei kwanza.",
    "match.taxi": "Teksi / programu ya usafiri",
    "match.taxiText": "Starehe zaidi. Programu zinaonyesha bei kabla ya safari.",
    "match.daladala": "Daladala",
    "match.daladalaText": "Basi dogo la pamoja. Nafuu zaidi, limejaa siku za mechi.",
    "match.from": "takriban",
    "match.photoAlt": "Mwonekano kutoka kwenye bodaboda ikipita Dar es Salaam",

    "watch.kicker": "Leo usiku",
    "watch.title": "Wapi kutazama",
    "watch.intro": "Skrini kubwa, chakula kizuri na shamrashamra za mashabiki.",
    "watch.photoAlt": "Mwonekano wa juu wa uwanja wa mpira Dar es Salaam",

    "eat.kicker": "Kula, lala & madereva",
    "eat.title": "Kula, lala, safiri",
    "eat.intro": "Chakula cha hapa, kitanda cha usiku na dereva anayesubiri baada ya mechi.",
    "eat.tabEat": "Kula",
    "eat.tabStay": "Lala",
    "eat.tabDrivers": "Madereva",
    "eat.photoAlt": "Katikati ya jiji la Dar es Salaam na bandari siku yenye jua",

    "open.now": "Wazi sasa",
    "open.closed": "Imefungwa",
    "open.always": "Wazi saa 24",
    "filter.openOnly": "Wazi sasa",
    "empty.none": "Hakuna kilicho wazi sasa. Zima kichujio uone vyote.",

    "btn.whatsapp": "Weka nafasi WhatsApp",
    "btn.whatsappChat": "Ongea WhatsApp",
    "gal.prev": "Picha iliyotangulia",
    "gal.next": "Picha inayofuata",
    "gal.photos": "Picha za",
    "toast.whatsapp": "Mfano: hapa WhatsApp ingefunguka",

    "sw.kicker": "Jifunze",
    "sw.title": "Kiswahili cha siku ya mechi",
    "sw.intro": "Gusa kadi kuona kidokezo. Bonyeza spika kusikiliza.",
    "sw.tap": "Gusa kwa kidokezo",
    "sw.listen": "Sikiliza",
    "sw.1.meaning": "Welcome · Bienvenue",
    "sw.1.tip": "Utaisikia kila mahali. Jibu “Asante!”",
    "sw.2.meaning": "How much? · Combien ?",
    "sw.2.tip": "Uliza kabla ya kila bajaji au manunuzi sokoni — kisha kubaliana bei.",
    "sw.3.meaning": "Goal! · But !",
    "sw.3.tip": "Piga kelele! Wenyeji huirefusha: “Goooooli!”",
    "sw.4.meaning": "Where is the stadium?",
    "sw.4.tip": "Mwonyeshe dereva maneno haya ukipotea.",
    "sw.5.meaning": "Slowly, slowly · Doucement",
    "sw.5.tip": "Mdundo wa Kitanzania. Pia kwa dereva anayekwenda kasi!",
    "sw.6.meaning": "Thank you very much · Merci",
    "sw.6.tip": "Itumie mara kwa mara — huleta tabasamu.",

    "zan.kicker": "Inakuja hivi karibuni",
    "zan.title": "Zanzibar",
    "zan.text": "Kisiwa cha viungo, Mji Mkongwe, maji ya kijani-bluu — boti ya haraka kutoka Dar. Miongozo ya Zanzibar na Arusha inakuja kabla ya mashindano.",
    "zan.badge": "Inakuja",
    "zan.photoAlt": "Boti ya mbao yenye paa jekundu kwenye maji safi ya Zanzibar",

    "info.kicker": "Muhimu",
    "info.title": "Vizuri kujua",
    "info.money": "Pesa",
    "info.moneyText": "Beba shilingi za Tanzania (TSh) taslimu kwa bajaji, vyakula vya mtaani na masoko. M-Pesa inatumika kila mahali; kadi zinakubaliwa hoteli kubwa.",
    "info.sim": "Laini ya simu",
    "info.simText": "Nunua laini kwenye duka rasmi au uwanja wa ndege — beba pasipoti kwa usajili. Vifurushi vya intaneti ni nafuu.",
    "info.ferry": "Boti ya Zanzibar",
    "info.ferryText": "Boti za haraka husafiri kutoka bandari ya Dar es Salaam hadi Mji Mkongwe. Nunua tiketi kwenye madirisha rasmi tu.",
    "info.time": "Saa za hapa",
    "info.timeText": "Saa za Afrika Mashariki (UTC+3) mwaka mzima.",
    "conv.title": "Kibadilishaji",
    "conv.amount": "Kiasi kwa TSh",
    "conv.hint": "Viwango vya mfano — angalia kiwango halisi kabla ya kulipa.",
    "conv.c1": "Safari ya bajaji",
    "conv.c2": "Chakula cha mtaani",
    "conv.c3": "Chakula cha wawili",

    "biz.kicker": "Kwa biashara za hapa",
    "biz.title": "Una biashara Dar, Arusha au Zanzibar?",
    "biz.intro": "Maelfu ya mashabiki watatafuta chakula, malazi na usafiri. Patikana kwa urahisi — kwa lugha yao.",
    "biz.p1": "Tovuti kwa Kiingereza, Kifaransa, Kiswahili na Kiarabu",
    "biz.p2": "Kitufe cha kuweka nafasi WhatsApp",
    "biz.p3": "Kuweka wasifu wa Google Maps",
    "biz.p4": "Nafasi maalum kwenye mwongozo huu",
    "biz.cta": "Jitangaze",
    "biz.ctaNote": "Inafungua WhatsApp",
    "biz.msg": "Habari KaribuFans! Nina biashara na ningependa kutangazwa kwenye mwongozo.",
    "biz.preview": "Onyesho hai · biashara ya mfano",

    "ai.open": "Uliza KaribuFans",
    "ai.title": "Uliza KaribuFans",
    "ai.badge": "Msaidizi wa mfano · majibu yaliyoandaliwa",
    "ai.placeholder": "Uliza kuhusu usafiri, chakula, pesa…",
    "ai.send": "Tuma",
    "ai.close": "Funga",
    "ai.hello": "Mambo! Mimi ni msaidizi wako wa siku ya mechi. Niulize kuhusu Dar — au gusa swali.",
    "ai.q.transport": "Nitafikaje uwanjani?",
    "ai.q.watch": "Wapi kutazama leo?",
    "ai.q.money": "Nahitaji pesa taslimu?",
    "ai.q.phrase": "Nifundishe neno",
    "ai.a.transport": "Bajaji ni haraka kwa safari fupi (takriban TSh 3,000–6,000), teksi ina starehe zaidi, na daladala ni nafuu zaidi. Ondoka saa 3 kabla ya mechi.",
    "ai.a.watch": "Mifano ya leo: Msasani Big Screen Garden (nje), Kariakoo Fan Corner (shamrashamra) na Oyster Bay Sunset Lounge (tulivu, mandhari ya bahari).",
    "ai.a.money": "Ndiyo — beba shilingi kwa bajaji, vyakula vya mtaani na masoko. M-Pesa iko kila mahali, na kadi zinakubaliwa hoteli kubwa.",
    "ai.a.phrase": "Jaribu “Bei gani?” — uliza kabla ya kila safari ya bajaji, kisha kubaliana bei. Asante sana!",
    "ai.a.stay": "Mifano ya malazi: Harbour View Guesthouse (nafuu), Mikocheni Garden Apartments (vikundi) na Kigamboni Beach Bandas (ufukwe tulivu).",
    "ai.a.food": "Jaribu pilau, chipsi mayai na samaki wa kuchoma. Mifano: Mama Zawadi's Pilau House, Coco Beach Grill na Chips Mayai Express.",
    "ai.a.ferry": "Boti za haraka husafiri kutoka bandari ya Dar es Salaam hadi Zanzibar. Nunua tiketi kwenye madirisha rasmi tu.",
    "ai.a.sim": "Nunua laini kwenye duka rasmi au uwanja wa ndege ukiwa na pasipoti. Vifurushi vya intaneti ni nafuu.",
    "ai.a.fallback": "Mimi ni msaidizi wa mfano: usafiri, wapi kutazama, chakula, malazi, pesa, laini ya simu, boti ya Zanzibar na Kiswahili. Jaribu mojawapo!",
    "ai.go": "Nenda sehemu hii",

    "sticky.plan": "Panga siku yangu",

    "footer.tagline": "Karibu Tanzania.",
    "footer.disclaimer": "Mwongozo usio rasmi wa mashabiki. Hauhusiani na CAF wala waandaaji wa mashindano.",
    "footer.demo": "Biashara, maeneo, bei na muda wote kwenye ukurasa huu ni maudhui ya mfano ya kubuni.",
    "footer.offline": "Iweke kwenye skrini ya simu — inafanya kazi bila intaneti baada ya ziara ya kwanza."
  },

  /* ======================= العربية ======================= */
  ar: {
    "meta.title": "KaribuFans — يوم مباراتك في دار السلام",
    "meta.desc": "دليل غير رسمي للمشجعين في دار السلام لشهري يونيو ويوليو 2027: أين تشاهد وتأكل وتقيم وكيف تتنقل، مع عبارات سواحيلية يومية.",

    "nav.matchday": "يوم المباراة",
    "nav.watch": "المشاهدة",
    "nav.eat": "طعام وإقامة",
    "nav.swahili": "السواحيلية",
    "nav.info": "معلومات مفيدة",
    "nav.business": "للأعمال",
    "nav.lang": "اللغة",
    "nav.menu": "القائمة",
    "nav.ask": "اسأل",

    "hero.kicker": "دليل غير رسمي للمشجعين · يونيو–يوليو 2027",
    "hero.title": "يوم مباراتك في دار السلام",
    "hero.sub": "أين تشاهد وتأكل وتقيم وكيف تتنقل — وعبارات سواحيلية لتشعر كأنك في بيتك.",
    "hero.cta1": "خطّط ليوم مباراتي",
    "hero.cta2": "أين أشاهد",
    "hero.cities": "المدينة",
    "hero.soon": "قريبًا",
    "hero.photoAlt": "جسر تنزانايت يمتد فوق المحيط نحو أبراج دار السلام عند الغروب",

    "jina.label": "حكمة الكانغا",
    "jina.hero": "إذا حلّ الضيف ازدهر المضيف.",
    "jina.match": "من يمشي على مهل لا يتعثر.",
    "jina.watch": "إصبع واحد لا يسحق قملة — نحن أقوى معًا.",
    "jina.eat": "الشيء الجيد يبيع نفسه.",
    "jina.sw": "قليلًا قليلًا يمتلئ الوعاء.",
    "jina.zan": "على مهلك، فالتمهّل هو الطريق.",
    "jina.info": "من لا يسأل لا يتعلم.",
    "jina.biz": "العصا البعيدة لا تقتل الأفعى — تحرّك الآن.",

    "cd.label": "تنطلق البطولة بعد",
    "cd.days": "يوم",
    "cd.hours": "ساعة",
    "cd.min": "دقيقة",
    "cd.dates": "19 يونيو – 17 يوليو 2027",
    "cd.note": "يُضاف جدول المباريات عند نشره رسميًا.",
    "cd.live": "البطولة جارية — كاريبو!",
    "cd.over": "شكرًا لزيارتك — كواهيري!",

    "demo.badge": "محتوى تجريبي",
    "demo.prices": "أسعار على سبيل المثال فقط — محتوى تجريبي.",

    "match.kicker": "مخطط يوم المباراة",
    "match.title": "ملعب بنجامين مكابا",
    "match.intro": "حدّد وقت انطلاق المباراة، ونحسب لك يومك بالعدّ التنازلي من صافرة البداية.",
    "match.planLabel": "انطلاق المباراة",
    "match.planHint": "استخدم الوقت المكتوب على تذكرتك.",
    "match.minus": "قبل 15 دقيقة",
    "match.plus": "بعد 15 دقيقة",
    "match.t1.time": "−4 س",
    "match.t1.title": "تناول وجبة جيدة",
    "match.t1.text": "وجبة كاملة — بيلاو أو تشيبس مايائي أو سمك مشوي. اشرب الكثير من الماء؛ فالجو حار ورطب.",
    "match.t2.time": "−3 س",
    "match.t2.title": "انطلق إلى الملعب",
    "match.t2.text": "يزداد الازدحام حول تيميكي بسرعة. انطلق مبكرًا واحمل نقودًا للمواصلات.",
    "match.t3.time": "−90 د",
    "match.t3.title": "عند البوابات",
    "match.t3.text": "خصّص وقتًا للطوابير والتفتيش الأمني. احمل حقيبة صغيرة.",
    "match.t4.time": "بعد",
    "match.t4.title": "بعد صافرة النهاية",
    "match.t4.text": "انتظر 20–30 دقيقة حتى يخف الزحام. اتفق على سعر التوصيلة قبل الركوب.",
    "match.share": "شارك خطتي عبر واتساب",
    "match.shareTitle": "خطة يوم مباراتي — ملعب بنجامين مكابا",
    "match.shareKick": "انطلاق المباراة",
    "match.shareBy": "خُطّطت مع KaribuFans",
    "match.transport": "كيف تصل",
    "match.bajaji": "باجاجي",
    "match.bajajiText": "توك توك بثلاث عجلات. سريع للمسافات القصيرة — اتفق على السعر أولًا.",
    "match.taxi": "تاكسي / تطبيق نقل",
    "match.taxiText": "الأكثر راحة. تطبيقات النقل تُظهر السعر قبل الانطلاق.",
    "match.daladala": "دالادالا",
    "match.daladalaText": "حافلة صغيرة مشتركة. الأرخص، ومزدحمة أيام المباريات.",
    "match.from": "حوالي",
    "match.photoAlt": "منظر من دراجة نارية أجرة تسير في دار السلام",

    "watch.kicker": "الليلة",
    "watch.title": "أين تشاهد",
    "watch.intro": "شاشات كبيرة وطعام طيب وجماهير مبتهجة.",
    "watch.photoAlt": "منظر جوي لملعب كرة قدم في دار السلام",

    "eat.kicker": "طعام وإقامة وسائقون",
    "eat.title": "كُل، نَم، تنقّل",
    "eat.intro": "أكل محلي، وسرير لليلة، وسائق ينتظرك بعد المباراة.",
    "eat.tabEat": "طعام",
    "eat.tabStay": "إقامة",
    "eat.tabDrivers": "سائقون",
    "eat.photoAlt": "وسط مدينة دار السلام والميناء في يوم مشمس",

    "open.now": "مفتوح الآن",
    "open.closed": "مغلق",
    "open.always": "مفتوح 24 ساعة",
    "filter.openOnly": "مفتوح الآن",
    "empty.none": "لا يوجد مكان مفتوح الآن. أوقف الفلتر لعرض الكل.",

    "btn.whatsapp": "احجز عبر واتساب",
    "btn.whatsappChat": "تواصل عبر واتساب",
    "gal.prev": "الصورة السابقة",
    "gal.next": "الصورة التالية",
    "gal.photos": "صور",
    "toast.whatsapp": "تجريبي: هنا سيُفتح واتساب",

    "sw.kicker": "Jifunze · تعلّم",
    "sw.title": "سواحيلية يوم المباراة",
    "sw.intro": "المس البطاقة لترى النصيحة، واضغط على السماعة لتسمع النطق.",
    "sw.tap": "المس للنصيحة",
    "sw.listen": "استمع",
    "sw.1.meaning": "أهلًا وسهلًا",
    "sw.1.tip": "ستسمعها في كل مكان. ردّ بـ «أسانتي!» (شكرًا).",
    "sw.2.meaning": "بكم؟",
    "sw.2.tip": "اسأل قبل كل ركوب باجاجي أو شراء من السوق — ثم اتفق على السعر.",
    "sw.3.meaning": "هدف!",
    "sw.3.tip": "اصرخ بها عاليًا. يمدّها الناس هنا: «غوووولي!»",
    "sw.4.meaning": "أين الملعب؟",
    "sw.4.tip": "أوانجا = ملعب. أرِها للسائق إذا ضللت الطريق.",
    "sw.5.meaning": "على مهل، على مهل",
    "sw.5.tip": "إيقاع الحياة في تنزانيا. ومفيدة إذا كان السائق مسرعًا!",
    "sw.6.meaning": "شكرًا جزيلًا",
    "sw.6.tip": "استخدمها كثيرًا — تفتح الأبواب وتجلب الابتسامات.",

    "zan.kicker": "قريبًا",
    "zan.title": "زنجبار",
    "zan.text": "جزيرة التوابل، وستون تاون، ومياه فيروزية — على بُعد رحلة عبّارة سريعة من دار السلام. دليلا زنجبار وأروشا قادمان قبل البطولة.",
    "zan.badge": "قريبًا",
    "zan.photoAlt": "قارب خشبي بمظلة حمراء على مياه فيروزية صافية قبالة زنجبار",

    "info.kicker": "عملي",
    "info.title": "معلومات مفيدة",
    "info.money": "المال",
    "info.moneyText": "احمل شلنات تنزانية (TSh) نقدًا للباجاجي وأكل الشارع والأسواق. الدفع عبر الهاتف مثل M-Pesa منتشر، والبطاقات مقبولة في الفنادق والمراكز الكبيرة.",
    "info.sim": "شريحة الهاتف",
    "info.simText": "اشترِ شريحة محلية من متجر رسمي أو من المطار — أحضر جواز سفرك للتسجيل. باقات الإنترنت رخيصة.",
    "info.ferry": "عبّارة زنجبار",
    "info.ferryText": "عبّارات سريعة تنطلق من ميناء دار السلام إلى ستون تاون. اشترِ التذاكر من الشبابيك الرسمية فقط وتعال مبكرًا.",
    "info.time": "التوقيت المحلي",
    "info.timeText": "توقيت شرق أفريقيا (UTC+3) طوال العام، دون توقيت صيفي.",
    "conv.title": "محوّل سريع",
    "conv.amount": "المبلغ بالشلن",
    "conv.hint": "أسعار صرف تجريبية — تحقّق من السعر الفعلي قبل الدفع.",
    "conv.c1": "رحلة باجاجي",
    "conv.c2": "وجبة شارع",
    "conv.c3": "عشاء لشخصين",

    "biz.kicker": "للأعمال المحلية",
    "biz.title": "لديك عمل في دار السلام أو أروشا أو زنجبار؟",
    "biz.intro": "آلاف المشجعين سيبحثون عن طعام وغرف ومواصلات. اجعل الوصول إليك سهلًا — وبلغتهم.",
    "biz.p1": "موقع بالإنجليزية والفرنسية والسواحيلية والعربية",
    "biz.p2": "زر حجز عبر واتساب",
    "biz.p3": "إعداد ملف نشاطك على خرائط Google",
    "biz.p4": "مكان مميز في هذا الدليل",
    "biz.cta": "اظهر في الدليل",
    "biz.ctaNote": "يفتح واتساب",
    "biz.msg": "مرحبًا KaribuFans! لديّ نشاط تجاري وأرغب في الظهور في الدليل.",
    "biz.preview": "معاينة مباشرة · نشاط تجريبي",

    "ai.open": "اسأل KaribuFans",
    "ai.title": "اسأل KaribuFans",
    "ai.badge": "مساعد تجريبي · إجابات معدّة مسبقًا",
    "ai.placeholder": "اسأل عن المواصلات، الطعام، المال…",
    "ai.send": "إرسال",
    "ai.close": "إغلاق",
    "ai.hello": "مامبو! أنا مساعدك ليوم المباراة. اسألني عن دار السلام — أو اختر سؤالًا.",
    "ai.q.transport": "كيف أصل إلى الملعب؟",
    "ai.q.watch": "أين أشاهد الليلة؟",
    "ai.q.money": "هل أحتاج نقودًا؟",
    "ai.q.phrase": "علّمني عبارة سواحيلية",
    "ai.a.transport": "الباجاجي أسرع للمسافات القصيرة (حوالي 3,000–6,000 شلن)، والتاكسي أو تطبيق النقل أكثر راحة، والدالادالا الأرخص. انطلق قبل المباراة بـ 3 ساعات.",
    "ai.a.watch": "اقتراحات تجريبية لليلة: Msasani Big Screen Garden (في الهواء الطلق)، وKariakoo Fan Corner (أجواء محلية صاخبة)، وOyster Bay Sunset Lounge (هادئ ومطل على البحر).",
    "ai.a.money": "نعم — احمل شلنات للباجاجي وأكل الشارع والأسواق. M-Pesa منتشر، والبطاقات مقبولة في الفنادق الكبيرة.",
    "ai.a.phrase": "جرّب «Bei gani?» ومعناها «بكم؟». اسألها قبل كل ركوب باجاجي ثم اتفق على السعر. Asante sana!",
    "ai.a.stay": "إقامات تجريبية: Harbour View Guesthouse (اقتصادي)، وMikocheni Garden Apartments (للمجموعات)، وKigamboni Beach Bandas (شاطئ هادئ).",
    "ai.a.food": "جرّب البيلاو وتشيبس مايائي والسمك المشوي. أماكن تجريبية: Mama Zawadi's Pilau House وCoco Beach Grill وChips Mayai Express قرب الملعب.",
    "ai.a.ferry": "عبّارات سريعة تنطلق من ميناء دار السلام إلى ستون تاون في زنجبار. اشترِ التذاكر من الشبابيك الرسمية فقط.",
    "ai.a.sim": "اشترِ شريحة من متجر رسمي أو من المطار مع جواز سفرك. باقات الإنترنت رخيصة.",
    "ai.a.fallback": "أنا مساعد تجريبي بإجابات معدّة: المواصلات، أماكن المشاهدة، الطعام، الإقامة، المال، شريحة الهاتف، عبّارة زنجبار والعبارات السواحيلية. جرّب أحدها!",
    "ai.go": "انتقل إلى القسم",

    "sticky.plan": "خطّط ليوم مباراتي",

    "footer.tagline": "كاريبو — أهلًا بك في تنزانيا.",
    "footer.disclaimer": "دليل غير رسمي للمشجعين. لا علاقة له بالاتحاد الأفريقي لكرة القدم (CAF) أو منظمي البطولة.",
    "footer.demo": "جميع الأنشطة والأماكن والأسعار والأوقات في هذه الصفحة محتوى تجريبي متخيَّل.",
    "footer.offline": "أضفه إلى شاشتك الرئيسية — يعمل دون إنترنت بعد الزيارة الأولى."
  }
};

/* The Swahili saying (jina) that signs each section. Meanings live in I18N "jina.<key>". */
const JINA = {
  hero:  "Mgeni njoo, mwenyeji apone",
  match: "Mwenda pole hajikwai",
  watch: "Kidole kimoja hakivunji chawa",
  eat:   "Kizuri chajiuza, kibaya chajitembeza",
  sw:    "Haba na haba hujaza kibaba",
  zan:   "Polepole ndio mwendo",
  info:  "Asiyeuliza hanalo ajifunzalo",
  biz:   "Fimbo ya mbali haiui nyoka"
};

/* ---------------------------------------------------------
   LISTINGS — invented sample businesses (English only for now)
   Fields: name, area, open, close ("HH:MM", Dar time; close may be
   after midnight; use open "00:00" + close "24:00" for 24h),
   note (optional), tags[], text, price (optional), icon
   Icons: screen, drum, wave, bowl, fish, bed, palm, car, bajaji, bus
   --------------------------------------------------------- */
const LISTINGS = {
  watch: [
    { name: "Msasani Big Screen Garden", area: "Msasani Peninsula", open: "16:00", close: "01:00",
      tags: ["Big screen", "Outdoor", "Grill"], text: "Open-air garden with a 4-metre screen, nyama choma and cold drinks.", icon: "screen" },
    { name: "Kariakoo Fan Corner", area: "Kariakoo", open: "12:00", close: "00:30",
      tags: ["Local crowd", "Loud!", "Cheap eats"], text: "Where the neighbourhood watches together. Expect singing and drums.", icon: "drum" },
    { name: "Oyster Bay Sunset Lounge", area: "Oyster Bay", open: "17:00", close: "02:00",
      tags: ["Sea view", "Family-friendly", "Mocktails"], text: "Calmer rooftop lounge with an ocean breeze and several screens.", icon: "wave" }
  ],
  eat: [
    { name: "Mama Zawadi's Pilau House", area: "Upanga", open: "11:00", close: "23:00",
      tags: ["Swahili food", "Halal"], price: "Meals from TSh 8,000", text: "Fragrant pilau, coconut beans and fresh juices.", icon: "bowl" },
    { name: "Coco Beach Grill", area: "Coco Beach", open: "16:00", close: "03:00",
      tags: ["Seafood", "Beach"], price: "Grilled fish from TSh 15,000", text: "Catch of the day grilled on the beach, with mishikaki skewers.", icon: "fish" },
    { name: "Chips Mayai Express", area: "Near Benjamin Mkapa Stadium", open: "07:00", close: "22:00",
      tags: ["Quick bite", "Street food"], price: "From TSh 4,000", text: "The classic chips omelette, fast — perfect before kick-off.", icon: "bowl" }
  ],
  stay: [
    { name: "Harbour View Guesthouse", area: "City Centre", open: "00:00", close: "24:00", note: "Check-in from 14:00",
      tags: ["Budget", "Wi-Fi", "Breakfast"], price: "From TSh 70,000 / night", text: "Simple, clean rooms with a rooftop view over the harbour.", icon: "bed" },
    { name: "Mikocheni Garden Apartments", area: "Mikocheni", open: "00:00", close: "24:00", note: "Self check-in",
      tags: ["Groups", "Kitchen", "Parking"], price: "From TSh 180,000 / night", text: "Two-bedroom apartments for fan groups travelling together.", icon: "bed" },
    { name: "Kigamboni Beach Bandas", area: "Kigamboni", open: "07:00", close: "22:00", note: "Reception hours",
      tags: ["Beach", "Quiet", "Ferry nearby"], price: "From TSh 120,000 / night", text: "Thatched bandas on the beach, a short ferry from town.", icon: "palm" }
  ],
  drivers: [
    { name: "Juma — Matchday Taxi", area: "Covers all Dar", open: "08:00", close: "02:00",
      tags: ["English", "Airport runs"], price: "Stadium trips from TSh 20,000", text: "Reliable saloon car, waits for you after the match.", icon: "car" },
    { name: "Neema's Bajaji", area: "Temeke & Kurasini", open: "10:00", close: "23:00",
      tags: ["Bajaji", "Swahili", "Short trips"], price: "From TSh 4,000", text: "Quick three-wheeler rides around the stadium area.", icon: "bajaji" },
    { name: "Safari Shuttle Group", area: "City Centre pick-up", open: "06:00", close: "21:00",
      tags: ["Minibus", "Up to 14 people", "French"], price: "From TSh 150,000 / trip", text: "Air-conditioned minibus for fan groups and day trips.", icon: "bus" }
  ]
};

/* ---------------------------------------------------------
   CARD GALLERIES — 3 photos per card, swipeable.
   Names refer to images/gallery/<name>-360|720.webp|jpg, made by
   tools/make-images.py from images/originals/<name>.jpg.
   Each card starts on a different photo so the row doesn't repeat.
   TODO when uploaded: add fans3, food2, food3 and swap them in below.
   --------------------------------------------------------- */
const GALLERY = {
  watch:   ["fans1", "fans2", "watch"],      // fans3 not uploaded yet → stadium photo
  eat:     ["food1", "eat", "zanzibar"],     // food2, food3 not uploaded yet
  stay:    ["eat", "hero", "zanzibar"],
  drivers: ["transport", "hero", "eat"]
};
const PHOTOS = {
  fans1:     "Packed football stadium under floodlights at night",
  fans2:     "Fans in green and white filling the stands of a stadium",
  food1:     "A plate of pilau rice with beef and fresh kachumbari salad",
  watch:     "Aerial view of a football stadium in Dar es Salaam",
  eat:       "Dar es Salaam city centre and harbour on a sunny day",
  hero:      "The Tanzanite Bridge and the Dar es Salaam skyline at sunset",
  zanzibar:  "A wooden boat on clear turquoise water off Zanzibar",
  transport: "View from a motorbike taxi riding through Dar es Salaam"
};

/* ---------------------------------------------------------
   CREDITS — fill in each photographer's name (and source) when you
   have it. Named photos are listed one by one in the footer; any
   left empty are covered by CREDITS_FALLBACK.
   --------------------------------------------------------- */
const CREDITS = {
  video: "Peter Chilumba (Pexels)",
  photos: {
    hero: "", watch: "", eat: "", transport: "", zanzibar: "",
    fans1: "", fans2: "", food1: ""
  }
};
const CREDITS_FALLBACK = "Alex Levis (Pexels), Unsplash and Pexels contributors";

/* Swahili phrase cards: phrase + simple pronunciation guide.
   Meaning and tip come from I18N "sw.N.meaning" / "sw.N.tip". */
const PHRASES = [
  { sw: "Karibu",           say: "kah-REE-boo" },
  { sw: "Bei gani?",        say: "bay GAH-nee" },
  { sw: "Goli!",            say: "GOH-lee" },
  { sw: "Uwanja uko wapi?", say: "oo-WAHN-jah OO-koh WAH-pee" },
  { sw: "Pole pole",        say: "POH-leh POH-leh" },
  { sw: "Asante sana",      say: "ah-SAHN-teh SAH-nah" }
];

/* Example transport prices (TSh) — invented */
const TRANSPORT = [
  { key: "bajaji",   price: "TSh 3,000 – 6,000",   icon: "bajaji" },
  { key: "taxi",     price: "TSh 10,000 – 25,000", icon: "car" },
  { key: "daladala", price: "TSh 500 – 1,000",     icon: "bus" }
];

/* Demo exchange rates: how many TSh for 1 unit. NOT real rates. */
const RATES = { USD: 2500, EUR: 2700 };
const CONVERTER_PRESETS = [
  { key: "conv.c1", tsh: 5000 },
  { key: "conv.c2", tsh: 8000 },
  { key: "conv.c3", tsh: 60000 }
];

/* Scripted assistant: topic -> keywords (any language) and section link */
const ASSISTANT = [
  { topic: "transport", link: "#matchday", words: ["stadium", "uwanja", "stade", "bajaji", "taxi", "daladala", "transport", "usafiri", "get there", "aller", "nitafika", "ride", "uber", "bolt", "bus", "ملعب", "تاكسي", "مواصلات", "أصل", "باجاجي"] },
  { topic: "watch",     link: "#watch",    words: ["watch", "screen", "tonight", "regarder", "tazama", "bar", "fan zone", "écran", "skrini", "usiku", "أشاهد", "مشاهدة", "شاشة", "الليلة"] },
  { topic: "food",      link: "#eat",      words: ["eat", "food", "manger", "kula", "chakula", "restaurant", "pilau", "hungry", "faim", "dinner", "lunch", "أكل", "طعام", "مطعم", "عشاء", "حلال"] },
  { topic: "stay",      link: "#eat",      words: ["stay", "hotel", "sleep", "dormir", "lala", "room", "chambre", "malazi", "guesthouse", "hôtel", "apartment", "فندق", "إقامة", "غرفة", "نوم", "أنام"] },
  { topic: "money",     link: "#info",     words: ["money", "cash", "pesa", "argent", "mpesa", "m-pesa", "card", "carte", "atm", "shilling", "liquide", "taslimu", "pay", "payer", "مال", "نقود", "بطاقة", "شلن", "صرف"] },
  { topic: "sim",       link: "#info",     words: ["sim", "data", "internet", "laini", "téléphone", "phone", "network", "réseau", "شريحة", "إنترنت", "هاتف"] },
  { topic: "ferry",     link: "#info",     words: ["zanzibar", "ferry", "boat", "boti", "bateau", "stone town", "زنجبار", "عبّارة", "قارب"] },
  { topic: "phrase",    link: "#swahili",  words: ["swahili", "phrase", "word", "say", "kiswahili", "mot", "neno", "teach", "apprend", "nifundishe", "language", "langue", "سواحيلي", "السواحيلية", "عبارة", "كلمة", "علمني", "علّمني"] }
];
