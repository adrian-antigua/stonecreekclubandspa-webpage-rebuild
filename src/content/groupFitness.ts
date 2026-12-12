/**
 * Group fitness class descriptions and the SHIFT Studio — verbatim from reference/content.md
 * (site /group-fitness "Group Fitness Class Descriptions" and the Oct 16, 2026 blog post
 * "New SHIFT Studio", plus the SHIFT schedule effective November 9, 2026).
 */

export type ClassDescription = {
  /** Verbatim description from the club's site. */
  text: string;
  /** Heated-studio note for warm/hot classes. */
  heat?: string;
  /** Booking requirement printed with the description. */
  note?: string;
};

const HOT = "Infrared heat · Hot classes are between 95–105 degrees. You must bring your mat to all heated classes.";
const WARM = "Infrared heat · Warm classes are between 83–93 degrees. You must bring your mat to all heated classes.";

const descriptions = {
  "Aqua Fitness": {
    text: "Improve your strength and cardiovascular endurance with this great workout that puts no stress on your joints.",
  },
  "Barre Burn": {
    text: "This class combines the elegance of ballet with the power of resistance training, using light weights to sculpt lean muscles and boost endurance. Expect precise, low-impact exercises that challenge your core, improve posture, and enhance flexibility—all set to energizing music for a full-body burn. Appropriate for all fitness levels.",
  },
  "Bells & Bands": {
    text: "A unique blend of exercises using resistance bands and BELLS (kettlebells, dumbbells & barbells) to accomplish a full body strength, conditioning & core workout. Tone, burn & sweat it out in 45 minutes flat! A baseline of fitness is needed to perform properly. This workout is intermediate to advanced.",
  },
  "BodyCombat™": {
    text: "Become unleashed in this empowering cardio workout that is inspired by martial arts and draws from a wide array of disciplines such as Karate, Boxing, Tae Kwon Do, Tai Chi, and Muay Tai.",
  },
  "BodyBalance™": {
    text: "(Formerly Bodyflow) An athletic blend of yoga, Pilates, and Tai chi. This workout builds strength and flexibility and leaves you calm and centered.",
  },
  "BodyPump™": {
    text: "“Real Results Real Fast”! Designed for participants of all ages and fitness levels, this resistance training class is guaranteed to give you maximum results in the shortest time. Build strength, burn fat, and have fun.",
  },
  "Boxing Remix": {
    text: "This mixture of bodyweight exercises, cardio intervals, and boxing moves with the heavy bag will leave you feeling accomplished and ready for more! All levels are welcome!",
  },
  "Cardio Sculpt": {
    text: "Cardio intervals combined with strength training segments. A variety of equipment is used for a total body, high-energy workout.",
  },
  BUILT: {
    text: "Get BUILT with a unique blend of strength training exercises using varying bodybuilding techniques & NO choreography - in this class, you will be encouraged to perfect lifting form, push to your limits, and sculpt the body like a pro! Body part focus will change from week to week: First week of the month: Legs/Glutes; 2nd Week: Shoulders/Chest/Triceps; 3rd Week: Back/Biceps; 4th Week: Legs/Quads; 5th Week (if applicable): Core. Appropriate for all fitness levels.",
  },
  "HIIT 45": {
    text: "This exhilarating workout will leave you breathless and sweaty. Cardio intervals of plyometrics, dumbbell work and calisthenics will be followed by short periods of rest to keep your heart rate elevated and blood pumping. Bring a mat! This workout is advanced.",
  },
  "Interval Boot Camp": {
    text: "Are you ready to push yourself outside your comfort zone? This workout consists of a warm-up, various rounds of high-intensity intervals followed by short rest periods, abdominal work, and cool down. A base level of fitness is needed to perform properly. This workout is intermediate to advanced.",
  },
  "Mindful Motion": {
    text: "Reconnect the mind and body in this 45-minute fusion class that combines Tai Chi, yoga, breathwork, and movement. Relieve stress and improve balance/flexibility to realign yourself. Appropriate for all fitness levels.",
  },
  UPLIFT: {
    text: "High energy, full-body workout set to hype music that keeps you motivated from start to finish. With a mix of cardio, strength, and mobility work, UPLIFT is designed for all fitness levels.",
  },
  "Peak Performance": {
    text: "This high-intensity metabolic conditioning and strength workout is designed to push your limits and build the power, stamina, and resilience needed for endurance-based activities or fitness races such as HYROX. Expect a challenging mix of strength training, functional movements, and conditioning circuits that improve muscular endurance and stamina. If you are looking for a group to challenge you and push you to your best, PEAK is for you! Workout format will vary week to week.",
    note: "Registration required. Class will be canceled if there are no registrants 24 hours prior to class time.",
  },
  "Pilates Mat": {
    text: "Focus on the “powerhouse” (abdomen, lower back, and glutes) of the body, breathing, and alignment in this mind-body class based on the principles of Joseph H. Pilates. Improve strength, flexibility, and posture with these strengthening and supportive exercises that stem from the core of the body. All levels are welcome.",
  },
  "Pilates Sculpt": {
    text: "This class not only strengthens and tones but stretches and lengthens areas of the body. Focusing on postural alignment, strengthening and balancing muscles around the spine as well as focusing on core muscles.",
  },
  "Shape & Sculpt": {
    text: "This class is a 45-minute, total body workout with an emphasis on full-body sculpting, tempo, and core training. Weights will be heavy to effectively increase muscle fatigue to shape the body. All levels are welcome!",
  },
  "Stages Cycling": {
    text: "Stages flight is a dynamic multimedia fitness experience where entertainment meets training. This indoor cycling program features an interactive display system that allows each rider to work to their optimal training level individually, rewarding effort at any level!",
    note: "Held in the SHIFT Studio. Reserve a bike in the Stages Studio+ app; reservations open 1 hour before class.",
  },
  "Step & Sculpt": {
    text: "Simple, heart-pumping step aerobics combined with strength training intervals to give you a complete cardio and weights workout. This is an excellent cross-training class for all skill and fitness levels.",
  },
  "Strength & Stretch": {
    text: "Build power and flexibility in one balanced session! This 45-minute class begins with 30 minutes of low-impact strength training to improve muscle tone and endurance and ends with a gentle stretching segment to enhance flexibility, release tension, and promote recovery. Perfect for anyone looking to improve strength, balance, and coordination! Great for beginners or those looking for a low-impact strength option.",
  },
  "Strictly Strength": {
    text: "A full-body strictly strength class that will leave you feeling stronger and confident. Progressive resistance intervals, which may utilize dumbbells, kettlebells, barbells, benches, and BOSU. All levels welcome.",
  },
  "Swim Fit": {
    text: "This workout-oriented swim class focuses on enhancing your technique and endurance in the water. Join us to simply improve stroke efficiency or to train for an upcoming event. All levels are welcome.",
  },
  "The Barre Workout": {
    text: "Barre focuses on engaging specific muscles until they reach fatigue, followed by stretching to create long, lean, and toned muscles.",
  },
  "Total Body Burn": {
    text: "Prepare to work every muscle in this fast and fun 45-minute class! This class will focus on compound movements for power and strength combined with isometric holds for a well-balanced, full body workout. TBB is recommended for all levels and modifications will be given to increase or lower intensity.",
  },
  // Heated yoga program — infrared heat.
  "Warm BodyBalance™": {
    text: "An athletic blend of yoga, Pilates, and Tai Chi focused on building strength and flexibility. The addition of infrared heat will increase circulation, calorie burn, and muscle elasticity.",
    heat: WARM,
  },
  "Warm Bells & Bands": {
    text: "This class will incorporate the use of dumbbells and bands to strength train, build lean muscles, sculpt the body, and burn a lot of calories! The instructor will lead the class through various timed intervals in a controlled temperature studio between 80-84 degrees to increase heart rate and warm the muscles to move faster. The class will end with some glute and/or abdominal work! Come ready to sweat, build, and tone while blasting a lot of calories! SHOES REQUIRED and bring a MAT!",
    heat: "Infrared heat · Studio kept between 80–84 degrees. Shoes required; bring a mat.",
  },
  "Warm Flow Yoga": {
    text: "This practice of flowing posture sequences coordinated with breath will be set to a class temperature of 83-93 degrees. The gentle heat will allow for increased flexibility and circulation in a warm and relaxing environment.",
    heat: WARM,
  },
  "Gentle Yoga": {
    text: "Gentle yoga takes a more restorative approach and combines Iyengar with Yoga therapy to focus on anatomical precision and alignment along with breath work. This class is designed to release areas of chronic tension thereby reducing mental and physical stress for all levels of participants.",
  },
  "Hot Flow Yoga": {
    text: "This practice is a more vigorous flowing sequence of postures coordinated with breath. The addition of infrared heat will provide increased calorie burn, increased stamina, and detoxification. Class temperature will be between 95-105 degrees.",
    heat: HOT,
  },
  "Hot Pilates Sculpt": {
    text: "Focus on the “powerhouse” (abdomen, lower back, and glutes) of the body, breathing, and alignment in this mind-body class based on the principles of Joseph H. Pilates. Improve strength, flexibility, and posture with these strengthening and supportive exercises that stem from the core of the body. All levels are welcome.",
    heat: HOT,
  },
  "Warm & Hot Total Body Fusion": {
    text: "Combined elements of calisthenics, yoga, and Pilates will strengthen and tone all areas of the body while increasing flexibility. Class temperature will be between 83-93 degrees. The addition of infrared heat will increase circulation.",
  },
} satisfies Record<string, ClassDescription>;

