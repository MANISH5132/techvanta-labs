import type { PlanCode } from "@/lib/pds-pricing";

import { licencePolicy } from "./site";

// Plan names, who each is for, and the feature split. Features change only with an app release, so they live here.
// There are no prices in this file: prices come from the licence store (see src/lib/pds-pricing.ts).

export const pdsPlans: { code: PlanCode; name: string; summary: string }[] = [
  { code: "basic", name: "Basic", summary: "Separate screens with their own look, a private folder with PIN lock, and notes and to-dos." },
  { code: "standard", name: "Standard", summary: "Everything in Basic, plus apps and schedule, search, screenshots, time report, backup and encryption." },
  { code: "pro", name: "Pro", summary: "Everything in Standard, plus sharing on your network, screen recording, e-mail as ZIP and bulk keys." },
];

/** `from` is the first plan that has the feature. Higher plans always keep it. */
export const pdsPlanFeatures: { name: string; from: PlanCode }[] = [
  { name: "Separate screens: own folder, icons, wallpaper and look", from: "basic" },
  { name: "Screen switcher, quick panel and tray menu", from: "basic" },
  { name: "Private folder and PIN lock", from: "basic" },
  { name: "Notes, sticky notes and to-dos", from: "basic" },
  { name: "Hindi and English", from: "basic" },
  { name: "Apps and schedule per screen", from: "standard" },
  { name: "Search in all screens", from: "standard" },
  { name: "Screenshots", from: "standard" },
  { name: "Time report", from: "standard" },
  { name: "Backup and restore", from: "standard" },
  { name: "Own shortcuts on each screen", from: "standard" },
  { name: "Encryption (Windows EFS)", from: "standard" },
  { name: "Send files on your network and IP Chat", from: "pro" },
  { name: "Screen recording", from: "pro" },
  { name: "E-mail a screen as ZIP", from: "pro" },
  { name: "Organisation and bulk keys", from: "pro" },
  { name: "Priority support", from: "pro" },
];

/** Notes shown under the plan table. Wording comes from src/data/site.ts so every page says the same thing. */
export const pdsPlanNotes: string[] = [
  licencePolicy.updates,
  licencePolicy.support,
  licencePolicy.tax,
  licencePolicy.hardware,
];

export const pdsBuyers: { title: string; text: string }[] = [
  { title: "Individual", text: "A person buying in their own name, without a GSTIN, for their own PCs." },
  {
    title: "Institutional",
    text: "A company, school, office, society or government body. Add the organisation name and GSTIN, and get lower per-PC prices on larger orders.",
  },
];

export const pdsGovernmentServices: { title: string; text: string }[] = [
  { title: "Installation support", text: "Our team installs and sets up the app on your PCs. Local service only." },
  { title: "Training support", text: "A training session for your staff on creating and managing screens." },
];
