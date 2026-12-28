/**
 * Shared site facts. Every value is copied from reference/content.md —
 * add nothing here that isn't there. Missing facts stay "[TBD]".
 */

export const site = {
  name: "Stone Creek Club & Spa",
  tagline: "Your Everyday Getaway",
  positioning: "The Northshore Sports Resort",
  address: {
    street: "1201 Ochsner Blvd",
    city: "Covington",
    state: "LA",
    zip: "70433",
  },
  email: "info@stonecreekclubandspa.com",
  phones: {
    main: { label: "Main", display: "985.801.7100", tel: "+19858017100" },
    membership: { label: "Membership", display: "985.801.7117", tel: "+19858017117" },
    childcare: { label: "Childcare", display: "985.801.7132", tel: "+19858017132" },
    spa: { label: "The Spa", display: "985.801.7120", tel: "+19858017120" },
    cafe: { label: "Café to-go", display: "985.801.7135", tel: "+19858017135" },
  },
  memberLoginUrl: "https://stonecreek.clubautomation.com/",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3439.4434628295303!2d-90.1424528!3d30.451874999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86275cba57bc2def%3A0xa9b8a06b62f4b785!2sStone%20Creek%20Club%20and%20Spa!5e0!3m2!1sen!2sus!4v1735686951690!5m2!1sen!2sus",
  virtualTourVideoId: "ONwzG9uqJNU",
  opened: 2009,
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Membership", href: "/membership" },
  { label: "Training", href: "/training" },
  { label: "Group Fitness", href: "/group-fitness" },
  { label: "Tennis", href: "/tennis" },
  { label: "Spa", href: "/spa" },
  { label: "Kids", href: "/kids" },
  { label: "Café", href: "/cafe" },
];

export const secondaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/stonecreekclubspa/" },
  { label: "Instagram", href: "https://www.instagram.com/stonecreekclubandspa/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/stone-creek-club-and-spa/" },
  { label: "YouTube", href: "https://www.youtube.com/@stonecreekclubandspa" },
];

export const awardsLine =
  "Stone Creek Club & Spa is a proud member of The Health & Fitness Association & iSpa. Winner of “The Northshore’s Best” Health Club, Tennis Courts & Pilates (Sophisticated Woman Magazine). Winner of The Edge Readers’ Poll — Best Spa, Tennis Courts & Personal Trainer.";

export type HoursRow = { days: string; hours: string };
export type HoursSchedule = { id: string; venue: string; rows: HoursRow[]; condensed: string };

export const hours: HoursSchedule[] = [
  {
    id: "club",
    venue: "The Club",
    rows: [
      { days: "Monday – Thursday", hours: "4:45 AM – 9:00 PM" },
      { days: "Friday", hours: "4:45 AM – 8:00 PM" },
      { days: "Saturday", hours: "7:00 AM – 6:00 PM" },
      { days: "Sunday", hours: "8:00 AM – 6:00 PM" },
    ],
    condensed: "Mon–Thu 4:45a–9p · Fri 4:45a–8p · Sat 7a–6p · Sun 8a–6p",
  },
  {
    id: "spa",
    venue: "The Spa",
    rows: [
      { days: "Monday", hours: "9:00 AM – 5:00 PM" },
      { days: "Tuesday – Thursday", hours: "9:00 AM – 7:00 PM" },
      { days: "Friday", hours: "9:00 AM – 5:00 PM" },
      { days: "Saturday", hours: "9:00 AM – 4:00 PM" },
      { days: "Sunday", hours: "Closed" },
    ],
    condensed: "Mon 9a–5p · Tue–Thu 9a–7p · Fri 9a–5p · Sat 9a–4p · Sun closed",
  },
  {
    id: "pebble-creek",
    venue: "Pebble Creek",
    rows: [
      { days: "Monday – Thursday", hours: "8:00 AM – 8:00 PM" },
      { days: "Friday", hours: "8:00 AM – 6:00 PM" },
      { days: "Saturday", hours: "8:00 AM – 3:00 PM" },
      { days: "Sunday", hours: "9:00 AM – 2:00 PM" },
    ],
    condensed: "Mon–Thu 8a–8p · Fri 8a–6p · Sat 8a–3p · Sun 9a–2p",
  },
  {
    id: "cafe",
    venue: "The Café",
    rows: [
      { days: "Monday – Thursday", hours: "6:00 AM – 8:00 PM" },
      { days: "Friday", hours: "6:00 AM – 7:30 PM" },
      { days: "Saturday", hours: "Counter 7:00 AM – 5:00 PM · Kitchen 7:30 AM – 5:00 PM" },
      { days: "Sunday", hours: "Counter 8:00 AM – 5:00 PM · Kitchen 8:30 AM – 5:00 PM" },
    ],
    condensed: "Mon–Thu 6a–8p · Fri 6a–7:30p · Sat 7a–5p · Sun 8a–5p",
  },
];

