/**
 * The Spa at Stone Creek — copied from reference/content.md (site /spa + Spa Menu PDF "11.25").
 * Durations and descriptions appear only where the menu states them.
 */

export type SpaService = {
  name: string;
  /** One line from the menu, when it has one. */
  note?: string;
  /** The treatment description, verbatim from /spa (claims edits logged in reference/content.md). */
  description?: string;
  /** Each option is a duration/price pair; duration is omitted when the menu doesn't state one. */
  options: { duration?: string; price: string }[];
};

export type SpaCategory = {
  id: string;
  title: string;
  intro?: string;
  services: SpaService[];
};

export const spaMenu: SpaCategory[] = [
  {
    id: "massages",
    title: "Massages",
    services: [
      {
        name: "Stone Creek Signature",
        description:
          "Intended to rebalance and refresh the body and mind, our Signature massage utilizes customized pressure (excluding deep tissue) and a variety of techniques to address individual preferences and concerns. Arnica gel, moisture-rich creams, pure essential oils, and a host of exclusive pampering perks entice the senses, creating an experience unlike any other.",
        options: [{ duration: "60 min", price: "$120" }, { duration: "90 min", price: "$165" }],
      },
      {
        name: "Deep Tissue",
        description:
          "For clients seeking deep tissue, this skillful massage encompasses the most current practices in restorative wellness and combines a myriad of advanced techniques, including deep tissue work, dynamic and static cupping, myofascial release, sports massage, stretching, and range of motion protocols to accelerate recovery and encourage proactive preventative care in active individuals.",
        options: [{ duration: "60 min", price: "$130" }, { duration: "90 min", price: "$175" }],
      },
      {
        name: "Warm Embrace Hot Stone",
        description:
          "Melt into the ultimate dose of cozy, comforting full-body relaxation with our therapeutic hot stone massage.",
        options: [{ duration: "60 min", price: "$135" }],
      },
      {
        name: "Delicate Balance Prenatal",
        description:
          "Designed specifically for expectant mothers, this massage utilizes maternity pillows and safe, soothing techniques to help you achieve the relaxation and comfort your body craves. Please note this massage may only be performed after the first trimester.",
        options: [{ duration: "60 min", price: "$135" }, { duration: "90 min", price: "$180" }],
      },
      {
        name: "Bond in Bliss Couples",
        description:
          "Our Signature massage performed side-by-side for you and your most treasured loved one. Enjoy a complimentary glass of champagne and customized pressure for you and your guest of choice. Available for any occasion. Consult with the spa desk to add lunch or a special treat to your visit, available upon request at an additional cost.",
        options: [{ duration: "60 min", price: "$260+" }],
      },
      {
        name: "Express Reset",
        description:
          "A combination of massage, stretching, and pressure point therapies to create a revitalizing treatment focused on your choice of the feet, hands, or neck and shoulders.",
        options: [{ duration: "45 min", price: "$100" }],
      },
    ],
  },
  {
    id: "facials",
    title: "Facials",
    intro: "Every facial includes a neck and shoulder massage.",
    services: [
      {
        name: "Stone Creek Signature",
        description:
          "Performed by our highly-skilled estheticians, this facial is fully tailored to you and your skincare goals. Equal parts pampering and results-oriented, enjoy a custom skin analysis and a divine blend of advanced skincare, tools, techniques, pure essential oils and focused massage, all based on your skin type and individual concerns. Personalize your experience further with home care recommendations hand-picked by your esthetician from our Spa exclusive professional skincare lines.",
        options: [{ duration: "60 min", price: "$105" }],
      },
      {
        name: "Oncology Friendly",
        description:
          "Our gentle touch and soothing products help calm and restore inflamed skin. This treatment includes a cooling massage to reduce puffiness and promote relaxation. Inspired by delicate facial treatments, it’s suitable for all skin types, especially sensitive or compromised skin.",
        options: [{ duration: "60 min", price: "$130" }],
      },
      {
        name: "Radiant Peel",
        description:
          "This multi-step treatment is designed to increase cell turnover and rejuvenate the skin. Consult with an esthetician about how this treatment can bring you closer to your skin goals. Please discontinue use of retinol 3 days prior to this service.",
        options: [{ duration: "60 min", price: "$130" }],
      },
      {
        name: "Diamond Dermabrasion",
        description:
          "This service utilizes a diamond-tipped wand with adjustable suction to deeply exfoliate the top layer of skin and decrease visible signs of aging such as dullness, discoloration and fine lines. The result is glowing, more youthful skin.",
        options: [{ duration: "60 min", price: "$130" }],
      },
      {
        name: "Dermaplaning",
        description:
          "Dermaplaning involves the gentle removal of dead skin cells and fine hair from the surface of skin via a steel blade. The result is brighter, smoothed skin and better product absorption.",
        options: [{ duration: "60 min", price: "$135" }],
      },
      {
        name: "Face Lift",
        description:
          "A few steps above our Signature experience, this 75-minute facial is indulgent. Our customized protocol is elevated by the addition of a renewing jelly mask, and a warming exfoliating hand treatment. Perfect for special occasions.",
        options: [{ duration: "75 min", price: "$135" }],
      },
      {
        name: "Osmosis Revitapen",
        description:
          "A no-needle alternative to microneedling. This treatment utilizes Nano technology to enhance product absorption while stimulating collagen production, without discomfort or inflammation of the skin. Using medical-grade skincare, this treatment is perfect for all skin types.",
        options: [{ duration: "60 min", price: "$195" }],
      },
      {
        name: "Hydroglow",
        description:
          "Our deep cleansing hydro-dermabrasion is designed to refine pores, deliver nourishment deep into the skin and provide maximum results. Combined with a complimentary oxygen infusion, highly concentrated serums, and our signature pampering perks, this treatment is the ultimate reboot for your skin.",
        options: [{ duration: "60 min", price: "$235" }],
      },
    ],
  },
  {
    id: "facial-treatments",
    title: "Facial Treatments",
    intro:
      "Dermaplaning and Diamond Dermabrasion are also available as 30-minute treatments. Lift & Tint: accentuate your natural beauty with our tinting and lifting services. We tint brows for added definition, tint lashes for rich depth, and lift lashes for a longer, fuller look—perfect for effortless, everyday elegance.",
    services: [
      { name: "Dermaplaning", options: [{ duration: "30 min", price: "$85" }] },
      { name: "Diamond Dermabrasion", options: [{ duration: "30 min", price: "$80" }] },
      { name: "Brow Tinting", options: [{ price: "$34" }] },
      { name: "Lash Tinting", options: [{ price: "$40" }] },
      { name: "Lash Lifting", options: [{ price: "$60" }] },
    ],
  },
  {
    id: "body",
    title: "Body",
    services: [
      {
        name: "Ultimate Renewal Wrap",
        description:
          "Unwind with this luxurious skin-renewing wrap treatment. This service features an exhilarating full-body exfoliation, a purifying seaweed gel mask that nourishes skin, cleansing warm steam towels and a rich moisturizer application to lock in hydration. You will arise feeling invigorated and your skin velvety soft after this 60-minute reset.",
        options: [{ duration: "60 min", price: "$135" }],
      },
      {
        name: "Pure Hydration Ritual",
        description:
          "This service is an elevated treatment that incorporates the unique sensory experience of a Vichy Shower for a lush treat that will leave you feeling fully transformed. Enjoy a revitalizing double exfoliation followed by a cascade of warm water from the Vichy Shower that gently massages as it pours, and end with an enriching body lotion to quench and seal your softened skin.",
        options: [{ duration: "60 min", price: "$145" }],
      },
    ],
  },
  {
    id: "nails",
    title: "Nail Services",
    services: [
      {
        name: "Northshore Manicure",
        description:
          "Our version of a classic manicure – this service includes detailed shaping, meticulous cuticle care and a relaxing lotion application. Personalize your manicure with either a natural buff-to-shine finish or select a signature shade from our line of professional, quick-dry, vegan polish.",
        options: [{ price: "$45" }],
      },
      {
        name: "Northshore Pedicure",
        description:
          "Complementing our Northshore Manicure is a treat for weary feet. Shaping, softening, and moisturizing massage revitalize rough, achy soles. Top off your service with a sleek polish from our professional collection of trendy, chic shades that boasts quick-dry, non-toxic formulas.",
        options: [{ price: "$60" }],
      },
      {
        name: "Stone Creek Manicure",
        description:
          "A deluxe experience for those desiring extra attention and care. With the addition of an exfoliating scrub, soothing wrap with infused warm steam towels, and a paraffin treatment, this service will elevate your aesthetic and resolve stress and tension with pampered perfection.",
        options: [{ price: "$60" }],
      },
      {
        name: "Stone Creek Pedicure",
        description:
          "Unwind with dedicated downtime for your feet. By pairing our exceptional foot-care protocol with a hydrating mask, comforting steamed towel wrap, and paraffin treatment, this experience provides a dazzling result.",
        options: [{ price: "$80" }],
      },
      {
        name: "Gel Manicure",
        description: "Enhance your Northshore Manicure with a gel polish application for longer-lasting glam.",
        options: [{ price: "$60" }],
      },
    ],
  },
  {
    id: "hair-removal",
    title: "Hair Removal",
    intro:
      "Our professional waxing services offer gentle and effective hair removal for the face, arms, and legs, leaving your skin soft and beautifully refreshed. Call The Spa for face, arm and leg waxing prices.",
    services: [
      { name: "Brow Wax", options: [{ price: "$25" }] },
      { name: "Bikini Wax", options: [{ price: "$45" }] },
    ],
  },
];