/** Schedule names that share a description printed under another name. */
const aliases: Record<string, keyof typeof descriptions> = {
  "Stages Cycling+": "Stages Cycling",
  "Warm Gentle Yoga": "Gentle Yoga",
  "Warm Total Body Fusion": "Warm & Hot Total Body Fusion",
  "Hot Total Body Fusion": "Warm & Hot Total Body Fusion",
};

const heatFor: Record<string, string> = {
  "Warm Gentle Yoga": WARM,
  "Warm Total Body Fusion": WARM,
  "Hot Total Body Fusion": HOT,
};

/** Description for a class name as it appears on the schedule, or undefined. */
export function describeClass(name: string): ClassDescription | undefined {
  const key = (name in descriptions ? name : aliases[name]) as keyof typeof descriptions | undefined;
  if (!key) return undefined;
  const d: ClassDescription = descriptions[key];
  return heatFor[name] ? { ...d, heat: heatFor[name] } : d;
}

export const scheduleReminders = [
  "Warm classes are between 83–93 degrees. Hot classes are between 95–105 degrees.",
  "Yoga mats are not provided: please bring a mat to all Studio III classes.",
  "Do not enter class after the warm-up has begun. This is for your safety!",
  "Please refrain from cell phone usage while taking classes. If you need to text or call, please step out of the studio.",
];

