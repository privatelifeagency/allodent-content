// ../../repo/src/site.jsx
import { useEffect, useRef, useState } from "react";

// ../../repo/site.json
var site_default = {
  name: "AlloDent",
  legalNote: {
    fr: "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes.",
    en: "Care is provided by general dentists."
  },
  address: {
    street: "116 boulevard Cardinal-L\xE9ger",
    city: "Pincourt",
    region: "QC",
    postalCode: "J7W 3Y5",
    country: "CA",
    displayFr: "116, boulevard Cardinal-L\xE9ger, Pincourt (Qu\xE9bec) J7W 3Y5",
    displayEn: "116 Cardinal-L\xE9ger Blvd, Pincourt, QC J7W 3Y5"
  },
  phone: {
    display: "514 453-9810",
    tel: "+15144539810"
  },
  hours: [
    {
      day: "Monday",
      fr: "Lundi",
      en: "Monday",
      open: "09:00",
      close: "15:00"
    },
    {
      day: "Tuesday",
      fr: "Mardi",
      en: "Tuesday",
      open: "08:00",
      close: "20:00"
    },
    {
      day: "Wednesday",
      fr: "Mercredi",
      en: "Wednesday",
      open: "08:00",
      close: "20:00"
    },
    {
      day: "Thursday",
      fr: "Jeudi",
      en: "Thursday",
      open: "08:00",
      close: "17:00"
    },
    {
      day: "Friday",
      fr: "Vendredi",
      en: "Friday",
      open: "08:00",
      close: "16:30"
    },
    {
      day: "Saturday",
      fr: "Samedi",
      en: "Saturday",
      closed: true
    },
    {
      day: "Sunday",
      fr: "Dimanche",
      en: "Sunday",
      closed: true
    }
  ],
  closedLabel: {
    fr: "Ferm\xE9",
    en: "Closed"
  },
  dentists: [
    {
      fr: "Dre Nicoletta Dolea",
      en: "Dr. Nicoletta Dolea"
    },
    {
      fr: "Dre Yasmine Bouferguene",
      en: "Dr. Yasmine Bouferguene"
    },
    {
      fr: "Dre Sabrina Bouferguene",
      en: "Dr. Sabrina Bouferguene"
    }
  ],
  languagesSpoken: {
    fr: [
      "fran\xE7ais",
      "anglais",
      "espagnol",
      "roumain"
    ],
    en: [
      "French",
      "English",
      "Spanish",
      "Romanian"
    ]
  },
  bookingPath: {
    fr: "/fr/contact/",
    en: "/en/contact/"
  },
  ctaLabel: {
    fr: "Prendre rendez-vous",
    en: "Book an appointment"
  },
  callLabel: {
    fr: "Appeler la clinique",
    en: "Call the clinic"
  },
  brandColors: {
    blue: "#0098D8",
    green: "#78A848",
    note: "Sampled from the current logo"
  },
  reviewedBy: {
    fr: "Contenu r\xE9vis\xE9 par la Dre Nicoletta Dolea, dentiste g\xE9n\xE9raliste",
    en: "Content reviewed by Dr. Nicoletta Dolea, general dentist"
  },
  uiLabels: {
    newPatientsBadge: {
      fr: "Nouveaux patients bienvenus",
      en: "New patients welcome"
    },
    clinicCardTitle: {
      fr: "Clinique AlloDent",
      en: "AlloDent clinic"
    },
    today: {
      fr: "Aujourd'hui",
      en: "Today"
    },
    eveningLine: {
      fr: "Mardi et mercredi jusqu'\xE0 20 h",
      en: "Tuesday and Wednesday until 8 p.m."
    },
    sameDayLine: {
      fr: "Urgences le jour m\xEAme",
      en: "Same-day emergencies"
    },
    chips: {
      fr: [
        "Fran\xE7ais, anglais, espagnol et roumain",
        "Ouvert jusqu'\xE0 20 h mardi et mercredi",
        "Stationnement sur place",
        "R\xE9gime canadien de soins dentaires"
      ],
      en: [
        "French, English, Spanish and Romanian",
        "Open until 8 p.m. Tuesday and Wednesday",
        "On-site parking",
        "Canadian Dental Care Plan"
      ]
    },
    allServices: {
      fr: "Voir les 17 services",
      en: "See all 17 services"
    },
    learnMore: {
      fr: "En savoir plus",
      en: "Learn more"
    },
    emergencyEyebrow: {
      fr: "Urgence dentaire",
      en: "Dental emergency"
    },
    callNumber: {
      fr: "Appeler le 514 453-9810",
      en: "Call 514 453-9810"
    },
    closedTitle: {
      fr: "Clinique ferm\xE9e?",
      en: "Clinic closed?"
    },
    yearsLabel: {
      fr: "ans au service des familles",
      en: "years caring for families"
    },
    faqTitle: {
      fr: "Questions fr\xE9quentes",
      en: "Frequently asked questions"
    },
    faqBoxTitle: {
      fr: "Une autre question?",
      en: "Another question?"
    },
    hoursTitle: {
      fr: "Heures d'ouverture",
      en: "Opening hours"
    },
    servicesTitle: {
      fr: "Services",
      en: "Services"
    },
    linksTitle: {
      fr: "Liens",
      en: "Links"
    },
    notFound: {
      fr: "Page introuvable",
      en: "Page not found"
    },
    menu: {
      fr: "Menu",
      en: "Menu"
    },
    creditText: {
      before: "Design with",
      after: "by",
      href: "https://www.lifet.ca/",
      logo: "https://storage.googleapis.com/msgsndr/cX1M8OeAIwbNsIlBSIsj/media/67ed7cef3792944237f35def.png",
      logoAlt: "LiFet"
    },
    otherLang: {
      fr: "English",
      en: "Fran\xE7ais"
    },
    close: {
      fr: "Fermer",
      en: "Close"
    }
  },
  homeFeaturedServices: [
    "general-dentistry",
    "teeth-cleaning",
    "emergency",
    "dental-implants",
    "dentures",
    "teeth-whitening"
  ],
  logoUrl: "https://vibe.filesafe.space/1796924019351313598/assets/7931226c-9cc4-472b-8a74-3e99c3eb65af.webp",
  mapEmbed: "https://www.google.com/maps?q=116+boulevard+Cardinal-L%C3%A9ger,+Pincourt,+QC+J7W+3Y5&output=embed",
  formEmbed: {
    src: "https://api.leadconnectorhq.com/widget/survey/g2Qkthm5GJMjUt7xM8PZ",
    id: "g2Qkthm5GJMjUt7xM8PZ",
    script: "https://link.msgsndr.com/js/form_embed.js",
    title: {
      fr: "Demande de rendez-vous",
      en: "Appointment request"
    }
  },
  nav: {
    fr: [
      [
        "Accueil",
        "/fr/"
      ],
      [
        "Services",
        "/fr/services/"
      ],
      [
        "Secteurs desservis",
        "/fr/service-areas/"
      ],
      [
        "\xC0 propos",
        "/fr/about-us/"
      ],
      [
        "Contact",
        "/fr/contact/"
      ]
    ],
    en: [
      [
        "Home",
        "/en/"
      ],
      [
        "Services",
        "/en/services/"
      ],
      [
        "Areas we serve",
        "/en/service-areas/"
      ],
      [
        "About",
        "/en/about-us/"
      ],
      [
        "Contact",
        "/en/contact/"
      ]
    ]
  }
};

// ../../repo/images.json
var images_default = {
  _note: "Launch with the logo only. Stock photos are not used. Real clinic photos will be added here when the clinic sends them. Never caption a photo as our team, our patients or our clinic unless it is.",
  logo: {
    sourceUrl: "https://allodent.net/wp-content/uploads/2025/06/logo_AlloDent.webp",
    path: "/images/allodent-logo.webp",
    alt: {
      fr: "Logo AlloDent",
      en: "AlloDent logo"
    },
    buildStep: "Download this file once into the project's public/images folder during the build. The site uses the local path only."
  },
  favicon: {
    sourceUrl: "https://allodent.net/wp-content/uploads/2026/02/cropped-6-1-scaled-1.webp",
    path: "/images/allodent-icon.webp",
    buildStep: "Download once into public/images, then generate the favicon sizes from it."
  },
  photos: {
    emergency: null,
    about40: null,
    _note: "Null = render the placeholder block from design/home.html (tinted box, no text). Replace with real clinic photos later."
  },
  hero: {
    repoFile: "images/allodent-hero.webp",
    import: "allodent-content/images/allodent-hero.webp",
    alt: {
      fr: "",
      en: ""
    },
    note: "Decorative background on the home hero. Empty alt on purpose."
  }
};

// ../../repo/redirects.json
var redirects_default = {
  _note: "301 permanent redirects. Old URLs from the WordPress sitemap (Dec 10 2026). Every other old URL keeps its exact path on the new site.",
  hostRules: [
    { from: "http://allodent.net/*", to: "https://allodent.net/*" },
    { from: "http://www.allodent.net/*", to: "https://allodent.net/*" },
    { from: "https://www.allodent.net/*", to: "https://allodent.net/*" }
  ],
  redirects: [
    { from: "/", to: "/fr/" },
    { from: "/fr/dental-care-frequently-asked-questions-ile-perrot-qc/", to: "/fr/" },
    { from: "/en/dental-care-frequently-asked-questions-ile-perrot-qc/", to: "/en/" },
    { from: "/fr/whats-the-difference-between-an-orthodontist-and-a-dentist/", to: "/fr/service/invisalign-orthodontics/" },
    { from: "/en/whats-the-difference-between-an-orthodontist-and-a-dentist/", to: "/en/service/invisalign-orthodontics/" },
    { from: "/fr/how-to-choose-a-pediatric-dentist-for-my-child/", to: "/fr/service/family-dentistry/" },
    { from: "/en/how-to-choose-a-pediatric-dentist-for-my-child/", to: "/en/service/family-dentistry/" },
    { from: "/fr/emergency-dentist-services-with-same-day-appointments-nearby/", to: "/fr/service/emergency/" },
    { from: "/en/emergency-dentist-services-with-same-day-appointments-nearby/", to: "/en/service/emergency/" },
    { from: "/fr/articles/", to: "/fr/" },
    { from: "/en/articles/", to: "/en/" },
    { from: "/fr/category/uncategorized/", to: "/fr/" },
    { from: "/en/category/uncategorized/", to: "/en/" },
    { from: "/fr/zone-de-service/kirkland-qc/", to: "/fr/service-area/kirkland-qc/" },
    { from: "/fr/zone-de-service/pincourt-qc/", to: "/fr/service-area/pincourt-qc/" },
    { from: "/fr/zone-de-service/l-ile-perrot-qc/", to: "/fr/service-area/l-ile-perrot-qc/" }
  ],
  hreflang: "Every page has fr-CA and en-CA alternates pointing to each other, plus x-default pointing to the /fr/ version."
};

// ../../repo/pages/home.json
var home_default = {
  page: "home",
  routes: {
    fr: "/fr/",
    en: "/en/"
  },
  images: null,
  fr: {
    meta: {
      title: "Dentiste \xE0 Pincourt | Clinique dentaire AlloDent",
      description: "Clinique dentaire \xE0 Pincourt, sur l'\xCEle-Perrot. Urgences le jour m\xEAme, soirs le mardi et le mercredi, R\xE9gime canadien de soins dentaires accept\xE9."
    },
    h1: "Dentiste \xE0 Pincourt, sur l'\xCEle-Perrot",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. Nos dentistes g\xE9n\xE9ralistes soignent les enfants, les adultes et les a\xEEn\xE9s, de l'examen de routine \xE0 l'urgence dentaire. Nous accueillons les nouveaux patients, nous participons au R\xE9gime canadien de soins dentaires et la clinique reste ouverte jusqu'\xE0 20 h le mardi et le mercredi.",
    sections: [
      {
        h2: "Votre clinique dentaire sur l'\xCEle-Perrot",
        body: [
          "L'\xCEle-Perrot regroupe quatre villes : Pincourt, L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot et Terrasse-Vaudreuil. Notre clinique est \xE0 Pincourt, au c\u0153ur de l'\xEEle, avec du stationnement sur place. Elle est aussi facile d'acc\xE8s depuis Vaudreuil-Dorion, Saint-Lazare, Hudson et l'Ouest-de-l'\xCEle.",
          "Chez nous, vous voyez un dentiste qui prend le temps de vous \xE9couter. Avant chaque traitement, nous vous expliquons ce que nous avons vu, ce que nous proposons et pourquoi. Vous posez vos questions, puis vous d\xE9cidez.",
          "Vous venez d'une autre ville de la r\xE9gion? Consultez nos [[secteurs desservis autour de l'\xCEle-Perrot|/fr/service-areas/]]."
        ]
      },
      {
        h2: "Nos services dentaires",
        body: [
          "Pr\xE9vention : le [[service d'examen dentaire|/fr/service/general-dentistry/]], le [[service de nettoyage dentaire|/fr/service/teeth-cleaning/]] et le [[service de d\xE9pistage du cancer de la bouche|/fr/service/oral-cancer-screening/]]. Un examen r\xE9gulier permet de trouver une carie ou un probl\xE8me de gencive avant qu'il fasse mal.",
          "Traitements : le [[service d'obturation (plombage)|/fr/service/cavity-filling/]], le [[service de traitement de canal|/fr/service/root-canal-treatment/]], le [[service de couronne dentaire|/fr/service/dental-crowns/]], le [[service d'extraction de dent|/fr/service/extractions/]], le [[service d'extraction des dents de sagesse|/fr/service/wisdom-teeth-removal/]] et le [[service de traitement des gencives|/fr/service/periodontist/]].",
          "Remplacer une dent : le [[service de proth\xE8se dentaire|/fr/service/dentures/]] et le [[service d'implant dentaire|/fr/service/dental-implants/]].",
          "Votre sourire : le [[service de blanchiment des dents|/fr/service/teeth-whitening/]], le [[service de dentisterie esth\xE9tique|/fr/service/cosmetic-dentistry/]] et le [[service d'orthodontie|/fr/service/invisalign-orthodontics/]].",
          "Vous \xEAtes anxieux chez le dentiste? Parlez-nous du [[service de s\xE9dation dentaire|/fr/service/sedation-dentistry/]]. Toute la liste se trouve sur la page [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]]."
        ]
      },
      {
        h2: "Urgence dentaire \xE0 Pincourt : rendez-vous le jour m\xEAme",
        body: [
          "Une rage de dents, une dent cass\xE9e, un plombage tomb\xE9, une couronne d\xE9coll\xE9e ou une dent sortie de sa place apr\xE8s un coup : appelez-nous d\xE8s que possible. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture. Plus vous appelez t\xF4t dans la journ\xE9e, plus il est facile de vous trouver une place.",
          "Si la clinique est ferm\xE9e, vous pouvez joindre Info-Sant\xE9 en composant le 811 pour obtenir un conseil. Si votre visage enfle au point de g\xEAner votre respiration ou votre d\xE9glutition, ou si vous avez une forte fi\xE8vre avec une enflure, allez \xE0 l'urgence de l'h\xF4pital ou composez le 911.",
          "Pour savoir quoi faire en attendant votre rendez-vous, lisez notre page sur le [[service d'urgence dentaire \xE0 l'\xCEle-Perrot|/fr/service/emergency/]]."
        ]
      },
      {
        h2: "Un dentiste ouvert le soir, deux jours par semaine",
        body: [
          "Difficile de quitter le travail ou l'\xE9cole pour un rendez-vous? La clinique est ouverte jusqu'\xE0 20 h le mardi et le mercredi. Le lundi, nous sommes ouverts de 9 h \xE0 15 h, le jeudi de 8 h \xE0 17 h et le vendredi de 8 h \xE0 16 h 30. La clinique est ferm\xE9e le samedi et le dimanche."
        ]
      },
      {
        h2: "Nouveaux patients : comment se passe la premi\xE8re visite",
        body: [
          "Nous acceptons les nouveaux patients de tous les \xE2ges. Pour prendre rendez-vous, appelez-nous au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]].",
          "Apportez la liste de vos m\xE9dicaments, les renseignements de votre assurance dentaire si vous en avez une, ou votre carte de membre du R\xE9gime canadien de soins dentaires.",
          "\xC0 votre premi\xE8re visite, nous passons en revue votre sant\xE9 g\xE9n\xE9rale, nous examinons vos dents et vos gencives, puis nous vous expliquons ce que nous avons vu. Ensemble, nous \xE9tablissons un plan de soins qui suit vos priorit\xE9s.",
          "Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
        ]
      },
      {
        h2: "R\xE9gime canadien de soins dentaires (RCSD)",
        body: [
          "AlloDent participe au R\xE9gime canadien de soins dentaires. Ce r\xE9gime f\xE9d\xE9ral aide les r\xE9sidents canadiens qui n'ont pas acc\xE8s \xE0 une assurance dentaire et dont le revenu familial net ajust\xE9 est inf\xE9rieur \xE0 90 000 $. Il est g\xE9r\xE9 par Sant\xE9 Canada et administr\xE9 par la Sun Life.",
          "Selon votre revenu familial, le r\xE9gime peut couvrir une partie ou la totalit\xE9 du co\xFBt des services couverts. Sous 70 000 $, il n'y a pas de quote-part. Entre 70 000 $ et 89 999 $, une quote-part s'applique. Des frais peuvent aussi s'ajouter si un soin co\xFBte plus que le tarif \xE9tabli par le r\xE9gime.",
          "Apportez votre carte de membre \xE0 votre rendez-vous. Pour en savoir plus, visitez notre page sur le [[R\xE9gime canadien de soins dentaires \xE0 Pincourt|/fr/canadian-dental-care-plan/]]."
        ]
      },
      {
        h2: "Une clinique de quartier depuis plus de 40 ans",
        body: [
          "La clinique soigne les familles de Pincourt et de l'\xCEle-Perrot depuis plus de 40 ans. Aujourd'hui, la Dre Nicoletta Dolea, la Dre Yasmine Bouferguene et la Dre Sabrina Bouferguene y re\xE7oivent leurs patients.",
          "Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain. Les enfants ont leur coin de jeu dans la salle d'attente, et le stationnement est sur place.",
          "Pour en savoir plus sur l'\xE9quipe, visitez la page [[\xC0 propos d'AlloDent|/fr/about-us/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce que vous acceptez les nouveaux patients?",
        a: "Oui. AlloDent accepte les nouveaux patients de tous les \xE2ges. Appelez-nous au 514 453-9810 ou remplissez le formulaire de notre page de contact. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite \xE0 leur premi\xE8re visite."
      },
      {
        q: "Avez-vous des rendez-vous d'urgence dentaire le jour m\xEAme?",
        a: "Oui. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture. Appelez la clinique le plus t\xF4t possible dans la journ\xE9e."
      },
      {
        q: "Que faire si j'ai une urgence dentaire quand la clinique est ferm\xE9e?",
        a: "Composez le 811 pour joindre Info-Sant\xE9 et obtenir un conseil. Si une enflure g\xEAne votre respiration ou votre d\xE9glutition, allez \xE0 l'urgence de l'h\xF4pital ou composez le 911. Appelez-nous d\xE8s l'ouverture suivante."
      },
      {
        q: "\xCAtes-vous ouverts le soir?",
        a: "Oui. La clinique est ouverte jusqu'\xE0 20 h le mardi et le mercredi."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. La clinique est ferm\xE9e le samedi et le dimanche."
      },
      {
        q: "Est-ce que vous acceptez le R\xE9gime canadien de soins dentaires?",
        a: "Oui. AlloDent participe au R\xE9gime canadien de soins dentaires (RCSD). Apportez votre carte de membre de la Sun Life \xE0 votre rendez-vous."
      },
      {
        q: "Qui a droit au R\xE9gime canadien de soins dentaires?",
        a: "Les r\xE9sidents canadiens aux fins de l'imp\xF4t qui n'ont pas acc\xE8s \xE0 une assurance dentaire et dont le revenu familial net ajust\xE9 est inf\xE9rieur \xE0 90 000 $. Il faut aussi avoir produit sa d\xE9claration de revenus. L'admissibilit\xE9 est confirm\xE9e par le gouvernement f\xE9d\xE9ral, pas par la clinique."
      },
      {
        q: "O\xF9 est situ\xE9e la clinique?",
        a: "Au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. Le stationnement est sur place."
      },
      {
        q: "Quelles langues parle votre \xE9quipe?",
        a: "Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain."
      },
      {
        q: "Est-ce que vous soignez les enfants?",
        a: "Oui. Nos dentistes soignent toute la famille, enfants compris, et un coin de jeu attend les enfants dans la salle d'attente."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist in Pincourt | AlloDent Dental Clinic",
      description: "Dental clinic in Pincourt, on \xCEle-Perrot. Same-day emergency appointments, evening hours Tuesday and Wednesday, Canadian Dental Care Plan accepted."
    },
    h1: "Dentist in Pincourt, on \xCEle-Perrot",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. Our general dentists care for kids, adults and seniors, from routine checkups to dental emergencies. We welcome new patients, we take part in the Canadian Dental Care Plan, and the clinic stays open until 8 p.m. on Tuesday and Wednesday.",
    sections: [
      {
        h2: "Your dental clinic in Pincourt",
        body: [
          "\xCEle Perrot is home to four towns: Pincourt, L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot and Terrasse-Vaudreuil. Our clinic is in Pincourt, in the middle of the island, with on-site parking. It is also easy to reach from Vaudreuil-Dorion, Saint-Lazare, Hudson and the West Island.",
          "Here, you see a dentist who takes the time to listen. Before any treatment, we explain what we found, what we suggest and why. You ask your questions, then you decide.",
          "Coming from another town nearby? See the [[areas we serve around Pincourt|/en/service-areas/]]."
        ]
      },
      {
        h2: "Our dental services",
        body: [
          "Prevention: our [[general dentistry service|/en/service/general-dentistry/]], our [[teeth cleaning service|/en/service/teeth-cleaning/]] and our [[oral cancer screening service|/en/service/oral-cancer-screening/]]. Regular checkups catch a cavity or a gum problem before it starts to hurt.",
          "Treatment: our [[cavity filling service|/en/service/cavity-filling/]], [[root canal service|/en/service/root-canal-treatment/]], [[dental crown service|/en/service/dental-crowns/]], [[tooth extraction service|/en/service/extractions/]], [[wisdom teeth removal service|/en/service/wisdom-teeth-removal/]] and [[gum disease treatment service|/en/service/periodontist/]].",
          "Replacing a tooth: our [[dentures service|/en/service/dentures/]] and our [[dental implants service|/en/service/dental-implants/]].",
          "Your smile: our [[teeth whitening service|/en/service/teeth-whitening/]], [[cosmetic dentistry service|/en/service/cosmetic-dentistry/]] and [[orthodontics service|/en/service/invisalign-orthodontics/]].",
          "Nervous about the dentist? Ask us about our [[sedation dentistry service|/en/service/sedation-dentistry/]]. The full list is on our [[dental services in Pincourt|/en/services/]] page."
        ]
      },
      {
        h2: "Emergency dentist in Pincourt: same-day appointments",
        body: [
          "A toothache, a broken tooth, a lost filling, a loose crown or a tooth knocked out of place: call us as soon as you can. We offer same-day emergency appointments during our opening hours. The earlier you call in the day, the easier it is to find you a spot.",
          "If the clinic is closed, you can call Info-Sant\xE9 at 811 for advice. If swelling in your face makes it hard to breathe or swallow, or you have a high fever with swelling, go to the hospital emergency room or call 911.",
          "To learn what to do until your appointment, read our [[emergency dental service in Pincourt|/en/service/emergency/]] page."
        ]
      },
      {
        h2: "A dentist open in the evening, two days a week",
        body: [
          "Hard to leave work or school for an appointment? The clinic is open until 8 p.m. on Tuesday and Wednesday. On Monday, we are open from 9 a.m. to 3 p.m., Thursday from 8 a.m. to 5 p.m. and Friday from 8 a.m. to 4:30 p.m. The clinic is closed on Saturday and Sunday."
        ]
      },
      {
        h2: "New patients: what happens at your first visit",
        body: [
          "We accept new patients of all ages. To book, call us at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]].",
          "Bring a list of your medications, your dental insurance details if you have coverage, or your Canadian Dental Care Plan member card.",
          "At your first visit, we review your general health, examine your teeth and gums, then explain what we found. Together, we build a care plan around your priorities.",
          "New patients get a free electric toothbrush at their first visit."
        ]
      },
      {
        h2: "Canadian Dental Care Plan (CDCP)",
        body: [
          "AlloDent takes part in the Canadian Dental Care Plan. This federal plan helps Canadian residents who have no access to dental insurance and whose adjusted family net income is under $90,000. It is run by Health Canada and administered by Sun Life.",
          "Depending on your family income, the plan can cover part or all of the cost of covered services. Under $70,000, there is no co-payment. Between $70,000 and $89,999, a co-payment applies. Extra charges can also apply when a treatment costs more than the plan's set fee.",
          "Bring your member card to your appointment. To learn more, visit our [[Canadian Dental Care Plan dentist in Pincourt|/en/canadian-dental-care-plan/]] page."
        ]
      },
      {
        h2: "A neighbourhood clinic for over 40 years",
        body: [
          "The clinic has cared for families in Pincourt and across \xCEle-Perrot for over 40 years. Today, Dr. Nicoletta Dolea, Dr. Yasmine Bouferguene and Dr. Sabrina Bouferguene see patients here.",
          "Our team speaks French, English, Spanish and Romanian. Kids have their own play area in the waiting room, and parking is on site.",
          "To learn more about the team, visit our [[About AlloDent|/en/about-us/]] page."
        ]
      }
    ],
    faq: [
      {
        q: "Are you accepting new patients?",
        a: "Yes. AlloDent accepts new patients of all ages. Call us at 514 453-9810 or fill out the form on our contact page. New patients get a free electric toothbrush at their first visit."
      },
      {
        q: "Do you offer same-day emergency dental appointments?",
        a: "Yes. We offer same-day emergency appointments during our opening hours. Call the clinic as early in the day as you can."
      },
      {
        q: "What should I do if I have a dental emergency when the clinic is closed?",
        a: "Call Info-Sant\xE9 at 811 for advice. If swelling makes it hard to breathe or swallow, go to the hospital emergency room or call 911. Call us as soon as we open."
      },
      {
        q: "Are you open in the evening?",
        a: "Yes. The clinic is open until 8 p.m. on Tuesday and Wednesday."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. The clinic is closed on Saturday and Sunday."
      },
      {
        q: "Do you accept the Canadian Dental Care Plan?",
        a: "Yes. AlloDent takes part in the Canadian Dental Care Plan (CDCP). Bring your Sun Life member card to your appointment."
      },
      {
        q: "Who qualifies for the Canadian Dental Care Plan?",
        a: "Canadian residents for tax purposes who have no access to dental insurance and whose adjusted family net income is under $90,000. You also need to have filed your tax return. Eligibility is confirmed by the federal government, not by the clinic."
      },
      {
        q: "Where is the clinic?",
        a: "At 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. Parking is on site."
      },
      {
        q: "What languages does your team speak?",
        a: "Our team speaks French, English, Spanish and Romanian."
      },
      {
        q: "Do you treat children?",
        a: "Yes. Our dentists care for the whole family, kids included, and there is a play area for children in the waiting room."
      }
    ]
  },
  reviewedBy: "site.json#reviewedBy"
};

// ../../repo/pages/about-us.json
var about_us_default = {
  page: "about-us",
  routes: {
    fr: "/fr/about-us/",
    en: "/en/about-us/"
  },
  images: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "\xC0 propos d'AlloDent | Clinique dentaire \xE0 Pincourt",
      description: "Clinique dentaire de quartier \xE0 Pincourt depuis plus de 40 ans. Trois dentistes g\xE9n\xE9ralistes, une \xE9quipe qui parle quatre langues, soins pour toute la famille."
    },
    h1: "\xC0 propos de la clinique dentaire AlloDent",
    intro: "AlloDent est une clinique dentaire de quartier situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. Depuis plus de 40 ans, la clinique soigne les familles de l'\xEEle. Aujourd'hui, trois dentistes g\xE9n\xE9ralistes y re\xE7oivent les enfants, les adultes et les a\xEEn\xE9s.",
    sections: [
      {
        h2: "Nos dentistes",
        body: [
          "La Dre Nicoletta Dolea, la Dre Yasmine Bouferguene et la Dre Sabrina Bouferguene sont dentistes g\xE9n\xE9ralistes. Elles offrent les soins de tous les jours, comme l'examen, le nettoyage et l'obturation, ainsi que des traitements comme le traitement de canal, la couronne, la proth\xE8se dentaire et l'implant dentaire.",
          "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Quand un cas demande un sp\xE9cialiste, nous vous le disons et nous vous expliquons la suite."
        ]
      },
      {
        h2: "Notre fa\xE7on de soigner",
        body: [
          "Avant chaque traitement, nous vous montrons ce que nous avons vu, nous vous expliquons ce que nous proposons et pourquoi, et nous r\xE9pondons \xE0 vos questions. Vous d\xE9cidez ensuite, sans pression.",
          "Si vous avez peur du dentiste, dites-le-nous au moment de prendre rendez-vous. Nous prenons le temps qu'il faut, et nous pouvons vous parler du [[service de s\xE9dation dentaire|/fr/service/sedation-dentistry/]]."
        ]
      },
      {
        h2: "Une \xE9quipe qui parle votre langue",
        body: [
          "Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain. Vous pouvez poser vos questions et comprendre votre plan de soins dans la langue o\xF9 vous \xEAtes le plus \xE0 l'aise."
        ]
      },
      {
        h2: "Une clinique pens\xE9e pour les familles",
        body: [
          "Les enfants ont un coin de jeu dans la salle d'attente, ce qui aide quand toute la famille vient le m\xEAme jour. Le stationnement est sur place.",
          "La clinique est ouverte jusqu'\xE0 20 h le mardi et le mercredi, pour les parents et les travailleurs qui ne peuvent pas venir pendant la journ\xE9e. Voyez tous nos soins pour les enfants et les parents sur la page du [[service de dentisterie familiale|/fr/service/family-dentistry/]]."
        ]
      },
      {
        h2: "Accessible \xE0 tous",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre \xE0 votre rendez-vous.",
          "Nous acceptons les nouveaux patients de tous les \xE2ges. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
        ]
      },
      {
        h2: "Venir \xE0 la clinique",
        body: [
          "La clinique est au c\u0153ur de l'\xCEle-Perrot, \xE0 Pincourt. Elle est facile d'acc\xE8s depuis L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot, Terrasse-Vaudreuil, Vaudreuil-Dorion et l'Ouest-de-l'\xCEle.",
          "Pour l'adresse, les heures et le formulaire de rendez-vous, visitez notre [[page de contact|/fr/contact/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Depuis quand la clinique existe-t-elle?",
        a: "La clinique soigne les familles de Pincourt et de l'\xCEle-Perrot depuis plus de 40 ans."
      },
      {
        q: "Qui sont les dentistes d'AlloDent?",
        a: "La Dre Nicoletta Dolea, la Dre Yasmine Bouferguene et la Dre Sabrina Bouferguene. Ce sont des dentistes g\xE9n\xE9ralistes."
      },
      {
        q: "Quelles langues parle votre \xE9quipe?",
        a: "Fran\xE7ais, anglais, espagnol et roumain."
      },
      {
        q: "Est-ce que la clinique convient aux enfants?",
        a: "Oui. Nos dentistes soignent toute la famille et un coin de jeu attend les enfants dans la salle d'attente."
      },
      {
        q: "J'ai peur du dentiste. Que puis-je faire?",
        a: "Dites-le-nous quand vous prenez rendez-vous. Nous prenons le temps de tout expliquer avant de commencer, et nous pouvons vous parler de nos options de s\xE9dation dentaire."
      },
      {
        q: "Y a-t-il du stationnement?",
        a: "Oui. Le stationnement est sur place."
      }
    ]
  },
  en: {
    meta: {
      title: "About AlloDent | Dental Clinic in Pincourt",
      description: "A neighbourhood dental clinic in Pincourt for over 40 years. Three general dentists, a team that speaks four languages, care for the whole family."
    },
    h1: "About AlloDent Dental Clinic",
    intro: "AlloDent is a neighbourhood dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic has cared for families on the island for over 40 years. Today, three general dentists see kids, adults and seniors here.",
    sections: [
      {
        h2: "Our dentists",
        body: [
          "Dr. Nicoletta Dolea, Dr. Yasmine Bouferguene and Dr. Sabrina Bouferguene are general dentists. They provide everyday care such as checkups, cleanings and fillings, as well as treatments like root canals, crowns, dentures and dental implants.",
          "Care is provided by general dentists. When a case needs a specialist, we tell you and explain the next steps."
        ]
      },
      {
        h2: "How we care for you",
        body: [
          "Before any treatment, we show you what we found, explain what we suggest and why, and answer your questions. Then you decide, with no pressure.",
          "If you are nervous about the dentist, tell us when you book. We take the time you need, and we can talk to you about our [[sedation dentistry service|/en/service/sedation-dentistry/]]."
        ]
      },
      {
        h2: "A team that speaks your language",
        body: [
          "Our team speaks French, English, Spanish and Romanian. You can ask your questions and understand your care plan in the language you are most comfortable with."
        ]
      },
      {
        h2: "A clinic built for families",
        body: [
          "Kids have a play area in the waiting room, which helps when the whole family comes on the same day. Parking is on site.",
          "The clinic is open until 8 p.m. on Tuesday and Wednesday, for parents and workers who cannot come during the day. See all our care for kids and parents on our [[family dentistry service|/en/service/family-dentistry/]] page."
        ]
      },
      {
        h2: "Care that is open to everyone",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card to your appointment.",
          "We accept new patients of all ages. New patients get a free electric toothbrush at their first visit."
        ]
      },
      {
        h2: "Getting to the clinic",
        body: [
          "The clinic is in the middle of \xCEle-Perrot, in Pincourt. It is easy to reach from L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot, Terrasse-Vaudreuil, Vaudreuil-Dorion and the West Island.",
          "For the address, hours and booking form, visit our [[contact page|/en/contact/]]."
        ]
      }
    ],
    faq: [
      {
        q: "How long has the clinic been open?",
        a: "The clinic has cared for families in Pincourt and on \xCEle-Perrot for over 40 years."
      },
      {
        q: "Who are the dentists at AlloDent?",
        a: "Dr. Nicoletta Dolea, Dr. Yasmine Bouferguene and Dr. Sabrina Bouferguene. They are general dentists."
      },
      {
        q: "What languages does your team speak?",
        a: "French, English, Spanish and Romanian."
      },
      {
        q: "Is the clinic good for kids?",
        a: "Yes. Our dentists care for the whole family, and there is a play area for kids in the waiting room."
      },
      {
        q: "I am scared of the dentist. What can I do?",
        a: "Tell us when you book. We take the time to explain everything before we start, and we can talk to you about our sedation dentistry options."
      },
      {
        q: "Is there parking?",
        a: "Yes. Parking is on site."
      }
    ]
  }
};