export const spaPackages = [
  {
    name: "Signature Creekside Retreat",
    price: "$480",
    includes: ["Signature Massage", "Facial", "Manicure", "Pedicure"],
    image: {
      src: "/images/spa-guests-robes-champagne.jpg",
      alt: "Two guests in Stone Creek robes toasting with champagne in the spa",
    },
  },
  {
    name: "Creekside Renewal Ritual",
    /** The club asked (2026-12-23) not to publish this package's price; the Spa Menu PDF lists $470. */
    price: "Call The Spa",
    includes: ["Facelift Facial", "Pure Hydration Ritual", "Stone Creek Pedicure"],
    image: {
      src: "/images/spa-whirlpool-robe.jpg",
      alt: "A smiling guest in a Spa at Stone Creek robe holding a smoothie beside the whirlpool",
    },
  },
];

export const spaAmenities = [
  {
    name: "Cold Plunge",
    detail:
      "Refresh your senses with a revitalizing dip in our Cold Plunge pool—perfect for resetting your body and mind. In both the men’s and women’s adult locker rooms.",
    image: {
      src: "/images/spa-plunge-pool-robes.jpg",
      alt: "Two guests in white robes sitting with their feet in the tiled plunge pool",
    },
  },
  {
    name: "Wet Sauna",
    detail:
      "Breathe deeply and unwind in our eucalyptus-infused Wet Sauna, where relaxation meets rejuvenation for a truly calming experience.",
    image: {
      src: "/images/locker-room-wet-sauna.jpg",
      alt: "The tiled wet sauna in the adult locker room, with mosaic benches and wall sconces",
    },
  },
  {
    name: "Whirlpool",
    detail: "Soothe tired muscles and soak in serenity with a blissful session in our temperature-regulated Whirlpool.",
    image: {
      src: "/images/locker-room-whirlpool.jpg",
      alt: "Two members relaxing in the tiled whirlpool of the adult locker room",
    },
  },
] as const;