/* ---------------------------------------------------------------- SHIFT Studio */

export type ShiftType = "Cycling" | "Strength";
export type ShiftClass = { time: string; type: ShiftType; coach: string };

export const shiftIntro =
  "Stone Creek’s cycling studio is evolving into SHIFT Studio, a dynamic, multipurpose space that combines the rides you love with energizing small-group training experiences. More variety, more ways to train, and more opportunities to reach your goals.";

export const shiftEffective = "November 9, 2026";

/** SHIFT schedule, effective November 9, 2026 — all classes 45 minutes. */
export const shiftSchedule: { day: string; classes: ShiftClass[] }[] = [
  {
    day: "Monday",
    classes: [
      { time: "5:15 AM", type: "Cycling", coach: "Rotation" },
      { time: "6:15 AM", type: "Strength", coach: "Orquavian" },
      { time: "8:30 AM", type: "Cycling", coach: "Berly" },
      { time: "12:00 PM", type: "Cycling", coach: "Anne" },
      { time: "1:30 PM", type: "Strength", coach: "Cat" },
      { time: "6:00 PM", type: "Strength", coach: "Robyn" },
    ],
  },
  {
    day: "Tuesday",
    classes: [
      { time: "9:30 AM", type: "Strength", coach: "Nicole + Mindy" },
      { time: "10:30 AM", type: "Strength", coach: "Cat" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "5:15 AM", type: "Cycling", coach: "Judith" },
      { time: "6:15 AM", type: "Strength", coach: "Orquavian" },
      { time: "8:00 AM", type: "Strength", coach: "Robyn" },
      { time: "9:30 AM", type: "Cycling", coach: "Becca" },
      { time: "12:00 PM", type: "Strength", coach: "Jonathan" },
      { time: "1:30 PM", type: "Strength", coach: "Cat" },
      { time: "6:00 PM", type: "Strength", coach: "Robyn" },
    ],
  },
  {
    day: "Thursday",
    classes: [
      { time: "8:30 AM", type: "Cycling", coach: "Kara" },
      { time: "9:30 AM", type: "Strength", coach: "Elise + Mindy" },
      { time: "10:30 AM", type: "Strength", coach: "Cat" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "8:00 AM", type: "Strength", coach: "Robyn" },
      { time: "12:00 PM", type: "Cycling", coach: "Nicole" },
    ],
  },
  { day: "Saturday", classes: [{ time: "9:00 AM", type: "Cycling", coach: "Rotation" }] },
  { day: "Sunday", classes: [{ time: "9:30 AM", type: "Cycling", coach: "Berly" }] },
];

