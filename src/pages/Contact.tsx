import { useState, type ChangeEvent, type FormEvent } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useContactFormMutation } from "@/hooks/useContactFormMutation";
import { buildWhatsAppUrl, formatContactMessageForWhatsApp } from "@/utils/whatsappApplication";
import { logSubmissionToGoogleSheets } from "@/utils/googleSheetsLogger";

const Contact = () => {
  const { toast } = useToast();
  const { mutate, isPending } = useContactFormMutation();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((current) => ({ ...current, [event.target.id]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void logSubmissionToGoogleSheets({ type: "contact", fields: formData });
    const url = buildWhatsAppUrl(formatContactMessageForWhatsApp(formData));
    setWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    mutate(formData, {
      onSuccess: () => {
        toast({ title: "Message prepared for WhatsApp", description: "Send the prepared inquiry in WhatsApp. Your contact details were also recorded." });
        setFormData({ name: "", email: "", subject: "", message: "" });
      },
      onError: (error) => {
        toast({ title: "WhatsApp message is ready", description: `Your inquiry is ready to send. We couldn't record it: ${error.message}`, variant: "destructive" });
      },
    });
  };

  return <div className="min-h-screen bg-white text-slate-800"><Navigation/><main className="container mx-auto max-w-3xl px-5 pb-16 pt-28"><header className="mb-8"><p className="font-bold tracking-widest text-primary">RAFIKIZ MENTORSHIP</p><h1 className="mt-2 text-4xl font-extrabold">Contact Rafiki</h1><p className="mt-3 text-slate-600">Email: <a className="underline" href="mailto:info@executiveconnect.co.ke">info@executiveconnect.co.ke</a> · 0793 27 27 27</p></header><section className="rounded-3xl border p-6 shadow-sm sm:p-8"><h2 className="text-2xl font-bold">Send an inquiry</h2><form className="mt-6 space-y-5" onSubmit={handleSubmit}><div><Label htmlFor="name">Name</Label><Input id="name" value={formData.name} onChange={handleChange} required/></div><div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={formData.email} onChange={handleChange} required/></div><div><Label htmlFor="subject">Subject</Label><Input id="subject" value={formData.subject} onChange={handleChange} required/></div><div><Label htmlFor="message">Message</Label><Textarea id="message" rows={5} value={formData.message} onChange={handleChange} required/></div><Button type="submit" disabled={isPending} className="w-full">{isPending ? "Preparing…" : "Send inquiry"}</Button></form>{whatsAppUrl&&<p className="mt-5 text-sm">If WhatsApp did not open, <a className="font-semibold underline" href={whatsAppUrl} target="_blank" rel="noreferrer">open your formatted inquiry</a>.</p>}</section></main><Footer/></div>;
};

export default Contact;
