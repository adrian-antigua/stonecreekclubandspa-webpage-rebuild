/**
 * Employment — verbatim from reference/content.md (site /employment, read 2026-12-11).
 * Application fields mirror the live HubSpot "Employment Application" form.
 */
import type { FormField } from "@/components/ui/DemoForm";

export const employmentIntro = [
  "Stone Creek Club & Spa is committed to hiring hardworking, service-oriented individuals who are interested in joining our team. Please complete the application below. Once the online application is submitted, applicants can schedule the introductory meeting.",
  "We encourage applications at any time and are always eager to welcome hard-working, optimistic, and passionate individuals to our team.",
];

export const openPositions = [
  {
    group: "Entry-Level Positions",
    roles: [
      { title: "Line Cooks", note: "Must be available nights and weekends" },
      { title: "Women’s and Men’s Locker Room Attendant" },
      { title: "Childcare Supervisor", note: "Must be available nights and weekends" },
    ],
  },
  {
    group: "Other Positions",
    roles: [
      { title: "Marketing & Events Manager" },
      { title: "Maintenance Technicians" },
      { title: "Full Time Member Representative" },
      {
        title: "Group Fitness Instructors",
        note: "With certifications in the following formats: Freestyle Bootcamp or Cardio, Cycling (early AM & daytime availability), Barre, and HIIT",
      },
      { title: "Certified Personal Trainers", note: "With certifications in: NASM, ACE, or ACSM" },
    ],
  },
];

export const meetAndGreet = {
  name: "Ava",
  fullName: "Ava Smith",
  title: "Member Services Representative",
  email: "AvaS@stonecreekclubandspa.com",
  photo: "/images/staff/ava-smith.jpg",
};

export const workplaceAwards = [
  { year: "2020", src: "/images/award-top-workplaces-2020.png", width: 1218, height: 622 },
  { year: "2026", src: "/images/award-top-workplaces-2026.png", width: 1224, height: 632 },
];

export const eeoStatement =
  "Stone Creek provides equal employment opportunities for all individuals. All employment decisions at Stone Creek will be based on merit, qualifications, and abilities. Stone Creek does not discriminate in employment opportunities or practices on the basis of race, color, religion, sex, national origin, age, disability, or any other characteristic protected by law.";

const YES_NO = ["Yes", "No"];

/** Options from the live form's "What open job position are you interested in?" field. */
const positionOptions = [
  "Cafe Cashier",
  "Line Cook",
  "Housekeeping Attendant",
  "Childcare Associate",
  "Fitness Attendant",
  "Front Desk Receptionist",
  "Group Fitness Instructor",
  "Certified Personal Trainer",
  "Membership Rep",
  "Maintenance Tech",
  "Member Representative",
];

/** Labels match the live "Employment Application" form, in its order. */
export const applicationFields: FormField[] = [
  { type: "text", name: "firstname", label: "First Name", required: true, half: true, autoComplete: "given-name" },
  { type: "text", name: "lastname", label: "Last Name", required: true, half: true, autoComplete: "family-name" },
  { type: "text", name: "address", label: "Street Address", required: true, half: true, autoComplete: "street-address" },
  { type: "text", name: "state", label: "State/Region", required: true, half: true, autoComplete: "address-level1" },
  { type: "tel", name: "mobilephone", label: "Phone Number", required: true, half: true, autoComplete: "tel" },
  { type: "email", name: "email", label: "Email", required: true, half: true, autoComplete: "email" },
  { type: "checkboxes", name: "positions", label: "What open job position are you interested in?", options: positionOptions },
  { type: "checkboxes", name: "full_time_or_part_time", label: "Full Time or Part Time", required: true, options: ["Full Time", "Part Time"] },
  { type: "select", name: "age_18", label: "Are you 18 years of age or older?", required: true, half: true, options: YES_NO },
  { type: "select", name: "us_citizen", label: "Are you a legal citizen of the U.S.?", required: true, half: true, options: YES_NO },
  { type: "select", name: "felony", label: "Have you been convicted of a felony?", required: true, half: true, options: YES_NO },
  { type: "select", name: "prior_employee", label: "Have you ever been employed by Stone Creek?", required: true, half: true, options: YES_NO },
  {
    type: "textarea",
    name: "availability",
    label: "Please list your weekly availability: (include the specific days and time ranges you are available to work)",
    required: true,
    rows: 3,
  },
  { type: "text", name: "desired_salary", label: "Desired Salary?", required: true, half: true },
  { type: "text", name: "start_date", label: "What date can you start?", required: true, half: true },
  { type: "text", name: "referred_by", label: "Referred by", half: true },
  { type: "select", name: "military", label: "U.S. Military/Naval Service?", half: true, options: YES_NO },
  { type: "textarea", name: "skills", label: "Do you have any special skills or certifications?", rows: 3 },
  {
    type: "textarea",
    name: "employers",
    label: "Please list your last 3 employers, including company, job position and supervisors contact info",
    required: true,
    rows: 5,
  },
  {
    type: "textarea",
    name: "references",
    label: "List the names/contact info of 3 people who can give a relevant reference",
    required: true,
    rows: 4,
  },
  { type: "select", name: "graduated", label: "Did you graduate high school?", required: true, half: true, options: YES_NO },
  { type: "text", name: "high_school", label: "What High School did you attend?", required: true, half: true },
  { type: "text", name: "college", label: "Did you or are you attending College or Business/Trade School?", half: true },
  { type: "text", name: "degree", label: "Did you earn a Degree or Certificate? If so, what subject of study?", half: true },
  { type: "file", name: "resume", label: "Upload Resume Here", accept: ".pdf,.doc,.docx" },
  {
    type: "consent",
    name: "eeo_ack",
    required: true,
    label:
      "By checking this box, I agree that I have read and understand the following disclosure: Stone Creek Club & Spa, LLC is an equal employment opportunity employer and will not discriminate against any applicant or employee on any grounds protected under federal, state or local law, including race, color, creed, religion, age, sex, national origin, ancestry, marital status, handicap, disability related to pregnancy or childbirth, membership or activity in any local commission, status regarding public assistance, membership or non-membership in any labor organization, or any other characteristic protected under federal, state or local law. None of the questions in this application are intended to elicit information regarding any protected characteristics, nor imply any limitation, illegal preferences, or discrimination based on non-job related information or protected characteristics.",
  },
  {
    type: "consent",
    name: "certify",
    required: true,
    label:
      "By checking this box, I certify that all the information submitted by me on this application is true and complete, and I understand that if any false information, omissions, or misrepresentations are discovered, my application may be rejected and, if I am employed, my employment may be terminated at any time. I authorize Stone Creek Club & Spa to investigate my background, references, employment record and other matters related to my suitability to employment. I also consent to drug testing as a condition of the hiring process at Stone Creek.",
  },
];