/** Google reviews quoted on /spa (verbatim, including the site's ellipses). */
export const spaReviews = [
  {
    quote:
      "Today was my second massage at Stone Creek, Mrs Elaine was top tier, very kind friendly and welcoming… spa area very clean with relaxing music… Feeling relaxed, rejuvenated, and stress free.",
    attribution: "Emilie C., Google Review",
    image: { src: "/images/spa-hot-stone-massage.jpg", alt: "A hot stone massage by candlelight in a spa treatment room" },
  },
  {
    quote:
      "I had a great experience at Stone Creek Spa. The atmosphere is very relaxing, and the staff is very nice and professional. My massage was so relaxing!",
    attribution: "Cindy S., Google Review",
    image: { src: "/images/spa-vanity-robes-mirror.jpg", alt: "Spa guests in robes and towel turbans at the locker-room vanity" },
  },
  {
    quote:
      "The Spa at Stone Creek is wonderful. I had one of the best massages I've ever had. Highly recommend booking a massage with Ryan…",
    attribution: "Bridgette O., Google Review",
    image: { src: "/images/spa-guest-robe-smoothie.jpg", alt: "A spa guest in a white robe sipping a smoothie beside the whirlpool" },
  },
];

/** Online booking and gift cards (Mindbody), exactly as linked from the club's current /spa page. */
export const spaLinks = {
  book: "https://clients.mindbodyonline.com/ASP/su1.asp?studioid=594095&tg=&vt=&lvl=&stype=&view=&trn=0&page=&catid=&prodid=&date=12%2f30%2f2024&classid=0&prodGroupId=&sSU=&optForwardingLink=&qParam=&justloggedin=&nLgIn=&pMode=0&loc=1",
  giftCards: "https://clients.mindbodyonline.com/ASP/main_shop.asp?studioid=594095&tg=&vt=&lvl=&stype=42&view=&trn=0&page=&catid=&prodid=&date=12%2f13%2f2024&classid=0&prodGroupId=&sSU=&optForwardingLink=&qParam=&justloggedin=&nLgIn=&pMode=2&loc=1",
  /** Group booking inquiry form embedded on the club's current /spa_parties page (Microsoft Forms). */
  groupInquiry: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=5cmaZfnGBEWTKF_iv4e82RHb_SkL9SVJl09jggCbyJ5UQ0c2MkFUSUpXVjNRODY4S041SkhQMFJMQi4u",
};

export const spaDirector = { name: "Amy Boothe", title: "Spa Director" };

/** Cancellation policy, wording from the Spa Director (2026-12-23). */
export const spaCancellationPolicy =
  "Services canceled or modified within 24 hours of their scheduled service time are subject to being charged for the full service.";

export const spaInstagram = { handle: "@thespaatstonecreek", href: "https://www.instagram.com/thespaatstonecreek/" };
