export type Lang = "fr" | "en";

export const translations = {
  fr: {
    nav: {
      histoire: "Histoire",
      galerie: "Galerie",
      visite: "La Visite",
      informations: "Informations",
      contact: "Contact",
    },
    hero: {
      location: "Haute-Loire · Saint-Paulien",
      subtitle: "Un voyage à travers dix siècles d'histoire",
      cta1: "Découvrir la visite",
      cta2: "L'histoire du château",
      scroll: "Défiler",
    },
    stats: [
      { value: "1074", label: "Année de fondation",     animated: false },
      { value: "10",   label: "Siècles d'histoire",     animated: true  },
      { value: "4",    label: "Visites guidées / jour", animated: true  },
      { value: "15",   label: "km du Puy-en-Velay",     animated: true  },
    ],
    histoire: {
      eyebrow: "Depuis 1074",
      title: "Dix siècles d'histoire",
      lead: "Bâti à même la roche volcanique, sur les bases d'une ancienne auberge de l'Antiquité",
      intro:
        "Le premier seigneur connu des lieux est le chevalier Pierre de la Rochelambert en 1074. Sa fonction principale était le contrôle de l'ancienne chaussée Jules César qui passait en contrebas, servant de point de passage sur la route de Saint-Jacques-de-Compostelle.",
      imgCaption: "Château de la Rochelambert · Haute-Loire",
      postalCaption: "Carte postale ancienne du Château de la Rochelambert",
      timeline: [
        {
          year: "1074",
          title: "Fondation",
          desc: "Pierre de la Rochelambert, premier seigneur connu, contrôle la chaussée Jules César et le passage vers Saint-Jacques-de-Compostelle.",
        },
        {
          year: "Août 1562",
          title: "Destruction protestante",
          desc: "Suite à une attaque des protestants, le château est partiellement détruit.",
        },
        {
          year: "XVIIe s.",
          title: "Reconstruction",
          desc: "Hélène de Lestrange, épouse du marquis, fait reconstruire le château. Elle s'éteint en 1614 après avoir remis le lieu en état.",
        },
        {
          year: "1922",
          title: "Vente de la demeure",
          desc: "La fille du dernier marquis vend le château, mettant fin à près de neuf siècles de possession familiale.",
        },
        {
          year: "1939",
          title: "M. Bresset, antiquaire",
          desc: "Racheté par M. Bresset, antiquaire de renom, qui le complète avec des pièces d'époque que les visiteurs peuvent découvrir aujourd'hui.",
        },
      ],
    },
    gallery: {
      eyebrow: "Explorez les lieux",
      title: "Galerie",
      items: [
        { title: "Salle des Gardes",          subtitle: "Le salon des gardes" },
        { title: "L'Armure",                  subtitle: "Collections d'armes et armures" },
        { title: "La Chapelle",               subtitle: "Lieu de recueillement ancestral" },
        { title: "Le Christ des Rameaux",     subtitle: "Sculpture à échelle humaine" },
        { title: "Salle Hélène de Lestrange", subtitle: "Sculpture en bois" },
        { title: "La Tour du Parc",           subtitle: "Une tour dans le parc" },
        { title: "Chambre George Sand",       subtitle: "La romancière et la Haute-Loire" },
        { title: "Le Pianola",                subtitle: "Instrument mécanique du XIXe s." },
        { title: "Salle des Gardes",          subtitle: "Sculpture médiévale" },
      ],
    },
    georgeSand: {
      eyebrow: "Personnalité illustre",
      quote:
        "Fascinée par les paysages volcaniques et les vestiges médiévaux de la Haute-Loire, la célèbre romancière y trouva une source d'inspiration profonde pour ses romans champêtres.",
      body: "Les collections du château préservent le souvenir de ces figures littéraires et artistiques qui ont marqué l'histoire de la région au XIXe siècle.",
      century: "XIXe siècle",
    },
    visite: {
      eyebrow: "Un voyage dans le temps",
      title: "La Visite",
      lead: "Entre armures, épées, outils médiévaux, sculptures, tapisseries et tableaux de la Renaissance, petits et grands découvrent les nombreuses histoires que renferment les murs du château.",
      features: [
        {
          title: "Armures & Épées Médiévales",
          desc: "Une collection remarquable d'armes et d'armures du Moyen Âge, soigneusement préservées.",
        },
        {
          title: "Tapisseries & Tableaux",
          desc: "De magnifiques tapisseries et tableaux de la Renaissance ornent les salles du château.",
        },
        {
          title: "Sculptures & Mobilier d'Époque",
          desc: "Des pièces rares rassemblées par M. Bresset, antiquaire de renom, complètent la collection.",
        },
      ],
      newBadge: "Nouveauté",
      newText: "nouvelle partie du château",
      newDesc: ", jusqu'alors fermée au public, est désormais accessible à la visite.",
      galleryEyebrow: "Explorez les lieux",
      galleryTitle: "Galerie",
    },
    informations: {
      eyebrow: "Préparez votre visite",
      title: "Informations Pratiques",
      scheduleTitle: "Horaires d'ouverture",
      summerPeriod: "1er Avril → 31 Octobre",
      summerDays: "Mardi au Dimanche",
      winterPeriod: "1er Novembre → 31 Mars",
      winterDays: "Mercredi au Dimanche",
      pricesTitle: "Tarifs de visite",
      paymentNote: "Paiement en espèces ou chèque uniquement.",
      groupNote: "Possibilité de réserver des visites guidées pour les groupes importants en dehors des heures d'ouverture.",
      tarifs: [
        { cat: "Adultes",                price: "8 €" },
        { cat: "Enfants (5 à 12 ans)",   price: "6 €" },
        { cat: "Enfants (- de 5 ans)",   price: "Gratuit" },
        { cat: "Groupes (8 pers. min.)", price: "7 €" },
        { cat: "Journées du Patrimoine", price: "6 €" },
      ],
    },
    partenaires: {
      eyebrow: "À proximité",
      title: "Nos Partenaires",
      visitSite: "Visiter le site →",
      items: [
        {
          type: "Loisirs",
          name: "Aventures en Haute-Loire",
          desc: "Parc aventure en trois parties : accrobranche pour les grands, Village des Gaulois pour les enfants. Snack sur place. Deux parties situées en face du château.",
          link: null,
        },
        {
          type: "Hébergement",
          name: "Camping de la Rochelambert",
          desc: "Situé à proximité du château, entre la Via Bolena et la rivière la Borne. Concerts le mardi soir en été, piscine couverte et nombreuses activités.",
          link: null,
        },
        {
          type: "Hébergement",
          name: "Camping du Plan d'Eau",
          desc: "Situé à Céaux-d'Allègre, entre la Borne et un plan d'eau. Brocantes, concerts et activités diverses pendant la saison.",
          link: null,
        },
        {
          type: "Hébergement",
          name: "Camping de Bouthezard",
          desc: "Le Puy-en-Velay — Camping nature idéal pour explorer la région volcanique de la Haute-Loire.",
          link: "https://www.aquadis-loisirs.com/camping-nature/camping-du-puy-en-velay",
        },
      ],
    },
    footer: {
      tagline:
        "Un voyage à travers dix siècles d'histoire en Haute-Loire. Bâti à même la roche volcanique, sur les hauteurs de Saint-Paulien.",
      since: "Depuis 1074",
      navigation: "Navigation",
      contact: "Contact",
      phone: "Téléphone / SMS",
      address: "Adresse",
      addressLine1: "Château de La Rochelambert",
      addressLine2: "43350 Saint-Paulien",
      near: "À 15 min du Puy-en-Velay",
      bottom: "Fondé en 1074 par Pierre de la Rochelambert",
      navLinks: [
        { label: "Histoire",     href: "#histoire" },
        { label: "Galerie",      href: "#galerie" },
        { label: "La Visite",    href: "#visite" },
        { label: "Informations", href: "#informations" },
        { label: "Partenaires",  href: "#partenaires" },
      ],
    },
  },

  en: {
    nav: {
      histoire: "History",
      galerie: "Gallery",
      visite: "The Visit",
      informations: "Practical Info",
      contact: "Contact",
    },
    hero: {
      location: "Haute-Loire · Saint-Paulien",
      subtitle: "A journey through ten centuries of history",
      cta1: "Plan your visit",
      cta2: "History of the castle",
      scroll: "Scroll",
    },
    stats: [
      { value: "1074", label: "Year of foundation",      animated: false },
      { value: "10",   label: "Centuries of history",    animated: true  },
      { value: "4",    label: "Guided visits / day",     animated: true  },
      { value: "15",   label: "km from Le Puy-en-Velay", animated: true  },
    ],
    histoire: {
      eyebrow: "Since 1074",
      title: "Ten centuries of history",
      lead: "Built upon volcanic rock, on the foundations of an ancient inn from Antiquity",
      intro:
        "The first known lord of the estate was the knight Pierre de la Rochelambert in 1074. His main role was to control the ancient Julius Caesar road that ran below, serving as a passage on the route to Santiago de Compostela.",
      imgCaption: "Château de la Rochelambert · Haute-Loire",
      postalCaption: "Antique postcard of the Château de la Rochelambert",
      timeline: [
        {
          year: "1074",
          title: "Foundation",
          desc: "Pierre de la Rochelambert, first known lord, controls the Julius Caesar road and the passage to Santiago de Compostela.",
        },
        {
          year: "August 1562",
          title: "Protestant attack",
          desc: "Following an attack by Protestant forces, the castle is partially destroyed.",
        },
        {
          year: "17th century",
          title: "Reconstruction",
          desc: "Hélène de Lestrange, wife of the Marquis, has the castle rebuilt. She passes away in 1614 having restored the estate.",
        },
        {
          year: "1922",
          title: "Sale of the estate",
          desc: "The last marquis's daughter sells the castle, ending nearly nine centuries of family ownership.",
        },
        {
          year: "1939",
          title: "M. Bresset, antique dealer",
          desc: "Purchased by M. Bresset, a renowned antique dealer, who adds period pieces that visitors can still discover today.",
        },
      ],
    },
    gallery: {
      eyebrow: "Explore the rooms",
      title: "Gallery",
      items: [
        { title: "Guards' Hall",           subtitle: "The guards' salon" },
        { title: "The Armour",             subtitle: "Arms and armour collection" },
        { title: "The Chapel",             subtitle: "A place of ancestral worship" },
        { title: "The Palm Sunday Christ", subtitle: "Life-size sculpture" },
        { title: "Hélène de Lestrange Hall", subtitle: "Wooden sculpture" },
        { title: "The Park Tower",         subtitle: "A tower in the park" },
        { title: "George Sand's Chamber",  subtitle: "The novelist and Haute-Loire" },
        { title: "The Pianola",            subtitle: "19th century mechanical instrument" },
        { title: "Guards' Hall",           subtitle: "Medieval sculpture" },
      ],
    },
    georgeSand: {
      eyebrow: "A celebrated figure",
      quote:
        "Captivated by the volcanic landscapes and medieval ruins of Haute-Loire, the celebrated novelist found deep inspiration for her pastoral novels.",
      body: "The castle's collections preserve the memory of these literary and artistic figures who left their mark on the history of the region in the 19th century.",
      century: "19th century",
    },
    visite: {
      eyebrow: "A journey through time",
      title: "The Visit",
      lead: "Armour, swords, medieval tools, sculptures, tapestries and Renaissance paintings — visitors of all ages discover the many stories held within the castle walls.",
      features: [
        {
          title: "Armour & Medieval Weapons",
          desc: "A remarkable collection of medieval arms and armour, carefully preserved through the centuries.",
        },
        {
          title: "Tapestries & Paintings",
          desc: "Magnificent tapestries and Renaissance paintings adorn the castle's rooms.",
        },
        {
          title: "Sculptures & Period Furniture",
          desc: "Rare pieces collected by M. Bresset, a renowned antique dealer, complete the collection.",
        },
      ],
      newBadge: "New",
      newText: "a new part of the castle",
      newDesc: ", previously closed to the public, is now open to visitors.",
      galleryEyebrow: "Explore the rooms",
      galleryTitle: "Gallery",
    },
    informations: {
      eyebrow: "Plan your visit",
      title: "Practical Information",
      scheduleTitle: "Opening hours",
      summerPeriod: "1 April → 31 October",
      summerDays: "Tuesday to Sunday",
      winterPeriod: "1 November → 31 March",
      winterDays: "Wednesday to Sunday",
      pricesTitle: "Admission prices",
      paymentNote: "Cash or cheque only.",
      groupNote: "Group guided tours can be booked outside opening hours upon request.",
      tarifs: [
        { cat: "Adults",                 price: "€8" },
        { cat: "Children (5–12 years)",  price: "€6" },
        { cat: "Children (under 5)",     price: "Free" },
        { cat: "Groups (8 min.)",        price: "€7" },
        { cat: "Heritage Days",          price: "€6" },
      ],
    },
    partenaires: {
      eyebrow: "Nearby",
      title: "Our Partners",
      visitSite: "Visit website →",
      items: [
        {
          type: "Activities",
          name: "Aventures en Haute-Loire",
          desc: "Adventure park in three areas: tree-top climbing for adults, Gaulish village for children. Snack bar on-site. Two areas located opposite the castle.",
          link: null,
        },
        {
          type: "Accommodation",
          name: "Camping de la Rochelambert",
          desc: "Located next to the castle, between the Via Bolena and the river la Borne. Tuesday evening concerts in summer, indoor pool and many activities.",
          link: null,
        },
        {
          type: "Accommodation",
          name: "Camping du Plan d'Eau",
          desc: "Located in Céaux-d'Allègre, between the Borne river and a lake. Flea markets, concerts and various activities throughout the season.",
          link: null,
        },
        {
          type: "Accommodation",
          name: "Camping de Bouthezard",
          desc: "Le Puy-en-Velay — A nature campsite ideal for exploring the volcanic region of Haute-Loire.",
          link: "https://www.aquadis-loisirs.com/camping-nature/camping-du-puy-en-velay",
        },
      ],
    },
    footer: {
      tagline:
        "A journey through ten centuries of history in Haute-Loire. Built upon volcanic rock, above the village of Saint-Paulien.",
      since: "Since 1074",
      navigation: "Navigation",
      contact: "Contact",
      phone: "Phone / SMS",
      address: "Address",
      addressLine1: "Château de La Rochelambert",
      addressLine2: "43350 Saint-Paulien",
      near: "15 min from Le Puy-en-Velay",
      bottom: "Founded in 1074 by Pierre de la Rochelambert",
      navLinks: [
        { label: "History",          href: "#histoire" },
        { label: "Gallery",          href: "#galerie" },
        { label: "The Visit",        href: "#visite" },
        { label: "Practical Info",   href: "#informations" },
        { label: "Partners",         href: "#partenaires" },
      ],
    },
  },
} as const;

export type Translations = (typeof translations)[Lang];
