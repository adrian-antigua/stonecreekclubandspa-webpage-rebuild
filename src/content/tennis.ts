/**
 * Tennis & pickleball facts — copied from reference/content.md (site /tennis,
 * /adult-tennis, /jr-tennis, /pickleball, /meet-our-pros + Member Guide PDF).
 */
import type { Stat } from "./site";

export const courtStats: Stat[] = [
  { value: "9", label: "Clay Hydro-Courts", detail: "Beautiful clay courts" },
  { value: "5", label: "Hard Courts", detail: "World-class hard-surface competitive courts" },
  {
    value: "4",
    label: "Pickleball Courts",
    detail: "Plus a lighted practice court with hitting wall that also serves as a pickleball court",
  },
  { value: "12,000", label: "Watts per Court", detail: "On 30-ft light poles — all 19 courts are brilliantly lit" },
];

export const juniorPrograms = [
  {
    name: "Elite Tournament Program",
    description:
      "For Junior players pursuing a USTA state, sectional, national or college ranking. It includes stroke production, physical & educational development, strategy & tactics and match play. Players choose how often they attend.",
  },
  {
    name: "Select Junior",
    description:
      "The Junior Intermediate Program is for mid-level juniors, typically with 1–3 years of playing experience. Its focus is on stroke production & point play. Players choose how often they attend.",
  },
  {
    name: "Beginner & Advanced Beginner (Ages 4–12)",
    description:
      "The Quickstart Program is designed to teach tennis to the youngest players and to begin skill development. It includes instruction on physical development, stroke introduction and gameplay situations.",
  },
];

export const pickleballOpenPlay = [
  { day: "Mondays", time: "6:30 – 8:30 PM" },
  { day: "Tuesdays", time: "8:00 – 11:00 AM" },
  { day: "Fridays", time: "8:00 – 11:00 AM" },
];

export type Pro = { name: string; title: string; email: string; photo: string; bio: string };

export const pros: Pro[] = [
  {
    name: "Brett Schwartz",
    title: "Director of Tennis",
    email: "BrettS@stonecreekclubandspa.com",
    photo: "/images/staff/brett-schwartz.jpg",
    bio: "Brett Schwartz is the current USTA Southern Delegate and Director of Tennis at Stone Creek Club and Spa. Previously, he served as USTA Southern President and CEO, holding several national and sectional leadership roles. Brett coached at LSU, Tulane, and UL Lafayette, earning recognition as Collegiate Head Coach of the Year and ITA Region III Assistant Coach of the Year. He co-authored “Competitive Tennis: Climbing the NTRP Ladder.” Brett has won multiple USPTA and USTA awards, is a USPTA Master Professional, and has coached 22 players who went on to play college tennis. He was inducted into the Louisiana Tennis Hall of Fame.",
  },
  {
    name: "Patrick Lewis",
    title: "Tennis Professional",
    email: "PatrickL@stonecreekclubandspa.com",
    photo: "/images/staff/patrick-lewis.jpg",
    bio: "Patrick has been with Stone Creek Club and Spa for 10 years. He has played Division and Club Tennis in Germany and has also competed on the satellite tour. With an extensive teaching background, Patrick works with players of all skill levels, from beginners to advanced, and he also coaches juniors at all levels. His main goal is to help everyone reach their full potential. Patrick brings a great deal of positivity and energy to the club, and he aims to encourage everyone to grow and develop a love for the game.",
  },
  {
    name: "Nadia Hitzman",
    title: "Tennis Professional",
    email: "NadiaH@stonecreekclubandspa.com",
    photo: "/images/staff/nadia-hitzman.jpg",
    bio: "Tennis has played a major role in Nadia’s life since she began playing at the age of 12. Her passion for the sport led her to train at the prestigious John Newcombe Tennis Academy during part of her high school years. She continued her tennis journey at Southeastern Louisiana University, where she competed at the collegiate level. After graduating, Nadia transitioned into coaching, most recently teaching at the Avila Golf and Country Club in Tampa, Florida. Now back home, Nadia is grateful for the opportunity to share her love for the game with the community that helped shape her. Whether working with beginners or experienced players, she looks forward to helping others grow their skills, enjoy the game, and make lasting memories on the court.",
  },
  {
    name: "Mark Dominguez",
    title: "Tennis Professional",
    email: "MarkD@stonecreekclubandspa.com",
    photo: "/images/staff/mark-dominguez.jpg",
    bio: "With more than 25 years of teaching and leadership experience, Mark Dominguez brings an extensive background in competitive tennis and player development to Stone Creek. A USPTA-certified professional since 1998, Mark grew up in Gulfport, Mississippi, where he was a Top 10-ranked junior player in the South and received the Mississippi Tennis Association’s Moore Sportsmanship Award. Mark continued his tennis career at the University of New Orleans on a four-year scholarship, competing at the No. 1 singles position and earning both team and conference sportsmanship honors. Following college, Mark worked as a teaching professional at the Hilton River Center and The Beach Club in Metairie, where he and his doubles partner became the No. 1 ranked team in Louisiana. He then spent 26 years at a local tennis club, serving as Director of Tennis. Mark brings decades of playing, coaching, and leadership experience to Stone Creek and looks forward to helping players of all levels improve their game.",
  },
];

/** "2026 Adult Tennis Schedule" from /adult-tennis, plus the upcoming pickleball event from /pickleball. */
export const tennisEvents2026 = [
  { date: "Jan 31 – Feb 1", name: "Tennis Club Championships" },
  { date: "Feb 15", name: "Mixed Doubles Tennis Challenge Ladder Starts" },
  { date: "Mar 7", name: "Hogwatch Pickle & Pork Tournament" },
  { date: "Apr 17 – 19", name: "The Mauti" },
  { date: "May 8", name: "Margarita Mixer — Tennis & Pickleball" },
  { date: "Jun 11 – 12", name: "Member/Guest Pickleball Tournament" },
  { date: "Jul 17 – 19", name: "USTA Adult Summer Grand Slam" },
  { date: "Aug 10 – 13", name: "Ladies Tennis Bootcamp" },
  { date: "Aug 14", name: "Back to School Tennis Mixer" },
  { date: "Oct 9", name: "Fall Tennis Mixer" },
  { date: "Oct 22", name: "Pickled Pink Pickleball Tournament" },
  { date: "Nov 6", name: "Friendsgiving Tennis Mixer" },
  { date: "Nov 15", name: "Singles Tennis Challenge Ladder Starts" },
  { date: "Dec 5", name: "Jingle Bell Classic Tennis Tournament" },
];

export const courtAwards = [
  { title: "Voted Best Tennis Courts", source: "Edge of the Lake Magazine" },
  { title: "Voted Best Tennis Courts", source: "Sophisticated Woman Magazine" },
];

export const courtReservationUrl = "https://stonecreek.clubautomation.com/tennis";
export const usaYouthProgressionUrl = "https://www.usta.com/en/home/play/youth-tennis.html";
