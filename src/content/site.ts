import {
  Activity,
  FileText,
  House,
  Lock,
  PhoneCall,
  Pill,
  Stethoscope,
  Video,
  type LucideIcon,
} from "lucide-react";

/**
 * Contact details. These are PLACEHOLDERS until the real ones are supplied:
 * replace the values and set `confirmed` to true to remove the "to be confirmed" labels.
 */
export const contact = {
  confirmed: false,
  email: "hello@example.com",
  careersEmail: "careers@example.com",
  /** WhatsApp or phone number in international format, e.g. "+234 ..." Leave empty until known. */
  phone: "",
};

/** The line that sits under the logo. */
export const tagline = "Care in your hand";

export const links = {
  privacy: "https://telemedicine.goserp.co.uk/privacy/",
  deleteAccount: "https://telemedicine.goserp.co.uk/delete-account/",
};

export const nav = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/families-abroad", label: "For families abroad" },
  { to: "/pricing", label: "Pricing" },
  { to: "/work-with-us", label: "Work with us" },
  { to: "/faq", label: "FAQ" },
] as const;

export type Step = { title: string; body: string; detail: string };

export const steps: Step[] = [
  {
    title: "Sign up in the app",
    body: "Tell us who you want looked after.",
    detail:
      "It can be your mother, your father, both parents, or yourself. You give us their name, where they live in Nigeria and how to reach them.",
  },
  {
    title: "A coordinator calls them",
    body: "We check we're the right service and ask for their own consent.",
    detail:
      "The coordinator speaks to the person themselves, not just to you. Nothing clinical happens without their consent, and they can withdraw it at any time.",
  },
  {
    title: "We assign their own doctor",
    body: "Registered with the Medical and Dental Council of Nigeria. Seen by video or phone call.",
    detail:
      "The same doctor follows them over months, so they do not have to explain themselves to a stranger each time. Consultations are online: a video consultation where the connection allows, a phone call where it doesn't.",
  },
  {
    title: "Nurses visit at home",
    body: "They take readings. Medicines and lab tests are arranged, with receipts.",
    detail:
      "A nurse comes to the house to take readings such as blood pressure. If the doctor asks for medicines or tests, we arrange them and you get a receipt for each one.",
  },
  {
    title: "A report every month",
    body: "Written for the family, and checked by a person before it is sent.",
    detail:
      "It shows the readings over the month, what happened, and what needs attention. It only includes what the person being cared for has agreed to share.",
  },
];

export type Feature = { icon: LucideIcon; title: string; body: string };

export const features: Feature[] = [
  {
    icon: PhoneCall,
    title: "A named coordinator",
    body: "One person who knows the family. They call back within the hour during the day.",
  },
  {
    icon: Stethoscope,
    title: "Their own doctor",
    body: "The same doctor each time, not a different stranger at every appointment.",
  },
  {
    icon: Video,
    title: "Video or phone consultations",
    body: "An online doctor, seen from home. No travel and no queues.",
  },
  {
    icon: House,
    title: "Nurses who visit at home",
    body: "A nurse comes to the house to take readings in person.",
  },
  {
    icon: Activity,
    title: "Daily blood pressure check-ins",
    body: "Entered in the app. A dangerous reading alerts a coordinator at once.",
  },
  {
    icon: Pill,
    title: "Medicines and tests arranged",
    body: "Medicines are delivered and lab tests arranged, each with a receipt.",
  },
  {
    icon: FileText,
    title: "A monthly report",
    body: "Readings over the month, what happened, and what needs attention.",
  },
  {
    icon: Lock,
    title: "Privacy built in",
    body: "The person being cared for decides what family see, and can keep any matter private.",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Is Well Palm a telemedicine app?",
    a: "Partly. Consultations are online, by video or phone, but we also arrange nurses at home, medicines, tests and a coordinator who follows up.",
  },
  {
    q: "Is this an emergency service?",
    a: "No. In an emergency go to the nearest hospital or call 112.",
  },
  {
    q: "Who are the doctors?",
    a: "Doctors registered with the Medical and Dental Council of Nigeria, whose registration we check ourselves.",
  },
  {
    q: "Can my mother refuse?",
    a: "Yes. Nothing happens without her own consent, and she can withdraw it at any time. The same is true for your father, or anyone else we look after.",
  },
  {
    q: "What will I see as her family?",
    a: "What she agrees to share. She can keep any matter private. If she does, you are told that something is private, never what it is.",
  },
  {
    q: "How do payments work?",
    a: "By card through Paystack, charged monthly. Nothing is charged until a coordinator has spoken to her and taken her on.",
  },
  {
    q: "How do I delete my account?",
    a: "In the app under Help, or at /delete-account/.",
  },
];

export type Plan = { name: string; who: string; includes: string[] };

const planBasics = [
  "A named coordinator",
  "Their own doctor, by video or phone call",
  "Nurse visits at home",
  "Medicines and tests arranged, with receipts",
];

export const plans: Plan[] = [
  {
    name: "One person",
    who: "For one parent, or one person you want looked after.",
    includes: [...planBasics, "A monthly report for the family"],
  },
  {
    name: "Two people",
    who: "For both parents, or any two people in Nigeria.",
    includes: [...planBasics, "A monthly report for each person"],
  },
  {
    name: "Paying for yourself",
    who: "For adults in Nigeria arranging their own care.",
    includes: [...planBasics, "Your own monthly report"],
  },
];