// ../../repo/pages/contact.json
var contact_default = {
  page: "contact",
  routes: {
    fr: "/fr/contact/",
    en: "/en/contact/"
  },
  components: {
    form: "Same LiFet form as the current site (survey widget g2Qkthm5GJMjUt7xM8PZ)",
    map: "Google Maps embed of the clinic address from site.json",
    hours: "Hours table from site.json"
  },
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Contact et rendez-vous | AlloDent, dentiste \xE0 Pincourt",
      description: "Prenez rendez-vous chez AlloDent au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt. Appelez le 514 453-9810. Ouvert le soir le mardi et le mercredi."
    },
    h1: "Prendre rendez-vous chez AlloDent \xE0 Pincourt",
    intro: "Pour prendre rendez-vous, appelez-nous au 514 453-9810 ou remplissez le formulaire ci-dessous. Nous acceptons les nouveaux patients de tous les \xE2ges et nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
    sections: [
      {
        h2: "Adresse et t\xE9l\xE9phone",
        body: [
          "AlloDent, 116, boulevard Cardinal-L\xE9ger, Pincourt (Qu\xE9bec) J7W 3Y5.",
          "T\xE9l\xE9phone : 514 453-9810.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Heures d'ouverture",
        body: [
          "Lundi : 9 h \xE0 15 h.",
          "Mardi : 8 h \xE0 20 h.",
          "Mercredi : 8 h \xE0 20 h.",
          "Jeudi : 8 h \xE0 17 h.",
          "Vendredi : 8 h \xE0 16 h 30.",
          "Samedi et dimanche : ferm\xE9."
        ]
      },
      {
        h2: "Demander un rendez-vous en ligne",
        body: [
          "Remplissez le formulaire avec votre nom, votre num\xE9ro de t\xE9l\xE9phone et la raison de votre visite. Nous vous rappelons pour fixer l'heure qui vous convient.",
          "Pour une urgence dentaire, appelez plut\xF4t la clinique directement. C'est le moyen le plus rapide d'obtenir un rendez-vous le jour m\xEAme."
        ]
      },
      {
        h2: "Urgence dentaire quand la clinique est ferm\xE9e",
        body: [
          "Composez le 811 pour joindre Info-Sant\xE9 et obtenir un conseil. Si une enflure g\xEAne votre respiration ou votre d\xE9glutition, allez \xE0 l'urgence de l'h\xF4pital ou composez le 911. Pour plus de d\xE9tails, lisez notre page sur le [[service d'urgence dentaire|/fr/service/emergency/]]."
        ]
      },
      {
        h2: "Quoi apporter \xE0 votre premier rendez-vous",
        body: [
          "La liste de vos m\xE9dicaments.",
          "Les renseignements de votre assurance dentaire, si vous en avez une.",
          "Votre carte de membre du [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]], si vous y \xEAtes inscrit."
        ]
      }
    ],
    faq: [
      {
        q: "Comment prendre rendez-vous chez AlloDent?",
        a: "Appelez la clinique au 514 453-9810 ou remplissez le formulaire de cette page. Nous vous rappelons pour fixer l'heure."
      },
      {
        q: "Quel est le moyen le plus rapide pour une urgence?",
        a: "Appelez directement la clinique au 514 453-9810 le plus t\xF4t possible dans la journ\xE9e. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture."
      },
      {
        q: "\xCAtes-vous ouverts la fin de semaine?",
        a: "Non. La clinique est ferm\xE9e le samedi et le dimanche. Elle est ouverte jusqu'\xE0 20 h le mardi et le mercredi."
      },
      {
        q: "O\xF9 se trouve la clinique?",
        a: "Au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. Le stationnement est sur place."
      }
    ]
  },
  en: {
    meta: {
      title: "Contact and Booking | AlloDent, Dentist in Pincourt",
      description: "Book at AlloDent, 116 Cardinal-L\xE9ger Blvd in Pincourt. Call 514 453-9810. Open until 8 p.m. on Tuesday and Wednesday."
    },
    h1: "Book an appointment at AlloDent in Pincourt",
    intro: "To book, call us at 514 453-9810 or fill out the form below. We accept new patients of all ages and offer same-day emergency appointments during our opening hours.",
    sections: [
      {
        h2: "Address and phone",
        body: [
          "AlloDent, 116 Cardinal-L\xE9ger Blvd, Pincourt, QC J7W 3Y5.",
          "Phone: 514 453-9810.",
          "Parking is on site."
        ]
      },
      {
        h2: "Opening hours",
        body: [
          "Monday: 9 a.m. to 3 p.m.",
          "Tuesday: 8 a.m. to 8 p.m.",
          "Wednesday: 8 a.m. to 8 p.m.",
          "Thursday: 8 a.m. to 5 p.m.",
          "Friday: 8 a.m. to 4:30 p.m.",
          "Saturday and Sunday: closed."
        ]
      },
      {
        h2: "Request an appointment online",
        body: [
          "Fill out the form with your name, phone number and the reason for your visit. We call you back to set a time that works for you.",
          "For a dental emergency, call the clinic directly instead. It is the fastest way to get a same-day appointment."
        ]
      },
      {
        h2: "Dental emergency when the clinic is closed",
        body: [
          "Call Info-Sant\xE9 at 811 for advice. If swelling makes it hard to breathe or swallow, go to the hospital emergency room or call 911. For more details, read our [[emergency dental service|/en/service/emergency/]] page."
        ]
      },
      {
        h2: "What to bring to your first appointment",
        body: [
          "A list of your medications.",
          "Your dental insurance details, if you have coverage.",
          "Your [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]] member card, if you are enrolled."
        ]
      }
    ],
    faq: [
      {
        q: "How do I book an appointment at AlloDent?",
        a: "Call the clinic at 514 453-9810 or fill out the form on this page. We call you back to set a time."
      },
      {
        q: "What is the fastest way to get seen for an emergency?",
        a: "Call the clinic directly at 514 453-9810 as early in the day as you can. We offer same-day emergency appointments during our opening hours."
      },
      {
        q: "Are you open on weekends?",
        a: "No. The clinic is closed on Saturday and Sunday. It is open until 8 p.m. on Tuesday and Wednesday."
      },
      {
        q: "Where is the clinic?",
        a: "At 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. Parking is on site."
      }
    ]
  }
};

// ../../repo/pages/services.json
var services_default = {
  page: "services",
  routes: {
    fr: "/fr/services/",
    en: "/en/services/"
  },
  reviewedBy: "site.json#reviewedBy",
  _format: "Each section has 'items': render each as a card with h3, body, a link to the service page, and its image when not null.",
  fr: {
    meta: {
      title: "Services dentaires \xE0 l'\xCEle-Perrot | AlloDent Pincourt",
      description: "Examens, nettoyages, urgences le jour m\xEAme, traitements de canal, couronnes, proth\xE8ses, implants et blanchiment chez AlloDent, \xE0 Pincourt."
    },
    h1: "Services dentaires \xE0 l'\xCEle-Perrot",
    intro: "Chez AlloDent, \xE0 Pincourt, nos dentistes g\xE9n\xE9ralistes offrent les soins dont votre famille a besoin, de l'examen de routine au remplacement d'une dent. Choisissez un service pour savoir comment il se d\xE9roule, \xE0 qui il s'adresse et quelles questions poser.",
    sections: [
      {
        h2: "Pr\xE9vention et soins de base",
        items: [
          {
            h3: "Service d'examen dentaire",
            body: "L'examen permet de v\xE9rifier vos dents, vos gencives et votre bouche, et de trouver une carie ou un probl\xE8me avant qu'il fasse mal. C'est le point de d\xE9part de tous vos soins.",
            link: "/fr/service/general-dentistry/",
            image: null
          },
          {
            h3: "Service de nettoyage dentaire",
            body: "Le nettoyage enl\xE8ve la plaque et le tartre que la brosse et la soie dentaire ne peuvent pas retirer. Il aide \xE0 garder les gencives en sant\xE9.",
            link: "/fr/service/teeth-cleaning/",
            image: null
          },
          {
            h3: "Service de dentisterie familiale",
            body: "Des soins pour les enfants, les parents et les grands-parents au m\xEAme endroit, avec un coin de jeu pour les enfants dans la salle d'attente.",
            link: "/fr/service/family-dentistry/",
            image: null
          },
          {
            h3: "Service de d\xE9pistage du cancer de la bouche",
            body: "Pendant l'examen, le dentiste v\xE9rifie votre bouche, votre langue et votre gorge pour rep\xE9rer des signes \xE0 surveiller.",
            link: "/fr/service/oral-cancer-screening/",
            image: null
          }
        ]
      },
      {
        h2: "Urgence dentaire",
        items: [
          {
            h3: "Service d'urgence dentaire",
            body: "Rage de dents, dent cass\xE9e, plombage tomb\xE9 ou couronne d\xE9coll\xE9e : nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
            link: "/fr/service/emergency/",
            image: null
          }
        ]
      },
      {
        h2: "R\xE9parer une dent",
        items: [
          {
            h3: "Service d'obturation (plombage)",
            body: "Une obturation r\xE9pare une dent ab\xEEm\xE9e par une carie. Le dentiste retire la partie atteinte et remplit l'espace pour redonner sa forme \xE0 la dent.",
            link: "/fr/service/cavity-filling/",
            image: null
          },
          {
            h3: "Service de traitement de canal",
            body: "Le traitement de canal soigne l'int\xE9rieur d'une dent infect\xE9e ou tr\xE8s ab\xEEm\xE9e. Il permet souvent de garder la dent au lieu de l'extraire.",
            link: "/fr/service/root-canal-treatment/",
            image: null
          },
          {
            h3: "Service de couronne dentaire",
            body: "Une couronne recouvre une dent fragile, fissur\xE9e ou trait\xE9e de canal pour la prot\xE9ger et lui redonner sa forme.",
            link: "/fr/service/dental-crowns/",
            image: null
          },
          {
            h3: "Service de traitement des gencives",
            body: "Des gencives qui saignent ou qui reculent peuvent \xEAtre un signe de maladie des gencives. Un traitement aide \xE0 la contr\xF4ler et \xE0 prot\xE9ger vos dents.",
            link: "/fr/service/periodontist/",
            image: null
          }
        ]
      },
      {
        h2: "Extractions",
        items: [
          {
            h3: "Service d'extraction de dent",
            body: "Quand une dent ne peut pas \xEAtre sauv\xE9e, le dentiste l'extrait sous anesth\xE9sie locale, puis vous explique les options pour la remplacer.",
            link: "/fr/service/extractions/",
            image: null
          },
          {
            h3: "Service d'extraction des dents de sagesse",
            body: "Des dents de sagesse qui poussent mal peuvent causer de la douleur, une infection ou des probl\xE8mes aux dents voisines. Le dentiste v\xE9rifie leur position et vous dit si elles doivent \xEAtre retir\xE9es.",
            link: "/fr/service/wisdom-teeth-removal/",
            image: null
          }
        ]
      },
      {
        h2: "Remplacer des dents",
        items: [
          {
            h3: "Service de proth\xE8se dentaire",
            body: "Une proth\xE8se partielle ou compl\xE8te remplace des dents manquantes pour vous aider \xE0 manger, \xE0 parler et \xE0 sourire.",
            link: "/fr/service/dentures/",
            image: null
          },
          {
            h3: "Service d'implant dentaire",
            body: "Un implant remplace la racine d'une dent manquante. Une couronne est ensuite fix\xE9e dessus pour remplacer la dent visible.",
            link: "/fr/service/dental-implants/",
            image: null
          }
        ]
      },
      {
        h2: "Votre sourire",
        items: [
          {
            h3: "Service de blanchiment des dents",
            body: "Le blanchiment \xE9claircit la couleur des dents tach\xE9es par le caf\xE9, le th\xE9 ou le temps. Le dentiste v\xE9rifie d'abord que vos dents et vos gencives sont en sant\xE9.",
            link: "/fr/service/teeth-whitening/",
            image: null
          },
          {
            h3: "Service de dentisterie esth\xE9tique",
            body: "Des soins pour am\xE9liorer l'apparence de votre sourire, comme la couleur, la forme ou les petits d\xE9fauts des dents.",
            link: "/fr/service/cosmetic-dentistry/",
            image: null
          },
          {
            h3: "Service d'orthodontie",
            body: "L'orthodontie redresse les dents et corrige la fa\xE7on dont elles se rencontrent. Demandez-nous quelles options conviennent \xE0 votre cas.",
            link: "/fr/service/invisalign-orthodontics/",
            image: null
          }
        ]
      },
      {
        h2: "Confort",
        items: [
          {
            h3: "Service de s\xE9dation dentaire",
            body: "Pour les patients anxieux, la s\xE9dation aide \xE0 rester calme pendant les soins. Le dentiste vous explique l'option offerte et si elle vous convient.",
            link: "/fr/service/sedation-dentistry/",
            image: null
          }
        ]
      },
      {
        h2: "Comment choisir le bon service",
        body: [
          "Vous ne savez pas de quel soin vous avez besoin? Commencez par un [[service d'examen dentaire|/fr/service/general-dentistry/]]. Le dentiste regarde votre bouche, vous explique ce qu'il voit et vous propose un plan.",
          "Vous avez mal maintenant? Appelez-nous au 514 453-9810 pour un rendez-vous d'urgence le jour m\xEAme."
        ]
      }
    ],
    faq: [
      {
        q: "Quels services dentaires offrez-vous?",
        a: "Examens, nettoyages, urgences dentaires, obturations, traitements de canal, couronnes, extractions, dents de sagesse, traitement des gencives, d\xE9pistage du cancer de la bouche, proth\xE8ses, implants, blanchiment, dentisterie esth\xE9tique, orthodontie et s\xE9dation dentaire."
      },
      {
        q: "Par o\xF9 commencer si je n'ai pas vu de dentiste depuis longtemps?",
        a: "Par un examen dentaire. Le dentiste v\xE9rifie vos dents et vos gencives, puis vous explique ce qui doit \xEAtre fait en premier."
      },
      {
        q: "Les soins sont-ils offerts par des sp\xE9cialistes?",
        a: "Non. Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Quand un cas demande un sp\xE9cialiste, nous vous le disons."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il ces services?",
        a: "Le r\xE9gime couvre plusieurs services, mais pas tous, et la couverture d\xE9pend de votre revenu familial. Apportez votre carte de membre et posez-nous la question avant votre traitement."
      }
    ]
  },
  en: {
    meta: {
      title: "Dental Services in Pincourt | AlloDent Dental Clinic",
      description: "Checkups, cleanings, same-day emergencies, root canals, crowns, dentures, implants and teeth whitening at AlloDent in Pincourt, on \xCEle-Perrot."
    },
    h1: "Dental services in Pincourt",
    intro: "At AlloDent in Pincourt, our general dentists provide the care your family needs, from a routine checkup to replacing a tooth. Choose a service to learn how it works, who it is for and what questions to ask.",
    sections: [
      {
        h2: "Prevention and everyday care",
        items: [
          {
            h3: "General dentistry service",
            body: "A checkup looks at your teeth, gums and mouth, and finds a cavity or a problem before it starts to hurt. It is the starting point for all your care.",
            link: "/en/service/general-dentistry/",
            image: null
          },
          {
            h3: "Teeth cleaning service",
            body: "A cleaning removes the plaque and tartar that brushing and flossing cannot remove. It helps keep your gums healthy.",
            link: "/en/service/teeth-cleaning/",
            image: null
          },
          {
            h3: "Family dentistry service",
            body: "Care for kids, parents and grandparents in one place, with a play area for kids in the waiting room.",
            link: "/en/service/family-dentistry/",
            image: null
          },
          {
            h3: "Oral cancer screening service",
            body: "During your checkup, the dentist checks your mouth, tongue and throat for signs that need a closer look.",
            link: "/en/service/oral-cancer-screening/",
            image: null
          }
        ]
      },
      {
        h2: "Dental emergencies",
        items: [
          {
            h3: "Emergency dental service",
            body: "Toothache, broken tooth, lost filling or loose crown: we offer same-day emergency appointments during our opening hours.",
            link: "/en/service/emergency/",
            image: null
          }
        ]
      },
      {
        h2: "Repairing a tooth",
        items: [
          {
            h3: "Cavity filling service",
            body: "A filling repairs a tooth damaged by a cavity. The dentist removes the decay and fills the space to restore the tooth's shape.",
            link: "/en/service/cavity-filling/",
            image: null
          },
          {
            h3: "Root canal service",
            body: "A root canal treats the inside of an infected or badly damaged tooth. It often lets you keep the tooth instead of removing it.",
            link: "/en/service/root-canal-treatment/",
            image: null
          },
          {
            h3: "Dental crown service",
            body: "A crown covers a weak, cracked or root-canal-treated tooth to protect it and restore its shape.",
            link: "/en/service/dental-crowns/",
            image: null
          },
          {
            h3: "Gum disease treatment service",
            body: "Gums that bleed or pull back can be a sign of gum disease. Treatment helps control it and protect your teeth.",
            link: "/en/service/periodontist/",
            image: null
          }
        ]
      },
      {
        h2: "Extractions",
        items: [
          {
            h3: "Tooth extraction service",
            body: "When a tooth cannot be saved, the dentist removes it under local anesthesia, then explains your options to replace it.",
            link: "/en/service/extractions/",
            image: null
          },
          {
            h3: "Wisdom teeth removal service",
            body: "Wisdom teeth that grow in badly can cause pain, infection or problems for nearby teeth. The dentist checks their position and tells you if they should come out.",
            link: "/en/service/wisdom-teeth-removal/",
            image: null
          }
        ]
      },
      {
        h2: "Replacing teeth",
        items: [
          {
            h3: "Dentures service",
            body: "A partial or complete denture replaces missing teeth to help you eat, speak and smile.",
            link: "/en/service/dentures/",
            image: null
          },
          {
            h3: "Dental implants service",
            body: "An implant replaces the root of a missing tooth. A crown is then attached to it to replace the visible tooth.",
            link: "/en/service/dental-implants/",
            image: null
          }
        ]
      },
      {
        h2: "Your smile",
        items: [
          {
            h3: "Teeth whitening service",
            body: "Whitening lightens teeth stained by coffee, tea or time. The dentist first checks that your teeth and gums are healthy.",
            link: "/en/service/teeth-whitening/",
            image: null
          },
          {
            h3: "Cosmetic dentistry service",
            body: "Care to improve the look of your smile, such as the colour, shape or small flaws of your teeth.",
            link: "/en/service/cosmetic-dentistry/",
            image: null
          },
          {
            h3: "Orthodontics service",
            body: "Orthodontics straightens teeth and corrects how they meet. Ask us which options fit your case.",
            link: "/en/service/invisalign-orthodontics/",
            image: null
          }
        ]
      },
      {
        h2: "Comfort",
        items: [
          {
            h3: "Sedation dentistry service",
            body: "For nervous patients, sedation helps you stay calm during treatment. The dentist explains the option we offer and whether it fits you.",
            link: "/en/service/sedation-dentistry/",
            image: null
          }
        ]
      },
      {
        h2: "How to choose the right service",
        body: [
          "Not sure what care you need? Start with our [[general dentistry service|/en/service/general-dentistry/]]. The dentist looks at your mouth, explains what they see and suggests a plan.",
          "In pain right now? Call us at 514 453-9810 for a same-day emergency appointment."
        ]
      }
    ],
    faq: [
      {
        q: "What dental services do you offer?",
        a: "Checkups, cleanings, dental emergencies, fillings, root canals, crowns, extractions, wisdom teeth removal, gum disease treatment, oral cancer screening, dentures, implants, teeth whitening, cosmetic dentistry, orthodontics and sedation dentistry."
      },
      {
        q: "Where do I start if I have not seen a dentist in a long time?",
        a: "With a checkup. The dentist checks your teeth and gums, then explains what needs to be done first."
      },
      {
        q: "Is care provided by specialists?",
        a: "No. Care is provided by general dentists. When a case needs a specialist, we tell you."
      },
      {
        q: "Does the Canadian Dental Care Plan cover these services?",
        a: "The plan covers many services, but not all, and coverage depends on your family income. Bring your member card and ask us before your treatment."
      }
    ]
  }
};

