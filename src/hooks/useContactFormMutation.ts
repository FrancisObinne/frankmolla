import { useMutation } from "@tanstack/react-query";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/config";

interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ADMIN_EMAIL = "admin@frankmolla.com";

const submitMessage = async (data: ContactMessage) => {
  const mailCollection = collection(db, "mail");
  const adminEmail = {
    to: ADMIN_EMAIL,
    message: {
      subject: `New contact inquiry: ${data.subject}`,
      html: `<h2>New Contact Inquiry</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Subject:</strong> ${data.subject}</p><p><strong>Message:</strong><br>${data.message.replace(/\n/g, "<br>")}</p>`,
      replyTo: data.email,
    },
    createdAt: serverTimestamp(),
  };
  const applicantEmail = {
    to: data.email,
    message: {
      subject: "We received your message | Rafikiz Mentorship",
      html: `<p>Hi ${data.name},</p><p>Thank you for contacting Rafikiz Mentorship. Your message about <strong>${data.subject}</strong> has been received.</p><p>I'll reply personally within 5 working days.</p><p>Rafikiz Mentorship</p>`,
    },
    createdAt: serverTimestamp(),
  };
  await Promise.all([addDoc(mailCollection, adminEmail), addDoc(mailCollection, applicantEmail)]);
};

export const useContactFormMutation = () => useMutation({ mutationFn: submitMessage });
