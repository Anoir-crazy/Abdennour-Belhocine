"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowLeft, Menu, X, ExternalLink } from "lucide-react";

const nav = [
  ["/", "الرئيسية"], ["/about", "التعريف"], ["/experience", "المسار والخبرات"],
  ["/vision", "الرؤية"], ["/program", "البرنامج"], ["/initiatives", "المبادرات"],
  ["/institutions", "المؤسسات"], ["/contact", "تواصل"],
];

export function FlagMark({small=false}:{small?:boolean}) {
  return <img className={small?"flag-mark flag-small":"flag-mark"} src="https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Algeria.svg" alt="العلم الجزائري" />;
}

export function SiteShell({children}:{children:ReactNode}) {
  const [open,setOpen] = useState(false);
  return <>
    <header className="site-header"><div className="container nav-wrap">
      <Link className="brand" href="/"><span className="brand-mark">AB</span><span><b>عبد النور بلحسين</b><small>المنصة التعريفية</small></span></Link>
      <nav className="desktop-nav">{nav.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
      <Link className="nav-cta" href="/contact">شارك بمقترحك <ArrowLeft size={16}/></Link>
      <button className="mobile-menu" aria-label={open?"إغلاق القائمة":"فتح القائمة"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>{open&&<nav className="mobile-nav">{nav.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}<ArrowLeft size={15}/></Link>)}</nav>}</header>
    {children}
    <footer className="footer"><div className="container footer-inner"><Link className="brand footer-brand" href="/"><span className="brand-mark">AB</span><span><b>عبد النور بلحسين</b><small>المنصة التعريفية</small></span></Link><p>فضاء للتعريف، والحوار، والمشاركة المسؤولة.</p><div className="footer-country"><FlagMark small/><span>الجمهورية الجزائرية الديمقراطية الشعبية</span></div><span className="copyright">© {new Date().getFullYear()} جميع الحقوق محفوظة</span></div></footer>
  </>;
}

export function PageIntro({index,title,lead}:{index:string,title:string,lead:string}) {
 return <section className="page-hero"><div className="container"><div className="page-kicker"><FlagMark small/> {index} / المنصة التعريفية</div><h1>{title}</h1><p>{lead}</p></div></section>;
}
export function ActionLink({href,children}:{href:string,children:ReactNode}) { return <Link className="btn-primary modern-btn" href={href}>{children}<ArrowLeft size={17}/></Link>; }
export function ExternalAction({href,children}:{href:string,children:ReactNode}) { return <a className="btn-ghost light-action" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={16}/></a>; }
