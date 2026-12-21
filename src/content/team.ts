/**
 * Meet our team.
 *
 * Add real people here and they appear on the home page. While this list is empty the
 * section shows placeholder cards marked "Photo coming soon". Never add invented people
 * or stock photos.
 *
 * Example:
 * {
 *   name: "Full name",
 *   role: "Doctor",                 // "Coordinator" | "Doctor" | "Nurse"
 *   city: "Lagos",
 *   registration: "MDCN 12345",     // doctors: MDCN number, nurses: NMCN number; omit for coordinators
 *   photo: "https://…/photo.jpg",   // omit to show "Photo coming soon"
 * }
 */
export type TeamRole = "Coordinator" | "Doctor" | "Nurse";

export type TeamMember = {
  name: string;
  role: TeamRole;
  city: string;
  registration?: string;
  photo?: string;
};

export const team: TeamMember[] = [];

/** Set to false to hide the section entirely until real people are added. */
export const showTeamPlaceholders = true;
