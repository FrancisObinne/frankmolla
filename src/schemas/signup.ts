import { z } from "zod";

export const MenteeApplicationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(255),
  mobileNumber: z.string().min(5, "Mobile number is required").max(30),
  roleTitle: z.string().min(2, "Role / title is required").max(100),
  organization: z.string().min(2, "Organisation is required").max(100),
  regionOfOperation: z.string().min(2, "Region is required").max(100),
  yearsInLeadership: z.preprocess(
    (value) => value === "" || value === undefined ? undefined : Number(value),
    z.number().min(0, "Must be 0 or greater").max(100),
  ),
  areasOfInterest: z.array(z.string()).min(1, "Select at least one area"),
  currentChallenge: z.string().max(1000).optional(),
  feelingStretched: z.string().max(1000).optional(),
  supportNeeded: z.string().max(1000).optional(),
  mentorshipFormat: z.enum(["one-on-one", "small-group", "hybrid", "talk-team"], {
    required_error: "Please select a preferred format",
  }),
  groupSize: z.string().optional(),
  cadence: z.enum(["weekly", "bi-weekly", "monthly"], {
    required_error: "Please select a cadence",
  }),
  delivery: z.enum(["virtual", "in-person", "flexible"], {
    required_error: "Please select a delivery method",
  }),
  howDidYouHear: z.enum(["Executive Connect", "LinkedIn", "Referral", "Event", "Other"], {
    required_error: "Please select how you heard about us",
  }),
  consent: z.boolean().refine((value) => value, "Consent is required"),
}).superRefine((data, ctx) => {
  if (data.mentorshipFormat === "talk-team" && !data.groupSize?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Group size is required for a talk or team session",
      path: ["groupSize"],
    });
  }
});

export const MentorApplicationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  linkedinProfile: z.string().url("Please enter a valid LinkedIn profile URL."),
  roleTitle: z.string().min(2, "Your current Role/Title is required."),
  organization: z.string().min(2, "Your current Organization is required."),
  yearsOfExperience: z.number().min(1, "Please enter your total years of professional experience."),
  areasOfExpertise: z.array(z.string()).min(1, "Select at least one area of expertise."),
  mentoringPhilosophy: z.string().min(50, "Please briefly describe your mentoring philosophy (min 50 characters)."),
});

export type MenteeFormValues = z.infer<typeof MenteeApplicationSchema>;
export type MentorFormValues = z.infer<typeof MentorApplicationSchema>;
