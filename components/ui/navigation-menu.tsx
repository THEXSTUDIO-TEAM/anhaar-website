"use client";

import * as React from "react";
import {motion,useScroll,useMotionValueEvent,useReducedMotion,type Variants} from "framer-motion";
import {Menu,ArrowUpRight} from "lucide-react";
import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Sheet,SheetTrigger,SheetContent,SheetHeader,SheetTitle,SheetDescription} from "@/components/ui/sheet";

export interface NavItem{name:string;href:string}
export const anhaarNavItems:NavItem[]=[{name:"Home",href:"#home"},{name:"About",href:"#about"},{name:"Collections",href:"#collections"},{name:"Our Story",href:"#story"},{name:"Gallery",href:"#gallery"},{name:"Contact",href:"#contact"}];
const EXPAND_SCROLL_THRESHOLD=80;
const containerVariants:Variants={expanded:{y:0,opacity:1,width:"auto",transition:{y:{type:"spring",damping:18,stiffness:250},opacity:{duration:.3},type:"spring",damping:24,stiffness:260,staggerChildren:.055,delayChildren:.1}},collapsed:{y:0,opacity:1,width:"3.5rem",transition:{type:"spring",damping:24,stiffness:260,when:"afterChildren",staggerChildren:.035,staggerDirection:-1}}};
const logoVariants:Variants={expanded:{opacity:1,x:0,rotate:0,transition:{type:"spring",damping:15}},collapsed:{opacity:0,x:-25,rotate:-180,transition:{duration:.2}}};
const itemVariants:Variants={expanded:{opacity:1,x:0,scale:1,transition:{type:"spring",damping:18}},collapsed:{opacity:0,x:-20,scale:.95,transition:{duration:.16}}};
const collapsedIconVariants:Variants={expanded:{opacity:0,scale:.8,transition:{duration:.15}},collapsed:{opacity:1,scale:1,transition:{type:"spring",damping:15,stiffness:300,delay:.1}}};
function useSiteMotionPaused(){const [paused,setPaused]=React.useState(false);React.useEffect(()=>{const sync=()=>setPaused(document.documentElement.classList.contains('motion-paused'));sync();const observer=new MutationObserver(sync);observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});return()=>observer.disconnect();},[]);return paused;}
export interface AnimatedNavFramerProps{items?:NavItem[];className?:string}
export function AnimatedNavFramer({items=anhaarNavItems,className}:AnimatedNavFramerProps){
 const logoSrc=window.EMBEDDED_IMAGES?.["anhaar-logo"]||"/media/anhaar-logo.png";
 const [isExpanded,setExpanded]=React.useState(true);
 const [sheetOpen,setSheetOpen]=React.useState(false);
 const [active,setActive]=React.useState(()=>window.location.hash||'#home');
 const [isMobile,setMobile]=React.useState(()=>window.matchMedia('(max-width: 900px)').matches);
 const {scrollY}=useScroll();
 const lastScrollY=React.useRef(0);
 const scrollPositionOnCollapse=React.useRef(0);
 const expandButton=React.useRef<HTMLButtonElement>(null);
 const navRef=React.useRef<HTMLElement>(null);
 const reducedMotion=useReducedMotion();
 const paused=useSiteMotionPaused();
 const noMotion=Boolean(reducedMotion||paused);
 React.useEffect(()=>{const query=matchMedia('(max-width: 900px)');const sync=()=>{setMobile(query.matches);setSheetOpen(false);setExpanded(true)};query.addEventListener('change',sync);return()=>query.removeEventListener('change',sync);},[]);
 React.useEffect(()=>{const onHash=()=>setActive(location.hash||'#home');window.addEventListener('hashchange',onHash);const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive('#'+e.target.id)}),{rootMargin:'-12% 0px -55% 0px',threshold:0});document.querySelectorAll('main>section[id]').forEach(el=>observer.observe(el));return()=>{window.removeEventListener('hashchange',onHash);observer.disconnect();}},[]);
 useMotionValueEvent(scrollY,"change",latest=>{
  const previous=lastScrollY.current;
  if(sheetOpen||noMotion){lastScrollY.current=latest;return;}
  if(latest<80)setExpanded(true);
  else if(isExpanded&&latest>previous&&latest>150&&!navRef.current?.contains(document.activeElement)){setExpanded(false);scrollPositionOnCollapse.current=latest;}
  else if(!isExpanded){scrollPositionOnCollapse.current=Math.max(scrollPositionOnCollapse.current,latest);if(latest<previous&&scrollPositionOnCollapse.current-latest>EXPAND_SCROLL_THRESHOLD)setExpanded(true);}
  lastScrollY.current=latest;
 });
 React.useEffect(()=>{if(noMotion)setExpanded(true)},[noMotion]);
 React.useEffect(()=>{if(!isExpanded&&navRef.current?.contains(document.activeElement))expandButton.current?.focus();},[isExpanded]);
 const visit=(href:string)=>{setActive(href);setSheetOpen(false);setExpanded(true);};
 const enquiry=()=>{const digits=window.ANHAAR_CONFIG?.whatsapp;if(digits)window.open('https://wa.me/'+digits+'?text='+encodeURIComponent('Hello Anhaar Arts Emporium, I would like to know more about your collections.'),'_blank','noopener,noreferrer');};
 const handleNavClick=(event:React.MouseEvent)=>{if(!isExpanded){event.preventDefault();setExpanded(true)}};
 return <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
  <header className={cn('animated-nav-shell fixed top-6 left-1/2 -translate-x-1/2 z-50',className)}>
   <motion.nav ref={navRef} aria-label="Main navigation" initial={noMotion?false:{y:-80,opacity:0}} animate={isExpanded?'expanded':'collapsed'} variants={noMotion?undefined:containerVariants} style={noMotion?{width:'auto'}:undefined} whileHover={!isExpanded&&!noMotion?{scale:1.07}:{}} whileTap={!isExpanded&&!noMotion?{scale:.97}:{}} onClick={handleNavClick} className={cn('animated-navigation flex items-center overflow-hidden rounded-full border bg-background/80 shadow-lg backdrop-blur-sm',!isExpanded&&'is-collapsed cursor-pointer justify-center')}>
    <div className="nav-expanded-content" aria-hidden={!isExpanded} {...(!isExpanded?{inert:''} as Record<string,string>:{})}>
     <motion.a href="#home" variants={noMotion?undefined:logoVariants} className="react-nav-brand" aria-label="Anhaar Arts Emporium home" tabIndex={isExpanded?0:-1} onClick={e=>{e.stopPropagation();visit('#home')}}><img className="react-nav-logo" src={logoSrc} alt="Anhaar gold emblem" width={40} height={38}/><span>ANHAAR<small>ARTS EMPORIUM</small></span></motion.a>
     {!isMobile&&<div className="react-nav-links">{items.map(item=><motion.a key={item.href} href={item.href} variants={noMotion?undefined:itemVariants} tabIndex={isExpanded?0:-1} aria-current={active===item.href?'location':undefined} onClick={e=>{e.stopPropagation();visit(item.href)}} className={cn('react-nav-link text-sm font-medium text-muted-foreground hover:text-foreground transition-colors',active===item.href&&'is-active')}>{item.name}</motion.a>)}</div>}
     {isMobile?<SheetTrigger asChild><Button variant="ghost" size="icon" tabIndex={isExpanded?0:-1} className="react-mobile-toggle" aria-label="Open navigation menu" onClick={e=>e.stopPropagation()}><Menu aria-hidden="true"/></Button></SheetTrigger>:<motion.div variants={noMotion?undefined:itemVariants}><Button className="react-nav-enquire" tabIndex={isExpanded?0:-1} onClick={e=>{e.stopPropagation();enquiry()}}>Enquire <ArrowUpRight aria-hidden="true"/></Button></motion.div>}
    </div>
    <motion.button ref={expandButton} type="button" variants={noMotion?undefined:collapsedIconVariants} animate={isExpanded?'expanded':'collapsed'} tabIndex={isExpanded?-1:0} aria-hidden={isExpanded} aria-label="Expand navigation" aria-expanded={isExpanded} className="react-nav-expand" style={{pointerEvents:isExpanded?'none':'auto',visibility:isExpanded?'hidden':'visible'}} onClick={e=>{e.stopPropagation();setExpanded(true)}}><Menu aria-hidden="true"/></motion.button>
   </motion.nav>
  </header>
  <SheetContent side="right" className="anhaar-mobile-sheet">
   <SheetHeader><img className="sheet-brand-logo" src={logoSrc} alt="Anhaar gold emblem" width={49} height={46}/><SheetTitle>Discover Anhaar</SheetTitle><SheetDescription>A world of artistry. A heritage to cherish.</SheetDescription></SheetHeader>
   <nav aria-label="Mobile navigation" className="sheet-navigation">{items.map((item,index)=><a key={item.href} href={item.href} aria-current={active===item.href?'location':undefined} onClick={()=>visit(item.href)}><span>{String(index+1).padStart(2,'0')}</span>{item.name}<ArrowUpRight aria-hidden="true"/></a>)}</nav>
   <Button className="sheet-enquiry" onClick={()=>{setSheetOpen(false);enquiry()}}>Enquire on WhatsApp <ArrowUpRight aria-hidden="true"/></Button>
   <p className="sheet-signature">CURATED WITH CARE. CHERISHED FOREVER.<br/>CHENNAI · EST. 2005</p>
  </SheetContent>
 </Sheet>;
}