export type Stat = { value: string; label: string; detail: string; labelFirst?: boolean };

export const stats: Stat[] = [
  {
    value: "19",
    label: "Courts",
    detail: "14 tennis courts (9 clay Hydro-Courts, 5 hard) + 4 pickleball + 1 lighted practice court",
  },
  {
    value: "25",
    label: "Meters",
    detail: "6-lane heated saltwater lap pool, plus a resort-style pool with zero-entry beach and spray features",
  },
  {
    value: "80+",
    label: "Classes",
    detail: "Complimentary group fitness every week across 5 studios",
  },
  {
    value: "2009",
    label: "Since",
    labelFirst: true,
    detail: "Privately owned, in Covington on the Northshore",
  },
];

export const testimonials = {
  carla: {
    quote:
      "I can't call it a gym, because that would be an understatement… From the moment you walk in, you know you're somewhere special.",
    attribution: "Carla W., via Yelp",
  },
  spaReviews: [
    {
      quote:
        "The Spa at Stone Creek is wonderful. I had one of the best massages I've ever had.",
      attribution: "Bridgette O., Google Review",
    },
    {
      quote:
        "I had a great experience at Stone Creek Spa. The atmosphere is very relaxing, and the staff is very nice and professional.",
      attribution: "Cindy S., Google Review",
    },
  ],
};

/** Interest options from the live "Request More Information" form. */
export const visitInterests = ["Tennis & Pickleball", "Childcare"];

/** Options from the live form's "How'd You Hear About Us?" field. */
export const referralSources = ["Facebook", "Instagram", "Direct Mail", "Friend or Family", "Google"];

export type Amenity = {
  label: string;
  title: string;
  image: { src: string; alt: string };
  href?: string;
};

/** Amenity rail. Titles are facts from content.md; labels are UI categories. */
export const amenities: Amenity[] = [
  { label: "Tennis & Pickleball", title: "19 Lit Courts", href: "/tennis", image: { src: "/images/tennis-hard-courts-aerial.jpg", alt: "Blue and green hard courts lined with Stone Creek windscreens and tall pines" } },
  { label: "Aquatics", title: "25-Meter Saltwater Lap Pool", image: { src: "/images/lap-pool-swimmer.jpg", alt: "A swimmer doing laps in the six-lane saltwater lap pool" } },
  { label: "Aquatics", title: "Resort Style Pool", href: "/kids", image: { src: "/images/resort-pool-splash-zone.jpg", alt: "Resort pool splash zone with spray features under blue umbrellas and tall pines" } },
  { label: "Fitness", title: "80+ Weekly Classes", href: "/group-fitness", image: { src: "/images/group-fitness-studio-class.jpg", alt: "A group fitness class lifting weighted balls overhead in a sunlit studio" } },
  { label: "Fitness", title: "Pilates Reformer Studio", href: "/training#pilates", image: { src: "/images/pilates-reformer-studio.jpg", alt: "Three women working out on Pilates Reformers in the Stone Creek studio" } },
  { label: "Wellness", title: "The Spa at Stone Creek", href: "/spa", image: { src: "/images/spa-relaxation-lounge.jpg", alt: "Guests in robes resting on loungers in the spa relaxation lounge" } },
  { label: "Recovery", title: "Adult Locker Rooms", image: { src: "/images/womens-locker-room-vanity.jpg", alt: "Women's locker room vanity with mirrors and upholstered stools" } },
  { label: "Family", title: "Pebble Creek Childcare", href: "/kids", image: { src: "/images/pebble-creek-movie-area.jpg", alt: "Colorful kid-sized seating in the Pebble Creek movie area" } },
  { label: "Dining", title: "The Café at Stone Creek", href: "/cafe", image: { src: "/images/cafe-dining-room.jpg", alt: "The café dining room with orange chairs and pendant lights" } },
];