export const shiftCycling = {
  title: "SHIFT Cycling",
  price: "Complimentary",
  lead: "Stages Cycling, part of the group fitness program.",
  points: [
    "Reserve your bike in the Stages Studio+ app, connected to Stone Creek Club & Spa. Bike booking opens one hour before class.",
    "Can’t get a bike? You’re welcome to stand by — arrive at class time to see if any bikes become available.",
    "The studio opens 10 minutes before class and closes immediately afterward to prepare for upcoming programming.",
    "Want to keep the momentum going? Additional Stages bikes are available on the cardio floor for continued riding.",
  ],
};

export const shiftStrength = {
  title: "SHIFT Strength",
  price: "$30 per class",
  lead: "Small Group Energy. Results-Driven Coaching.",
  points: [
    "All SHIFT Strength coaches are nationally accredited personal trainers, delivering the expertise of personal training in a motivating small-group setting.",
    "Every workout is scalable for all fitness levels, abilities, and limitations. No previous training experience required — expect primarily full-body, strength-focused training.",
    "Classes are 45 minutes. Please arrive on time; the studio opens 10 minutes prior and closes promptly at the end of class.",
    "Reserve up to 15 days in advance in the Stone Creek Member App. Registration closes 2 hours prior — 6:15 AM classes close at 8:15 PM the night before.",
  ],
  membershipNote: "SHIFT Strength membership options are coming January 2027.",
};

export const shiftBookingSteps = [
  "Open the Stone Creek Member App.",
  "Select Schedule from the bottom menu.",
  "Browse the calendar and choose your desired SHIFT Strength class.",
  "Follow the prompts to complete your registration.",
];

export const shiftPolicies = [
  {
    title: "24-hour cancellation",
    text: "Cancellations made within 24 hours of class time will be charged the class rate. You may cancel directly through the Stone Creek Member App.",
  },
  {
    title: "Two-member minimum",
    text: "At least two participants must be registered when registration closes, or the class is canceled. Your coach will email registered participants, and canceled classes are not charged.",
  },
  {
    title: "What to bring",
    text: "Comfortable workout attire — layers are recommended; the studio is kept cool. A water bottle, and a positive, ready-to-work mindset.",
  },
];

export const shiftStudioNote =
  "SHIFT Studio is reserved for scheduled classes and Stone Creek Professional Lifestyle Trainers. The studio remains locked outside of class times. For independent cycling, please use the Stages bikes on the cardio deck.";

export const shiftContact = { name: "Elise", email: "elises@stonecreekclubandspa.com" };