// ../../repo/pages/general-dentistry.json
var general_dentistry_default = {
  page: "general-dentistry",
  routes: {
    fr: "/fr/service/general-dentistry/",
    en: "/en/service/general-dentistry/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'examen dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Examen dentaire complet chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Dentistes g\xE9n\xE9ralistes, nouveaux patients bienvenus, ouvert le soir le mardi et le mercredi."
    },
    h1: "Service d'examen dentaire \xE0 l'\xCEle-Perrot",
    intro: "L'examen dentaire est la base de tous vos soins. Chez AlloDent, \xE0 Pincourt, nos dentistes g\xE9n\xE9ralistes v\xE9rifient vos dents, vos gencives et votre bouche pour trouver un probl\xE8me avant qu'il devienne douloureux ou co\xFBteux \xE0 traiter.",
    sections: [
      {
        h2: "Ce que comprend un examen dentaire",
        body: [
          "Le dentiste passe en revue votre sant\xE9 g\xE9n\xE9rale et vos m\xE9dicaments, car certains probl\xE8mes de sant\xE9 et certains m\xE9dicaments ont un effet sur la bouche.",
          "Il v\xE9rifie ensuite chaque dent pour rep\xE9rer une carie, une fissure ou un vieux plombage us\xE9. Il examine vos gencives pour voir si elles saignent ou reculent, et il regarde votre langue, vos joues et votre gorge.",
          "Au besoin, des radiographies permettent de voir ce qui est cach\xE9 entre les dents et sous les gencives."
        ]
      },
      {
        h2: "Pourquoi un examen r\xE9gulier",
        body: [
          "Une carie ou une maladie des gencives peut se d\xE9velopper sans douleur pendant longtemps. Quand elle fait mal, le traitement est souvent plus long. Un examen r\xE9gulier permet de traiter t\xF4t, quand c'est plus simple.",
          "Le dentiste vous dit \xE0 quelle fr\xE9quence revenir selon l'\xE9tat de votre bouche. Ce n'est pas la m\xEAme chose pour tout le monde."
        ]
      },
      {
        h2: "Apr\xE8s l'examen",
        body: [
          "Le dentiste vous explique ce qu'il a vu, en mots simples. S'il faut un traitement, il vous pr\xE9sente les options et vous d\xE9cidez ensemble de la suite.",
          "L'examen se fait souvent avec un [[service de nettoyage dentaire|/fr/service/teeth-cleaning/]]. Si un probl\xE8me est trouv\xE9, il peut mener \xE0 un [[service d'obturation|/fr/service/cavity-filling/]] ou \xE0 un [[service de traitement des gencives|/fr/service/periodontist/]]."
        ]
      },
      {
        h2: "Vous n'avez pas vu de dentiste depuis longtemps?",
        body: [
          "Ce n'est pas un probl\xE8me. Plusieurs patients reviennent apr\xE8s des ann\xE9es. Nous commen\xE7ons par faire le point, sans jugement, et nous \xE9tablissons un plan qui suit vos priorit\xE9s.",
          "Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Combien de temps dure un examen dentaire?",
        a: "Le temps d\xE9pend de votre bouche et de ce qui doit \xEAtre v\xE9rifi\xE9. Demandez-nous la dur\xE9e pr\xE9vue quand vous prenez rendez-vous."
      },
      {
        q: "\xC0 quelle fr\xE9quence faut-il passer un examen dentaire?",
        a: "Cela d\xE9pend de votre sant\xE9 dentaire. Le dentiste vous recommande une fr\xE9quence apr\xE8s votre examen."
      },
      {
        q: "Est-ce que l'examen fait mal?",
        a: "Non, un examen ne fait habituellement pas mal. Si vos dents ou vos gencives sont sensibles, dites-le au dentiste."
      },
      {
        q: "Faut-il des radiographies \xE0 chaque visite?",
        a: "Non. Le dentiste d\xE9cide selon votre cas et le temps \xE9coul\xE9 depuis vos derni\xE8res radiographies."
      },
      {
        q: "Acceptez-vous les nouveaux patients pour un examen?",
        a: "Oui. AlloDent accepte les nouveaux patients de tous les \xE2ges, \xE0 Pincourt sur l'\xCEle-Perrot."
      },
      {
        q: "Quoi apporter \xE0 mon premier examen?",
        a: "La liste de vos m\xE9dicaments, les renseignements de votre assurance dentaire ou votre carte du R\xE9gime canadien de soins dentaires."
      }
    ]
  },
  en: {
    meta: {
      title: "General Dentistry in Pincourt | AlloDent Dental Clinic",
      description: "Complete dental checkups at AlloDent in Pincourt, on \xCEle-Perrot. General dentists, new patients welcome, open until 8 p.m. on Tuesday and Wednesday."
    },
    h1: "General dentistry service in Pincourt",
    intro: "A dental checkup is the base of all your care. At AlloDent in Pincourt, our general dentists check your teeth, gums and mouth to find a problem before it becomes painful or costly to treat.",
    sections: [
      {
        h2: "What a dental checkup includes",
        body: [
          "The dentist reviews your general health and medications, because some health problems and medications affect the mouth.",
          "They then check each tooth for a cavity, a crack or a worn filling. They look at your gums to see if they bleed or pull back, and they check your tongue, cheeks and throat.",
          "When needed, X-rays show what is hidden between teeth and under the gums."
        ]
      },
      {
        h2: "Why regular checkups matter",
        body: [
          "A cavity or gum disease can grow for a long time without pain. When it starts to hurt, treatment is often longer. Regular checkups let us treat early, when it is simpler.",
          "The dentist tells you how often to come back based on your mouth. It is not the same for everyone."
        ]
      },
      {
        h2: "After your checkup",
        body: [
          "The dentist explains what they found in plain words. If you need treatment, they walk you through your options and you decide the next step together.",
          "A checkup is often paired with our [[teeth cleaning service|/en/service/teeth-cleaning/]]. If a problem is found, it may lead to our [[cavity filling service|/en/service/cavity-filling/]] or our [[gum disease treatment service|/en/service/periodontist/]]."
        ]
      },
      {
        h2: "Haven't seen a dentist in years?",
        body: [
          "That is fine. Many patients come back after a long break. We start by looking at where things stand, with no judgment, and build a plan around your priorities.",
          "New patients get a free electric toothbrush at their first visit."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "How long does a dental checkup take?",
        a: "It depends on your mouth and what needs to be checked. Ask us how long to plan for when you book."
      },
      {
        q: "How often should I get a dental checkup?",
        a: "It depends on your dental health. The dentist recommends how often to come back after your checkup."
      },
      {
        q: "Does a checkup hurt?",
        a: "No, a checkup usually does not hurt. If your teeth or gums are sensitive, tell the dentist."
      },
      {
        q: "Do I need X-rays at every visit?",
        a: "No. The dentist decides based on your case and how long it has been since your last X-rays."
      },
      {
        q: "Are you accepting new patients for checkups?",
        a: "Yes. AlloDent accepts new patients of all ages in Pincourt, on \xCEle-Perrot."
      },
      {
        q: "What should I bring to my first checkup?",
        a: "A list of your medications, your dental insurance details or your Canadian Dental Care Plan card."
      }
    ]
  }
};

// ../../repo/pages/teeth-cleaning.json
var teeth_cleaning_default = {
  page: "teeth-cleaning",
  routes: {
    fr: "/fr/service/teeth-cleaning/",
    en: "/en/service/teeth-cleaning/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de nettoyage dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Nettoyage dentaire chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Retrait de la plaque et du tartre pour des gencives en sant\xE9. Nouveaux patients bienvenus."
    },
    h1: "Service de nettoyage dentaire \xE0 l'\xCEle-Perrot",
    intro: "M\xEAme avec un bon brossage, la plaque durcit et devient du tartre aux endroits difficiles \xE0 atteindre. Le nettoyage dentaire chez AlloDent, \xE0 Pincourt, retire ce tartre pour prot\xE9ger vos gencives et vos dents.",
    sections: [
      {
        h2: "Pourquoi faire nettoyer ses dents",
        body: [
          "Le tartre ne part pas avec la brosse \xE0 dents ni avec la soie dentaire. Il irrite les gencives, qui peuvent devenir rouges, enfl\xE9es et saigner. Avec le temps, cette inflammation peut mener \xE0 une maladie des gencives.",
          "Un nettoyage r\xE9gulier aide aussi \xE0 garder une haleine fra\xEEche et \xE0 enlever une partie des taches de surface."
        ]
      },
      {
        h2: "Comment se passe un nettoyage",
        body: [
          "Le tartre est retir\xE9 au-dessus et juste sous la ligne des gencives \xE0 l'aide d'instruments sp\xE9cialis\xE9s. Les dents sont ensuite polies pour enlever la plaque et les taches de surface.",
          "Si vos gencives sont sensibles, dites-le. Nous ajustons le rythme pour que vous soyez \xE0 l'aise."
        ]
      },
      {
        h2: "Nettoyage et examen",
        body: [
          "Le nettoyage se fait souvent le m\xEAme jour qu'un [[service d'examen dentaire|/fr/service/general-dentistry/]]. Si le tartre est install\xE9 profond\xE9ment sous les gencives, le dentiste peut recommander un [[service de traitement des gencives|/fr/service/periodontist/]]."
        ]
      },
      {
        h2: "Entre deux nettoyages",
        body: [
          "Brossez vos dents deux fois par jour avec un dentifrice au fluorure et passez la soie dentaire chaque jour. Ce sont les gestes qui font le plus de diff\xE9rence entre deux visites.",
          "Demandez-nous de vous montrer la bonne technique. Cela prend quelques minutes et vous sert toute l'ann\xE9e."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'un nettoyage dentaire fait mal?",
        a: "La plupart des patients ne ressentent qu'un l\xE9ger inconfort. Si vos gencives sont sensibles, dites-le et nous ajustons."
      },
      {
        q: "Pourquoi mes gencives saignent pendant le nettoyage?",
        a: "Des gencives qui saignent sont souvent irrit\xE9es par la plaque et le tartre. Le dentiste v\xE9rifie si un traitement des gencives est n\xE9cessaire."
      },
      {
        q: "\xC0 quelle fr\xE9quence faut-il un nettoyage?",
        a: "Cela d\xE9pend de la quantit\xE9 de tartre qui se forme et de la sant\xE9 de vos gencives. Le dentiste vous recommande une fr\xE9quence."
      },
      {
        q: "Le nettoyage blanchit-il les dents?",
        a: "Il enl\xE8ve des taches de surface, mais il ne change pas la couleur naturelle des dents. Pour cela, voyez notre service de blanchiment des dents."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il le nettoyage?",
        a: "Le nettoyage fait partie des services de pr\xE9vention du r\xE9gime, selon les r\xE8gles et limites du r\xE9gime. Apportez votre carte de membre."
      }
    ]
  },
  en: {
    meta: {
      title: "Teeth Cleaning in Pincourt | AlloDent Dental Clinic",
      description: "Teeth cleaning at AlloDent in Pincourt, on \xCEle-Perrot. Plaque and tartar removal for healthy gums. New patients welcome, evening hours Tuesday and Wednesday."
    },
    h1: "Teeth cleaning service in Pincourt",
    intro: "Even with good brushing, plaque hardens into tartar in places that are hard to reach. A teeth cleaning at AlloDent in Pincourt removes that tartar to protect your gums and teeth.",
    sections: [
      {
        h2: "Why get your teeth cleaned",
        body: [
          "Tartar does not come off with a toothbrush or floss. It irritates the gums, which can become red, swollen and bleed. Over time, this can lead to gum disease.",
          "Regular cleanings also help keep your breath fresh and remove some surface stains."
        ]
      },
      {
        h2: "How a cleaning works",
        body: [
          "Tartar is removed above and just below the gum line with special instruments. Your teeth are then polished to remove plaque and surface stains.",
          "If your gums are sensitive, tell us. We adjust the pace so you stay comfortable."
        ]
      },
      {
        h2: "Cleaning and checkup",
        body: [
          "A cleaning is often done on the same day as our [[general dentistry service|/en/service/general-dentistry/]] checkup. If tartar has built up deep under the gums, the dentist may suggest our [[gum disease treatment service|/en/service/periodontist/]]."
        ]
      },
      {
        h2: "Between cleanings",
        body: [
          "Brush twice a day with fluoride toothpaste and floss every day. These habits make the biggest difference between visits.",
          "Ask us to show you the right technique. It takes a few minutes and helps all year long."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does a teeth cleaning hurt?",
        a: "Most patients only feel mild discomfort. If your gums are sensitive, tell us and we adjust."
      },
      {
        q: "Why do my gums bleed during a cleaning?",
        a: "Bleeding gums are often irritated by plaque and tartar. The dentist checks if gum treatment is needed."
      },
      {
        q: "How often do I need a cleaning?",
        a: "It depends on how much tartar builds up and the health of your gums. The dentist recommends how often."
      },
      {
        q: "Will a cleaning whiten my teeth?",
        a: "It removes surface stains, but it does not change the natural colour of your teeth. For that, see our teeth whitening service."
      },
      {
        q: "Does the Canadian Dental Care Plan cover cleanings?",
        a: "Cleanings are part of the plan's preventive services, under the plan's rules and limits. Bring your member card."
      }
    ]
  }
};

// ../../repo/pages/family-dentistry.json
var family_dentistry_default = {
  page: "family-dentistry",
  routes: {
    fr: "/fr/service/family-dentistry/",
    en: "/en/service/family-dentistry/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de dentiste familial \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Dentiste familial \xE0 Pincourt sur l'\xCEle-Perrot. Soins pour enfants, parents et a\xEEn\xE9s, coin de jeu pour les enfants, ouvert le soir le mardi et le mercredi."
    },
    h1: "Service de dentisterie familiale \xE0 l'\xCEle-Perrot",
    intro: "Chez AlloDent, \xE0 Pincourt, toute la famille peut voir le m\xEAme dentiste, des premi\xE8res dents des enfants aux proth\xE8ses des grands-parents. Un coin de jeu attend les enfants et la clinique ouvre jusqu'\xE0 20 h le mardi et le mercredi.",
    sections: [
      {
        h2: "Des soins pour chaque \xE2ge",
        body: [
          "Enfants : examens, conseils de brossage et traitement des caries. Nous prenons le temps de rassurer les plus jeunes pour que la visite se passe bien.",
          "Adolescents : suivi des dents de sagesse et conseils sur l'orthodontie, au besoin.",
          "Adultes : examens, nettoyages, obturations, couronnes et traitements de canal.",
          "A\xEEn\xE9s : soins des gencives, [[service de proth\xE8se dentaire|/fr/service/dentures/]] et [[service de d\xE9pistage du cancer de la bouche|/fr/service/oral-cancer-screening/]]."
        ]
      },
      {
        h2: "La premi\xE8re visite de votre enfant",
        body: [
          "Une premi\xE8re visite t\xF4t aide votre enfant \xE0 s'habituer au dentiste avant d'avoir besoin d'un traitement. Le dentiste v\xE9rifie les dents qui poussent et vous donne des conseils adapt\xE9s \xE0 son \xE2ge.",
          "Parlez positivement de la visite \xE0 la maison et \xE9vitez les mots qui font peur. Le coin de jeu de la salle d'attente aide aussi \xE0 commencer sur une bonne note."
        ]
      },
      {
        h2: "Pratique pour les parents",
        body: [
          "Plusieurs membres de la famille peuvent souvent \xEAtre vus la m\xEAme journ\xE9e. Demandez-le en prenant rendez-vous.",
          "Les heures du soir, jusqu'\xE0 20 h le mardi et le mercredi, \xE9vitent de manquer l'\xE9cole ou le travail."
        ]
      },
      {
        h2: "Une \xE9quipe qui parle quatre langues",
        body: [
          "Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain, ce qui aide les familles \xE0 bien comprendre les soins de chacun."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "\xC0 quel \xE2ge amener mon enfant chez le dentiste?",
        a: "T\xF4t, d\xE8s l'apparition des premi\xE8res dents, pour que l'enfant s'habitue. Le dentiste vous conseille ensuite sur la fr\xE9quence des visites."
      },
      {
        q: "Soignez-vous les enfants anxieux?",
        a: "Oui. Nous prenons le temps d'expliquer et de rassurer. Dites-nous \xE0 l'avance si votre enfant a peur."
      },
      {
        q: "Peut-on prendre des rendez-vous pour toute la famille le m\xEAme jour?",
        a: "Souvent, oui. Demandez-le quand vous appelez la clinique."
      },
      {
        q: "Y a-t-il un coin de jeu pour les enfants?",
        a: "Oui, un coin de jeu attend les enfants dans la salle d'attente."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il les enfants?",
        a: "Les enfants admissibles peuvent \xEAtre inscrits au r\xE9gime. Apportez la carte de membre de votre enfant."
      },
      {
        q: "\xCAtes-vous ouverts apr\xE8s l'\xE9cole?",
        a: "Oui. La clinique est ouverte jusqu'\xE0 20 h le mardi et le mercredi."
      }
    ]
  },
  en: {
    meta: {
      title: "Family Dentist in Pincourt | AlloDent Dental Clinic",
      description: "Family dentist in Pincourt, on \xCEle-Perrot. Care for kids, parents and seniors, a play area for kids, open until 8 p.m. on Tuesday and Wednesday."
    },
    h1: "Family dentistry service in Pincourt",
    intro: "At AlloDent in Pincourt, the whole family can see the same dentist, from a child's first teeth to a grandparent's dentures. Kids have a play area, and the clinic is open until 8 p.m. on Tuesday and Wednesday.",
    sections: [
      {
        h2: "Care for every age",
        body: [
          "Kids: checkups, brushing tips and cavity treatment. We take time to reassure younger children so the visit goes well.",
          "Teens: wisdom teeth monitoring and advice on orthodontics when needed.",
          "Adults: checkups, cleanings, fillings, crowns and root canals.",
          "Seniors: gum care, our [[dentures service|/en/service/dentures/]] and our [[oral cancer screening service|/en/service/oral-cancer-screening/]]."
        ]
      },
      {
        h2: "Your child's first visit",
        body: [
          "An early first visit helps your child get used to the dentist before they need treatment. The dentist checks the teeth coming in and gives you advice for your child's age.",
          "Talk about the visit in a positive way at home and avoid scary words. The play area in the waiting room also helps start on a good note."
        ]
      },
      {
        h2: "Easy for parents",
        body: [
          "Several family members can often be seen on the same day. Ask when you book.",
          "Evening hours, until 8 p.m. on Tuesday and Wednesday, help you avoid missing school or work."
        ]
      },
      {
        h2: "A team that speaks four languages",
        body: [
          "Our team speaks French, English, Spanish and Romanian, which helps families understand everyone's care."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "When should my child first see a dentist?",
        a: "Early, once the first teeth come in, so your child gets used to it. The dentist then advises how often to come back."
      },
      {
        q: "Do you treat nervous kids?",
        a: "Yes. We take time to explain and reassure. Tell us ahead of time if your child is scared."
      },
      {
        q: "Can the whole family be seen on the same day?",
        a: "Often, yes. Ask when you call the clinic."
      },
      {
        q: "Is there a play area for kids?",
        a: "Yes, there is a play area for kids in the waiting room."
      },
      {
        q: "Does the Canadian Dental Care Plan cover children?",
        a: "Eligible children can be enrolled in the plan. Bring your child's member card."
      },
      {
        q: "Are you open after school?",
        a: "Yes. The clinic is open until 8 p.m. on Tuesday and Wednesday."
      }
    ]
  }
};

// ../../repo/pages/emergency.json
var emergency_default = {
  page: "emergency",
  routes: {
    fr: "/fr/service/emergency/",
    en: "/en/service/emergency/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'urgence dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Urgence dentaire \xE0 Pincourt sur l'\xCEle-Perrot : rendez-vous le jour m\xEAme pendant nos heures d'ouverture. Rage de dents, dent cass\xE9e. 514 453-9810."
    },
    h1: "Service d'urgence dentaire \xE0 l'\xCEle-Perrot",
    intro: "Vous avez mal aux dents ou vous venez de casser une dent? Appelez AlloDent au 514 453-9810. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture, \xE0 Pincourt, sur l'\xCEle-Perrot.",
    sections: [
      {
        h2: "Quand appeler pour une urgence dentaire",
        body: [
          "Une douleur forte ou qui vous r\xE9veille la nuit.",
          "Une dent cass\xE9e, fissur\xE9e ou \xE9br\xE9ch\xE9e.",
          "Un plombage tomb\xE9 ou une couronne d\xE9coll\xE9e.",
          "Une dent sortie de sa place ou d\xE9log\xE9e apr\xE8s un coup.",
          "Une enflure de la gencive ou du visage.",
          "Un saignement qui ne s'arr\xEAte pas apr\xE8s une extraction."
        ]
      },
      {
        h2: "Quand aller \xE0 l'h\xF4pital ou composer le 911",
        body: [
          "Si une enflure g\xEAne votre respiration ou votre d\xE9glutition, si vous avez une forte fi\xE8vre avec une enflure au visage, ou apr\xE8s un coup violent \xE0 la t\xEAte ou \xE0 la m\xE2choire, allez \xE0 l'urgence de l'h\xF4pital ou composez le 911.",
          "Quand la clinique est ferm\xE9e, vous pouvez composer le 811 pour joindre Info-Sant\xE9 et obtenir un conseil."
        ]
      },
      {
        h2: "Quoi faire en attendant votre rendez-vous",
        body: [
          "Dent cass\xE9e : rincez votre bouche \xE0 l'eau ti\xE8de et gardez les morceaux. Une compresse froide sur la joue peut r\xE9duire l'enflure.",
          "Dent d\xE9log\xE9e apr\xE8s un coup : tenez la dent par la couronne, pas par la racine. Ne la frottez pas. Si possible, remettez-la doucement en place ou gardez-la dans du lait, puis appelez-nous tout de suite. Chaque minute compte.",
          "Plombage ou couronne tomb\xE9 : gardez la couronne et apportez-la. \xC9vitez de m\xE2cher de ce c\xF4t\xE9.",
          "Douleur : un analg\xE9sique en vente libre peut aider, selon les indications de l'emballage. Ne mettez jamais de comprim\xE9 directement sur la gencive."
        ]
      },
      {
        h2: "Pendant votre visite d'urgence",
        body: [
          "Le dentiste trouve la cause de la douleur et la soulage en priorit\xE9. Selon le cas, il peut faire un traitement temporaire, puis vous proposer le traitement d\xE9finitif, comme un [[service de traitement de canal|/fr/service/root-canal-treatment/]], un [[service de couronne dentaire|/fr/service/dental-crowns/]] ou un [[service d'extraction de dent|/fr/service/extractions/]].",
          "Appelez le plus t\xF4t possible dans la journ\xE9e. C'est plus facile de vous trouver une place le jour m\xEAme."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Avez-vous des rendez-vous d'urgence dentaire le jour m\xEAme?",
        a: "Oui. AlloDent offre des rendez-vous d'urgence le jour m\xEAme pendant ses heures d'ouverture. Appelez le 514 453-9810 t\xF4t dans la journ\xE9e."
      },
      {
        q: "Y a-t-il un dentiste d'urgence ouvert le soir \xE0 l'\xCEle-Perrot?",
        a: "AlloDent est ouvert jusqu'\xE0 20 h le mardi et le mercredi. Les autres jours, la clinique ferme entre 15 h et 17 h selon le jour."
      },
      {
        q: "Que faire si j'ai une urgence dentaire la fin de semaine?",
        a: "La clinique est ferm\xE9e le samedi et le dimanche. Composez le 811 pour un conseil d'Info-Sant\xE9. En cas d'enflure qui g\xEAne la respiration, allez \xE0 l'urgence de l'h\xF4pital ou composez le 911."
      },
      {
        q: "Que faire si une dent est sortie apr\xE8s un coup?",
        a: "Tenez la dent par la couronne, gardez-la dans du lait ou remettez-la doucement en place, et appelez un dentiste imm\xE9diatement."
      },
      {
        q: "Une rage de dents peut-elle partir toute seule?",
        a: "La douleur peut diminuer, mais la cause reste souvent pr\xE9sente, comme une infection. Faites examiner la dent m\xEAme si la douleur baisse."
      },
      {
        q: "Acceptez-vous les urgences de nouveaux patients?",
        a: "Oui. Vous n'avez pas besoin d'\xEAtre d\xE9j\xE0 patient chez AlloDent pour une urgence."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il les urgences?",
        a: "Plusieurs soins d'urgence font partie des services du r\xE9gime, selon ses r\xE8gles. Apportez votre carte de membre."
      }
    ]
  },
  en: {
    meta: {
      title: "Emergency Dentist in Pincourt | AlloDent Dental Clinic",
      description: "Emergency dentist in Pincourt, on \xCEle-Perrot: same-day appointments during opening hours for toothaches, broken teeth and lost fillings. Call 514 453-9810."
    },
    h1: "Emergency dental service in Pincourt",
    intro: "In pain or just broke a tooth? Call AlloDent at 514 453-9810. We offer same-day emergency appointments during our opening hours in Pincourt, on \xCEle-Perrot.",
    sections: [
      {
        h2: "When to call for a dental emergency",
        body: [
          "Severe pain or pain that wakes you up at night.",
          "A broken, cracked or chipped tooth.",
          "A lost filling or a loose crown.",
          "A tooth knocked out or pushed out of place.",
          "Swelling in the gum or face.",
          "Bleeding that won't stop after an extraction."
        ]
      },
      {
        h2: "When to go to the hospital or call 911",
        body: [
          "If swelling makes it hard to breathe or swallow, if you have a high fever with facial swelling, or after a hard blow to the head or jaw, go to the hospital emergency room or call 911.",
          "When the clinic is closed, you can call Info-Sant\xE9 at 811 for advice."
        ]
      },
      {
        h2: "What to do until your appointment",
        body: [
          "Broken tooth: rinse your mouth with warm water and keep the pieces. A cold compress on your cheek can reduce swelling.",
          "Knocked-out tooth: hold it by the crown, not the root. Don't scrub it. If you can, gently put it back in place or keep it in milk, then call us right away. Every minute counts.",
          "Lost filling or crown: keep the crown and bring it with you. Avoid chewing on that side.",
          "Pain: an over-the-counter pain reliever may help, following the package directions. Never put a pill directly on the gum."
        ]
      },
      {
        h2: "During your emergency visit",
        body: [
          "The dentist finds the cause of the pain and relieves it first. Depending on the case, they may do a temporary fix, then suggest the lasting treatment, such as our [[root canal service|/en/service/root-canal-treatment/]], [[dental crown service|/en/service/dental-crowns/]] or [[tooth extraction service|/en/service/extractions/]].",
          "Call as early in the day as you can. It makes it easier to fit you in the same day."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you offer same-day emergency dental appointments?",
        a: "Yes. AlloDent offers same-day emergency appointments during opening hours. Call 514 453-9810 early in the day."
      },
      {
        q: "Is there an emergency dentist open in the evening in Pincourt?",
        a: "AlloDent is open until 8 p.m. on Tuesday and Wednesday. On other weekdays, the clinic closes between 3 p.m. and 5 p.m. depending on the day."
      },
      {
        q: "What if I have a dental emergency on the weekend?",
        a: "The clinic is closed on Saturday and Sunday. Call Info-Sant\xE9 at 811 for advice. If swelling makes it hard to breathe, go to the hospital emergency room or call 911."
      },
      {
        q: "What should I do if a tooth gets knocked out?",
        a: "Hold it by the crown, keep it in milk or gently put it back in place, and call a dentist right away."
      },
      {
        q: "Can a toothache go away on its own?",
        a: "The pain may ease, but the cause, such as an infection, is often still there. Have the tooth checked even if the pain goes down."
      },
      {
        q: "Do you see emergencies for new patients?",
        a: "Yes. You don't need to be an AlloDent patient already to come in for an emergency."
      },
      {
        q: "Does the Canadian Dental Care Plan cover emergencies?",
        a: "Many emergency treatments are part of the plan's services, under its rules. Bring your member card."
      }
    ]
  }
};

// ../../repo/pages/oral-cancer-screening.json
var oral_cancer_screening_default = {
  page: "oral-cancer-screening",
  routes: {
    fr: "/fr/service/oral-cancer-screening/",
    en: "/en/service/oral-cancer-screening/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "D\xE9pistage du cancer de la bouche, \xCEle-Perrot | AlloDent",
      description: "Service de d\xE9pistage du cancer de la bouche chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Un examen rapide de la bouche, de la langue et de la gorge."
    },
    h1: "Service de d\xE9pistage du cancer de la bouche \xE0 l'\xCEle-Perrot",
    intro: "Le d\xE9pistage du cancer de la bouche est un examen visuel et au toucher de votre bouche, de votre langue et de votre gorge. Chez AlloDent, \xE0 Pincourt, il fait partie de l'examen dentaire. Il sert \xE0 rep\xE9rer t\xF4t des changements \xE0 surveiller.",
    sections: [
      {
        h2: "Comment se fait le d\xE9pistage",
        body: [
          "Le dentiste regarde l'int\xE9rieur des joues, les gencives, le dessus et le dessous de la langue, le plancher de la bouche, le palais et le fond de la gorge.",
          "Il palpe aussi le cou et la m\xE2choire pour sentir une bosse ou un ganglion enfl\xE9. L'examen ne fait pas mal et prend peu de temps."
        ]
      },
      {
        h2: "Signes \xE0 surveiller entre deux visites",
        body: [
          "Une plaie dans la bouche qui ne gu\xE9rit pas apr\xE8s deux semaines.",
          "Une tache blanche ou rouge sur la gencive, la langue ou les joues.",
          "Une bosse, un \xE9paississement ou une zone rugueuse.",
          "De la difficult\xE9 \xE0 avaler ou \xE0 bouger la langue, ou un engourdissement inhabituel.",
          "Si vous remarquez un de ces signes, prenez rendez-vous. La plupart du temps, ce n'est pas un cancer, mais il faut le faire v\xE9rifier."
        ]
      },
      {
        h2: "Ce qui augmente le risque",
        body: [
          "Le tabac sous toutes ses formes et la consommation d'alcool augmentent le risque. Certains types de virus du papillome humain (VPH) sont aussi li\xE9s aux cancers de la gorge. Une exposition au soleil sans protection augmente le risque de cancer de la l\xE8vre."
        ]
      },
      {
        h2: "Si le dentiste voit quelque chose",
        body: [
          "Le dentiste vous explique ce qu'il a vu. Selon le cas, il peut vous demander de revenir pour revoir la zone, ou vous diriger vers un sp\xE9cialiste pour une \xE9valuation plus pouss\xE9e.",
          "Le d\xE9pistage se fait pendant votre [[service d'examen dentaire|/fr/service/general-dentistry/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Le d\xE9pistage du cancer de la bouche fait-il mal?",
        a: "Non. C'est un examen visuel et au toucher, sans douleur."
      },
      {
        q: "Combien de temps dure le d\xE9pistage?",
        a: "Quelques minutes. Il se fait pendant l'examen dentaire."
      },
      {
        q: "Qui devrait passer un d\xE9pistage?",
        a: "Tous les adultes. C'est encore plus important si vous fumez, si vous buvez de l'alcool r\xE9guli\xE8rement ou si vous avez plus de 40 ans."
      },
      {
        q: "Une plaie dans la bouche, est-ce grave?",
        a: "La plupart des plaies gu\xE9rissent en une \xE0 deux semaines. Une plaie qui ne gu\xE9rit pas apr\xE8s deux semaines doit \xEAtre examin\xE9e par un dentiste."
      },
      {
        q: "Que se passe-t-il si le dentiste trouve une zone suspecte?",
        a: "Il vous explique ce qu'il voit, et peut vous demander de revenir ou vous diriger vers un sp\xE9cialiste pour une \xE9valuation."
      }
    ]
  },
  en: {
    meta: {
      title: "Oral Cancer Screening in Pincourt | AlloDent",
      description: "Oral cancer screening at AlloDent in Pincourt, on \xCEle-Perrot. A quick check of your mouth, tongue and throat during your dental checkup."
    },
    h1: "Oral cancer screening service in Pincourt",
    intro: "Oral cancer screening is a visual and hands-on check of your mouth, tongue and throat. At AlloDent in Pincourt, it is part of your dental checkup. It helps spot changes early.",
    sections: [
      {
        h2: "How the screening works",
        body: [
          "The dentist looks at the inside of your cheeks, your gums, the top and underside of your tongue, the floor of your mouth, the roof of your mouth and the back of your throat.",
          "They also feel your neck and jaw for a lump or swollen gland. It does not hurt and takes little time."
        ]
      },
      {
        h2: "Signs to watch between visits",
        body: [
          "A sore in your mouth that doesn't heal after two weeks.",
          "A white or red patch on your gums, tongue or cheeks.",
          "A lump, thickening or rough spot.",
          "Trouble swallowing or moving your tongue, or unusual numbness.",
          "If you notice one of these signs, book a visit. Most of the time it is not cancer, but it needs to be checked."
        ]
      },
      {
        h2: "What raises the risk",
        body: [
          "Tobacco in any form and alcohol use raise the risk. Some types of human papillomavirus (HPV) are also linked to throat cancers. Sun exposure without protection raises the risk of lip cancer."
        ]
      },
      {
        h2: "If the dentist sees something",
        body: [
          "The dentist explains what they saw. Depending on the case, they may ask you to come back so they can check the area again, or refer you to a specialist for a closer look.",
          "Screening is done during our [[general dentistry service|/en/service/general-dentistry/]] checkup."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does oral cancer screening hurt?",
        a: "No. It is a visual and hands-on check with no pain."
      },
      {
        q: "How long does the screening take?",
        a: "A few minutes. It is done during your dental checkup."
      },
      {
        q: "Who should get screened?",
        a: "All adults. It matters even more if you smoke, drink alcohol regularly or are over 40."
      },
      {
        q: "Is a mouth sore serious?",
        a: "Most sores heal in one to two weeks. A sore that doesn't heal after two weeks should be checked by a dentist."
      },
      {
        q: "What happens if the dentist finds a suspicious area?",
        a: "They explain what they see, and may ask you to come back or refer you to a specialist for a closer look."
      }
    ]
  }
};

// ../../repo/pages/cavity-filling.json
var cavity_filling_default = {
  page: "cavity-filling",
  routes: {
    fr: "/fr/service/cavity-filling/",
    en: "/en/service/cavity-filling/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'obturation dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Plombage dentaire (obturation) chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. R\xE9parer une carie avant qu'elle atteigne le nerf. Urgences le jour m\xEAme."
    },
    h1: "Service d'obturation (plombage) \xE0 l'\xCEle-Perrot",
    intro: "Une obturation, aussi appel\xE9e plombage, r\xE9pare une dent ab\xEEm\xE9e par une carie. Chez AlloDent, \xE0 Pincourt, nos dentistes traitent les caries t\xF4t pour garder la dent solide et \xE9viter un traitement plus long.",
    sections: [
      {
        h2: "Les signes d'une carie",
        body: [
          "Une sensibilit\xE9 au froid, au chaud ou au sucr\xE9.",
          "Une douleur quand vous mordez.",
          "Un trou ou une tache fonc\xE9e sur la dent.",
          "De la nourriture qui reste coinc\xE9e toujours au m\xEAme endroit.",
          "Une carie peut aussi ne donner aucun signe au d\xE9but. C'est pourquoi l'[[examen dentaire|/fr/service/general-dentistry/]] r\xE9gulier est important."
        ]
      },
      {
        h2: "Comment se passe une obturation",
        body: [
          "La zone est d'abord gel\xE9e avec une anesth\xE9sie locale. Le dentiste retire la partie de la dent atteinte par la carie, nettoie l'espace, puis le remplit avec un mat\xE9riau d'obturation.",
          "Le mat\xE9riau est fa\xE7onn\xE9 pour redonner sa forme \xE0 la dent et pour que vos dents se rencontrent bien quand vous mordez."
        ]
      },
      {
        h2: "Apr\xE8s l'obturation",
        body: [
          "Attendez que l'effet de la gelure disparaisse avant de manger pour \xE9viter de vous mordre la joue ou la langue.",
          "Une l\xE9g\xE8re sensibilit\xE9 pendant quelques jours est normale. Si la douleur augmente ou si votre morsure semble in\xE9gale, appelez-nous."
        ]
      },
      {
        h2: "Quand une obturation ne suffit pas",
        body: [
          "Si la carie est tr\xE8s profonde et atteint le nerf, un [[service de traitement de canal|/fr/service/root-canal-treatment/]] peut \xEAtre n\xE9cessaire. Si une grande partie de la dent est perdue, le dentiste peut recommander un [[service de couronne dentaire|/fr/service/dental-crowns/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'un plombage fait mal?",
        a: "La zone est gel\xE9e avant le traitement, donc vous ne devriez pas ressentir de douleur. Vous pouvez sentir une pression ou des vibrations."
      },
      {
        q: "Combien de temps dure un plombage?",
        a: "La dur\xE9e d\xE9pend de la taille de la carie et du mat\xE9riau. Le dentiste v\xE9rifie vos obturations \xE0 chaque examen."
      },
      {
        q: "Quand puis-je manger apr\xE8s une obturation?",
        a: "Attendez que la gelure soit partie pour \xE9viter de vous mordre. Le dentiste vous donne les consignes selon le mat\xE9riau utilis\xE9."
      },
      {
        q: "Une carie peut-elle gu\xE9rir toute seule?",
        a: "Non. Une carie qui a fait un trou dans la dent ne gu\xE9rit pas. Elle doit \xEAtre trait\xE9e par un dentiste."
      },
      {
        q: "Mon plombage est tomb\xE9. Que faire?",
        a: "Appelez la clinique. \xC9vitez de m\xE2cher de ce c\xF4t\xE9. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture."
      }
    ]
  },
  en: {
    meta: {
      title: "Cavity Filling in Pincourt | AlloDent Dental Clinic",
      description: "Cavity fillings at AlloDent in Pincourt, on \xCEle-Perrot. Fix a cavity before it reaches the nerve. Same-day emergency appointments during opening hours."
    },
    h1: "Cavity filling service in Pincourt",
    intro: "A filling repairs a tooth damaged by a cavity. At AlloDent in Pincourt, our dentists treat cavities early to keep the tooth strong and avoid longer treatment.",
    sections: [
      {
        h2: "Signs of a cavity",
        body: [
          "Sensitivity to cold, heat or sweets.",
          "Pain when you bite.",
          "A hole or a dark spot on the tooth.",
          "Food that always gets stuck in the same spot.",
          "A cavity can also give no signs at first. That is why regular [[checkups|/en/service/general-dentistry/]] matter."
        ]
      },
      {
        h2: "How a filling works",
        body: [
          "The area is first frozen with local anesthesia. The dentist removes the decayed part of the tooth, cleans the space, then fills it with filling material.",
          "The material is shaped to restore the tooth and to make sure your teeth meet properly when you bite."
        ]
      },
      {
        h2: "After your filling",
        body: [
          "Wait until the freezing wears off before eating so you don't bite your cheek or tongue.",
          "Mild sensitivity for a few days is normal. If the pain gets worse or your bite feels uneven, call us."
        ]
      },
      {
        h2: "When a filling is not enough",
        body: [
          "If the cavity is very deep and reaches the nerve, our [[root canal service|/en/service/root-canal-treatment/]] may be needed. If a large part of the tooth is lost, the dentist may recommend our [[dental crown service|/en/service/dental-crowns/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does getting a filling hurt?",
        a: "The area is frozen before treatment, so you should not feel pain. You may feel pressure or vibration."
      },
      {
        q: "How long does a filling last?",
        a: "It depends on the size of the cavity and the material. The dentist checks your fillings at every checkup."
      },
      {
        q: "When can I eat after a filling?",
        a: "Wait until the freezing wears off so you don't bite yourself. The dentist gives you instructions based on the material used."
      },
      {
        q: "Can a cavity heal on its own?",
        a: "No. A cavity that has made a hole in the tooth does not heal. It needs to be treated by a dentist."
      },
      {
        q: "My filling fell out. What should I do?",
        a: "Call the clinic and avoid chewing on that side. We offer same-day emergency appointments during opening hours."
      }
    ]
  }
};

// ../../repo/pages/root-canal-treatment.json
var root_canal_treatment_default = {
  page: "root-canal-treatment",
  routes: {
    fr: "/fr/service/root-canal-treatment/",
    en: "/en/service/root-canal-treatment/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de traitement de canal \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Traitement de canal chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Soigner une dent infect\xE9e pour la garder au lieu de l'extraire. Urgences le jour m\xEAme."
    },
    h1: "Service de traitement de canal \xE0 l'\xCEle-Perrot",
    intro: "Un traitement de canal soigne l'int\xE9rieur d'une dent quand le nerf est infect\xE9 ou tr\xE8s enflamm\xE9. Chez AlloDent, \xE0 Pincourt, il permet souvent de garder votre dent au lieu de l'extraire.",
    sections: [
      {
        h2: "Les signes qu'un traitement de canal peut \xEAtre n\xE9cessaire",
        body: [
          "Une douleur forte ou qui pulse, parfois la nuit.",
          "Une sensibilit\xE9 au chaud ou au froid qui dure apr\xE8s que l'aliment est parti.",
          "Une gencive enfl\xE9e ou un petit bouton sur la gencive pr\xE8s de la dent.",
          "Une dent qui fonce.",
          "Seul un examen et une radiographie permettent de confirmer le besoin."
        ]
      },
      {
        h2: "Comment se passe un traitement de canal",
        body: [
          "La dent est gel\xE9e avec une anesth\xE9sie locale. Le dentiste fait une petite ouverture dans la dent, retire le nerf infect\xE9, nettoie et d\xE9sinfecte les canaux, puis les remplit et les scelle.",
          "Selon la dent et l'infection, le traitement peut demander une ou plusieurs visites."
        ]
      },
      {
        h2: "Apr\xE8s le traitement",
        body: [
          "La dent peut \xEAtre sensible quelques jours. Un analg\xE9sique en vente libre aide habituellement, selon les indications de l'emballage.",
          "Une dent trait\xE9e de canal devient plus fragile. Le dentiste recommande souvent une couronne pour la prot\xE9ger. Voyez notre [[service de couronne dentaire|/fr/service/dental-crowns/]]."
        ]
      },
      {
        h2: "Traitement de canal ou extraction?",
        body: [
          "Garder sa dent naturelle aide \xE0 m\xE2cher normalement et \xE9vite que les dents voisines bougent. Quand la dent ne peut pas \xEAtre sauv\xE9e, le dentiste vous parle du [[service d'extraction de dent|/fr/service/extractions/]] et des options pour la remplacer.",
          "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Pour un cas complexe, le dentiste peut vous diriger vers un endodontiste."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'un traitement de canal fait mal?",
        a: "La dent est gel\xE9e, donc le traitement ressemble \xE0 une obturation. Il soulage souvent la douleur caus\xE9e par l'infection."
      },
      {
        q: "Combien de visites faut-il?",
        a: "Une ou plusieurs, selon la dent et l'infection. Le dentiste vous le dit apr\xE8s l'examen."
      },
      {
        q: "Faut-il une couronne apr\xE8s un traitement de canal?",
        a: "Souvent, surtout pour les dents du fond, car la dent devient plus fragile. Le dentiste vous conseille selon votre cas."
      },
      {
        q: "Puis-je attendre si la douleur est partie?",
        a: "Une douleur qui dispara\xEEt ne veut pas dire que l'infection est partie. Faites examiner la dent."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il le traitement de canal?",
        a: "Le traitement de canal fait partie des services du r\xE9gime, selon ses r\xE8gles. Certains cas demandent une approbation avant le traitement."
      }
    ]
  },
  en: {
    meta: {
      title: "Root Canal in Pincourt | AlloDent Dental Clinic",
      description: "Root canal treatment at AlloDent in Pincourt, on \xCEle-Perrot. Treat an infected tooth so you can keep it instead of removing it. Same-day emergencies."
    },
    h1: "Root canal service in Pincourt",
    intro: "A root canal treats the inside of a tooth when the nerve is infected or badly inflamed. At AlloDent in Pincourt, it often lets you keep your tooth instead of removing it.",
    sections: [
      {
        h2: "Signs you may need a root canal",
        body: [
          "Strong or throbbing pain, sometimes at night.",
          "Sensitivity to hot or cold that lingers after the food is gone.",
          "A swollen gum or a small bump on the gum near the tooth.",
          "A tooth that turns darker.",
          "Only an exam and an X-ray can confirm it."
        ]
      },
      {
        h2: "How a root canal works",
        body: [
          "The tooth is frozen with local anesthesia. The dentist makes a small opening in the tooth, removes the infected nerve, cleans and disinfects the canals, then fills and seals them.",
          "Depending on the tooth and the infection, treatment may take one or more visits."
        ]
      },
      {
        h2: "After treatment",
        body: [
          "The tooth may be tender for a few days. An over-the-counter pain reliever usually helps, following the package directions.",
          "A tooth with a root canal becomes more fragile. The dentist often recommends a crown to protect it. See our [[dental crown service|/en/service/dental-crowns/]]."
        ]
      },
      {
        h2: "Root canal or extraction?",
        body: [
          "Keeping your natural tooth helps you chew normally and stops nearby teeth from shifting. When a tooth can't be saved, the dentist talks to you about our [[tooth extraction service|/en/service/extractions/]] and options to replace it.",
          "Care is provided by general dentists. For a complex case, the dentist may refer you to an endodontist."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does a root canal hurt?",
        a: "The tooth is frozen, so treatment feels much like a filling. It often relieves the pain caused by the infection."
      },
      {
        q: "How many visits does it take?",
        a: "One or more, depending on the tooth and the infection. The dentist tells you after the exam."
      },
      {
        q: "Do I need a crown after a root canal?",
        a: "Often, especially for back teeth, because the tooth becomes more fragile. The dentist advises you based on your case."
      },
      {
        q: "Can I wait if the pain is gone?",
        a: "Pain that goes away does not mean the infection is gone. Have the tooth checked."
      },
      {
        q: "Does the Canadian Dental Care Plan cover root canals?",
        a: "Root canals are part of the plan's services, under its rules. Some cases need approval before treatment."
      }
    ]
  }
};

// ../../repo/pages/dental-crowns.json
var dental_crowns_default = {
  page: "dental-crowns",
  routes: {
    fr: "/fr/service/dental-crowns/",
    en: "/en/service/dental-crowns/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de couronne dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Couronne dentaire chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Prot\xE9ger une dent fissur\xE9e, tr\xE8s r\xE9par\xE9e ou trait\xE9e de canal et lui redonner sa forme."
    },
    h1: "Service de couronne dentaire \xE0 l'\xCEle-Perrot",
    intro: "Une couronne recouvre enti\xE8rement une dent ab\xEEm\xE9e pour la prot\xE9ger et lui redonner sa forme. Chez AlloDent, \xE0 Pincourt, le dentiste recommande une couronne quand un plombage ne suffit plus.",
    sections: [
      {
        h2: "Quand une couronne est recommand\xE9e",
        body: [
          "Une dent fissur\xE9e ou cass\xE9e.",
          "Une dent avec un tr\xE8s gros plombage.",
          "Une dent trait\xE9e de canal, surtout au fond de la bouche.",
          "Une dent tr\xE8s us\xE9e.",
          "Pour couvrir un implant dentaire."
        ]
      },
      {
        h2: "Comment se passe la pose d'une couronne",
        body: [
          "La dent est gel\xE9e, puis le dentiste la pr\xE9pare pour faire de la place \xE0 la couronne. Il prend une empreinte de la dent pour fabriquer une couronne \xE0 sa mesure.",
          "La couronne est ensuite coll\xE9e sur la dent et ajust\xE9e pour que votre morsure soit confortable. Le dentiste vous explique combien de visites sont pr\xE9vues pour votre cas."
        ]
      },
      {
        h2: "Prendre soin de votre couronne",
        body: [
          "Brossez et passez la soie dentaire autour de la couronne comme pour vos autres dents. La gencive autour doit rester propre.",
          "\xC9vitez de croquer de la glace ou des objets durs. Si vous serrez les dents la nuit, parlez-en au dentiste."
        ]
      },
      {
        h2: "Liens utiles",
        body: [
          "Une couronne suit souvent un [[service de traitement de canal|/fr/service/root-canal-treatment/]]. Pour remplacer une dent manquante, voyez le [[service d'implant dentaire|/fr/service/dental-implants/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce que la pose d'une couronne fait mal?",
        a: "La dent est gel\xE9e pendant la pr\xE9paration. Une sensibilit\xE9 l\xE9g\xE8re apr\xE8s est possible pendant quelques jours."
      },
      {
        q: "Combien de temps dure une couronne?",
        a: "Une couronne bien entretenue peut durer de nombreuses ann\xE9es. Sa dur\xE9e d\xE9pend de vos habitudes et de l'entretien."
      },
      {
        q: "La couronne aura-t-elle la couleur de mes dents?",
        a: "Selon le mat\xE9riau choisi, la couronne peut \xEAtre faite pour ressembler \xE0 vos dents. Le dentiste vous pr\xE9sente les options."
      },
      {
        q: "Ma couronne s'est d\xE9coll\xE9e. Que faire?",
        a: "Gardez la couronne, \xE9vitez de m\xE2cher de ce c\xF4t\xE9 et appelez la clinique. Nous offrons des rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il les couronnes?",
        a: "Certaines couronnes font partie des services du r\xE9gime, selon ses r\xE8gles, et demandent une approbation avant le traitement."
      }
    ]
  },
  en: {
    meta: {
      title: "Dental Crowns in Pincourt | AlloDent Dental Clinic",
      description: "Dental crowns at AlloDent in Pincourt, on \xCEle-Perrot. Protect a cracked, heavily filled or root-canal-treated tooth and restore its shape."
    },
    h1: "Dental crown service in Pincourt",
    intro: "A crown fully covers a damaged tooth to protect it and restore its shape. At AlloDent in Pincourt, the dentist recommends a crown when a filling is no longer enough.",
    sections: [
      {
        h2: "When a crown is recommended",
        body: [
          "A cracked or broken tooth.",
          "A tooth with a very large filling.",
          "A tooth that had a root canal, especially at the back of the mouth.",
          "A very worn tooth.",
          "To cover a dental implant."
        ]
      },
      {
        h2: "How a crown is placed",
        body: [
          "The tooth is frozen, then the dentist shapes it to make room for the crown. They take an impression of the tooth so the crown can be made to fit.",
          "The crown is then cemented onto the tooth and adjusted so your bite feels comfortable. The dentist tells you how many visits your case needs."
        ]
      },
      {
        h2: "Caring for your crown",
        body: [
          "Brush and floss around the crown like your other teeth. The gum around it needs to stay clean.",
          "Avoid chewing ice or hard objects. If you clench your teeth at night, tell the dentist."
        ]
      },
      {
        h2: "Related services",
        body: [
          "A crown often follows our [[root canal service|/en/service/root-canal-treatment/]]. To replace a missing tooth, see our [[dental implants service|/en/service/dental-implants/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does getting a crown hurt?",
        a: "The tooth is frozen while it is prepared. Mild sensitivity for a few days afterward is possible."
      },
      {
        q: "How long does a crown last?",
        a: "A well cared for crown can last many years. How long depends on your habits and care."
      },
      {
        q: "Will the crown match my teeth?",
        a: "Depending on the material, the crown can be made to look like your teeth. The dentist explains the options."
      },
      {
        q: "My crown came off. What should I do?",
        a: "Keep the crown, avoid chewing on that side and call the clinic. We offer same-day emergency appointments during opening hours."
      },
      {
        q: "Does the Canadian Dental Care Plan cover crowns?",
        a: "Some crowns are part of the plan's services, under its rules, and need approval before treatment."
      }
    ]
  },
  _pending: "CEREC is not mentioned. Add a same-day crown section only if the clinic confirms it has a CEREC machine."
};

// ../../repo/pages/extractions.json
var extractions_default = {
  page: "extractions",
  routes: {
    fr: "/fr/service/extractions/",
    en: "/en/service/extractions/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'extraction de dent \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Extraction dentaire chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Quand une dent ne peut pas \xEAtre sauv\xE9e, sous anesth\xE9sie locale. Urgences le jour m\xEAme."
    },
    h1: "Service d'extraction de dent \xE0 l'\xCEle-Perrot",
    intro: "Nos dentistes essaient d'abord de sauver votre dent. Quand ce n'est pas possible, l'extraction retire la dent pour arr\xEAter la douleur ou l'infection. Chez AlloDent, \xE0 Pincourt, elle se fait sous anesth\xE9sie locale.",
    sections: [
      {
        h2: "Quand une extraction est n\xE9cessaire",
        body: [
          "Une dent trop cass\xE9e ou trop cari\xE9e pour \xEAtre r\xE9par\xE9e.",
          "Une infection qui ne peut pas \xEAtre trait\xE9e autrement.",
          "Une maladie des gencives avanc\xE9e qui rend la dent mobile.",
          "Un manque de place, par exemple avant un traitement d'orthodontie.",
          "Pour les dents de sagesse, voyez notre [[service d'extraction des dents de sagesse|/fr/service/wisdom-teeth-removal/]]."
        ]
      },
      {
        h2: "Comment se passe une extraction",
        body: [
          "Le dentiste examine la dent et prend une radiographie. La zone est gel\xE9e avec une anesth\xE9sie locale. Vous sentez de la pression, mais pas de douleur.",
          "Une fois la dent retir\xE9e, une compresse est plac\xE9e pour arr\xEAter le saignement. Le dentiste vous donne des consignes \xE9crites pour les jours suivants."
        ]
      },
      {
        h2: "Apr\xE8s une extraction",
        body: [
          "Mordez sur la compresse comme indiqu\xE9 pour aider le caillot \xE0 se former.",
          "Les premi\xE8res 24 heures, \xE9vitez de cracher, de boire avec une paille, de fumer et de rincer fort. Le caillot prot\xE8ge l'os et la gencive.",
          "Mangez des aliments mous et mastiquez de l'autre c\xF4t\xE9. Une compresse froide sur la joue aide \xE0 r\xE9duire l'enflure.",
          "Appelez-nous si le saignement ne s'arr\xEAte pas, si la douleur augmente apr\xE8s quelques jours ou si vous faites de la fi\xE8vre."
        ]
      },
      {
        h2: "Remplacer la dent",
        body: [
          "Une dent manquante peut faire bouger les dents voisines avec le temps. Le dentiste vous pr\xE9sente les options, comme le [[service d'implant dentaire|/fr/service/dental-implants/]] ou le [[service de proth\xE8se dentaire|/fr/service/dentures/]].",
          "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Pour une extraction complexe, le dentiste peut vous diriger vers un chirurgien buccal."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'une extraction de dent fait mal?",
        a: "La zone est gel\xE9e, donc vous sentez de la pression mais pas de douleur. Un inconfort apr\xE8s est normal pendant quelques jours."
      },
      {
        q: "Combien de temps pour gu\xE9rir apr\xE8s une extraction?",
        a: "La gencive gu\xE9rit en g\xE9n\xE9ral en une \xE0 deux semaines. L'os prend plus de temps. Le dentiste vous dit quoi surveiller."
      },
      {
        q: "Qu'est-ce qu'une alv\xE9ole s\xE8che?",
        a: "C'est quand le caillot se d\xE9tache trop t\xF4t. Elle cause une douleur qui augmente quelques jours apr\xE8s l'extraction. Appelez-nous si cela arrive."
      },
      {
        q: "Puis-je travailler le lendemain?",
        a: "Souvent oui pour une extraction simple. Le dentiste vous conseille selon votre cas et votre travail."
      },
      {
        q: "Faut-il remplacer une dent extraite?",
        a: "Souvent, oui, surtout si elle aide \xE0 m\xE2cher. Le dentiste vous explique les options et le bon moment."
      }
    ]
  },
  en: {
    meta: {
      title: "Tooth Extraction in Pincourt | AlloDent Dental Clinic",
      description: "Tooth extraction at AlloDent in Pincourt, on \xCEle-Perrot. When a tooth can't be saved, done under local anesthesia. Same-day emergency appointments."
    },
    h1: "Tooth extraction service in Pincourt",
    intro: "Our dentists try to save your tooth first. When that is not possible, an extraction removes the tooth to stop the pain or infection. At AlloDent in Pincourt, it is done under local anesthesia.",
    sections: [
      {
        h2: "When an extraction is needed",
        body: [
          "A tooth too broken or decayed to repair.",
          "An infection that can't be treated another way.",
          "Advanced gum disease that makes the tooth loose.",
          "Crowding, for example before orthodontic treatment.",
          "For wisdom teeth, see our [[wisdom teeth removal service|/en/service/wisdom-teeth-removal/]]."
        ]
      },
      {
        h2: "How an extraction works",
        body: [
          "The dentist examines the tooth and takes an X-ray. The area is frozen with local anesthesia. You feel pressure, but no pain.",
          "Once the tooth is out, gauze is placed to stop the bleeding. The dentist gives you written instructions for the next few days."
        ]
      },
      {
        h2: "After an extraction",
        body: [
          "Bite on the gauze as directed to help a clot form.",
          "For the first 24 hours, avoid spitting, drinking through a straw, smoking and rinsing hard. The clot protects the bone and gum.",
          "Eat soft foods and chew on the other side. A cold compress on your cheek helps reduce swelling.",
          "Call us if the bleeding doesn't stop, if the pain gets worse after a few days or if you get a fever."
        ]
      },
      {
        h2: "Replacing the tooth",
        body: [
          "A missing tooth can let nearby teeth shift over time. The dentist explains your options, such as our [[dental implants service|/en/service/dental-implants/]] or our [[dentures service|/en/service/dentures/]].",
          "Care is provided by general dentists. For a complex extraction, the dentist may refer you to an oral surgeon."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does a tooth extraction hurt?",
        a: "The area is frozen, so you feel pressure but no pain. Some discomfort afterward is normal for a few days."
      },
      {
        q: "How long does it take to heal after an extraction?",
        a: "The gum usually heals in one to two weeks. The bone takes longer. The dentist tells you what to watch for."
      },
      {
        q: "What is a dry socket?",
        a: "It happens when the clot comes out too early. It causes pain that gets worse a few days after the extraction. Call us if it happens."
      },
      {
        q: "Can I go to work the next day?",
        a: "Often yes for a simple extraction. The dentist advises you based on your case and your job."
      },
      {
        q: "Should I replace an extracted tooth?",
        a: "Often, yes, especially if it helps you chew. The dentist explains the options and the right timing."
      }
    ]
  }
};

// ../../repo/pages/wisdom-teeth-removal.json
var wisdom_teeth_removal_default = {
  page: "wisdom-teeth-removal",
  routes: {
    fr: "/fr/service/wisdom-teeth-removal/",
    en: "/en/service/wisdom-teeth-removal/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Extraction des dents de sagesse, \xCEle-Perrot | AlloDent",
      description: "Service d'extraction des dents de sagesse chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. \xC9valuation, radiographie et conseils pour la gu\xE9rison."
    },
    h1: "Service d'extraction des dents de sagesse \xE0 l'\xCEle-Perrot",
    intro: "Les dents de sagesse poussent souvent entre la fin de l'adolescence et le d\xE9but de la vingtaine. Quand elles manquent de place, elles peuvent causer de la douleur ou une infection. Chez AlloDent, \xE0 Pincourt, le dentiste v\xE9rifie leur position et vous dit si elles doivent \xEAtre retir\xE9es.",
    sections: [
      {
        h2: "Faut-il toujours enlever les dents de sagesse?",
        body: [
          "Non. Des dents de sagesse bien plac\xE9es, saines et faciles \xE0 nettoyer peuvent rester. Le dentiste les surveille pendant vos examens.",
          "L'extraction est souvent recommand\xE9e quand la dent reste coinc\xE9e sous la gencive ou dans l'os, pousse de travers, cause des infections r\xE9p\xE9t\xE9es ou ab\xEEme la dent voisine."
        ]
      },
      {
        h2: "Les signes \xE0 surveiller",
        body: [
          "Une douleur au fond de la bouche ou dans la m\xE2choire.",
          "Une gencive enfl\xE9e, rouge ou qui saigne derri\xE8re la derni\xE8re molaire.",
          "Un mauvais go\xFBt ou une mauvaise haleine qui revient.",
          "De la difficult\xE9 \xE0 ouvrir la bouche."
        ]
      },
      {
        h2: "L'\xE9valuation et l'extraction",
        body: [
          "Le dentiste examine la zone et prend une radiographie pour voir la position de la dent et des racines. Il vous explique si l'extraction peut se faire \xE0 la clinique ou si une r\xE9f\xE9rence \xE0 un chirurgien buccal est pr\xE9f\xE9rable.",
          "L'extraction se fait sous anesth\xE9sie locale. Si vous \xEAtes anxieux, demandez-nous de vous parler du [[service de s\xE9dation dentaire|/fr/service/sedation-dentistry/]]."
        ]
      },
      {
        h2: "Gu\xE9rir apr\xE8s l'extraction",
        body: [
          "Une enflure et un inconfort pendant quelques jours sont normaux. Une compresse froide sur la joue aide pendant les premi\xE8res heures.",
          "Mangez mou, ne fumez pas et n'utilisez pas de paille pendant les premiers jours. Suivez les consignes \xE9crites du dentiste. Pour plus de d\xE9tails, voyez notre [[service d'extraction de dent|/fr/service/extractions/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "\xC0 quel \xE2ge enlever les dents de sagesse?",
        a: "Il n'y a pas d'\xE2ge fixe. Le dentiste surveille leur d\xE9veloppement et recommande l'extraction seulement si elle est utile."
      },
      {
        q: "Peut-on enlever les quatre dents de sagesse en m\xEAme temps?",
        a: "Parfois, oui. Le dentiste vous conseille selon la position des dents et votre sant\xE9."
      },
      {
        q: "Combien de temps pour r\xE9cup\xE9rer?",
        a: "La plupart des gens reprennent leurs activit\xE9s en quelques jours. La gencive gu\xE9rit en une \xE0 deux semaines."
      },
      {
        q: "Est-ce que je serai endormi?",
        a: "L'extraction se fait sous anesth\xE9sie locale. Si vous \xEAtes anxieux, demandez-nous quelles options de s\xE9dation sont possibles pour vous."
      },
      {
        q: "Ma dent de sagesse me fait mal. Est-ce une urgence?",
        a: "Si la douleur est forte ou s'il y a une enflure, appelez-nous pour un rendez-vous le jour m\xEAme. Si l'enflure g\xEAne la respiration, allez \xE0 l'urgence de l'h\xF4pital."
      }
    ]
  },
  en: {
    meta: {
      title: "Wisdom Teeth Removal in Pincourt | AlloDent",
      description: "Wisdom teeth removal at AlloDent in Pincourt, on \xCEle-Perrot. Exam, X-ray and clear aftercare advice. Same-day appointments for painful wisdom teeth."
    },
    h1: "Wisdom teeth removal service in Pincourt",
    intro: "Wisdom teeth often come in between the late teens and early twenties. When there is not enough room, they can cause pain or infection. At AlloDent in Pincourt, the dentist checks their position and tells you if they should come out.",
    sections: [
      {
        h2: "Do wisdom teeth always need to come out?",
        body: [
          "No. Healthy wisdom teeth that are well placed and easy to clean can stay. The dentist keeps an eye on them during your checkups.",
          "Removal is often recommended when the tooth is stuck under the gum or in the bone, grows in sideways, causes repeated infections or damages the tooth next to it."
        ]
      },
      {
        h2: "Signs to watch for",
        body: [
          "Pain at the back of the mouth or in the jaw.",
          "Swollen, red or bleeding gum behind the last molar.",
          "A bad taste or bad breath that keeps coming back.",
          "Trouble opening your mouth."
        ]
      },
      {
        h2: "Exam and removal",
        body: [
          "The dentist examines the area and takes an X-ray to see the position of the tooth and its roots. They explain whether it can be removed at the clinic or whether a referral to an oral surgeon is better.",
          "Removal is done under local anesthesia. If you are nervous, ask us about our [[sedation dentistry service|/en/service/sedation-dentistry/]]."
        ]
      },
      {
        h2: "Healing after removal",
        body: [
          "Swelling and discomfort for a few days are normal. A cold compress on your cheek helps during the first hours.",
          "Eat soft foods, don't smoke and don't use a straw for the first few days. Follow the dentist's written instructions. For more details, see our [[tooth extraction service|/en/service/extractions/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "At what age should wisdom teeth be removed?",
        a: "There is no set age. The dentist monitors them and recommends removal only when it helps."
      },
      {
        q: "Can all four wisdom teeth come out at once?",
        a: "Sometimes, yes. The dentist advises you based on the position of the teeth and your health."
      },
      {
        q: "How long is recovery?",
        a: "Most people get back to their routine within a few days. The gum heals in one to two weeks."
      },
      {
        q: "Will I be asleep?",
        a: "Removal is done under local anesthesia. If you are nervous, ask us which sedation options may work for you."
      },
      {
        q: "My wisdom tooth hurts. Is it an emergency?",
        a: "If the pain is strong or there is swelling, call us for a same-day appointment. If swelling makes it hard to breathe, go to the hospital emergency room."
      }
    ]
  }
};

// ../../repo/pages/periodontist.json
var periodontist_default = {
  page: "periodontist",
  routes: {
    fr: "/fr/service/periodontist/",
    en: "/en/service/periodontist/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Traitement des gencives \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Service de traitement des gencives chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Gencives qui saignent ou qui reculent : \xE9valuation et traitement."
    },
    h1: "Service de traitement des gencives \xE0 l'\xCEle-Perrot",
    intro: "Des gencives qui saignent quand vous brossez ou qui semblent reculer peuvent \xEAtre un signe de maladie des gencives. Chez AlloDent, \xE0 Pincourt, nos dentistes g\xE9n\xE9ralistes \xE9valuent vos gencives et vous proposent un traitement pour contr\xF4ler la maladie et prot\xE9ger vos dents.",
    sections: [
      {
        h2: "Gingivite et parodontite",
        body: [
          "La gingivite est le premier stade : les gencives sont rouges, enfl\xE9es et saignent facilement. \xC0 ce stade, de bons soins \xE0 la maison et un nettoyage peuvent souvent la renverser.",
          "La parodontite est plus avanc\xE9e : l'inflammation atteint l'os qui tient les dents. Les gencives reculent, des poches se forment et les dents peuvent devenir mobiles. Elle se contr\xF4le, mais l'os perdu ne revient pas de lui-m\xEAme."
        ]
      },
      {
        h2: "Les signes d'une maladie des gencives",
        body: [
          "Des gencives qui saignent au brossage ou \xE0 la soie dentaire.",
          "Des gencives rouges, enfl\xE9es ou sensibles.",
          "Des gencives qui reculent et des dents qui paraissent plus longues.",
          "Une mauvaise haleine qui revient.",
          "Des dents qui bougent ou qui changent de position."
        ]
      },
      {
        h2: "Comment se passe le traitement",
        body: [
          "Le dentiste mesure la profondeur des espaces entre vos gencives et vos dents et prend des radiographies au besoin.",
          "Le traitement peut inclure un nettoyage en profondeur sous les gencives, aussi appel\xE9 d\xE9tartrage et surfa\xE7age radiculaire, souvent sous anesth\xE9sie locale. Des visites de suivi plus rapproch\xE9es aident ensuite \xE0 garder la maladie sous contr\xF4le.",
          "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Pour un cas avanc\xE9, le dentiste peut vous diriger vers un parodontiste."
        ]
      },
      {
        h2: "Ce qui aide \xE0 la maison",
        body: [
          "Brossez deux fois par jour et passez la soie dentaire chaque jour. Ne pas fumer aide beaucoup \xE0 la gu\xE9rison des gencives. Le diab\xE8te mal contr\xF4l\xE9 peut aussi aggraver la maladie des gencives.",
          "Un [[service de nettoyage dentaire|/fr/service/teeth-cleaning/]] r\xE9gulier aide \xE0 pr\xE9venir le retour du tartre."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Pourquoi mes gencives saignent-elles?",
        a: "Le plus souvent, \xE0 cause de la plaque et du tartre qui irritent les gencives. Le dentiste v\xE9rifie s'il s'agit d'une gingivite ou d'une maladie plus avanc\xE9e."
      },
      {
        q: "La maladie des gencives se gu\xE9rit-elle?",
        a: "La gingivite peut souvent \xEAtre renvers\xE9e. La parodontite se contr\xF4le avec un traitement et un suivi, mais l'os perdu ne revient pas de lui-m\xEAme."
      },
      {
        q: "Est-ce que le nettoyage en profondeur fait mal?",
        a: "Il se fait souvent sous anesth\xE9sie locale. Une sensibilit\xE9 l\xE9g\xE8re apr\xE8s est possible pendant quelques jours."
      },
      {
        q: "\xCAtes-vous parodontistes?",
        a: "Non. Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Pour un cas avanc\xE9, le dentiste peut vous diriger vers un parodontiste."
      },
      {
        q: "Mes gencives reculent. Que faire?",
        a: "Prenez rendez-vous pour un examen. Le dentiste trouve la cause, comme une maladie des gencives ou un brossage trop fort, et vous conseille."
      }
    ]
  },
  en: {
    meta: {
      title: "Gum Disease Treatment in Pincourt | AlloDent",
      description: "Gum disease treatment at AlloDent in Pincourt, on \xCEle-Perrot. Bleeding or receding gums: exam, deep cleaning and follow-up care by general dentists."
    },
    h1: "Gum disease treatment service in Pincourt",
    intro: "Gums that bleed when you brush or seem to pull back can be a sign of gum disease. At AlloDent in Pincourt, our general dentists assess your gums and suggest treatment to control the disease and protect your teeth.",
    sections: [
      {
        h2: "Gingivitis and periodontitis",
        body: [
          "Gingivitis is the first stage: gums are red, swollen and bleed easily. At this stage, good home care and a cleaning can often reverse it.",
          "Periodontitis is more advanced: the inflammation reaches the bone that holds the teeth. Gums pull back, pockets form and teeth can become loose. It can be controlled, but lost bone does not grow back on its own."
        ]
      },
      {
        h2: "Signs of gum disease",
        body: [
          "Gums that bleed when you brush or floss.",
          "Red, swollen or tender gums.",
          "Receding gums and teeth that look longer.",
          "Bad breath that keeps coming back.",
          "Teeth that move or shift."
        ]
      },
      {
        h2: "How treatment works",
        body: [
          "The dentist measures the space between your gums and teeth and takes X-rays when needed.",
          "Treatment may include a deep cleaning under the gums, also called scaling and root planing, often under local anesthesia. More frequent follow-up visits then help keep the disease under control.",
          "Care is provided by general dentists. For an advanced case, the dentist may refer you to a periodontist."
        ]
      },
      {
        h2: "What helps at home",
        body: [
          "Brush twice a day and floss every day. Not smoking helps your gums heal. Poorly controlled diabetes can also make gum disease worse.",
          "Regular visits for our [[teeth cleaning service|/en/service/teeth-cleaning/]] help stop tartar from coming back."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Why do my gums bleed?",
        a: "Most often because plaque and tartar irritate the gums. The dentist checks whether it is gingivitis or a more advanced disease."
      },
      {
        q: "Can gum disease be cured?",
        a: "Gingivitis can often be reversed. Periodontitis is controlled with treatment and follow-up, but lost bone does not grow back on its own."
      },
      {
        q: "Does a deep cleaning hurt?",
        a: "It is often done under local anesthesia. Mild sensitivity for a few days afterward is possible."
      },
      {
        q: "Are you periodontists?",
        a: "No. Care is provided by general dentists. For an advanced case, the dentist may refer you to a periodontist."
      },
      {
        q: "My gums are receding. What should I do?",
        a: "Book a checkup. The dentist finds the cause, such as gum disease or brushing too hard, and advises you."
      }
    ]
  },
  _pending: "URL keeps /periodontist/ for SEO. Titles say gum treatment. If the clinic confirms a certified periodontist works there, the page can name the specialty."
};

// ../../repo/pages/dentures.json
var dentures_default = {
  page: "dentures",
  routes: {
    fr: "/fr/service/dentures/",
    en: "/en/service/dentures/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de proth\xE8se dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Proth\xE8ses dentaires partielles et compl\xE8tes chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Remplacer des dents manquantes pour mieux manger et sourire."
    },
    h1: "Service de proth\xE8se dentaire \xE0 l'\xCEle-Perrot",
    intro: "Une proth\xE8se dentaire amovible remplace une ou plusieurs dents manquantes. Chez AlloDent, \xE0 Pincourt, nos dentistes vous aident \xE0 choisir entre une proth\xE8se partielle, une proth\xE8se compl\xE8te ou une autre option, selon votre bouche et vos besoins.",
    sections: [
      {
        h2: "Proth\xE8se partielle ou compl\xE8te",
        body: [
          "Proth\xE8se partielle : elle remplace quelques dents quand il vous reste des dents naturelles. Elle s'accroche aux dents voisines et aide \xE0 les emp\xEAcher de bouger.",
          "Proth\xE8se compl\xE8te : elle remplace toutes les dents du haut, du bas ou des deux.",
          "Proth\xE8se sur implants : elle se fixe sur des implants pour plus de stabilit\xE9. Voyez notre [[service d'implant dentaire|/fr/service/dental-implants/]]."
        ]
      },
      {
        h2: "Les \xE9tapes",
        body: [
          "Le dentiste examine votre bouche et vos gencives et pr\xE9pare les dents au besoin. Des empreintes sont prises pour fabriquer une proth\xE8se \xE0 votre mesure.",
          "Des essais permettent de v\xE9rifier la forme, la couleur et votre morsure avant la proth\xE8se finale. Le dentiste vous dit combien de rendez-vous sont pr\xE9vus."
        ]
      },
      {
        h2: "S'habituer \xE0 sa proth\xE8se",
        body: [
          "Les premi\xE8res semaines, il est normal de sentir la proth\xE8se, de saliver plus ou d'avoir de petits points sensibles. Commencez par des aliments mous coup\xE9s en petits morceaux.",
          "Lisez \xE0 voix haute pour vous habituer \xE0 parler. Si une zone fait mal, revenez nous voir : un petit ajustement change souvent tout."
        ]
      },
      {
        h2: "Entretenir sa proth\xE8se",
        body: [
          "Retirez et brossez votre proth\xE8se chaque jour avec une brosse faite pour les proth\xE8ses. Rincez-la apr\xE8s les repas.",
          "Retirez-la la nuit, sauf avis contraire du dentiste, et gardez-la dans l'eau ou une solution de trempage. Avec le temps, la bouche change. Faites v\xE9rifier l'ajustement lors de vos examens."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour s'habituer \xE0 une proth\xE8se?",
        a: "Souvent quelques semaines. Des ajustements peuvent rendre la proth\xE8se plus confortable pendant cette p\xE9riode."
      },
      {
        q: "Ma proth\xE8se me blesse. Que faire?",
        a: "Appelez la clinique. Un ajustement r\xE8gle souvent le probl\xE8me. Ne limez pas la proth\xE8se vous-m\xEAme."
      },
      {
        q: "Faut-il dormir avec sa proth\xE8se?",
        a: "En g\xE9n\xE9ral, non. Retirer la proth\xE8se la nuit laisse reposer les gencives. Suivez les conseils du dentiste."
      },
      {
        q: "Peut-on r\xE9parer une proth\xE8se cass\xE9e?",
        a: "Souvent, oui. Apportez la proth\xE8se et tous les morceaux \xE0 la clinique."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il les proth\xE8ses?",
        a: "Les proth\xE8ses amovibles font partie des services du r\xE9gime, selon ses r\xE8gles, et demandent une approbation avant le traitement."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentures in Pincourt | AlloDent Dental Clinic",
      description: "Partial and complete dentures at AlloDent in Pincourt, on \xCEle-Perrot. Replace missing teeth so you can eat, speak and smile with confidence."
    },
    h1: "Dentures service in Pincourt",
    intro: "A removable denture replaces one or more missing teeth. At AlloDent in Pincourt, our dentists help you choose between a partial denture, a complete denture or another option, based on your mouth and your needs.",
    sections: [
      {
        h2: "Partial or complete dentures",
        body: [
          "Partial denture: replaces a few teeth when you still have natural teeth. It clips onto nearby teeth and helps stop them from shifting.",
          "Complete denture: replaces all the upper teeth, lower teeth or both.",
          "Implant-supported denture: attaches to implants for more stability. See our [[dental implants service|/en/service/dental-implants/]]."
        ]
      },
      {
        h2: "The steps",
        body: [
          "The dentist examines your mouth and gums and prepares the teeth if needed. Impressions are taken so your denture can be made to fit.",
          "Try-ins let you check the shape, colour and bite before the final denture. The dentist tells you how many appointments to plan for."
        ]
      },
      {
        h2: "Getting used to your denture",
        body: [
          "In the first weeks, it is normal to notice the denture, have more saliva or get small sore spots. Start with soft foods cut into small pieces.",
          "Read out loud to get used to speaking. If a spot hurts, come back and see us: a small adjustment often makes a big difference."
        ]
      },
      {
        h2: "Caring for your denture",
        body: [
          "Take out and brush your denture every day with a denture brush. Rinse it after meals.",
          "Take it out at night unless the dentist says otherwise, and keep it in water or a soaking solution. Your mouth changes over time, so have the fit checked at your checkups."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "How long does it take to get used to dentures?",
        a: "Often a few weeks. Adjustments can make the denture more comfortable during that time."
      },
      {
        q: "My denture hurts. What should I do?",
        a: "Call the clinic. An adjustment often fixes it. Don't file the denture yourself."
      },
      {
        q: "Should I sleep with my dentures?",
        a: "Usually no. Taking dentures out at night lets your gums rest. Follow your dentist's advice."
      },
      {
        q: "Can a broken denture be repaired?",
        a: "Often, yes. Bring the denture and all the pieces to the clinic."
      },
      {
        q: "Does the Canadian Dental Care Plan cover dentures?",
        a: "Removable dentures are part of the plan's services, under its rules, and need approval before treatment."
      }
    ]
  }
};

// ../../repo/pages/dental-implants.json
var dental_implants_default = {
  page: "dental-implants",
  routes: {
    fr: "/fr/service/dental-implants/",
    en: "/en/service/dental-implants/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'implant dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Implant dentaire chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Remplacer une dent manquante par une racine artificielle et une couronne. \xC9valuation."
    },
    h1: "Service d'implant dentaire \xE0 l'\xCEle-Perrot",
    intro: "Un implant dentaire remplace la racine d'une dent manquante. Une couronne est ensuite fix\xE9e dessus pour remplacer la dent visible. Chez AlloDent, \xE0 Pincourt, le dentiste \xE9value d'abord si l'implant est une bonne option pour vous.",
    sections: [
      {
        h2: "Ce qu'est un implant dentaire",
        body: [
          "L'implant est une petite vis, souvent en titane, plac\xE9e dans l'os de la m\xE2choire. Avec le temps, l'os se soude autour de l'implant.",
          "On y fixe ensuite une couronne, un pont ou une proth\xE8se. L'implant ne touche pas aux dents voisines, contrairement \xE0 un pont classique."
        ]
      },
      {
        h2: "Qui peut recevoir un implant",
        body: [
          "Il faut assez d'os pour tenir l'implant et des gencives en sant\xE9. Le dentiste v\xE9rifie aussi votre sant\xE9 g\xE9n\xE9rale : le tabac et certaines maladies mal contr\xF4l\xE9es, comme le diab\xE8te, peuvent nuire \xE0 la gu\xE9rison.",
          "S'il manque de l'os, d'autres \xE9tapes ou une autre option peuvent \xEAtre propos\xE9es."
        ]
      },
      {
        h2: "Les \xE9tapes du traitement",
        body: [
          "\xC9valuation : examen, radiographies et explication des options, des \xE9tapes et des co\xFBts.",
          "Pose de l'implant : sous anesth\xE9sie locale.",
          "Gu\xE9rison : l'os se soude \xE0 l'implant, ce qui prend habituellement quelques mois.",
          "Couronne : une fois l'implant stable, la couronne est fix\xE9e. Voyez notre [[service de couronne dentaire|/fr/service/dental-crowns/]].",
          "Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Selon votre cas, certaines \xE9tapes peuvent \xEAtre faites par un sp\xE9cialiste."
        ]
      },
      {
        h2: "Implant, pont ou proth\xE8se?",
        body: [
          "Chaque option a ses avantages. Le dentiste compare avec vous l'implant, le pont et la [[proth\xE8se dentaire|/fr/service/dentures/]] selon votre bouche, votre budget et vos priorit\xE9s.",
          "Brossez et passez la soie autour de l'implant comme une dent naturelle. Les examens r\xE9guliers permettent de v\xE9rifier la gencive autour."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce que la pose d'un implant fait mal?",
        a: "Elle se fait sous anesth\xE9sie locale. Un inconfort et une enflure pendant quelques jours apr\xE8s sont possibles."
      },
      {
        q: "Combien de temps prend le traitement?",
        a: "Plusieurs mois en tout, surtout \xE0 cause du temps de gu\xE9rison de l'os. Le dentiste vous donne un calendrier pour votre cas."
      },
      {
        q: "Combien co\xFBte un implant dentaire?",
        a: "Le co\xFBt d\xE9pend de votre cas, du nombre d'implants et des \xE9tapes n\xE9cessaires. Le dentiste vous remet une estimation apr\xE8s l'\xE9valuation."
      },
      {
        q: "Un implant dure-t-il toute la vie?",
        a: "Un implant bien entretenu peut durer tr\xE8s longtemps, mais aucun traitement ne dure garanti \xE0 vie. Le soin \xE0 la maison et les examens comptent beaucoup."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il les implants?",
        a: "Les implants ne font habituellement pas partie des services couverts par le r\xE9gime. V\xE9rifiez votre couverture aupr\xE8s du r\xE9gime."
      }
    ]
  },
  en: {
    meta: {
      title: "Dental Implants in Pincourt | AlloDent Dental Clinic",
      description: "Dental implants at AlloDent in Pincourt, on \xCEle-Perrot. Replace a missing tooth with an artificial root and a crown. Start with an assessment."
    },
    h1: "Dental implants service in Pincourt",
    intro: "A dental implant replaces the root of a missing tooth. A crown is then attached to it to replace the visible tooth. At AlloDent in Pincourt, the dentist first checks whether an implant is a good option for you.",
    sections: [
      {
        h2: "What a dental implant is",
        body: [
          "The implant is a small screw, often made of titanium, placed in the jawbone. Over time, the bone fuses around it.",
          "A crown, bridge or denture is then attached to it. An implant does not touch nearby teeth, unlike a traditional bridge."
        ]
      },
      {
        h2: "Who can get an implant",
        body: [
          "You need enough bone to hold the implant and healthy gums. The dentist also checks your general health: smoking and some poorly controlled conditions, such as diabetes, can slow healing.",
          "If there is not enough bone, other steps or another option may be suggested."
        ]
      },
      {
        h2: "Treatment steps",
        body: [
          "Assessment: exam, X-rays and an explanation of options, steps and costs.",
          "Implant placement: under local anesthesia.",
          "Healing: the bone fuses to the implant, which usually takes a few months.",
          "Crown: once the implant is stable, the crown is attached. See our [[dental crown service|/en/service/dental-crowns/]].",
          "Care is provided by general dentists. Depending on your case, some steps may be done by a specialist."
        ]
      },
      {
        h2: "Implant, bridge or denture?",
        body: [
          "Each option has its pros. The dentist compares the implant, bridge and [[dentures|/en/service/dentures/]] with you based on your mouth, budget and priorities.",
          "Brush and floss around the implant like a natural tooth. Regular checkups let us check the gum around it."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does getting an implant hurt?",
        a: "It is done under local anesthesia. Some discomfort and swelling for a few days afterward are possible."
      },
      {
        q: "How long does treatment take?",
        a: "Several months in total, mostly because of bone healing time. The dentist gives you a timeline for your case."
      },
      {
        q: "How much does a dental implant cost?",
        a: "The cost depends on your case, the number of implants and the steps needed. The dentist gives you an estimate after the assessment."
      },
      {
        q: "Does an implant last a lifetime?",
        a: "A well cared for implant can last a very long time, but no treatment is guaranteed for life. Home care and checkups matter a lot."
      },
      {
        q: "Does the Canadian Dental Care Plan cover implants?",
        a: "Implants are usually not among the services covered by the plan. Check your coverage with the plan."
      }
    ]
  }
};

// ../../repo/pages/teeth-whitening.json
var teeth_whitening_default = {
  page: "teeth-whitening",
  routes: {
    fr: "/fr/service/teeth-whitening/",
    en: "/en/service/teeth-whitening/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de blanchiment des dents \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Blanchiment des dents chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Examen d'abord, puis un blanchiment adapt\xE9 \xE0 vos dents et \xE0 votre sensibilit\xE9."
    },
    h1: "Service de blanchiment des dents \xE0 l'\xCEle-Perrot",
    intro: "Le caf\xE9, le th\xE9, le vin, le tabac et le temps foncent la couleur des dents. Chez AlloDent, \xE0 Pincourt, le dentiste v\xE9rifie d'abord la sant\xE9 de vos dents et de vos gencives, puis vous propose un blanchiment adapt\xE9.",
    sections: [
      {
        h2: "Pourquoi passer par un dentiste",
        body: [
          "Une dent fonc\xE9e peut avoir une cause qui demande un traitement, comme une carie ou un nerf ab\xEEm\xE9. L'examen permet de le savoir avant de blanchir.",
          "Le dentiste choisit un produit et une concentration adapt\xE9s \xE0 vos dents, et prot\xE8ge vos gencives pendant le traitement."
        ]
      },
      {
        h2: "Ce que le blanchiment peut faire",
        body: [
          "Le blanchiment \xE9claircit l'\xE9mail naturel. Le r\xE9sultat varie d'une personne \xE0 l'autre selon la couleur de d\xE9part et le type de taches.",
          "Il ne change pas la couleur des plombages, des couronnes ou des facettes. Si vous en avez sur les dents d'en avant, parlez-en au dentiste avant de commencer."
        ]
      },
      {
        h2: "La sensibilit\xE9",
        body: [
          "Une sensibilit\xE9 temporaire au froid est fr\xE9quente pendant et juste apr\xE8s le blanchiment. Elle dispara\xEEt habituellement en quelques jours.",
          "Si vos dents sont d\xE9j\xE0 sensibles, dites-le. Le dentiste peut ajuster le traitement."
        ]
      },
      {
        h2: "Garder le r\xE9sultat",
        body: [
          "Limitez le caf\xE9, le th\xE9, le vin rouge et le tabac, ou rincez-vous la bouche apr\xE8s. Un [[service de nettoyage dentaire|/fr/service/teeth-cleaning/]] r\xE9gulier aide aussi \xE0 enlever les taches de surface.",
          "Pour changer la forme ou corriger de petits d\xE9fauts, voyez notre [[service de dentisterie esth\xE9tique|/fr/service/cosmetic-dentistry/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Le blanchiment ab\xEEme-t-il les dents?",
        a: "Fait sous la supervision d'un dentiste, avec le bon produit, le blanchiment est consid\xE9r\xE9 s\xE9curitaire pour l'\xE9mail. Une sensibilit\xE9 temporaire est possible."
      },
      {
        q: "Combien de temps dure le r\xE9sultat?",
        a: "Le r\xE9sultat varie selon vos habitudes. Le caf\xE9, le th\xE9, le vin et le tabac le font p\xE2lir plus vite."
      },
      {
        q: "Peut-on blanchir les couronnes et les plombages?",
        a: "Non. Le blanchiment n'agit que sur l'\xE9mail naturel. Le dentiste vous explique les options si vous avez des restaurations visibles."
      },
      {
        q: "Le blanchiment est-il pour tout le monde?",
        a: "Non. Il peut \xEAtre d\xE9conseill\xE9 pendant la grossesse, en cas de caries non trait\xE9es ou de gencives malades. L'examen le confirme."
      },
      {
        q: "Le R\xE9gime canadien de soins dentaires couvre-t-il le blanchiment?",
        a: "Non. Le blanchiment est un soin esth\xE9tique qui n'est habituellement pas couvert par le r\xE9gime."
      }
    ]
  },
  en: {
    meta: {
      title: "Teeth Whitening in Pincourt | AlloDent Dental Clinic",
      description: "Teeth whitening at AlloDent in Pincourt, on \xCEle-Perrot. A checkup first, then whitening suited to your teeth and your sensitivity."
    },
    h1: "Teeth whitening service in Pincourt",
    intro: "Coffee, tea, wine, tobacco and time darken teeth. At AlloDent in Pincourt, the dentist first checks the health of your teeth and gums, then suggests whitening that suits you.",
    sections: [
      {
        h2: "Why see a dentist for whitening",
        body: [
          "A dark tooth can have a cause that needs treatment, such as a cavity or a damaged nerve. A checkup tells you before you whiten.",
          "The dentist chooses a product and strength suited to your teeth and protects your gums during treatment."
        ]
      },
      {
        h2: "What whitening can do",
        body: [
          "Whitening lightens natural enamel. Results vary from person to person depending on your starting shade and the type of stains.",
          "It does not change the colour of fillings, crowns or veneers. If you have any on your front teeth, talk to the dentist before you start."
        ]
      },
      {
        h2: "Sensitivity",
        body: [
          "Temporary sensitivity to cold is common during and right after whitening. It usually goes away in a few days.",
          "If your teeth are already sensitive, tell us. The dentist can adjust the treatment."
        ]
      },
      {
        h2: "Keeping your results",
        body: [
          "Limit coffee, tea, red wine and tobacco, or rinse your mouth after. Regular visits for our [[teeth cleaning service|/en/service/teeth-cleaning/]] also help remove surface stains.",
          "To change shape or fix small flaws, see our [[cosmetic dentistry service|/en/service/cosmetic-dentistry/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Does whitening damage teeth?",
        a: "Done under a dentist's supervision with the right product, whitening is considered safe for enamel. Temporary sensitivity is possible."
      },
      {
        q: "How long do results last?",
        a: "It depends on your habits. Coffee, tea, wine and tobacco make results fade faster."
      },
      {
        q: "Can crowns and fillings be whitened?",
        a: "No. Whitening only works on natural enamel. The dentist explains your options if you have visible restorations."
      },
      {
        q: "Is whitening right for everyone?",
        a: "No. It may not be advised during pregnancy, with untreated cavities or with gum disease. Your checkup confirms it."
      },
      {
        q: "Does the Canadian Dental Care Plan cover whitening?",
        a: "No. Whitening is cosmetic and is usually not covered by the plan."
      }
    ]
  }
};

// ../../repo/pages/cosmetic-dentistry.json
var cosmetic_dentistry_default = {
  page: "cosmetic-dentistry",
  routes: {
    fr: "/fr/service/cosmetic-dentistry/",
    en: "/en/service/cosmetic-dentistry/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de dentisterie esth\xE9tique \xE0 l'\xCEle-Perrot | AlloDent",
      description: "Dentisterie esth\xE9tique chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Couleur, forme et petits d\xE9fauts des dents : options expliqu\xE9es apr\xE8s un examen."
    },
    h1: "Service de dentisterie esth\xE9tique \xE0 l'\xCEle-Perrot",
    intro: "La dentisterie esth\xE9tique am\xE9liore l'apparence de votre sourire : la couleur, la forme, la longueur ou les petits d\xE9fauts des dents. Chez AlloDent, \xE0 Pincourt, tout commence par un examen et une discussion sur ce que vous aimeriez changer.",
    sections: [
      {
        h2: "Ce qu'on peut am\xE9liorer",
        body: [
          "Une couleur terne ou des taches, avec le [[service de blanchiment des dents|/fr/service/teeth-whitening/]].",
          "Une dent \xE9br\xE9ch\xE9e, un petit espace ou une forme irr\xE9guli\xE8re, avec une r\xE9paration en r\xE9sine de la couleur des dents.",
          "Une dent tr\xE8s ab\xEEm\xE9e ou d\xE9color\xE9e, avec une [[couronne dentaire|/fr/service/dental-crowns/]].",
          "Des dents mal align\xE9es, avec le [[service d'orthodontie|/fr/service/invisalign-orthodontics/]].",
          "Une dent manquante, avec un [[implant dentaire|/fr/service/dental-implants/]]."
        ]
      },
      {
        h2: "Comment se passe la consultation",
        body: [
          "Dites-nous ce qui vous d\xE9range dans votre sourire. Le dentiste examine vos dents et vos gencives, car la sant\xE9 passe avant l'esth\xE9tique.",
          "Il vous pr\xE9sente ensuite les options possibles, leurs \xE9tapes, leur dur\xE9e et leurs co\xFBts, pour que vous puissiez choisir en connaissance de cause."
        ]
      },
      {
        h2: "Des attentes r\xE9alistes",
        body: [
          "Chaque bouche est diff\xE9rente. Le dentiste vous dit honn\xEAtement ce qui est possible dans votre cas et ce qui ne l'est pas.",
          "Certains traitements sont r\xE9versibles et d'autres non. Posez toutes vos questions avant de commencer."
        ]
      },
      {
        h2: "Sant\xE9 d'abord",
        body: [
          "Les caries et les gencives malades doivent \xEAtre trait\xE9es avant un soin esth\xE9tique. Un sourire en sant\xE9 tient plus longtemps."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Par o\xF9 commencer pour am\xE9liorer mon sourire?",
        a: "Par un examen. Le dentiste v\xE9rifie la sant\xE9 de vos dents et vous pr\xE9sente les options selon ce que vous voulez changer."
      },
      {
        q: "Une dent \xE9br\xE9ch\xE9e peut-elle \xEAtre r\xE9par\xE9e?",
        a: "Souvent, oui, avec une r\xE9sine de la couleur des dents ou une couronne, selon la taille de la cassure."
      },
      {
        q: "Les soins esth\xE9tiques sont-ils permanents?",
        a: "Certains le sont et d'autres non. Le dentiste vous explique la dur\xE9e et l'entretien de chaque option."
      },
      {
        q: "Les soins esth\xE9tiques sont-ils couverts par les assurances?",
        a: "Les soins purement esth\xE9tiques ne sont habituellement pas couverts. V\xE9rifiez aupr\xE8s de votre assureur."
      }
    ]
  },
  en: {
    meta: {
      title: "Cosmetic Dentistry in Pincourt | AlloDent Dental Clinic",
      description: "Cosmetic dentistry at AlloDent in Pincourt, on \xCEle-Perrot. Colour, shape and small flaws: your options explained after a checkup."
    },
    h1: "Cosmetic dentistry service in Pincourt",
    intro: "Cosmetic dentistry improves the look of your smile: the colour, shape, length or small flaws of your teeth. At AlloDent in Pincourt, it starts with a checkup and a talk about what you would like to change.",
    sections: [
      {
        h2: "What can be improved",
        body: [
          "Dull colour or stains, with our [[teeth whitening service|/en/service/teeth-whitening/]].",
          "A chipped tooth, a small gap or an uneven shape, with a tooth-coloured resin repair.",
          "A badly damaged or discoloured tooth, with a [[dental crown|/en/service/dental-crowns/]].",
          "Crooked teeth, with our [[orthodontics service|/en/service/invisalign-orthodontics/]].",
          "A missing tooth, with a [[dental implant|/en/service/dental-implants/]]."
        ]
      },
      {
        h2: "How the consultation works",
        body: [
          "Tell us what bothers you about your smile. The dentist examines your teeth and gums, because health comes before looks.",
          "They then explain the possible options, their steps, timing and cost, so you can choose with all the facts."
        ]
      },
      {
        h2: "Realistic expectations",
        body: [
          "Every mouth is different. The dentist tells you honestly what is possible in your case and what is not.",
          "Some treatments can be reversed and others cannot. Ask all your questions before you start."
        ]
      },
      {
        h2: "Health first",
        body: [
          "Cavities and gum disease need to be treated before cosmetic work. A healthy smile lasts longer."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Where do I start if I want to improve my smile?",
        a: "With a checkup. The dentist checks the health of your teeth and explains your options based on what you want to change."
      },
      {
        q: "Can a chipped tooth be fixed?",
        a: "Often, yes, with tooth-coloured resin or a crown, depending on the size of the chip."
      },
      {
        q: "Is cosmetic dental work permanent?",
        a: "Some is and some is not. The dentist explains how long each option lasts and how to care for it."
      },
      {
        q: "Is cosmetic dentistry covered by insurance?",
        a: "Purely cosmetic care is usually not covered. Check with your insurer."
      }
    ]
  },
  _pending: "Veneers are not mentioned. Add them only if the clinic confirms it offers veneers."
};

// ../../repo/pages/invisalign-orthodontics.json
var invisalign_orthodontics_default = {
  page: "invisalign-orthodontics",
  routes: {
    fr: "/fr/service/invisalign-orthodontics/",
    en: "/en/service/invisalign-orthodontics/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service d'orthodontie \xE0 l'\xCEle-Perrot | AlloDent Pincourt",
      description: "Orthodontie chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Redresser les dents et corriger la morsure. \xC9valuation et options expliqu\xE9es par le dentiste."
    },
    h1: "Service d'orthodontie \xE0 l'\xCEle-Perrot",
    intro: "L'orthodontie redresse les dents et corrige la fa\xE7on dont elles se rencontrent. Chez AlloDent, \xE0 Pincourt, le dentiste \xE9value votre sourire et votre morsure, puis vous explique les options possibles.",
    sections: [
      {
        h2: "Pourquoi redresser ses dents",
        body: [
          "Des dents chevauch\xE9es sont plus difficiles \xE0 nettoyer, ce qui augmente le risque de caries et de maladie des gencives.",
          "Une mauvaise morsure peut user certaines dents plus vite ou causer de l'inconfort \xE0 la m\xE2choire. Et pour plusieurs personnes, c'est aussi une question de confiance en son sourire."
        ]
      },
      {
        h2: "Les options",
        body: [
          "Selon votre cas, le traitement peut se faire avec des appareils fixes ou avec des aligneurs transparents amovibles. Chaque option a ses avantages, ses limites et ses r\xE8gles d'entretien.",
          "Le dentiste vous dit quelles options conviennent \xE0 votre cas apr\xE8s l'\xE9valuation. Les soins sont offerts par des dentistes g\xE9n\xE9ralistes. Pour un cas complexe, il peut vous diriger vers un orthodontiste."
        ]
      },
      {
        h2: "L'\xE9valuation",
        body: [
          "Le dentiste examine vos dents, vos gencives et votre morsure et prend les radiographies et empreintes n\xE9cessaires. Il vous explique la dur\xE9e pr\xE9vue, les \xE9tapes et les co\xFBts.",
          "Les caries et les probl\xE8mes de gencives doivent \xEAtre trait\xE9s avant de commencer."
        ]
      },
      {
        h2: "Apr\xE8s le traitement",
        body: [
          "Les dents ont tendance \xE0 vouloir revenir \xE0 leur ancienne position. Un appareil de r\xE9tention, port\xE9 selon les consignes du dentiste, aide \xE0 garder le r\xE9sultat.",
          "Pour d'autres am\xE9liorations, voyez notre [[service de dentisterie esth\xE9tique|/fr/service/cosmetic-dentistry/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle est la diff\xE9rence entre un dentiste et un orthodontiste?",
        a: "L'orthodontiste est un dentiste sp\xE9cialiste qui a fait une formation de plus en orthodontie. AlloDent est une clinique de dentistes g\xE9n\xE9ralistes."
      },
      {
        q: "Est-il trop tard pour redresser ses dents \xE0 l'\xE2ge adulte?",
        a: "Non. Les adultes peuvent aussi \xEAtre trait\xE9s si leurs dents et leurs gencives sont en sant\xE9."
      },
      {
        q: "Combien de temps dure un traitement d'orthodontie?",
        a: "Cela d\xE9pend de votre cas. Le dentiste vous donne une dur\xE9e pr\xE9vue apr\xE8s l'\xE9valuation."
      },
      {
        q: "Les aligneurs transparents conviennent-ils \xE0 tout le monde?",
        a: "Non. Ils conviennent \xE0 plusieurs cas, mais pas \xE0 tous. Le dentiste vous le dit apr\xE8s l'\xE9valuation."
      },
      {
        q: "L'orthodontie est-elle couverte?",
        a: "La couverture d\xE9pend de votre assurance et du but du traitement. Les traitements esth\xE9tiques ne sont habituellement pas couverts."
      }
    ]
  },
  en: {
    meta: {
      title: "Orthodontics in Pincourt | AlloDent Dental Clinic",
      description: "Orthodontics at AlloDent in Pincourt, on \xCEle-Perrot. Straighten teeth and correct your bite. Assessment and options explained by the dentist."
    },
    h1: "Orthodontics service in Pincourt",
    intro: "Orthodontics straightens teeth and corrects how they meet. At AlloDent in Pincourt, the dentist assesses your smile and bite, then explains your options.",
    sections: [
      {
        h2: "Why straighten your teeth",
        body: [
          "Crowded teeth are harder to clean, which raises the risk of cavities and gum disease.",
          "A poor bite can wear some teeth faster or cause jaw discomfort. For many people, it is also about feeling good about their smile."
        ]
      },
      {
        h2: "The options",
        body: [
          "Depending on your case, treatment may use fixed braces or removable clear aligners. Each option has its pros, limits and care rules.",
          "The dentist tells you which options fit your case after the assessment. Care is provided by general dentists. For a complex case, the dentist may refer you to an orthodontist."
        ]
      },
      {
        h2: "The assessment",
        body: [
          "The dentist examines your teeth, gums and bite and takes the needed X-rays and impressions. They explain the expected length, steps and cost.",
          "Cavities and gum problems need to be treated before you start."
        ]
      },
      {
        h2: "After treatment",
        body: [
          "Teeth tend to drift back to their old position. A retainer, worn as the dentist directs, helps keep the result.",
          "For other improvements, see our [[cosmetic dentistry service|/en/service/cosmetic-dentistry/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "What is the difference between a dentist and an orthodontist?",
        a: "An orthodontist is a dental specialist with extra training in orthodontics. AlloDent is a clinic of general dentists."
      },
      {
        q: "Is it too late to straighten my teeth as an adult?",
        a: "No. Adults can be treated too if their teeth and gums are healthy."
      },
      {
        q: "How long does orthodontic treatment take?",
        a: "It depends on your case. The dentist gives you an expected length after the assessment."
      },
      {
        q: "Are clear aligners right for everyone?",
        a: "No. They work for many cases, but not all. The dentist tells you after the assessment."
      },
      {
        q: "Is orthodontics covered?",
        a: "Coverage depends on your insurance and the purpose of the treatment. Cosmetic treatment is usually not covered."
      }
    ]
  },
  _pending: "'Invisalign' is not named. Add it only if the clinic confirms it is a certified Invisalign provider. Confirm which options (braces, aligners) the clinic offers."
};

// ../../repo/pages/sedation-dentistry.json
var sedation_dentistry_default = {
  page: "sedation-dentistry",
  routes: {
    fr: "/fr/service/sedation-dentistry/",
    en: "/en/service/sedation-dentistry/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  legalNote: "site.json#legalNote",
  fr: {
    meta: {
      title: "Service de s\xE9dation dentaire \xE0 l'\xCEle-Perrot | AlloDent",
      description: "S\xE9dation dentaire chez AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot. Pour les patients anxieux : rester calme pendant les soins. \xC9valuation par le dentiste."
    },
    h1: "Service de s\xE9dation dentaire \xE0 l'\xCEle-Perrot",
    intro: "Vous avez peur du dentiste? Vous n'\xEAtes pas seul. Chez AlloDent, \xE0 Pincourt, la s\xE9dation dentaire aide les patients anxieux \xE0 rester calmes pendant les soins. Le dentiste vous explique l'option offerte et si elle vous convient.",
    sections: [
      {
        h2: "Pour qui",
        body: [
          "Les patients qui ont peur du dentiste ou qui ont v\xE9cu une mauvaise exp\xE9rience.",
          "Les patients qui ont un r\xE9flexe naus\xE9eux fort.",
          "Les traitements plus longs, comme certaines extractions de dents de sagesse."
        ]
      },
      {
        h2: "Comment se passe l'\xE9valuation",
        body: [
          "Le dentiste passe en revue votre sant\xE9 g\xE9n\xE9rale, vos m\xE9dicaments et vos allergies. Certaines conditions demandent des pr\xE9cautions ou rendent la s\xE9dation d\xE9conseill\xE9e.",
          "Il vous explique comment se d\xE9roule la s\xE9dation, ce que vous allez ressentir et les consignes \xE0 suivre avant et apr\xE8s."
        ]
      },
      {
        h2: "Le jour du traitement",
        body: [
          "Suivez les consignes re\xE7ues pour les repas et les m\xE9dicaments. Selon le type de s\xE9dation, vous pourriez devoir \xEAtre accompagn\xE9 et ne pas conduire apr\xE8s votre rendez-vous. Le dentiste vous le confirme \xE0 l'avance."
        ]
      },
      {
        h2: "D'autres fa\xE7ons de vous aider",
        body: [
          "Dites-nous ce qui vous fait peur. Expliquer chaque \xE9tape, convenir d'un signal pour faire une pause et prendre le temps qu'il faut aident d\xE9j\xE0 beaucoup.",
          "La s\xE9dation peut accompagner un [[service d'extraction des dents de sagesse|/fr/service/wisdom-teeth-removal/]] ou d'autres soins. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]]."
        ]
      },
      {
        h2: "Co\xFBt et R\xE9gime canadien de soins dentaires",
        body: [
          "AlloDent participe au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]]. Si vous y \xEAtes inscrit, apportez votre carte de membre. La couverture d\xE9pend du service et de votre revenu familial, et certains services demandent une approbation avant le traitement.",
          "Le co\xFBt d\xE9pend de votre cas. Le dentiste vous explique le plan de traitement et ses co\xFBts avant de commencer."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Quel type de s\xE9dation offrez-vous?",
        a: "Appelez la clinique au 514 453-9810. Le dentiste vous explique l'option offerte et v\xE9rifie si elle vous convient."
      },
      {
        q: "Est-ce que je vais dormir?",
        a: "La s\xE9dation vise \xE0 vous d\xE9tendre. Le dentiste vous explique ce que vous allez ressentir avec l'option offerte."
      },
      {
        q: "Puis-je conduire apr\xE8s une s\xE9dation?",
        a: "Selon le type de s\xE9dation, vous pourriez devoir \xEAtre raccompagn\xE9. Le dentiste vous le confirme avant le rendez-vous."
      },
      {
        q: "La s\xE9dation est-elle s\xE9curitaire?",
        a: "Le dentiste \xE9value votre sant\xE9 avant de proposer une s\xE9dation et suit les r\xE8gles qui l'encadrent. Posez-lui toutes vos questions."
      },
      {
        q: "J'ai peur du dentiste, mais je ne veux pas de s\xE9dation. Que faire?",
        a: "Dites-le-nous en prenant rendez-vous. Nous prenons le temps d'expliquer chaque \xE9tape et vous pouvez demander une pause \xE0 tout moment."
      }
    ]
  },
  en: {
    meta: {
      title: "Sedation Dentistry in Pincourt | AlloDent Dental Clinic",
      description: "Sedation dentistry at AlloDent in Pincourt, on \xCEle-Perrot. For nervous patients: stay calm during treatment. Assessment by the dentist first."
    },
    h1: "Sedation dentistry service in Pincourt",
    intro: "Scared of the dentist? You are not alone. At AlloDent in Pincourt, sedation dentistry helps nervous patients stay calm during treatment. The dentist explains the option we offer and whether it fits you.",
    sections: [
      {
        h2: "Who it is for",
        body: [
          "Patients who are afraid of the dentist or had a bad experience.",
          "Patients with a strong gag reflex.",
          "Longer treatments, such as some wisdom teeth removals."
        ]
      },
      {
        h2: "How the assessment works",
        body: [
          "The dentist reviews your general health, medications and allergies. Some conditions need extra care or make sedation a poor choice.",
          "They explain how the sedation works, what you will feel and the instructions to follow before and after."
        ]
      },
      {
        h2: "On the day of treatment",
        body: [
          "Follow the instructions you received about meals and medications. Depending on the type of sedation, you may need someone with you and may not be able to drive after your appointment. The dentist confirms this ahead of time."
        ]
      },
      {
        h2: "Other ways we can help",
        body: [
          "Tell us what scares you. Explaining each step, agreeing on a signal to pause and taking the time you need already help a lot.",
          "Sedation can go with our [[wisdom teeth removal service|/en/service/wisdom-teeth-removal/]] or other care. See all our [[dental services in Pincourt|/en/services/]]."
        ]
      },
      {
        h2: "Cost and the Canadian Dental Care Plan",
        body: [
          "AlloDent takes part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]]. If you are enrolled, bring your member card. Coverage depends on the service and your family income, and some services need approval before treatment.",
          "The cost depends on your case. The dentist explains the treatment plan and its cost before starting."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "What type of sedation do you offer?",
        a: "Call the clinic at 514 453-9810. The dentist explains the option we offer and checks whether it fits you."
      },
      {
        q: "Will I be asleep?",
        a: "Sedation aims to relax you. The dentist explains what you will feel with the option we offer."
      },
      {
        q: "Can I drive after sedation?",
        a: "Depending on the type of sedation, you may need someone to drive you home. The dentist confirms this before your appointment."
      },
      {
        q: "Is sedation safe?",
        a: "The dentist assesses your health before suggesting sedation and follows the rules that govern it. Ask all your questions."
      },
      {
        q: "I'm scared of the dentist but don't want sedation. What can I do?",
        a: "Tell us when you book. We take the time to explain each step, and you can ask for a break at any time."
      }
    ]
  },
  _pending: "Sedation type is unknown. Once the clinic confirms (nitrous oxide, oral or IV), update the FAQ 'What type of sedation do you offer?' and the 'On the day' section."
};

// ../../repo/pages/service-areas.json
var service_areas_default = {
  page: "service-areas",
  routes: {
    fr: "/fr/service-areas/",
    en: "/en/service-areas/"
  },
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste pour l'\xCEle-Perrot et l'Ouest-de-l'\xCEle | AlloDent",
      description: "AlloDent, \xE0 Pincourt, re\xE7oit les patients de l'\xCEle-Perrot, de Vaudreuil-Soulanges et de l'Ouest-de-l'\xCEle. Acc\xE8s par l'autoroute 20 et le train exo."
    },
    h1: "Secteurs desservis par AlloDent",
    intro: "AlloDent est \xE0 Pincourt, au centre de l'\xCEle-Perrot. Gr\xE2ce \xE0 l'autoroute 20 et \xE0 la ligne de train exo Vaudreuil-Hudson, la clinique est facile d'acc\xE8s depuis l'\xEEle, la r\xE9gion de Vaudreuil-Soulanges et l'Ouest-de-l'\xCEle.",
    sections: [
      {
        h2: "Sur l'\xCEle-Perrot",
        body: [
          "L'\xEEle compte quatre villes : Pincourt, L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot et Terrasse-Vaudreuil. Deux gares exo y sont situ\xE9es : \xCEle-Perrot et Pincourt-Terrasse-Vaudreuil."
        ]
      },
      {
        h2: "Depuis l'ouest : Vaudreuil-Soulanges",
        body: [
          "Le pont Taschereau, sur l'autoroute 20, relie Vaudreuil-Dorion \xE0 Pincourt. C'est l'acc\xE8s pour les r\xE9sidents de Vaudreuil-Dorion, de Saint-Lazare et de Hudson."
        ]
      },
      {
        h2: "Depuis l'est : l'Ouest-de-l'\xCEle",
        body: [
          "Le pont Galipeault, sur l'autoroute 20, relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. C'est l'acc\xE8s pour les r\xE9sidents de l'Ouest-de-l'\xCEle."
        ]
      },
      {
        h2: "Choisissez votre ville",
        body: [
          "[[Pincourt|/fr/service-area/pincourt-qc/]]",
          "[[L'\xCEle-Perrot|/fr/service-area/l-ile-perrot-qc/]]",
          "[[Vaudreuil-Dorion|/fr/service-area/vaudreuil-dorion-qc/]]",
          "[[Ouest-de-l'\xCEle|/fr/service-area/west-island-montreal/]]",
          "[[Kirkland|/fr/service-area/kirkland-qc/]]",
          "[[Pointe-Claire|/fr/service-area/pointe-claire-qc/]]",
          "[[Beaconsfield|/fr/service-area/beaconsfield-qc/]]",
          "[[Baie-D'Urf\xE9|/fr/service-area/baie-durfe-qc/]]",
          "[[Dorval|/fr/service-area/dorval-qc/]]",
          "[[Dollard-des-Ormeaux|/fr/service-area/dollard-des-ormeaux-qc/]]",
          "[[Pierrefonds|/fr/service-area/pierrefonds-qc/]]",
          "[[Saint-Lazare|/fr/service-area/saint-lazare-qc/]]",
          "[[Hudson|/fr/service-area/hudson-qc/]]"
        ]
      }
    ],
    faq: [
      {
        q: "Faut-il habiter \xE0 Pincourt pour \xEAtre patient chez AlloDent?",
        a: "Non. Nous accueillons les patients de toutes les villes."
      },
      {
        q: "Comment se rendre \xE0 la clinique depuis Montr\xE9al?",
        a: "Prenez l'autoroute 20 vers l'ouest, traversez le pont Galipeault vers l'\xCEle-Perrot et continuez jusqu'\xE0 Pincourt."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist for \xCEle-Perrot and the West Island | AlloDent",
      description: "AlloDent in Pincourt sees patients from \xCEle-Perrot, Vaudreuil-Soulanges and the West Island. Easy access by Highway 20 and the exo train."
    },
    h1: "Areas served by AlloDent",
    intro: "AlloDent is in Pincourt, in the middle of \xCEle Perrot. Thanks to Highway 20 and the exo Vaudreuil-Hudson train line, the clinic is easy to reach from the island, the Vaudreuil-Soulanges area and the West Island.",
    sections: [
      {
        h2: "On \xCEle Perrot",
        body: [
          "The island has four towns: Pincourt, L'\xCEle-Perrot, Notre-Dame-de-l'\xCEle-Perrot and Terrasse-Vaudreuil. Two exo stations are on the island: \xCEle-Perrot and Pincourt-Terrasse-Vaudreuil."
        ]
      },
      {
        h2: "From the west: Vaudreuil-Soulanges",
        body: [
          "The Taschereau Bridge, on Highway 20, links Vaudreuil-Dorion to Pincourt. It is the way in for residents of Vaudreuil-Dorion, Saint-Lazare and Hudson."
        ]
      },
      {
        h2: "From the east: the West Island",
        body: [
          "The Galipeault Bridge, on Highway 20, links Sainte-Anne-de-Bellevue to \xCEle Perrot. It is the way in for West Island residents."
        ]
      },
      {
        h2: "Choose your town",
        body: [
          "[[Pincourt|/en/service-area/pincourt-qc/]]",
          "[[L'\xCEle-Perrot|/en/service-area/l-ile-perrot-qc/]]",
          "[[Vaudreuil-Dorion|/en/service-area/vaudreuil-dorion-qc/]]",
          "[[West Island|/en/service-area/west-island-montreal/]]",
          "[[Kirkland|/en/service-area/kirkland-qc/]]",
          "[[Pointe-Claire|/en/service-area/pointe-claire-qc/]]",
          "[[Beaconsfield|/en/service-area/beaconsfield-qc/]]",
          "[[Baie-D'Urf\xE9|/en/service-area/baie-durfe-qc/]]",
          "[[Dorval|/en/service-area/dorval-qc/]]",
          "[[Dollard-des-Ormeaux|/en/service-area/dollard-des-ormeaux-qc/]]",
          "[[Pierrefonds|/en/service-area/pierrefonds-qc/]]",
          "[[Saint-Lazare|/en/service-area/saint-lazare-qc/]]",
          "[[Hudson|/en/service-area/hudson-qc/]]"
        ]
      }
    ],
    faq: [
      {
        q: "Do I need to live in Pincourt to be an AlloDent patient?",
        a: "No. We welcome patients from every town."
      },
      {
        q: "How do I get to the clinic from Montreal?",
        a: "Take Highway 20 west, cross the Galipeault Bridge onto \xCEle Perrot and continue to Pincourt."
      }
    ]
  }
};

// ../../repo/pages/area-pincourt-qc.json
var area_pincourt_qc_default = {
  page: "pincourt-qc",
  routes: {
    fr: "/fr/service-area/pincourt-qc/",
    en: "/en/service-area/pincourt-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Clinique dentaire \xE0 Pincourt | AlloDent",
      description: "Clinique dentaire de quartier \xE0 Pincourt, sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Clinique dentaire \xE0 Pincourt",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "AlloDent est situ\xE9 \xE0 Pincourt m\xEAme, au 116, boulevard Cardinal-L\xE9ger. Pour les r\xE9sidents de Pincourt, c'est la clinique dentaire de quartier, avec du stationnement sur place.",
          "La gare exo Pincourt-Terrasse-Vaudreuil, sur la ligne Vaudreuil-Hudson, est aussi sur l'\xEEle, au nord de l'autoroute 20.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les familles de Pincourt, avoir le dentiste \xE0 quelques minutes de la maison simplifie les rendez-vous des enfants et les visites d'urgence.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "O\xF9 est la clinique dentaire AlloDent \xE0 Pincourt?",
        a: "Au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt. Le stationnement est sur place."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Pincourt Dental Clinic | AlloDent",
      description: "Neighbourhood dental clinic in Pincourt, on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "Dental clinic in Pincourt",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "AlloDent is right in Pincourt, at 116 Cardinal-L\xE9ger Blvd. For Pincourt residents, it is the neighbourhood dental clinic, with on-site parking.",
          "Pincourt-Terrasse-Vaudreuil exo station, on the Vaudreuil-Hudson line, is also on the island, north of Highway 20.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Pincourt families, having the dentist a few minutes from home makes kids' appointments and emergency visits easier.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Where is AlloDent dental clinic in Pincourt?",
        a: "At 116 Cardinal-L\xE9ger Blvd in Pincourt. Parking is on site."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-l-ile-perrot-qc.json
var area_l_ile_perrot_qc_default = {
  page: "l-ile-perrot-qc",
  routes: {
    fr: "/fr/service-area/l-ile-perrot-qc/",
    en: "/en/service-area/l-ile-perrot-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste L'\xCEle-Perrot | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de L'\xCEle-Perrot, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de L'\xCEle-Perrot",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de L'\xCEle-Perrot par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "L'\xCEle-Perrot et Pincourt partagent la m\xEAme \xEEle. Depuis L'\xCEle-Perrot, la clinique est \xE0 quelques minutes en voiture par l'autoroute 20 ou les rues locales.",
          "La gare exo \xCEle-Perrot est sur la ligne Vaudreuil-Hudson, et des autobus exo La Presqu'\xCEle relient la gare au reste de l'\xEEle.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pas besoin de traverser un pont pour voir le dentiste : vous restez sur l'\xEEle, m\xEAme en cas d'urgence.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Y a-t-il un dentiste pr\xE8s de L'\xCEle-Perrot qui accepte les nouveaux patients?",
        a: "Oui. AlloDent, \xE0 Pincourt, sur la m\xEAme \xEEle, accepte les nouveaux patients de tous les \xE2ges."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist L'\xCEle-Perrot | AlloDent Dental Clinic",
      description: "Dental clinic for L'\xCEle-Perrot residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for L'\xCEle-Perrot residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for L'\xCEle-Perrot residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "L'\xCEle-Perrot and Pincourt share the same island. From L'\xCEle-Perrot, the clinic is a few minutes away by car on Highway 20 or local streets.",
          "\xCEle-Perrot exo station is on the Vaudreuil-Hudson line, and exo La Presqu'\xCEle buses link the station to the rest of the island.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "No bridge to cross to see the dentist: you stay on the island, even for an emergency.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Is there a dentist on \xCEle Perrot accepting new patients?",
        a: "Yes. AlloDent in Pincourt, on the same island, accepts new patients of all ages."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-vaudreuil-dorion-qc.json
var area_vaudreuil_dorion_qc_default = {
  page: "vaudreuil-dorion-qc",
  routes: {
    fr: "/fr/service-area/vaudreuil-dorion-qc/",
    en: "/en/service-area/vaudreuil-dorion-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Vaudreuil-Dorion | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Vaudreuil-Dorion, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Vaudreuil-Dorion",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Vaudreuil-Dorion par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis Vaudreuil-Dorion, prenez l'autoroute 20 vers l'est et traversez le pont Taschereau, qui m\xE8ne directement \xE0 Pincourt.",
          "La ligne exo Vaudreuil-Hudson relie aussi Vaudreuil-Dorion \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les r\xE9sidents de Vaudreuil-Dorion, Pincourt est juste de l'autre c\xF4t\xE9 du pont Taschereau.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Comment aller chez AlloDent depuis Vaudreuil-Dorion?",
        a: "Prenez l'autoroute 20 vers l'est et traversez le pont Taschereau jusqu'\xE0 Pincourt."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Vaudreuil-Dorion | AlloDent Dental Clinic",
      description: "Dental clinic for Vaudreuil-Dorion residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Vaudreuil-Dorion residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Vaudreuil-Dorion residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From Vaudreuil-Dorion, take Highway 20 east and cross the Taschereau Bridge, which leads straight into Pincourt.",
          "The exo Vaudreuil-Hudson line also links Vaudreuil-Dorion to Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Vaudreuil-Dorion residents, Pincourt is just across the Taschereau Bridge.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "How do I get to AlloDent from Vaudreuil-Dorion?",
        a: "Take Highway 20 east and cross the Taschereau Bridge into Pincourt."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-west-island-montreal.json
var area_west_island_montreal_default = {
  page: "west-island-montreal",
  routes: {
    fr: "/fr/service-area/west-island-montreal/",
    en: "/en/service-area/west-island-montreal/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste pour l'Ouest-de-l'\xCEle | AlloDent Pincourt",
      description: "Clinique dentaire pour les r\xE9sidents de l'Ouest-de-l'\xCEle, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de l'Ouest-de-l'\xCEle",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de l'Ouest-de-l'\xCEle par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "La ligne de train exo Vaudreuil-Hudson relie plusieurs gares de l'Ouest-de-l'\xCEle \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour ceux qui travaillent dans l'Ouest-de-l'\xCEle, les heures du soir, jusqu'\xE0 20 h le mardi et le mercredi, permettent un rendez-vous apr\xE8s le travail.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Y a-t-il un dentiste ouvert le soir pour les gens de l'Ouest-de-l'\xCEle?",
        a: "AlloDent, \xE0 Pincourt, est ouvert jusqu'\xE0 20 h le mardi et le mercredi, juste apr\xE8s le pont Galipeault."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist for the West Island | AlloDent Pincourt",
      description: "Dental clinic for West Island residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for West Island residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for West Island residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "The exo Vaudreuil-Hudson train line links several West Island stations to Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For people who work in the West Island, evening hours until 8 p.m. on Tuesday and Wednesday make an after-work appointment possible.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Is there a dentist open in the evening for West Island residents?",
        a: "AlloDent in Pincourt is open until 8 p.m. on Tuesday and Wednesday, just past the Galipeault Bridge."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-kirkland-qc.json
var area_kirkland_qc_default = {
  page: "kirkland-qc",
  routes: {
    fr: "/fr/service-area/kirkland-qc/",
    en: "/en/service-area/kirkland-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Kirkland | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Kirkland, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Kirkland",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Kirkland par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les r\xE9sidents de Kirkland, la clinique est une option de l'autre c\xF4t\xE9 du pont Galipeault, avec des rendez-vous le soir deux jours par semaine.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Acceptez-vous les patients de Kirkland?",
        a: "Oui. AlloDent accepte les nouveaux patients de tous les \xE2ges, peu importe la ville o\xF9 ils habitent."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Kirkland | AlloDent Dental Clinic",
      description: "Dental clinic for Kirkland residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Kirkland residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Kirkland residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Kirkland residents, the clinic is an option just across the Galipeault Bridge, with evening appointments two days a week.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you accept patients from Kirkland?",
        a: "Yes. AlloDent accepts new patients of all ages, wherever they live."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-pointe-claire-qc.json
var area_pointe_claire_qc_default = {
  page: "pointe-claire-qc",
  routes: {
    fr: "/fr/service-area/pointe-claire-qc/",
    en: "/en/service-area/pointe-claire-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Pointe-Claire | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Pointe-Claire, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Pointe-Claire",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Pointe-Claire par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "La ligne exo Vaudreuil-Hudson relie les gares de Pointe-Claire \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Les r\xE9sidents de Pointe-Claire peuvent venir en voiture par l'autoroute 20 ou en train sur la m\xEAme ligne.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Peut-on venir chez AlloDent en train depuis Pointe-Claire?",
        a: "Oui. La ligne exo Vaudreuil-Hudson relie Pointe-Claire \xE0 la gare Pincourt-Terrasse-Vaudreuil."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Pointe-Claire | AlloDent Dental Clinic",
      description: "Dental clinic for Pointe-Claire residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Pointe-Claire residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Pointe-Claire residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "The exo Vaudreuil-Hudson line links Pointe-Claire's stations to Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "Pointe-Claire residents can come by car on Highway 20 or by train on the same line.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Can I get to AlloDent by train from Pointe-Claire?",
        a: "Yes. The exo Vaudreuil-Hudson line links Pointe-Claire to Pincourt-Terrasse-Vaudreuil station."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-beaconsfield-qc.json
var area_beaconsfield_qc_default = {
  page: "beaconsfield-qc",
  routes: {
    fr: "/fr/service-area/beaconsfield-qc/",
    en: "/en/service-area/beaconsfield-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Beaconsfield | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Beaconsfield, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Beaconsfield",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Beaconsfield par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "La ligne exo Vaudreuil-Hudson relie les gares de Beaconsfield \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Depuis Beaconsfield, la clinique est de l'autre c\xF4t\xE9 du lac Saint-Louis, par l'autoroute 20 et le pont Galipeault.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Parlez-vous anglais?",
        a: "Oui. Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Beaconsfield | AlloDent Dental Clinic",
      description: "Dental clinic for Beaconsfield residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Beaconsfield residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Beaconsfield residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "The exo Vaudreuil-Hudson line links Beaconsfield's stations to Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "From Beaconsfield, the clinic is across Lake Saint-Louis, by Highway 20 and the Galipeault Bridge.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you speak English?",
        a: "Yes. Our team speaks French, English, Spanish and Romanian."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-baie-durfe-qc.json
var area_baie_durfe_qc_default = {
  page: "baie-durfe-qc",
  routes: {
    fr: "/fr/service-area/baie-durfe-qc/",
    en: "/en/service-area/baie-durfe-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Baie-D'Urf\xE9 | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Baie-D'Urf\xE9, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Baie-D'Urf\xE9",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Baie-D'Urf\xE9 par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "La gare exo Baie-d'Urf\xE9 est sur la m\xEAme ligne Vaudreuil-Hudson que la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Baie-D'Urf\xE9 est l'une des villes de l'Ouest-de-l'\xCEle les plus proches du pont Galipeault et de l'\xCEle-Perrot.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Offrez-vous des urgences dentaires le jour m\xEAme?",
        a: "Oui, pendant nos heures d'ouverture. Appelez le 514 453-9810 t\xF4t dans la journ\xE9e."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Baie-D'Urf\xE9 | AlloDent Dental Clinic",
      description: "Dental clinic for Baie-D'Urf\xE9 residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Baie-D'Urf\xE9 residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Baie-D'Urf\xE9 residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "Baie-d'Urf\xE9 exo station is on the same Vaudreuil-Hudson line as Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "Baie-D'Urf\xE9 is one of the West Island towns closest to the Galipeault Bridge and \xCEle Perrot.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you offer same-day dental emergencies?",
        a: "Yes, during our opening hours. Call 514 453-9810 early in the day."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-dorval-qc.json
var area_dorval_qc_default = {
  page: "dorval-qc",
  routes: {
    fr: "/fr/service-area/dorval-qc/",
    en: "/en/service-area/dorval-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Dorval | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Dorval, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Dorval",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Dorval par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "La gare exo Dorval est sur la ligne Vaudreuil-Hudson, qui s'arr\xEAte aussi \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Depuis Dorval, l'autoroute 20 m\xE8ne directement vers l'ouest jusqu'\xE0 l'\xCEle-Perrot et Pincourt.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Acceptez-vous le R\xE9gime canadien de soins dentaires?",
        a: "Oui. AlloDent participe au R\xE9gime canadien de soins dentaires. Apportez votre carte de membre."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Dorval | AlloDent Dental Clinic",
      description: "Dental clinic for Dorval residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Dorval residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Dorval residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "Dorval exo station is on the Vaudreuil-Hudson line, which also stops at Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "From Dorval, Highway 20 leads straight west to \xCEle Perrot and Pincourt.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you accept the Canadian Dental Care Plan?",
        a: "Yes. AlloDent takes part in the Canadian Dental Care Plan. Bring your member card."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-dollard-des-ormeaux-qc.json
var area_dollard_des_ormeaux_qc_default = {
  page: "dollard-des-ormeaux-qc",
  routes: {
    fr: "/fr/service-area/dollard-des-ormeaux-qc/",
    en: "/en/service-area/dollard-des-ormeaux-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Dollard-des-Ormeaux | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Dollard-des-Ormeaux, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Dollard-des-Ormeaux",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Dollard-des-Ormeaux par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les familles de Dollard-des-Ormeaux, la clinique offre des soins pour tous les \xE2ges, un coin de jeu pour les enfants et des heures le soir.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Soignez-vous les enfants?",
        a: "Oui. Nos dentistes soignent toute la famille, et un coin de jeu attend les enfants."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Dollard-des-Ormeaux | AlloDent Dental Clinic",
      description: "Dental clinic for Dollard-des-Ormeaux residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Dollard-des-Ormeaux residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Dollard-des-Ormeaux residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Dollard-des-Ormeaux families, the clinic offers care for all ages, a kids' play area and evening hours.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Do you treat children?",
        a: "Yes. Our dentists care for the whole family, and there is a play area for kids."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-pierrefonds-qc.json
var area_pierrefonds_qc_default = {
  page: "pierrefonds-qc",
  routes: {
    fr: "/fr/service-area/pierrefonds-qc/",
    en: "/en/service-area/pierrefonds-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Pierrefonds | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Pierrefonds, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Pierrefonds",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Pierrefonds par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis l'Ouest-de-l'\xCEle, prenez l'autoroute 20 vers l'ouest et traversez le pont Galipeault, qui relie Sainte-Anne-de-Bellevue \xE0 l'\xCEle-Perrot. Continuez sur l'autoroute 20 jusqu'\xE0 Pincourt.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les r\xE9sidents de Pierrefonds, la clinique est une option dans l'ouest, avec une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Quelles langues parle votre \xE9quipe?",
        a: "Fran\xE7ais, anglais, espagnol et roumain."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Pierrefonds | AlloDent Dental Clinic",
      description: "Dental clinic for Pierrefonds residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Pierrefonds residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Pierrefonds residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From the West Island, take Highway 20 west and cross the Galipeault Bridge, which links Sainte-Anne-de-Bellevue to \xCEle Perrot. Stay on Highway 20 to Pincourt.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Pierrefonds residents, the clinic is an option to the west, with a team that speaks French, English, Spanish and Romanian.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "What languages does your team speak?",
        a: "French, English, Spanish and Romanian."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-saint-lazare-qc.json
var area_saint_lazare_qc_default = {
  page: "saint-lazare-qc",
  routes: {
    fr: "/fr/service-area/saint-lazare-qc/",
    en: "/en/service-area/saint-lazare-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Saint-Lazare | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Saint-Lazare, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Saint-Lazare",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Saint-Lazare par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis Saint-Lazare, rendez-vous \xE0 Vaudreuil-Dorion, puis prenez l'autoroute 20 vers l'est et traversez le pont Taschereau jusqu'\xE0 Pincourt.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les r\xE9sidents de Saint-Lazare, Pincourt est la porte d'entr\xE9e de l'\xCEle-Perrot, sans avoir \xE0 aller jusqu'\xE0 Montr\xE9al.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Comment aller chez AlloDent depuis Saint-Lazare?",
        a: "Rendez-vous \xE0 Vaudreuil-Dorion, puis prenez l'autoroute 20 vers l'est et le pont Taschereau jusqu'\xE0 Pincourt."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Saint-Lazare | AlloDent Dental Clinic",
      description: "Dental clinic for Saint-Lazare residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Saint-Lazare residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Saint-Lazare residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From Saint-Lazare, head to Vaudreuil-Dorion, then take Highway 20 east and cross the Taschereau Bridge into Pincourt.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Saint-Lazare residents, Pincourt is the gateway to \xCEle Perrot, without driving into Montreal.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "How do I get to AlloDent from Saint-Lazare?",
        a: "Head to Vaudreuil-Dorion, then take Highway 20 east and the Taschereau Bridge into Pincourt."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/area-hudson-qc.json
var area_hudson_qc_default = {
  page: "hudson-qc",
  routes: {
    fr: "/fr/service-area/hudson-qc/",
    en: "/en/service-area/hudson-qc/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  fr: {
    meta: {
      title: "Dentiste Hudson | Clinique dentaire AlloDent",
      description: "Clinique dentaire pour les r\xE9sidents de Hudson, \xE0 Pincourt sur l'\xCEle-Perrot. Urgences le jour m\xEAme, ouvert le soir, nouveaux patients bienvenus."
    },
    h1: "Un dentiste pour les r\xE9sidents de Hudson",
    intro: "AlloDent est une clinique dentaire situ\xE9e au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, sur l'\xCEle-Perrot. La clinique n'est pas dans votre ville, mais elle est facile d'acc\xE8s pour les r\xE9sidents de Hudson par l'autoroute 20. Nos dentistes g\xE9n\xE9ralistes accueillent les nouveaux patients de tous les \xE2ges.",
    sections: [
      {
        h2: "Comment venir \xE0 la clinique",
        body: [
          "Depuis Hudson, rendez-vous \xE0 Vaudreuil-Dorion, puis prenez l'autoroute 20 vers l'est et traversez le pont Taschereau jusqu'\xE0 Pincourt.",
          "La ligne exo Vaudreuil-Hudson relie aussi la gare Hudson \xE0 la gare Pincourt-Terrasse-Vaudreuil.",
          "Le stationnement est sur place."
        ]
      },
      {
        h2: "Pourquoi choisir AlloDent",
        body: [
          "Pour les r\xE9sidents de Hudson, la clinique est sur le chemin de Montr\xE9al, avec des heures le soir le mardi et le mercredi.",
          "Rendez-vous d'urgence le jour m\xEAme pendant nos heures d'ouverture.",
          "Ouvert jusqu'\xE0 20 h le mardi et le mercredi.",
          "Participation au [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "Une \xE9quipe qui parle fran\xE7ais, anglais, espagnol et roumain."
        ]
      },
      {
        h2: "Nos services",
        body: [
          "Examens, nettoyages, urgences, obturations, traitements de canal, couronnes, extractions, proth\xE8ses, implants, blanchiment et plus. Voyez tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]], ou commencez par notre [[service d'urgence dentaire|/fr/service/emergency/]] si vous avez mal maintenant."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi."
        ]
      }
    ],
    faq: [
      {
        q: "Peut-on venir en train depuis Hudson?",
        a: "Oui. La ligne exo Vaudreuil-Hudson relie la gare Hudson \xE0 la gare Pincourt-Terrasse-Vaudreuil."
      },
      {
        q: "Quelles sont vos heures d'ouverture?",
        a: "Lundi de 9 h \xE0 15 h, mardi et mercredi de 8 h \xE0 20 h, jeudi de 8 h \xE0 17 h et vendredi de 8 h \xE0 16 h 30. Ferm\xE9 la fin de semaine."
      },
      {
        q: "Acceptez-vous les nouveaux patients?",
        a: "Oui. Les nouveaux patients re\xE7oivent une brosse \xE0 dents \xE9lectrique gratuite lors de leur premi\xE8re visite."
      }
    ]
  },
  en: {
    meta: {
      title: "Dentist Hudson | AlloDent Dental Clinic",
      description: "Dental clinic for Hudson residents, in Pincourt on \xCEle-Perrot. Same-day emergencies, evening hours, new patients welcome."
    },
    h1: "A dentist for Hudson residents",
    intro: "AlloDent is a dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot. The clinic is not in your town, but it is easy to reach for Hudson residents by Highway 20. Our general dentists welcome new patients of all ages.",
    sections: [
      {
        h2: "Getting to the clinic",
        body: [
          "From Hudson, head to Vaudreuil-Dorion, then take Highway 20 east and cross the Taschereau Bridge into Pincourt.",
          "The exo Vaudreuil-Hudson line also links Hudson station to Pincourt-Terrasse-Vaudreuil station.",
          "Parking is on site."
        ]
      },
      {
        h2: "Why choose AlloDent",
        body: [
          "For Hudson residents, the clinic is on the way to Montreal, with evening hours on Tuesday and Wednesday.",
          "Same-day emergency appointments during opening hours.",
          "Open until 8 p.m. on Tuesday and Wednesday.",
          "We take part in the [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]].",
          "A team that speaks French, English, Spanish and Romanian."
        ]
      },
      {
        h2: "Our services",
        body: [
          "Checkups, cleanings, emergencies, fillings, root canals, crowns, extractions, dentures, implants, whitening and more. See all our [[dental services in Pincourt|/en/services/]], or start with our [[emergency dental service|/en/service/emergency/]] if you are in pain now."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday."
        ]
      }
    ],
    faq: [
      {
        q: "Can I come by train from Hudson?",
        a: "Yes. The exo Vaudreuil-Hudson line links Hudson station to Pincourt-Terrasse-Vaudreuil station."
      },
      {
        q: "What are your opening hours?",
        a: "Monday 9 a.m. to 3 p.m., Tuesday and Wednesday 8 a.m. to 8 p.m., Thursday 8 a.m. to 5 p.m. and Friday 8 a.m. to 4:30 p.m. Closed on weekends."
      },
      {
        q: "Are you accepting new patients?",
        a: "Yes. New patients get a free electric toothbrush at their first visit."
      }
    ]
  }
};

// ../../repo/pages/canadian-dental-care-plan.json
var canadian_dental_care_plan_default = {
  page: "canadian-dental-care-plan",
  routes: {
    fr: "/fr/canadian-dental-care-plan/",
    en: "/en/canadian-dental-care-plan/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  _sources: [
    "https://www.canada.ca/en/employment-social-development/news/2026/04/canadian-dental-care-plan-renewal-season-opens-april-15.html",
    "https://www.canada.ca/en/services/benefits/dental/dental-care-plan/renew.html",
    "https://www.rcdso.org/cdcp-patients"
  ],
  _reviewNote: "Facts checked Dec 10 2026. Plan rules change: recheck canada.ca/dental before launch and every spring.",
  fr: {
    meta: {
      title: "Dentiste R\xE9gime canadien de soins dentaires | AlloDent",
      description: "AlloDent, \xE0 Pincourt sur l'\xCEle-Perrot, participe au R\xE9gime canadien de soins dentaires (RCSD). Admissibilit\xE9, quote-part et quoi apporter."
    },
    h1: "Dentiste du R\xE9gime canadien de soins dentaires \xE0 Pincourt",
    intro: "AlloDent participe au R\xE9gime canadien de soins dentaires (RCSD). Si vous y \xEAtes inscrit, vous pouvez recevoir vos soins \xE0 notre clinique de Pincourt, sur l'\xCEle-Perrot. Voici comment fonctionne le r\xE9gime et quoi apporter \xE0 votre rendez-vous.",
    sections: [
      {
        h2: "Qu'est-ce que le R\xE9gime canadien de soins dentaires?",
        body: [
          "C'est un r\xE9gime f\xE9d\xE9ral qui aide \xE0 payer les soins dentaires des r\xE9sidents canadiens qui n'ont pas d'assurance dentaire. Il est g\xE9r\xE9 par Sant\xE9 Canada et administr\xE9 par la Sun Life.",
          "La clinique ne d\xE9cide pas qui est admissible ni quels services sont couverts. Ces d\xE9cisions rel\xE8vent du gouvernement f\xE9d\xE9ral et de la Sun Life."
        ]
      },
      {
        h2: "Qui est admissible",
        body: [
          "Pour \xEAtre admissible, il faut remplir toutes ces conditions :",
          "Ne pas avoir acc\xE8s \xE0 une assurance dentaire, que ce soit par un employeur, une pension ou un r\xE9gime priv\xE9.",
          "Avoir un revenu familial net ajust\xE9 inf\xE9rieur \xE0 90 000 $.",
          "\xCAtre r\xE9sident du Canada aux fins de l'imp\xF4t et avoir produit sa d\xE9claration de revenus de l'ann\xE9e pr\xE9c\xE9dente, ainsi que celle de son conjoint, s'il y a lieu.",
          "Les enfants et les adultes peuvent \xEAtre inscrits."
        ]
      },
      {
        h2: "La quote-part selon votre revenu",
        body: [
          "Revenu familial net ajust\xE9 de moins de 70 000 $ : aucune quote-part.",
          "De 70 000 $ \xE0 79 999 $ : quote-part de 40 %.",
          "De 80 000 $ \xE0 89 999 $ : quote-part de 60 %.",
          "Des frais suppl\xE9mentaires peuvent aussi s'appliquer si le prix d'un soin d\xE9passe le tarif \xE9tabli par le r\xE9gime, ou pour un soin qui n'est pas couvert. Nous vous en parlons avant le traitement."
        ]
      },
      {
        h2: "Les services couverts",
        body: [
          "Le r\xE9gime couvre plusieurs types de soins, comme les examens, les radiographies, les nettoyages, les obturations, les traitements de canal, les traitements des gencives, les extractions et les proth\xE8ses amovibles.",
          "Certains services demandent une approbation de la Sun Life avant le traitement. Les soins esth\xE9tiques, comme le blanchiment, ne sont pas couverts."
        ]
      },
      {
        h2: "Quoi apporter \xE0 votre rendez-vous",
        body: [
          "Votre carte de membre du r\xE9gime. Vous pouvez aussi la t\xE9l\xE9charger dans votre compte Sun Life en ligne.",
          "La liste de vos m\xE9dicaments.",
          "Si vous n'\xEAtes pas s\xFBr de votre couverture, appelez-nous avant le rendez-vous."
        ]
      },
      {
        h2: "S'inscrire et renouveler",
        body: [
          "L'inscription se fait aupr\xE8s du gouvernement du Canada, sur Canada.ca/dentaire. Une fois l'admissibilit\xE9 confirm\xE9e, la Sun Life vous envoie une trousse de bienvenue avec votre carte de membre et la date de d\xE9but de votre couverture.",
          "La couverture doit \xEAtre renouvel\xE9e chaque ann\xE9e. V\xE9rifiez les dates de renouvellement sur le site du gouvernement du Canada."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi.",
          "Voyez aussi tous nos [[services dentaires \xE0 l'\xCEle-Perrot|/fr/services/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'AlloDent accepte le R\xE9gime canadien de soins dentaires?",
        a: "Oui. AlloDent participe au R\xE9gime canadien de soins dentaires. Apportez votre carte de membre \xE0 votre rendez-vous."
      },
      {
        q: "Qui est admissible au R\xE9gime canadien de soins dentaires?",
        a: "Les r\xE9sidents canadiens aux fins de l'imp\xF4t, sans acc\xE8s \xE0 une assurance dentaire, avec un revenu familial net ajust\xE9 inf\xE9rieur \xE0 90 000 $, qui ont produit leur d\xE9claration de revenus."
      },
      {
        q: "Vais-je payer quelque chose?",
        a: "Cela d\xE9pend de votre revenu familial et du soin. Sous 70 000 $, il n'y a pas de quote-part, mais des frais peuvent s'appliquer si un soin d\xE9passe le tarif du r\xE9gime ou n'est pas couvert."
      },
      {
        q: "Est-ce que la clinique peut confirmer mon admissibilit\xE9?",
        a: "Non. L'admissibilit\xE9 est confirm\xE9e par le gouvernement f\xE9d\xE9ral. Votre carte de membre de la Sun Life indique votre couverture."
      },
      {
        q: "J'ai perdu ma carte de membre. Que faire?",
        a: "Vous pouvez t\xE9l\xE9charger une carte imprimable dans votre compte Sun Life en ligne."
      },
      {
        q: "Le r\xE9gime couvre-t-il les implants ou le blanchiment?",
        a: "Le blanchiment n'est pas couvert. Les implants ne font habituellement pas partie des services couverts. V\xE9rifiez aupr\xE8s du r\xE9gime."
      },
      {
        q: "Faut-il renouveler sa couverture?",
        a: "Oui, chaque ann\xE9e. Les dates de renouvellement sont publi\xE9es sur Canada.ca/dentaire."
      }
    ]
  },
  en: {
    meta: {
      title: "Canadian Dental Care Plan Dentist in Pincourt | AlloDent",
      description: "AlloDent in Pincourt, on \xCEle-Perrot, takes part in the Canadian Dental Care Plan (CDCP). Eligibility, co-payments and what to bring."
    },
    h1: "Canadian Dental Care Plan dentist in Pincourt",
    intro: "AlloDent takes part in the Canadian Dental Care Plan (CDCP). If you are enrolled, you can get your care at our clinic in Pincourt, on \xCEle-Perrot. Here is how the plan works and what to bring to your appointment.",
    sections: [
      {
        h2: "What is the Canadian Dental Care Plan?",
        body: [
          "It is a federal plan that helps pay for dental care for Canadian residents who do not have dental insurance. It is managed by Health Canada and administered by Sun Life.",
          "The clinic does not decide who is eligible or which services are covered. Those decisions belong to the federal government and Sun Life."
        ]
      },
      {
        h2: "Who is eligible",
        body: [
          "To qualify, you must meet all of these conditions:",
          "No access to dental insurance, whether through an employer, a pension or a private plan.",
          "An adjusted family net income under $90,000.",
          "Be a Canadian resident for tax purposes and have filed your tax return for the previous year, and your spouse's or partner's if you have one.",
          "Both children and adults can be enrolled."
        ]
      },
      {
        h2: "Co-payments by income",
        body: [
          "Adjusted family net income under $70,000: no co-payment.",
          "$70,000 to $79,999: 40% co-payment.",
          "$80,000 to $89,999: 60% co-payment.",
          "Extra charges can also apply when a treatment costs more than the plan's set fee, or for a service that is not covered. We talk to you about it before treatment."
        ]
      },
      {
        h2: "Covered services",
        body: [
          "The plan covers many types of care, such as exams, X-rays, cleanings, fillings, root canals, gum treatment, extractions and removable dentures.",
          "Some services need approval from Sun Life before treatment. Cosmetic care, such as whitening, is not covered."
        ]
      },
      {
        h2: "What to bring to your appointment",
        body: [
          "Your plan member card. You can also download it from your Sun Life online account.",
          "A list of your medications.",
          "If you are not sure about your coverage, call us before your appointment."
        ]
      },
      {
        h2: "Applying and renewing",
        body: [
          "You apply through the Government of Canada at Canada.ca/dental. Once your eligibility is confirmed, Sun Life sends you a welcome package with your member card and your coverage start date.",
          "Coverage must be renewed every year. Check the renewal dates on the Government of Canada website."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday.",
          "See all our [[dental services in Pincourt|/en/services/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Does AlloDent accept the Canadian Dental Care Plan?",
        a: "Yes. AlloDent takes part in the Canadian Dental Care Plan. Bring your member card to your appointment."
      },
      {
        q: "Who qualifies for the Canadian Dental Care Plan?",
        a: "Canadian residents for tax purposes with no access to dental insurance and an adjusted family net income under $90,000, who have filed their tax return."
      },
      {
        q: "Will I have to pay anything?",
        a: "It depends on your family income and the treatment. Under $70,000 there is no co-payment, but charges can apply when a treatment costs more than the plan's fee or is not covered."
      },
      {
        q: "Can the clinic confirm my eligibility?",
        a: "No. Eligibility is confirmed by the federal government. Your Sun Life member card shows your coverage."
      },
      {
        q: "I lost my member card. What should I do?",
        a: "You can download a printable card from your Sun Life online account."
      },
      {
        q: "Does the plan cover implants or whitening?",
        a: "Whitening is not covered. Implants are usually not among covered services. Check with the plan."
      },
      {
        q: "Do I need to renew my coverage?",
        a: "Yes, every year. Renewal dates are posted at Canada.ca/dental."
      }
    ]
  }
};

// ../../repo/pages/the-interim-federal-health-program.json
var the_interim_federal_health_program_default = {
  page: "the-interim-federal-health-program",
  routes: {
    fr: "/fr/the-interim-federal-health-program/",
    en: "/en/the-interim-federal-health-program/"
  },
  image: null,
  reviewedBy: "site.json#reviewedBy",
  _pending: "The current site says AlloDent serves IFHP patients. Confirm with the clinic that it is registered with Medavie Blue Cross before launch.",
  _sources: [
    "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees/help-within-canada/health-care/professionals.html",
    "https://ifhp.medaviebc.ca/en/help-centre"
  ],
  fr: {
    meta: {
      title: "Dentiste PFSI \xE0 l'\xCEle-Perrot | AlloDent Pincourt",
      description: "AlloDent, \xE0 Pincourt, re\xE7oit les patients couverts par le Programme f\xE9d\xE9ral de sant\xE9 int\xE9rimaire (PFSI). Quoi apporter et comment fonctionne la couverture."
    },
    h1: "Dentiste pour les patients du PFSI \xE0 l'\xCEle-Perrot",
    intro: "Le Programme f\xE9d\xE9ral de sant\xE9 int\xE9rimaire (PFSI) offre une couverture de sant\xE9 temporaire \xE0 certains r\xE9fugi\xE9s, demandeurs d'asile et autres personnes admissibles qui n'ont pas encore d'assurance provinciale. AlloDent, \xE0 Pincourt, re\xE7oit les patients couverts par le PFSI.",
    sections: [
      {
        h2: "Comment fonctionne le PFSI",
        body: [
          "Le PFSI est financ\xE9 par Immigration, R\xE9fugi\xE9s et Citoyennet\xE9 Canada (IRCC) et administr\xE9 par la Croix Bleue Medavie. Les soins sont factur\xE9s directement \xE0 la Croix Bleue Medavie par un fournisseur inscrit.",
          "La couverture d\xE9pend de votre groupe d'admissibilit\xE9. Certains soins dentaires demandent une approbation de la Croix Bleue Medavie avant le traitement."
        ]
      },
      {
        h2: "Quoi apporter \xE0 votre rendez-vous",
        body: [
          "Le document d'IRCC qui prouve votre admissibilit\xE9 au PFSI.",
          "Une pi\xE8ce d'identit\xE9, si vous en avez une.",
          "La liste de vos m\xE9dicaments."
        ]
      },
      {
        h2: "Pendant votre visite",
        body: [
          "Le dentiste examine vos dents et vous explique ce qui est n\xE9cessaire. Si un soin demande une approbation, nous vous expliquons les \xE9tapes avant de commencer.",
          "Apr\xE8s le traitement, on peut vous demander de signer un formulaire. C'est une \xE9tape normale de la facturation au PFSI."
        ]
      },
      {
        h2: "Une \xE9quipe qui parle plusieurs langues",
        body: [
          "Notre \xE9quipe parle fran\xE7ais, anglais, espagnol et roumain. Si vous parlez une autre langue, vous pouvez venir avec une personne qui vous aide \xE0 traduire."
        ]
      },
      {
        h2: "Prendre rendez-vous",
        body: [
          "Pour prendre rendez-vous, appelez la clinique au 514 453-9810 ou remplissez le formulaire de notre [[page de contact|/fr/contact/]]. AlloDent est au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt, et ouvre jusqu'\xE0 20 h le mardi et le mercredi.",
          "En cas de douleur, voyez notre [[service d'urgence dentaire|/fr/service/emergency/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce qu'AlloDent accepte le PFSI?",
        a: "Oui. AlloDent re\xE7oit les patients couverts par le Programme f\xE9d\xE9ral de sant\xE9 int\xE9rimaire. Apportez votre document d'admissibilit\xE9 d'IRCC."
      },
      {
        q: "Vais-je payer pour mes soins dentaires?",
        a: "Les soins couverts sont factur\xE9s \xE0 la Croix Bleue Medavie. Si un soin n'est pas couvert, nous vous le disons avant de commencer."
      },
      {
        q: "Tous les soins dentaires sont-ils couverts?",
        a: "Non. La couverture d\xE9pend de votre groupe d'admissibilit\xE9, et certains soins demandent une approbation avant le traitement."
      },
      {
        q: "Pourquoi dois-je signer un formulaire apr\xE8s le traitement?",
        a: "C'est une \xE9tape normale de la facturation au PFSI aupr\xE8s de la Croix Bleue Medavie."
      }
    ]
  },
  en: {
    meta: {
      title: "IFHP Dentist in Pincourt | AlloDent Dental Clinic",
      description: "AlloDent in Pincourt sees patients covered by the Interim Federal Health Program (IFHP). What to bring and how coverage works."
    },
    h1: "IFHP dentist in Pincourt",
    intro: "The Interim Federal Health Program (IFHP) gives temporary health coverage to some refugees, asylum claimants and other eligible people who do not yet have provincial health insurance. AlloDent in Pincourt sees patients covered by the IFHP.",
    sections: [
      {
        h2: "How the IFHP works",
        body: [
          "The IFHP is funded by Immigration, Refugees and Citizenship Canada (IRCC) and administered by Medavie Blue Cross. Care is billed directly to Medavie Blue Cross by a registered provider.",
          "Coverage depends on your eligibility group. Some dental services need approval from Medavie Blue Cross before treatment."
        ]
      },
      {
        h2: "What to bring to your appointment",
        body: [
          "Your IRCC document that proves your IFHP eligibility.",
          "Photo ID, if you have one.",
          "A list of your medications."
        ]
      },
      {
        h2: "During your visit",
        body: [
          "The dentist examines your teeth and explains what is needed. If a treatment needs approval, we explain the steps before we start.",
          "After treatment, you may be asked to sign a form. This is a normal step in IFHP billing."
        ]
      },
      {
        h2: "A team that speaks several languages",
        body: [
          "Our team speaks French, English, Spanish and Romanian. If you speak another language, you are welcome to bring someone to help translate."
        ]
      },
      {
        h2: "Book an appointment",
        body: [
          "To book, call the clinic at 514 453-9810 or fill out the form on our [[contact page|/en/contact/]]. AlloDent is at 116 Cardinal-L\xE9ger Blvd in Pincourt and is open until 8 p.m. on Tuesday and Wednesday.",
          "If you are in pain, see our [[emergency dental service|/en/service/emergency/]]."
        ]
      }
    ],
    faq: [
      {
        q: "Does AlloDent accept the IFHP?",
        a: "Yes. AlloDent sees patients covered by the Interim Federal Health Program. Bring your IRCC eligibility document."
      },
      {
        q: "Will I pay for my dental care?",
        a: "Covered care is billed to Medavie Blue Cross. If a treatment is not covered, we tell you before we start."
      },
      {
        q: "Is all dental care covered?",
        a: "No. Coverage depends on your eligibility group, and some treatments need approval before they start."
      },
      {
        q: "Why do I need to sign a form after treatment?",
        a: "It is a normal step in IFHP billing with Medavie Blue Cross."
      }
    ]
  }
};

// ../../repo/pages/gallery.json
var gallery_default = {
  page: "gallery",
  routes: {
    fr: "/fr/gallery/",
    en: "/en/gallery/"
  },
  robots: "noindex,follow until real clinic photos are added",
  images: [],
  _pending: "Owner decision: gallery stock photos are not used. Add real clinic and team photos here, then remove noindex.",
  fr: {
    meta: {
      title: "Galerie | Clinique dentaire AlloDent, Pincourt",
      description: "Photos de la clinique dentaire AlloDent, au 116, boulevard Cardinal-L\xE9ger, \xE0 Pincourt sur l'\xCEle-Perrot."
    },
    h1: "Galerie de la clinique AlloDent",
    intro: "Les photos de notre clinique et de notre \xE9quipe seront bient\xF4t publi\xE9es ici. En attendant, visitez la page [[\xC0 propos d'AlloDent|/fr/about-us/]] ou [[prenez rendez-vous|/fr/contact/]].",
    sections: [],
    faq: []
  },
  en: {
    meta: {
      title: "Gallery | AlloDent Dental Clinic, Pincourt",
      description: "Photos of AlloDent dental clinic at 116 Cardinal-L\xE9ger Blvd in Pincourt, on \xCEle-Perrot."
    },
    h1: "AlloDent clinic gallery",
    intro: "Photos of our clinic and team will be posted here soon. In the meantime, visit our [[About AlloDent|/en/about-us/]] page or [[book an appointment|/en/contact/]].",
    sections: [],
    faq: []
  }
};

// ../../repo/pages/thank-you.json
var thank_you_default = {
  page: "thank-you",
  routes: {
    fr: "/fr/thank-you/",
    en: "/en/thank-you/"
  },
  robots: "noindex,nofollow",
  fr: {
    meta: {
      title: "Merci | AlloDent",
      description: "Votre demande a bien \xE9t\xE9 envoy\xE9e \xE0 AlloDent."
    },
    h1: "Merci, votre demande est envoy\xE9e",
    intro: "Nous vous rappelons pour fixer l'heure de votre rendez-vous. Pour une urgence dentaire, appelez directement la clinique au 514 453-9810.",
    sections: [
      {
        h2: "Pendant que vous attendez",
        body: [
          "Pr\xE9parez la liste de vos m\xE9dicaments et les renseignements de votre assurance dentaire ou votre carte du [[R\xE9gime canadien de soins dentaires|/fr/canadian-dental-care-plan/]].",
          "[[Retour \xE0 l'accueil|/fr/]]"
        ]
      }
    ],
    faq: []
  },
  en: {
    meta: {
      title: "Thank You | AlloDent",
      description: "Your request was sent to AlloDent."
    },
    h1: "Thank you, your request was sent",
    intro: "We will call you back to set your appointment time. For a dental emergency, call the clinic directly at 514 453-9810.",
    sections: [
      {
        h2: "While you wait",
        body: [
          "Get your list of medications ready, along with your dental insurance details or your [[Canadian Dental Care Plan|/en/canadian-dental-care-plan/]] card.",
          "[[Back to home|/en/]]"
        ]
      }
    ],
    faq: []
  }
};

// ../../repo/pages/terms-and-conditions.json
var terms_and_conditions_default = {
  page: "terms-and-conditions",
  routes: {
    fr: "/fr/terms-and-conditions/",
    en: "/en/terms-and-conditions/"
  },
  _pending: [
    "The current site's terms are a generic software template with an unfilled '[Juridiction]' placeholder, payment and account clauses, and a binding arbitration and class action waiver. Those clauses do not fit a dental clinic website and arbitration clauses in consumer contracts are restricted in Quebec. This is a replacement draft. Have the clinic, ideally with a lawyer, approve it before launch."
  ],
  lastUpdated: "2026-12-10",
  fr: {
    meta: {
      title: "Conditions d'utilisation | AlloDent",
      description: "Conditions d'utilisation du site web de la clinique dentaire AlloDent, \xE0 Pincourt."
    },
    h1: "Conditions d'utilisation du site",
    intro: "En utilisant le site web d'AlloDent, vous acceptez les conditions suivantes.",
    sections: [
      {
        h2: "Information g\xE9n\xE9rale seulement",
        body: [
          "Le contenu du site sert \xE0 informer le public sur la clinique et ses services. Il ne remplace pas un examen ni l'avis d'un dentiste. Chaque cas est diff\xE9rent, et seul un dentiste qui vous a examin\xE9 peut vous recommander un traitement.",
          "En cas d'urgence m\xE9dicale, composez le 911."
        ]
      },
      {
        h2: "Demandes de rendez-vous",
        body: [
          "Une demande envoy\xE9e par le formulaire n'est pas un rendez-vous confirm\xE9. Le rendez-vous est confirm\xE9 quand la clinique communique avec vous. Pour une urgence dentaire, appelez la clinique directement."
        ]
      },
      {
        h2: "Exactitude du contenu",
        body: [
          "Nous faisons des efforts raisonnables pour que l'information soit exacte et \xE0 jour, comme les heures d'ouverture et les programmes de couverture. Ces informations peuvent changer. Confirmez aupr\xE8s de la clinique avant votre visite."
        ]
      },
      {
        h2: "Liens vers d'autres sites",
        body: [
          "Le site peut contenir des liens vers des sites externes, comme ceux du gouvernement du Canada. Nous ne sommes pas responsables de leur contenu."
        ]
      },
      {
        h2: "Propri\xE9t\xE9 intellectuelle",
        body: [
          "Le contenu du site, y compris les textes et le logo AlloDent, ne peut pas \xEAtre reproduit sans autorisation."
        ]
      },
      {
        h2: "Renseignements personnels",
        body: [
          "L'utilisation de vos renseignements personnels est d\xE9crite dans notre [[politique de confidentialit\xE9|/fr/privacy-policy/]]."
        ]
      },
      {
        h2: "Droit applicable",
        body: [
          "Ces conditions sont r\xE9gies par les lois du Qu\xE9bec et les lois du Canada qui s'y appliquent."
        ]
      },
      {
        h2: "Nous joindre",
        body: [
          "AlloDent, 116, boulevard Cardinal-L\xE9ger, Pincourt (Qu\xE9bec) J7W 3Y5. T\xE9l\xE9phone : 514 453-9810."
        ]
      }
    ],
    faq: []
  },
  en: {
    meta: {
      title: "Terms of Use | AlloDent",
      description: "Terms of use for the website of AlloDent dental clinic in Pincourt."
    },
    h1: "Website terms of use",
    intro: "By using the AlloDent website, you agree to the following terms.",
    sections: [
      {
        h2: "General information only",
        body: [
          "The site's content is meant to inform the public about the clinic and its services. It does not replace an exam or a dentist's advice. Every case is different, and only a dentist who has examined you can recommend treatment.",
          "In a medical emergency, call 911."
        ]
      },
      {
        h2: "Appointment requests",
        body: [
          "A request sent through the form is not a confirmed appointment. Your appointment is confirmed when the clinic contacts you. For a dental emergency, call the clinic directly."
        ]
      },
      {
        h2: "Accuracy of content",
        body: [
          "We make reasonable efforts to keep information accurate and up to date, such as opening hours and coverage programs. This information can change. Confirm with the clinic before your visit."
        ]
      },
      {
        h2: "Links to other sites",
        body: [
          "The site may link to outside websites, such as Government of Canada sites. We are not responsible for their content."
        ]
      },
      {
        h2: "Intellectual property",
        body: [
          "The site's content, including text and the AlloDent logo, may not be reproduced without permission."
        ]
      },
      {
        h2: "Personal information",
        body: [
          "How we use your personal information is described in our [[privacy policy|/en/privacy-policy/]]."
        ]
      },
      {
        h2: "Governing law",
        body: [
          "These terms are governed by the laws of Quebec and the applicable laws of Canada."
        ]
      },
      {
        h2: "Contact us",
        body: [
          "AlloDent, 116 Cardinal-L\xE9ger Blvd, Pincourt, QC J7W 3Y5. Phone: 514 453-9810."
        ]
      }
    ],
    faq: []
  }
};

// ../../repo/pages/privacy-policy.json
var privacy_policy_default = {
  page: "privacy-policy",
  routes: {
    fr: "/fr/privacy-policy/",
    en: "/en/privacy-policy/"
  },
  _pending: [
    "The current site's policy is a generic software template (accounts, newsletters, payments) that does not describe a dental clinic or Quebec Law 25. This is a replacement draft. Have the clinic, ideally with a lawyer, approve it before launch.",
    "Confirm: does the clinic want an email address for the person in charge? Which analytics or ad pixels run on the new site? Fill the 'Technologies' section to match."
  ],
  lastUpdated: "2026-12-10",
  fr: {
    meta: {
      title: "Politique de confidentialit\xE9 | AlloDent",
      description: "Comment AlloDent recueille, utilise et prot\xE8ge les renseignements personnels transmis par son site web."
    },
    h1: "Politique de confidentialit\xE9",
    intro: "Cette politique explique comment AlloDent recueille, utilise, communique et prot\xE8ge les renseignements personnels transmis par son site web. Elle ne remplace pas les r\xE8gles qui encadrent votre dossier dentaire, qui est tenu selon les obligations professionnelles des dentistes du Qu\xE9bec.",
    sections: [
      {
        h2: "Renseignements que nous recueillons",
        body: [
          "Quand vous remplissez notre formulaire de rendez-vous : votre nom, votre num\xE9ro de t\xE9l\xE9phone, votre adresse courriel si vous la donnez, et le message que vous \xE9crivez.",
          "Quand vous naviguez sur le site : des renseignements techniques, comme le type d'appareil, le navigateur et les pages visit\xE9es, selon les technologies d\xE9crites plus bas."
        ]
      },
      {
        h2: "Pourquoi nous les utilisons",
        body: [
          "Pour r\xE9pondre \xE0 votre demande et fixer votre rendez-vous.",
          "Pour vous joindre au sujet de votre rendez-vous.",
          "Pour assurer le bon fonctionnement et la s\xE9curit\xE9 du site.",
          "Nous n'utilisons pas vos renseignements \xE0 d'autres fins sans votre consentement, sauf si la loi le permet."
        ]
      },
      {
        h2: "Qui y a acc\xE8s",
        body: [
          "Seuls les membres de l'\xE9quipe d'AlloDent qui en ont besoin pour traiter votre demande.",
          "Nos fournisseurs de services technologiques, comme l'h\xE9bergement du site et l'outil de formulaire, dans la mesure n\xE9cessaire pour fournir leurs services. Ces fournisseurs peuvent conserver des renseignements \xE0 l'ext\xE9rieur du Qu\xE9bec. Nous prenons des mesures pour que vos renseignements y soient prot\xE9g\xE9s de fa\xE7on ad\xE9quate.",
          "Nous ne vendons pas vos renseignements personnels."
        ]
      },
      {
        h2: "Technologies utilis\xE9es",
        body: [
          "Le site peut utiliser des t\xE9moins (cookies) et des outils de mesure d'audience pour comprendre comment il est utilis\xE9. Vous pouvez refuser ou supprimer les t\xE9moins dans les param\xE8tres de votre navigateur. Certaines fonctions du site pourraient alors \xEAtre limit\xE9es."
        ]
      },
      {
        h2: "Conservation et s\xE9curit\xE9",
        body: [
          "Nous conservons les renseignements transmis par le formulaire le temps n\xE9cessaire pour traiter votre demande, puis selon nos obligations l\xE9gales. Nous utilisons des mesures de s\xE9curit\xE9 raisonnables pour les prot\xE9ger."
        ]
      },
      {
        h2: "Vos droits",
        body: [
          "Vous pouvez demander \xE0 consulter vos renseignements personnels, \xE0 les faire corriger ou \xE0 retirer votre consentement \xE0 leur utilisation, sous r\xE9serve des exceptions pr\xE9vues par la loi.",
          "Pour exercer vos droits ou poser une question, \xE9crivez ou appelez notre responsable de la protection des renseignements personnels. Vous pouvez aussi vous adresser \xE0 la Commission d'acc\xE8s \xE0 l'information du Qu\xE9bec."
        ]
      },
      {
        h2: "Responsable de la protection des renseignements personnels",
        body: [
          "Responsable de la protection des renseignements personnels, AlloDent, 116, boulevard Cardinal-L\xE9ger, Pincourt (Qu\xE9bec) J7W 3Y5. T\xE9l\xE9phone : 514 453-9810."
        ]
      },
      {
        h2: "Modifications",
        body: [
          "Nous pouvons modifier cette politique. La date de la derni\xE8re mise \xE0 jour est indiqu\xE9e sur cette page."
        ]
      }
    ],
    faq: []
  },
  en: {
    meta: {
      title: "Privacy Policy | AlloDent",
      description: "How AlloDent collects, uses and protects personal information sent through its website."
    },
    h1: "Privacy policy",
    intro: "This policy explains how AlloDent collects, uses, shares and protects personal information sent through its website. It does not replace the rules that govern your dental record, which is kept under the professional obligations of Quebec dentists.",
    sections: [
      {
        h2: "Information we collect",
        body: [
          "When you fill out our booking form: your name, phone number, email address if you give it, and the message you write.",
          "When you browse the site: technical information such as device type, browser and pages visited, through the technologies described below."
        ]
      },
      {
        h2: "Why we use it",
        body: [
          "To answer your request and set your appointment.",
          "To contact you about your appointment.",
          "To keep the site working and secure.",
          "We do not use your information for other purposes without your consent, unless the law allows it."
        ]
      },
      {
        h2: "Who has access",
        body: [
          "Only AlloDent team members who need it to handle your request.",
          "Our technology service providers, such as website hosting and the form tool, only as needed to provide their services. These providers may store information outside Quebec. We take steps so your information is adequately protected there.",
          "We do not sell your personal information."
        ]
      },
      {
        h2: "Technologies we use",
        body: [
          "The site may use cookies and audience measurement tools to understand how it is used. You can refuse or delete cookies in your browser settings. Some site features may then be limited."
        ]
      },
      {
        h2: "Retention and security",
        body: [
          "We keep information sent through the form as long as needed to handle your request, then as required by law. We use reasonable security measures to protect it."
        ]
      },
      {
        h2: "Your rights",
        body: [
          "You can ask to access your personal information, have it corrected or withdraw your consent to its use, subject to the exceptions set out in law.",
          "To use your rights or ask a question, write to or call our person in charge of the protection of personal information. You can also contact the Commission d'acc\xE8s \xE0 l'information du Qu\xE9bec."
        ]
      },
      {
        h2: "Person in charge of the protection of personal information",
        body: [
          "Person in charge of the protection of personal information, AlloDent, 116 Cardinal-L\xE9ger Blvd, Pincourt, QC J7W 3Y5. Phone: 514 453-9810."
        ]
      },
      {
        h2: "Changes",
        body: [
          "We may update this policy. The date of the last update is shown on this page."
        ]
      }
    ],
    faq: []
  }
};

// ../../repo/src/site.jsx
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var SERVICE_PAGES = ["general-dentistry", "teeth-cleaning", "family-dentistry", "emergency", "oral-cancer-screening", "cavity-filling", "root-canal-treatment", "dental-crowns", "extractions", "wisdom-teeth-removal", "periodontist", "dentures", "dental-implants", "teeth-whitening", "cosmetic-dentistry", "invisalign-orthodontics", "sedation-dentistry"];
var PAGES = {
  "home": home_default,
  "about-us": about_us_default,
  "contact": contact_default,
  "services": services_default,
  "general-dentistry": general_dentistry_default,
  "teeth-cleaning": teeth_cleaning_default,
  "family-dentistry": family_dentistry_default,
  "emergency": emergency_default,
  "oral-cancer-screening": oral_cancer_screening_default,
  "cavity-filling": cavity_filling_default,
  "root-canal-treatment": root_canal_treatment_default,
  "dental-crowns": dental_crowns_default,
  "extractions": extractions_default,
  "wisdom-teeth-removal": wisdom_teeth_removal_default,
  "periodontist": periodontist_default,
  "dentures": dentures_default,
  "dental-implants": dental_implants_default,
  "teeth-whitening": teeth_whitening_default,
  "cosmetic-dentistry": cosmetic_dentistry_default,
  "invisalign-orthodontics": invisalign_orthodontics_default,
  "sedation-dentistry": sedation_dentistry_default,
  "service-areas": service_areas_default,
  "area-pincourt-qc": area_pincourt_qc_default,
  "area-l-ile-perrot-qc": area_l_ile_perrot_qc_default,
  "area-vaudreuil-dorion-qc": area_vaudreuil_dorion_qc_default,
  "area-west-island-montreal": area_west_island_montreal_default,
  "area-kirkland-qc": area_kirkland_qc_default,
  "area-pointe-claire-qc": area_pointe_claire_qc_default,
  "area-beaconsfield-qc": area_beaconsfield_qc_default,
  "area-baie-durfe-qc": area_baie_durfe_qc_default,
  "area-dorval-qc": area_dorval_qc_default,
  "area-dollard-des-ormeaux-qc": area_dollard_des_ormeaux_qc_default,
  "area-pierrefonds-qc": area_pierrefonds_qc_default,
  "area-saint-lazare-qc": area_saint_lazare_qc_default,
  "area-hudson-qc": area_hudson_qc_default,
  "canadian-dental-care-plan": canadian_dental_care_plan_default,
  "the-interim-federal-health-program": the_interim_federal_health_program_default,
  "gallery": gallery_default,
  "thank-you": thank_you_default,
  "terms-and-conditions": terms_and_conditions_default,
  "privacy-policy": privacy_policy_default
};
var redirects = redirects_default;
function findPage(path) {
  for (const [name, page] of Object.entries(PAGES)) {
    if (page.routes.fr === path) return { name, lang: "fr", page };
    if (page.routes.en === path) return { name, lang: "en", page };
  }
  return null;
}
var L = (key, lang) => site_default.uiLabels[key][lang];
var hasLink = (t) => /\[\[[^\]]+\]\]/.test(t);
function Rich({ text }) {
  const out = [];
  const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  let last = 0, m, i = 0;
  while (m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(/* @__PURE__ */ jsx("a", { href: m[2], children: m[1] }, i++));
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return /* @__PURE__ */ jsx(Fragment, { children: out });
}
function fmtTime(hhmm, lang) {
  const [h, m] = hhmm.split(":").map(Number);
  if (lang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  const ap = h >= 12 ? "p.m." : "a.m.";
  const h12 = (h + 11) % 12 + 1;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
}
function fmtHours(day, lang) {
  if (day.closed) return site_default.closedLabel[lang];
  return lang === "fr" ? `${fmtTime(day.open, lang)} \xE0 ${fmtTime(day.close, lang)}` : `${fmtTime(day.open, lang)} to ${fmtTime(day.close, lang)}`;
}
var ICONS = {
  pin: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "3" })
  ] }),
  clock: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("path", { d: "M12 6v6l4 2" })
  ] }),
  phone: /* @__PURE__ */ jsx("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" }),
  shield: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ jsx("path", { d: "m9 12 2 2 4-4" })
  ] }),
  check: /* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5" }),
  menu: /* @__PURE__ */ jsx("path", { d: "M4 6h16M4 12h16M4 18h16" }),
  x: /* @__PURE__ */ jsx("path", { d: "M18 6 6 18M6 6l12 12" })
};
function Icon({ name, size = 20 }) {
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: ICONS[name] });
}
var tel = `tel:${site_default.phone.tel}`;
function AddressLines({ lang }) {
  const d = lang === "fr" ? site_default.address.displayFr : site_default.address.displayEn;
  const i = d.indexOf(", " + site_default.address.city);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    d.slice(0, i),
    /* @__PURE__ */ jsx("br", {}),
    d.slice(i + 2)
  ] });
}
var other = (lang) => lang === "fr" ? "en" : "fr";
function useSiteEffects() {
  useEffect(() => {
    const doc = document.documentElement;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll(".ad-reveal"));
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
    });
    let io;
    if (!reduce && "IntersectionObserver" in window) {
      doc.classList.add("ad-js");
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((el) => {
        if (!el.classList.contains("is-visible")) io.observe(el);
      });
    }
    const header = document.querySelector(".ad-header");
    const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io && io.disconnect();
    };
  }, []);
}
function SiteHeader({ lang, pageName }) {
  const page = PAGES[pageName] || home_default;
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const path = page.routes[lang];
  const isContact = pageName === "contact";
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const prev = document.activeElement;
    const focusables = () => Array.from(panel.querySelectorAll("a,button"));
    focusables()[0] && focusables()[0].focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const f = focusables();
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev && prev.focus && prev.focus();
    };
  }, [open]);
  const current = (href) => href === path || href !== `/${lang}/` && path.startsWith(href) ? "page" : void 0;
  return /* @__PURE__ */ jsxs("header", { className: "ad-header", children: [
    /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-header__row", children: [
      /* @__PURE__ */ jsx("a", { className: "ad-logo", href: `/${lang}/`, children: /* @__PURE__ */ jsx("img", { src: site_default.logoUrl, alt: lang === "fr" ? "Logo AlloDent" : "AlloDent logo", width: "160", height: "44" }) }),
      /* @__PURE__ */ jsx("nav", { className: "ad-nav", "aria-label": L("menu", lang), children: site_default.nav[lang].map(([label, href]) => /* @__PURE__ */ jsx("a", { href, "aria-current": current(href), children: label }, href)) }),
      /* @__PURE__ */ jsxs("div", { className: "ad-header__actions", children: [
        /* @__PURE__ */ jsx("a", { className: "ad-lang ad-hide-sm", href: page.routes[other(lang)], hrefLang: other(lang) + "-CA", children: L("otherLang", lang) }),
        !isContact && /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--outline ad-hide-sm", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] }),
        /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--primary ad-btn--sm", href: tel, "aria-label": site_default.callLabel[lang], children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", size: 18 }),
          /* @__PURE__ */ jsx("span", { className: "ad-hide-sm", children: site_default.callLabel[lang] })
        ] }),
        /* @__PURE__ */ jsx("button", { className: "ad-menu-btn", type: "button", "aria-label": L("menu", lang), "aria-expanded": open, onClick: () => setOpen(true), children: /* @__PURE__ */ jsx(Icon, { name: "menu", size: 22 }) })
      ] })
    ] }),
    open && /* @__PURE__ */ jsxs("div", { className: "ad-mpanel", role: "dialog", "aria-modal": "true", "aria-label": L("menu", lang), ref: panelRef, children: [
      /* @__PURE__ */ jsxs("div", { className: "ad-mpanel__top", children: [
        /* @__PURE__ */ jsx("a", { className: "ad-logo", href: `/${lang}/`, children: /* @__PURE__ */ jsx("img", { src: site_default.logoUrl, alt: lang === "fr" ? "Logo AlloDent" : "AlloDent logo", width: "140", height: "38" }) }),
        /* @__PURE__ */ jsx("button", { className: "ad-menu-btn ad-mpanel__close", type: "button", "aria-label": L("close", lang), onClick: () => setOpen(false), children: /* @__PURE__ */ jsx(Icon, { name: "x", size: 22 }) })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "ad-mpanel__nav", children: [
        site_default.nav[lang].map(([label, href]) => /* @__PURE__ */ jsx("a", { href, "aria-current": current(href), onClick: () => setOpen(false), children: label }, href)),
        /* @__PURE__ */ jsx("a", { href: page.routes[other(lang)], hrefLang: other(lang) + "-CA", onClick: () => setOpen(false), children: L("otherLang", lang) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ad-mpanel__btns", children: [
        !isContact && /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--primary", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] }),
        /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--ghost", href: tel, children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", size: 18 }),
          site_default.callLabel[lang]
        ] })
      ] })
    ] })
  ] });
}
function SiteFooter({ lang }) {
  const links = ["service-areas", "canadian-dental-care-plan", "the-interim-federal-health-program", "privacy-policy", "terms-and-conditions"];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("footer", { className: "ad-footer", children: [
      /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-footer__grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("a", { className: "ad-footer__logo", href: `/${lang}/`, children: /* @__PURE__ */ jsx("img", { src: site_default.logoUrl, alt: lang === "fr" ? "Logo AlloDent" : "AlloDent logo", width: "150", height: "40" }) }),
          /* @__PURE__ */ jsxs("p", { style: { margin: "14px 0 0" }, children: [
            /* @__PURE__ */ jsx(AddressLines, { lang }),
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("a", { href: tel, style: { color: "#fff" }, children: site_default.phone.display })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "ad-footer__title", children: L("hoursTitle", lang) }),
          site_default.hours.map((d) => /* @__PURE__ */ jsxs("div", { children: [
            d[lang],
            " : ",
            fmtHours(d, lang)
          ] }, d.day))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "ad-footer__title", children: L("servicesTitle", lang) }),
          site_default.homeFeaturedServices.map((n) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", { href: PAGES[n].routes[lang], children: PAGES[n][lang].h1 }) }, n)),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", { href: services_default.routes[lang], style: { color: "#7FD0F2" }, children: services_default[lang].h1 }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "ad-footer__title", children: L("linksTitle", lang) }),
          links.map((n) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", { href: PAGES[n].routes[lang], children: PAGES[n][lang].h1 }) }, n))
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-footer__bottom", children: [
        /* @__PURE__ */ jsx("span", { children: site_default.legalNote[lang] }),
        /* @__PURE__ */ jsx("span", { children: "\xA9 2026 AlloDent" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ad-credit", children: /* @__PURE__ */ jsxs("a", { href: site_default.uiLabels.creditText.href, target: "_blank", rel: "noopener", children: [
      /* @__PURE__ */ jsx("span", { children: site_default.uiLabels.creditText.before }),
      /* @__PURE__ */ jsx("span", { className: "ad-credit__heart", children: "\u2665" }),
      /* @__PURE__ */ jsx("span", { children: site_default.uiLabels.creditText.after }),
      /* @__PURE__ */ jsx("img", { src: site_default.uiLabels.creditText.logo, alt: site_default.uiLabels.creditText.logoAlt })
    ] }) })
  ] });
}
function SiteLayout({ lang, pageName, children }) {
  useSiteEffects();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(SiteHeader, { lang, pageName }),
    /* @__PURE__ */ jsx("main", { children }),
    /* @__PURE__ */ jsx(SiteFooter, { lang })
  ] });
}
function Paras({ body, className = "ad-p" }) {
  return body.map((b, i) => /* @__PURE__ */ jsx("p", { className, children: /* @__PURE__ */ jsx(Rich, { text: b }) }, i));
}
function HoursTable({ lang }) {
  return /* @__PURE__ */ jsx("div", { className: "ad-hours ad-reveal", children: site_default.hours.map((d) => /* @__PURE__ */ jsxs("div", { className: "ad-hours__row" + (d.close === "20:00" ? " is-evening" : "") + (d.closed ? " is-closed" : ""), children: [
    /* @__PURE__ */ jsx("span", { children: d[lang] }),
    /* @__PURE__ */ jsx("span", { children: fmtHours(d, lang) })
  ] }, d.day)) });
}
function Faq({ lang, faq }) {
  if (!faq || !faq.length) return null;
  return /* @__PURE__ */ jsx("section", { className: "ad-band", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split", style: { alignItems: "flex-start" }, children: [
    /* @__PURE__ */ jsxs("div", { className: "ad-faq__aside", children: [
      /* @__PURE__ */ jsx("h2", { className: "ad-h2", children: L("faqTitle", lang) }),
      /* @__PURE__ */ jsxs("div", { className: "ad-faq__box", children: [
        /* @__PURE__ */ jsx("div", { className: "ad-faq__box-title", children: L("faqBoxTitle", lang) }),
        /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--primary ad-btn--sm", href: tel, children: site_default.callLabel[lang] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ad-faq__list", children: faq.map((f, i) => /* @__PURE__ */ jsxs("details", { className: "ad-faq__item", children: [
      /* @__PURE__ */ jsx("summary", { children: /* @__PURE__ */ jsx(Rich, { text: f.q }) }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Rich, { text: f.a }) })
    ] }, i)) })
  ] }) });
}
function CtaBand({ lang, hideBooking }) {
  return /* @__PURE__ */ jsx("section", { className: "ad-cta", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-cta__row", children: [
    /* @__PURE__ */ jsx("h2", { className: "ad-h2", children: contact_default[lang].h1 }),
    /* @__PURE__ */ jsxs("div", { className: "ad-btns", style: { marginTop: 0 }, children: [
      !hideBooking && /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--white", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] }),
      /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--line-white", href: tel, children: site_default.callLabel[lang] })
    ] })
  ] }) });
}
function TodayHours({ lang }) {
  const [txt, setTxt] = useState(null);
  useEffect(() => {
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", weekday: "long" }).format(/* @__PURE__ */ new Date());
    const d = site_default.hours.find((h) => h.day === day);
    if (d) setTxt(fmtHours(d, lang));
  }, [lang]);
  return /* @__PURE__ */ jsxs("div", { className: "ad-info__item", children: [
    /* @__PURE__ */ jsx("span", { className: "ad-ico", children: /* @__PURE__ */ jsx(Icon, { name: "clock" }) }),
    /* @__PURE__ */ jsxs("div", { children: [
      txt && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("strong", { children: L("today", lang) }),
        " : ",
        txt,
        /* @__PURE__ */ jsx("br", {})
      ] }),
      /* @__PURE__ */ jsx("span", { className: txt ? "ad-info__sub" : "", children: L("eveningLine", lang) })
    ] })
  ] });
}
function serviceCard(name, lang) {
  for (const g of services_default[lang].sections) for (const it of g.items || []) if (it.link === PAGES[name].routes[lang]) return it;
  return null;
}
function HomePage({ lang, heroSrc }) {
  const c = home_default[lang];
  const S = c.sections;
  return /* @__PURE__ */ jsxs(SiteLayout, { lang, pageName: "home", children: [
    /* @__PURE__ */ jsxs("section", { className: "ad-hero", children: [
      /* @__PURE__ */ jsx("div", { className: "ad-hero__bg", style: heroSrc ? { backgroundImage: `url(${heroSrc})` } : void 0, "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("div", { className: "ad-hero__fade", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("div", { className: "ad-wrap ad-hero__in", children: /* @__PURE__ */ jsxs("div", { className: "ad-hero__text", children: [
        /* @__PURE__ */ jsx("div", { className: "ad-badge ad-rise", children: L("newPatientsBadge", lang) }),
        /* @__PURE__ */ jsx("h1", { className: "ad-h1 ad-rise", children: c.h1 }),
        /* @__PURE__ */ jsx("p", { className: "ad-hero__intro ad-rise-2", children: /* @__PURE__ */ jsx(Rich, { text: c.intro }) }),
        /* @__PURE__ */ jsxs("div", { className: "ad-btns ad-rise-3", children: [
          /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--primary", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] }),
          /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--ghost", href: tel, children: [
            /* @__PURE__ */ jsx(Icon, { name: "phone", size: 18 }),
            site_default.phone.display
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-info", children: [
      /* @__PURE__ */ jsxs("div", { className: "ad-info__card", children: [
        /* @__PURE__ */ jsxs("div", { className: "ad-info__item", children: [
          /* @__PURE__ */ jsx("span", { className: "ad-ico", children: /* @__PURE__ */ jsx(Icon, { name: "pin" }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(AddressLines, { lang }) })
        ] }),
        /* @__PURE__ */ jsx(TodayHours, { lang }),
        /* @__PURE__ */ jsxs("div", { className: "ad-info__item", children: [
          /* @__PURE__ */ jsx("span", { className: "ad-ico ad-ico--green", children: /* @__PURE__ */ jsx(Icon, { name: "phone" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: site_default.phone.display }),
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "ad-info__sub", children: L("sameDayLine", lang) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ad-chips", children: L("chips", lang).map((t) => /* @__PURE__ */ jsx("div", { className: "ad-chip", children: t }, t)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "ad-band", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-reveal", children: [
      /* @__PURE__ */ jsx("h2", { className: "ad-h2 ad-split__side", children: S[0].h2 }),
      /* @__PURE__ */ jsx("div", { className: "ad-split__main", children: /* @__PURE__ */ jsx(Paras, { body: S[0].body }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-band ad-band--white", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "ad-services__head ad-reveal", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "ad-h2", children: S[1].h2 }),
          /* @__PURE__ */ jsx("p", { className: "ad-p", children: /* @__PURE__ */ jsx(Rich, { text: S[1].body[0] }) })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--outline", href: services_default.routes[lang], children: L("allServices", lang) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ad-cards", children: site_default.homeFeaturedServices.map((n, i) => {
        const it = serviceCard(n, lang);
        return it && /* @__PURE__ */ jsxs("a", { className: "ad-card ad-reveal", href: it.link, children: [
          /* @__PURE__ */ jsx("span", { className: "ad-card__num", children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsx("span", { className: "ad-card__title", children: it.h3 }),
          /* @__PURE__ */ jsx("span", { className: "ad-card__body", children: it.body }),
          /* @__PURE__ */ jsxs("span", { className: "ad-card__more", children: [
            L("learnMore", lang),
            " ",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\u2192" })
          ] })
        ] }, n);
      }) }),
      /* @__PURE__ */ jsx("div", { className: "ad-services__more", children: /* @__PURE__ */ jsx(Paras, { body: S[1].body.slice(1), className: "" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-dark", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-split--center", children: [
      /* @__PURE__ */ jsxs("div", { style: { flex: "1 1 460px", minWidth: 0 }, className: "ad-reveal", children: [
        /* @__PURE__ */ jsx("div", { className: "ad-eyebrow", children: L("emergencyEyebrow", lang) }),
        /* @__PURE__ */ jsx("h2", { className: "ad-h2", style: { marginBottom: 20 }, children: S[2].h2 }),
        /* @__PURE__ */ jsx("p", { className: "ad-p", style: { marginBottom: 28 }, children: /* @__PURE__ */ jsx(Rich, { text: S[2].body[0] }) }),
        /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--primary ad-btn--big", href: tel, children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone" }),
          L("callNumber", lang)
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ad-notice", children: [
          /* @__PURE__ */ jsx("div", { className: "ad-notice__title", children: L("closedTitle", lang) }),
          /* @__PURE__ */ jsx(Paras, { body: S[2].body.slice(1) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ad-photo ad-reveal", "aria-hidden": images_default.photos.emergency ? void 0 : "true", children: images_default.photos.emergency && /* @__PURE__ */ jsx("img", { src: images_default.photos.emergency.src, alt: images_default.photos.emergency.alt[lang] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-band", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-split--center", children: [
      /* @__PURE__ */ jsxs("div", { style: { flex: "1 1 420px", minWidth: 0 }, className: "ad-reveal", children: [
        /* @__PURE__ */ jsx("h2", { className: "ad-h2", style: { marginBottom: 18 }, children: S[3].h2 }),
        /* @__PURE__ */ jsx(Paras, { body: S[3].body })
      ] }),
      /* @__PURE__ */ jsx(HoursTable, { lang })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-band ad-band--white", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap", children: [
      /* @__PURE__ */ jsx("h2", { className: "ad-h2 ad-reveal", style: { maxWidth: 720 }, children: S[4].h2 }),
      /* @__PURE__ */ jsx("div", { className: "ad-steps", children: S[4].body.slice(0, 3).map((b, i) => /* @__PURE__ */ jsxs("div", { className: "ad-step ad-reveal", children: [
        /* @__PURE__ */ jsx("span", { className: "ad-step__n", children: i + 1 }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Rich, { text: b }) })
      ] }, i)) }),
      S[4].body[3] && /* @__PURE__ */ jsxs("div", { className: "ad-callout ad-reveal", children: [
        /* @__PURE__ */ jsx(Icon, { name: "check", size: 22 }),
        /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Rich, { text: S[4].body[3] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-band", children: /* @__PURE__ */ jsx("div", { className: "ad-wrap", children: /* @__PURE__ */ jsxs("div", { className: "ad-panel ad-reveal", children: [
      /* @__PURE__ */ jsxs("div", { style: { flex: "1 1 300px" }, children: [
        /* @__PURE__ */ jsx("span", { className: "ad-panel__icon", children: /* @__PURE__ */ jsx(Icon, { name: "shield", size: 30 }) }),
        /* @__PURE__ */ jsx("h2", { className: "ad-h2", children: S[5].h2 })
      ] }),
      /* @__PURE__ */ jsx("div", { style: { flex: "2 1 480px", minWidth: 0 }, children: /* @__PURE__ */ jsx(Paras, { body: S[5].body }) })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { className: "ad-photoband", children: [
      /* @__PURE__ */ jsx("div", { className: "ad-photoband__img", "aria-hidden": "true", children: images_default.photos.about40 && /* @__PURE__ */ jsx("img", { src: images_default.photos.about40.src, alt: "" }) }),
      /* @__PURE__ */ jsx("div", { className: "ad-photoband__shade", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-split--center ad-reveal", children: [
        /* @__PURE__ */ jsxs("div", { style: { flex: "1 1 300px" }, children: [
          /* @__PURE__ */ jsx("div", { className: "ad-big", children: "40+" }),
          /* @__PURE__ */ jsx("div", { className: "ad-big__label", children: L("yearsLabel", lang) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ad-split__main", children: [
          /* @__PURE__ */ jsx("h2", { className: "ad-h2", style: { marginBottom: 18 }, children: S[6].h2 }),
          /* @__PURE__ */ jsx(Paras, { body: S[6].body })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Faq, { lang, faq: c.faq }),
    /* @__PURE__ */ jsx(CtaBand, { lang })
  ] });
}
function ContactPage({ lang }) {
  const c = contact_default[lang];
  const S = c.sections;
  const byH2 = (k) => S.find((s) => s.h2 === k);
  useEffect(() => {
    if (document.querySelector(`script[src="${site_default.formEmbed.script}"]`)) return;
    const s = document.createElement("script");
    s.src = site_default.formEmbed.script;
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return /* @__PURE__ */ jsxs(SiteLayout, { lang, pageName: "contact", children: [
    /* @__PURE__ */ jsx("section", { className: "ad-band", style: { paddingBottom: 48 }, children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-reveal", children: [
      /* @__PURE__ */ jsx("h1", { className: "ad-h1", style: { maxWidth: 820 }, children: c.h1 }),
      /* @__PURE__ */ jsx("p", { className: "ad-hero__intro", style: { maxWidth: 720 }, children: /* @__PURE__ */ jsx(Rich, { text: c.intro }) }),
      /* @__PURE__ */ jsx("div", { className: "ad-btns", children: /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--primary", href: tel, children: [
        /* @__PURE__ */ jsx(Icon, { name: "phone", size: 18 }),
        site_default.callLabel[lang]
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { style: { paddingBottom: 96 }, children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-contact", children: [
      /* @__PURE__ */ jsxs("div", { className: "ad-split__main ad-contact__form", children: [
        /* @__PURE__ */ jsx("h2", { className: "ad-h2", style: { fontSize: 28, marginBottom: 12 }, children: S[2].h2 }),
        /* @__PURE__ */ jsx(Paras, { body: S[2].body }),
        /* @__PURE__ */ jsx("div", { className: "ad-formcard", children: /* @__PURE__ */ jsx("iframe", { src: site_default.formEmbed.src, style: { border: "none", width: "100%", minHeight: 900 }, scrolling: "no", id: site_default.formEmbed.id, title: site_default.formEmbed.title[lang] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ad-split__side ad-contact__aside", children: /* @__PURE__ */ jsxs("div", { className: "ad-info__card", style: { display: "block" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "ad-info__item", style: { marginBottom: 18 }, children: [
          /* @__PURE__ */ jsx("span", { className: "ad-ico", children: /* @__PURE__ */ jsx(Icon, { name: "pin" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: S[0].h2 }),
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx(AddressLines, { lang })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ad-info__item", style: { marginBottom: 18 }, children: [
          /* @__PURE__ */ jsx("span", { className: "ad-ico ad-ico--green", children: /* @__PURE__ */ jsx(Icon, { name: "phone" }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", { href: tel, children: /* @__PURE__ */ jsx("strong", { children: site_default.phone.display }) }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ad-footer__title", style: { color: "#0B2E40", marginTop: 8 }, children: S[1].h2 }),
        /* @__PURE__ */ jsx("div", { className: "ad-hours", style: { border: 0, padding: 0 }, children: site_default.hours.map((d) => /* @__PURE__ */ jsxs("div", { className: "ad-hours__row" + (d.close === "20:00" ? " is-evening" : "") + (d.closed ? " is-closed" : ""), children: [
          /* @__PURE__ */ jsx("span", { children: d[lang] }),
          /* @__PURE__ */ jsx("span", { children: fmtHours(d, lang) })
        ] }, d.day)) }),
        /* @__PURE__ */ jsx("div", { className: "ad-footer__title", style: { color: "#0B2E40", marginTop: 24 }, children: S[4].h2 }),
        /* @__PURE__ */ jsx("div", { className: "ad-checks", children: S[4].body.map((b, i) => /* @__PURE__ */ jsxs("div", { className: "ad-check", children: [
          /* @__PURE__ */ jsx(Icon, { name: "check", size: 18 }),
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Rich, { text: b }) })
        ] }, i)) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-dark", children: /* @__PURE__ */ jsx("div", { className: "ad-wrap", children: /* @__PURE__ */ jsxs("div", { className: "ad-notice", style: { marginTop: 0 }, children: [
      /* @__PURE__ */ jsx("div", { className: "ad-notice__title", children: S[3].h2 }),
      /* @__PURE__ */ jsx(Paras, { body: S[3].body })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "ad-band", style: { paddingTop: 72, paddingBottom: 72 }, children: /* @__PURE__ */ jsx("div", { className: "ad-wrap", children: /* @__PURE__ */ jsx("iframe", { className: "ad-map", src: site_default.mapEmbed, title: lang === "fr" ? "Carte : AlloDent, Pincourt" : "Map: AlloDent, Pincourt", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) }) }),
    /* @__PURE__ */ jsx(Faq, { lang, faq: c.faq }),
    /* @__PURE__ */ jsx(CtaBand, { lang, hideBooking: true })
  ] });
}
function ContentPage({ lang, pageName }) {
  const page = PAGES[pageName];
  const c = page[lang];
  const isService = SERVICE_PAGES.includes(pageName);
  const isQuiet = ["privacy-policy", "terms-and-conditions", "thank-you", "gallery"].includes(pageName);
  const isList = (body) => body && body.length >= 3 && body.every((b) => b.length < 140 && !hasLink(b));
  return /* @__PURE__ */ jsxs(SiteLayout, { lang, pageName, children: [
    /* @__PURE__ */ jsx("section", { className: "ad-band ad-pagehero", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-reveal", children: [
      /* @__PURE__ */ jsx("h1", { className: "ad-h1", style: { maxWidth: 860 }, children: c.h1 }),
      c.intro && /* @__PURE__ */ jsx("p", { className: "ad-hero__intro", style: { maxWidth: 760 }, children: /* @__PURE__ */ jsx(Rich, { text: c.intro }) }),
      isService && /* @__PURE__ */ jsx("p", { className: "ad-legal", children: site_default.legalNote[lang] }),
      !isQuiet && /* @__PURE__ */ jsx("div", { className: "ad-btns", children: pageName === "emergency" ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--primary ad-btn--big", href: tel, children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone" }),
          L("callNumber", lang)
        ] }),
        /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--ghost", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("a", { className: "ad-btn ad-btn--primary", href: site_default.bookingPath[lang], children: site_default.ctaLabel[lang] }),
        /* @__PURE__ */ jsxs("a", { className: "ad-btn ad-btn--ghost", href: tel, children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", size: 18 }),
          site_default.phone.display
        ] })
      ] }) })
    ] }) }),
    c.sections.map((s, i) => {
      if (s.items) return /* @__PURE__ */ jsx("section", { className: "ad-band" + (i % 2 === 0 ? " ad-band--white" : ""), children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap", children: [
        /* @__PURE__ */ jsx("h2", { className: "ad-h2 ad-reveal", style: { marginBottom: 36 }, children: s.h2 }),
        /* @__PURE__ */ jsx("div", { className: "ad-cards", children: s.items.map((it) => /* @__PURE__ */ jsxs("a", { className: "ad-card ad-reveal", href: it.link, children: [
          /* @__PURE__ */ jsx("span", { className: "ad-card__title", children: it.h3 }),
          /* @__PURE__ */ jsx("span", { className: "ad-card__body", children: it.body }),
          /* @__PURE__ */ jsxs("span", { className: "ad-card__more", children: [
            L("learnMore", lang),
            " ",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\u2192" })
          ] })
        ] }, it.link)) })
      ] }) }, i);
      const body = isList(s.body) ? /* @__PURE__ */ jsx("div", { className: "ad-checks", children: s.body.map((b, j) => /* @__PURE__ */ jsxs("div", { className: "ad-check", children: [
        /* @__PURE__ */ jsx(Icon, { name: "check", size: 18 }),
        /* @__PURE__ */ jsx("span", { children: b })
      ] }, j)) }) : /* @__PURE__ */ jsx(Paras, { body: s.body });
      return i % 2 === 0 ? /* @__PURE__ */ jsx("section", { className: "ad-band", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-split ad-reveal", children: [
        /* @__PURE__ */ jsx("h2", { className: "ad-h2 ad-split__side", children: s.h2 }),
        /* @__PURE__ */ jsx("div", { className: "ad-split__main", children: body })
      ] }) }, i) : /* @__PURE__ */ jsx("section", { className: "ad-band ad-band--white", children: /* @__PURE__ */ jsxs("div", { className: "ad-wrap ad-reveal", style: { maxWidth: 1200 }, children: [
        /* @__PURE__ */ jsx("h2", { className: "ad-h2", style: { marginBottom: 22, maxWidth: 760 }, children: s.h2 }),
        /* @__PURE__ */ jsx("div", { style: { maxWidth: 820 }, children: body })
      ] }) }, i);
    }),
    /* @__PURE__ */ jsx(Faq, { lang, faq: c.faq }),
    page.reviewedBy && /* @__PURE__ */ jsx("div", { className: "ad-wrap", children: /* @__PURE__ */ jsx("p", { className: "ad-reviewed", children: site_default.reviewedBy[lang] }) }),
    !isQuiet && /* @__PURE__ */ jsx(CtaBand, { lang })
  ] });
}
function SitePage({ lang, pageName, heroSrc }) {
  if (pageName === "home") return /* @__PURE__ */ jsx(HomePage, { lang, heroSrc });
  if (pageName === "contact") return /* @__PURE__ */ jsx(ContactPage, { lang });
  return /* @__PURE__ */ jsx(ContentPage, { lang, pageName });
}
export {
  ContactPage,
  ContentPage,
  HomePage,
  Icon,
  PAGES,
  Rich,
  SERVICE_PAGES,
  SiteFooter,
  SiteHeader,
  SiteLayout,
  SitePage,
  findPage,
  fmtHours,
  images_default as images,
  redirects,
  site_default as site
};