/** Verbatim from the current /amenities page (which redirects to /#amenities). */
export const amenitiesIntro =
  "Stone Creek Club and Spa offers elite amenities, including hydro beds, wet saunas, a cold plunge, temperature-regulated saltwater pools, whirlpools, and state-of-the-art fitness and recovery facilities, all designed to provide an unparalleled wellness experience.";

export const amenityDetails: { title: string; description: string }[] = [
  {
    title: "Temperature-Regulated Lap Pool",
    description:
      "The 25-meter, 6-lane lap pool, treated with saltwater, is crafted to reduce wave turbulence, enhance swimming performance, and support low-impact lane walking. The water temperature is consistently maintained throughout the year.",
  },
  {
    title: "Resort Style Pool",
    description:
      "The resort style pool is ideal for families with young children, open throughout the year, and features salt water. Lifeguards are on duty starting just before Memorial Day and remain until Labor Day.",
  },
  {
    title: "Adult Locker Rooms",
    description:
      "With top-notch wet saunas, invigorating cold plunges, relaxing whirlpools, a premium selection of hair and body products, and soft towels, we provide everything you need to prepare for a productive day at work or an enjoyable evening with friends.",
  },
  {
    title: "Pro Shop",
    description:
      "We offer premium activewear brands such as Lululemon and Tasc Performance, along with racquets and other apparel, ensuring you have stylish and high-performance gear you adore.",
  },
  {
    title: "The Movement Science Center",
    description:
      "Located in Stone Creek’s lobby, the Movement Science Center offers outpatient therapy. Their licensed Doctors of Physical Therapy specialize in orthopedics, women’s health, sports therapy, pain management, aquatics, custom orthotics, and clinical biomechanics.",
  },
  {
    title: "Lifestyle Nutrition by Ochsner Health",
    description:
      "Peyton Cherry, MS, RD, LDN, is an Ochsner Lifestyle Nutritionist available at Stone Creek. She offers one-on-one nutrition consultations for all ages, Monday through Thursday, 7:30 AM to 4:30 PM. To schedule, call (504) 736-4610 or email nutrition@ochsner.org.",
  },
];

export type Membership = { name: string; rate: string; covers: string; enrollment: string };

/** Rates from /membership-rates (plus tax). */
export const memberships: Membership[] = [
  {
    name: "Individual",
    rate: "$165",
    covers: "One adult 18 or older, with full access to all facilities, programs, and services of the club.",
    enrollment: "$600",
  },
  {
    name: "Couple",
    rate: "$272",
    covers: "One adult 18 or older and another individual from the same household (adult or child).",
    enrollment: "$800",
  },
  {
    name: "Family",
    rate: "$339",
    covers:
      "Up to two adults over 18 in the same household, and all dependents under 21 (under 24 if a full-time student).",
    enrollment: "$1,100",
  },
];

export const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=Stone+Creek+Club+and+Spa%2C+1201+Ochsner+Blvd%2C+Covington%2C+LA+70433";

export type TeamMember = { name: string; title: string; email?: string; photo?: string };

/** Member Services team as listed on /membership (2026-10-15), updated by the club 2026-12-23: Membership Director added, Michelle Gaudet and Claudia Guidry removed, Brennan Blossman added. */
export const memberServicesTeam: TeamMember[] = [
  { name: "Ryan Lewis", title: "Membership Director", email: "ryanl@stonecreekclubandspa.com" },
  { name: "Julie Rideau", title: "Member Services Representative", email: "JulieR@stonecreekclubandspa.com", photo: "/images/staff/julie-rideau.jpg" },
  { name: "Robyn Ferguson", title: "Member Services Representative", email: "RobynF@stonecreekclubandspa.com", photo: "/images/staff/robyn-ferguson.jpg" },
  { name: "Ava Smith", title: "Member Services Representative", email: "AvaS@stonecreekclubandspa.com", photo: "/images/staff/ava-smith.jpg" },
  { name: "Jordan Schaefer", title: "Member Services Representative", email: "JordanS@stonecreekclubandspa.com", photo: "/images/staff/jordan-schaefer.jpg" },
  // Added by the club 2026-12-23; title, email and photo to come.
  { name: "Brennan Blossman", title: "[TBD]" },
];

/** `placeholder` describes the photo still needed when there is no `image`. */
export type Benefit = { title: string; image?: { src: string; alt: string }; placeholder?: string };

/**
 * New Member Benefits from /membership-rates; the FITCORE class is its own benefit (club, 2026-12-23).
 * Shown as five for now (2026-12-23): The Movement Science Center consultation is held back.
 * Club Consultation uses a clubhouse photo until the club has one of a consultation.
 */
