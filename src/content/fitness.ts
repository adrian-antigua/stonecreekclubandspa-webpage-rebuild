/**
 * Fitness facts — copied from reference/content.md (site /fitness, /group-fitness,
 * /fitness_pilates, /fst, /personal_training + PT, Pilates and FST brochure PDFs).
 */

export const floors = [
  {
    level: "First Floor",
    title: "Strength",
    items: ["Free weights", "Hammer Strength", "Matrix", "TechnoGym selectorized", "Cable systems", "Functional training space"],
  },
  {
    level: "Second Floor",
    title: "Cardio",
    items: ["Woodway", "FreeMotion", "Precor", "Matrix", "Jacob’s Ladder"],
  },
];

// Club confirmed five group fitness studios (Dec 2026). The former Spin Studio is now SHIFT; InMotion is the strength circuit area.
export const studios = ["Mind Body Studio", "SHIFT Cycle + Strength Studio", "Pilates Reformer Studio", "Cardio/Strength Studio", "InMotion Studio"];

/** Class formats on the Winter 2027 schedule (effective January 11, 2027). */
export const classFormats = [
  "Aqua Fitness",
  "Barre Burn",
  "Bells & Bands",
  "BodyCombat™",
  "BodyBalance™",
  "BodyPump™",
  "Boxing Remix",
  "BUILT",
  "Cardio Sculpt",
  "HIIT 45",
  "Interval Boot Camp",
  "Mindful Motion",
  "Pilates Mat",
  "Pilates Sculpt",
  "Stages Cycling",
  "Step & Sculpt",
  "Strength & Stretch",
  "Swim Fit",
  "The Barre Workout",
  "Total Body Burn",
  "UPLIFT",
];

/** Heated yoga program (marked ** in the Winter 2027 class descriptions). */
export const heatedClasses = [
  "Warm Bells & Bands",
  "Warm Flow Yoga",
  "Gentle Yoga",
  "Hot Flow Yoga",
  "Hot Pilates Sculpt",
  "Warm & Hot Total Body Fusion",
];

/** Downloadable printed schedule (club PDF, Winter 2027). */
export const groupFitnessSchedulePdf = "/schedules/group-fitness-schedule-winter-2027.pdf";
export const fitnessInstagram = { handle: "@StoneCreek.Fitness", href: "https://www.instagram.com/stonecreek.fitness/" };

export type Rate = { label: string; member: string; nonMember?: string };

export const reformerClasses: Rate[] = [
  { label: "Intro to Reformer (private, 30 min)", member: "$30" },
  { label: "Classical Reformer (group)", member: "$30" },
  { label: "Fitcore (group)", member: "$25" },
  { label: "Athletic Fitcore (group)", member: "$25" },
  { label: "Circuit Reformer (group)", member: "$25" },
];

export const pilatesRates: Rate[] = [
  { label: "Private", member: "$68", nonMember: "$88" },
  { label: "Semi-private (each)", member: "$40", nonMember: "$52" },
  { label: "Group of 3–4 (each)", member: "$30", nonMember: "$38" },
  { label: "FITCORE (per class)", member: "$25", nonMember: "$32" },
];

export const fstRates: Rate[] = [
  { label: "30 min", member: "$68", nonMember: "$82" },
  { label: "60 min", member: "$112", nonMember: "$134" },
  { label: "90 min", member: "$154", nonMember: "$184" },
  { label: "30 min with cupping", member: "$78", nonMember: "$94" },
  { label: "60 min with cupping", member: "$142", nonMember: "$164" },
  { label: "90 min with cupping", member: "$184", nonMember: "$220" },
];

export const trainingRates = [
  { level: "Level 1", sixty: "$65", thirty: "$52" },
  { level: "Level 2", sixty: "$70", thirty: "$52" },
  { level: "Level 3", sixty: "$85+", thirty: "$57+" },
];

export const trainingPillars = ["Professional", "Innovative", "Results-Oriented", "Fun"];

export type Trainer = { name: string; title?: string; credentials: string; focus: string; photo: string; email?: string };

