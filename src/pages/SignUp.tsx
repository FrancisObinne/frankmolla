import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MenteeForm } from "@/components/forms/MenteeForm";
import { MenteeFormValues } from "@/schemas/signup";
import { useSignUp } from "@/hooks/useAuthMutations";
import { createWhatsAppApplication } from "@/utils/whatsappApplication";
import { logSubmissionToGoogleSheets } from "@/utils/googleSheetsLogger";
import { Button } from "@/components/ui/button";
import applyPhoto from "@/assets/frank_molla_mid_section.jpg";

const SignUp=()=>{
 const [submitted,setSubmitted]=useState(false); const [resetKey,setResetKey]=useState(0); const [whatsappUrl,setWhatsappUrl]=useState<string|null>(null); const {mutate,isPending}=useSignUp();
 const submit=(values:MenteeFormValues)=>{void logSubmissionToGoogleSheets({type:"mentee",fields:values});const application=createWhatsAppApplication({type:"mentee",values});setWhatsappUrl(application.url);window.open(application.url,"_blank","noopener,noreferrer");mutate({type:"mentee",payload:values},{onSuccess:()=>{setSubmitted(true);setResetKey(key=>key+1);},onError:(error)=>window.alert(`We couldn't save your application. ${error.message}`)});};
 return <div className="min-h-screen bg-white text-slate-800"><Navigation/><main className="container mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-28 md:grid-cols-[.8fr_1.2fr]"><aside><img src={applyPhoto} alt="I read every application personally." className="mb-6 max-h-96 w-full rounded-3xl object-cover object-top"/><h1 className="text-4xl font-extrabold">Apply for mentorship</h1><p className="mt-4 leading-relaxed text-slate-600">Five minutes, four short sections. You'll get an instant confirmation, and I'll reply personally within 5 working days.</p>{submitted&&<div role="status" aria-live="polite" className="mt-7 rounded-2xl bg-emerald-50 p-5"><h2 className="text-2xl font-bold">Asante, Rafiki! 🙏🏾</h2><p className="mt-2">Your application is in, and a confirmation is on its way to your email. I read every application myself and will be in touch within 5 working days to set up a short discovery call.</p><Button asChild className="mt-4"><a href="https://www.linkedin.com/">Follow me on LinkedIn →</a></Button>{whatsappUrl&&<p className="mt-3"><a className="underline" href={whatsappUrl} target="_blank" rel="noreferrer">Send the application notification to Rafiki on WhatsApp</a></p>}</div>}</aside><section className="rounded-3xl border p-5 shadow-sm sm:p-8"><MenteeForm onSubmit={submit} isSubmitting={isPending} resetKey={resetKey}/></section></main><Footer/></div>;
}; export default SignUp;