export const newMemberBenefits: Benefit[] = [
  {
    title: "Club Consultation",
    image: { src: "/images/clubhouse-entrance.jpg", alt: "The Stone Creek clubhouse entrance" },
  },
  {
    title: "2 One Hour Personal Training Sessions",
    image: {
      src: "/images/personal-training-bench-press.jpg",
      alt: "A Stone Creek trainer spotting a member's barbell press on the fitness floor",
    },
  },
  {
    title: "One Complimentary FITCORE Class",
    image: { src: "/images/pilates-reformer-studio.jpg", alt: "Members working out on reformers in the Pilates Reformer Studio" },
  },
  {
    title: "Tennis or Pickleball Assessment",
    image: { src: "/images/tennis-adult-forehand-evening.jpg", alt: "A member hitting a forehand on a lit court in the evening" },
  },
  {
    title: "Complimentary Enhancement on Your First Service in The Spa",
    image: { src: "/images/spa-hot-stone-massage.jpg", alt: "A hot stone massage in The Spa at Stone Creek" },
  },
];

export const trainAwayCopy =
  "Stone Creek members may enjoy discounted guest privileges when traveling out of town, thanks to our partnership with the Health & Fitness Association Passport Program & TrainAway. Simply download the free TrainAway app, enter your invitation code (provided by Member Services), search for a club in the town you're visiting, and purchase your discounted pass(es).";

export const virtualTourUrl = "https://www.youtube.com/watch?v=ONwzG9uqJNU";

export type MenuGroup = { label: string; href: string; links: NavLink[] };

/** Full-screen menu: numbered groups. Sub-links point at section anchors on each page. */
export const menuGroups: MenuGroup[] = [
  {
    label: "Membership",
    href: "/membership",
    links: [
      { label: "Rates & Enrollment", href: "/membership#rates" },
      { label: "New Member Benefits", href: "/membership#benefits" },
      { label: "Member Guide", href: "/membership#member-guide" },
      { label: "Member Services", href: "/membership#team" },
      { label: "Schedule a Visit", href: "/membership#visit" },
    ],
  },
  {
    label: "Training",
    href: "/training",
    links: [
      { label: "Personal Training", href: "/training#training" },
      { label: "SHIFT Studio", href: "/training#shift" },
      { label: "SHIFT Schedule", href: "/training#shift-schedule" },
      { label: "Fascial Stretch Therapy (FST)", href: "/training#fst" },
      { label: "Pilates & FITCORE", href: "/training#pilates" },
    ],
  },
  {
    label: "Group Fitness",
    href: "/group-fitness",
    links: [
      { label: "Classes & Studios", href: "/group-fitness#classes" },
      { label: "Class Schedule", href: "/group-fitness#schedule" },
      { label: "The Fitness Floor", href: "/group-fitness#fitness-floor" },
    ],
  },
  {
    label: "Tennis & Pickleball",
    href: "/tennis",
    links: [
      { label: "Adult Tennis", href: "/tennis#adult" },
      { label: "Junior Tennis", href: "/tennis#junior" },
      { label: "Pickleball", href: "/tennis#pickleball" },
      { label: "Meet Our Pros", href: "/tennis#pros" },
    ],
  },
  {
    label: "The Spa",
    href: "/spa",
    links: [
      { label: "Spa Menu", href: "/spa#menu" },
      { label: "Spa Amenities", href: "/spa#amenities" },
      { label: "Book a Treatment", href: "/spa#book" },
    ],
  },
  {
    label: "Kids & Family",
    href: "/kids",
    links: [
      { label: "Pebble Creek Childcare", href: "/kids#pebble-creek" },
      { label: "Parent’s Night Out", href: "/kids#parents-night-out" },
      { label: "Birthday Parties", href: "/kids#birthday-parties" },
      { label: "Swim Lessons", href: "/kids#swim" },
    ],
  },
  {
    label: "The Café",
    href: "/cafe",
    links: [
      { label: "Our Menu", href: "/cafe#menu" },
      { label: "Catering", href: "/cafe#catering" },
      { label: "Facility Rentals", href: "/cafe#rentals" },
    ],
  },
  {
    label: "The Club",
    href: "/about",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Hours", href: "/about#hours" },
      { label: "Events", href: "/events" },
      { label: "Employment", href: "/employment" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
