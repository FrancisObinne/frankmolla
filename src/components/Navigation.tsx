import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X, MessageCircle, ArrowUp } from "lucide-react";
import brandIcon from "@/assets/brand-icon.png";

const Navigation=()=>{const [open,setOpen]=useState(false);const location=useLocation();const navigate=useNavigate();const links=[{to:"/",label:"Home"},{to:"/about",label:"About Rafiki"},{to:"/programmes",label:"Programmes"},{to:"/signup",label:"Apply"}];
 return <><nav className="fixed inset-x-0 top-0 z-50 border-b bg-white/95 shadow-sm backdrop-blur"><div className="container mx-auto flex h-16 items-center justify-between px-4"><Link to="/" aria-label="Rafikiz Mentorship home"><img src={brandIcon} alt="Rafikiz Mentorship by Frank Molla" className="h-10 w-auto"/></Link><div className="hidden items-center gap-7 md:flex">{links.map(x=><Link key={x.to} to={x.to} className="font-medium text-slate-700 hover:text-primary">{x.label}</Link>)}<Button asChild><Link to="/signup">Apply now →</Link></Button></div><button className="rounded-lg p-2 md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>{open&&<div className="border-t bg-white p-4 md:hidden">{links.map(x=><Link key={x.to} to={x.to} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-3 font-medium">{x.label}</Link>)}</div>}</nav>
 {location.pathname!=="/"&&<button onClick={()=>navigate(-1)} className="fixed bottom-5 left-4 z-40 rounded-full border bg-white px-4 py-2 text-sm shadow-md">← Back</button>}
 {location.pathname!=="/"&&<button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-5 right-[4.5rem] z-40 rounded-full border bg-white p-3 shadow-md" aria-label="Back to top"><ArrowUp size={18}/></button>}
 <Link to="/signup" className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg md:hidden">Apply now →</Link>
 <a href="https://wa.me/254726777666" target="_blank" rel="noreferrer" aria-label="Chat with Rafiki on WhatsApp" className="fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg"><MessageCircle size={18}/><span className="hidden sm:inline">Chat with Rafiki</span></a>
 </>};export default Navigation;