export const trainers: Trainer[] = [
  { name: "Alex Ziegler", credentials: "Level 2 CPT · NASM-CPT, PES, CES · B.S. Biology", focus: "Strength & Conditioning, Functional Movement, Active Aging", photo: "/images/trainers/alex-ziegler.jpg", email: "Alexz@stonecreekclubandspa.com" },
  { name: "Catherine Lofton", credentials: "Level 2 CPT · MS, ATC, NASM-CPT, FMS-1 · Certified Athletic Trainer", focus: "Strength & Conditioning, Functional Movement, Pre/Post Partum Wellness, Active Aging", photo: "/images/trainers/catherine-lofton.jpg", email: "Catherinel@stonecreekclubandspa.com" },
  { name: "Elise Stolzle", credentials: "CPT · NASM-CPT, Group Fitness Specialist · B.A. Journalism", focus: "Strength & Conditioning, Functional Movement, Metabolic Conditioning", photo: "/images/trainers/elise-stolzle.jpg", email: "EliseS@stonecreekclubandspa.com" },
  { name: "Jay LaFrance", credentials: "Level 2 CPT · NASM-CPT, Corrective Exercise Specialist, NASM Stretching & Flexibility Coach", focus: "Strength Training, Active Aging, Functional Movement", photo: "/images/trainers/jay-lafrance.jpg" },
  { name: "Jonathan Hernandez", credentials: "Level 3 CPT · NASM-CES, FMS, ACSM-EP · Fascial Stretch Therapist Level 3", focus: "Mobility & Stretching, Strength & Conditioning, Functional Movement, Active Aging", photo: "/images/trainers/jonathan-hernandez.jpg", email: "jonathanh@stonecreekclubandspa.com" },
  { name: "Mallory Masson", credentials: "Level 3 CPT · NASM-CES, FMS, ACSM-EP · B.S. Kinesiology · FST Level 3 · Rock Tape Specialist", focus: "Strength, Injury Prevention & Recovery, Functional Movement, Active Aging", photo: "/images/trainers/mallory-masson.jpg", email: "mallorym@stonecreekclubandspa.com" },
  { name: "Nicole Richard", title: "Fitness Coordinator", credentials: "Level 2 CPT · ACE-CPT", focus: "Strength & Conditioning, Functional Training, Active Aging", photo: "/images/trainers/nicole-richard.jpg", email: "nicoler@stonecreekclubandspa.com" },
  { name: "Orquavian “Q” Randolph", credentials: "Level 3 CPT · NASM-CPT, FMS", focus: "Strength & Conditioning, Functional Movement, Speed & Agility, Sports Performance", photo: "/images/trainers/orquavian-randolph.jpg", email: "Orquavianr@stonecreekclubandspa.com" },
  { name: "Robyn Ferguson", credentials: "Level 2 CPT · NASM-CPT, FMS, FITCORE Certified · FST Level 2 · TRX", focus: "Strength, Mobility & Stretching, Active Aging", photo: "/images/trainers/robyn-ferguson.jpg", email: "robynf@stonecreekclubandspa.com" },
  { name: "Tristan Martin", credentials: "Level 3 CPT · NASM-CPT · B.S. Education", focus: "Functional Movement, Strength & Conditioning, Mobility, Endurance", photo: "/images/trainers/tristan-martin.jpg", email: "tristanm@stonecreekclubandspa.com" },
  { name: "Mindy Dahlstrom", credentials: "Level 1 CPT · NASM-CPT", focus: "Pre/Post-Partum Wellness, Strength Training, Active Aging", photo: "/images/trainers/mindy-dahlstrom.jpg", email: "MindyD@stonecreekclubandspa.com" },
  { name: "John DeLucca", credentials: "Level 1 CPT · NASM-CPT", focus: "Strength Training, Active Aging", photo: "/images/trainers/john-delucca.jpg", email: "Johnd@stonecreekclubandspa.com" },
  { name: "Tyler Green", credentials: "Level 1 CPT · NASM-CPT, FMS · FST Level 1 · Firefighter", focus: "Strength Training, Active Aging", photo: "/images/trainers/tyler-green.jpg" },
];

export const fitnessDirector = { name: "Elise Stolzle", title: "Fitness Director", email: "EliseS@StoneCreekClubandSpa.com" };
export const pilatesCoordinator = { name: "Maureen Jeansonne", title: "Pilates Coordinator", email: "MaureenJ@StoneCreekClubandSpa.com" };

export const adultOnlyHours = "Monday–Friday 11:00 AM–1:00 PM · Monday–Thursday 5:30–7:00 PM";
