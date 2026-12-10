import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { MenteeFormValues, MentorFormValues } from "@/schemas/signup";

interface ApplicationPayload {
  type: "mentee" | "mentor";
  payload: MenteeFormValues | MentorFormValues;
}

const ADMIN_EMAIL = "admin@frankmolla.com";

export const useSignUp = (
  options?: UseMutationOptions<void, Error, ApplicationPayload>,
) => useMutation<void, Error, ApplicationPayload>({
  mutationFn: async ({ payload, type }) => {
    const collectionName = type === "mentor" ? "mentorApplications" : "menteeApplications";
    await addDoc(collection(db, collectionName), {
      ...payload,
      createdAt: serverTimestamp(),
      status: "pending",
    });

    const mailCollection = collection(db, "mail");
    const applicantEmail = {
      to: payload.email,
      message: {
        subject: "Application received | Rafikiz Mentorship",
        html: `<p>Hi ${payload.fullName},</p><p>Asante, Rafiki! Your application is in, and a confirmation is on its way to your email. I read every application myself and will be in touch within 5 working days to set up a short discovery call.</p>`,
      },
    };
    const adminEmail = {
      to: ADMIN_EMAIL,
      message: {
        subject: `New Rafikiz Mentorship application: ${payload.fullName}`,
        html: `<p>A new application has been submitted by ${payload.fullName} (${payload.email}). Review it in the ${collectionName} collection.</p>`,
      },
    };

    await Promise.all([addDoc(mailCollection, applicantEmail), addDoc(mailCollection, adminEmail)]);
  },
  ...options,
});
