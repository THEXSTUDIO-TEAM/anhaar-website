'use strict';
const config = window.ANHAAR_CONFIG || {};
const photos = [
 ['showroom','The Anhaar showroom','spaces'],
 ['floral-embroidery','Pashmina shawl handmade embroidered','textiles'],
 ['gemstones','A spectrum of gemstones','art'],
 ['painted-vases','Marble vases handmade','art'],
 ['silver-jewellery','Traditional silver jewellery','art'],
 ['rose-paisley','Pashmina scarf hand embroidered','textiles'],
 ['emerald-shawl','Pashmina scarf hand embroidered','textiles'],
 ['fine-embroidery','Pashmina scarf hand embroidered','textiles'],
 ['blue-paisley','Pashmina scarf hand embroidered','textiles'],
 ['turquoise-shawl','Pashmina scarf hand embroidered','textiles'],
 ['sapphire-shawl','Pashmina scarf hand embroidered','textiles'],
 ['crimson-shawl','Pashmina scarf hand embroidered','textiles'],
 ['heritage-carpet','Handmade carpets knotted','spaces'],
 ['ivory-room-carpet','Handmade carpets knotted','spaces'],
 ['carved-elephant','Handmade elephant','art'],
 ['silk-textile','Pashmina scarf hand embroidered','textiles'],
 ['pashmina-portrait','Pashmina kani shawls handmade','textiles'],
 ['pashmina-garden','Pashmina kani shawls handmade','textiles']
];
const imageSource=id=>window.EMBEDDED_IMAGES?.[id]||('/media/webp/'+id+'.webp');
const photoMap = Object.fromEntries(photos.map(p=>[p[0],p]));
const collections = {
 shawls:{title:'Kashmiri Pashmina & Embroidered Shawls',description:'Discover beautiful drapes, delicate motifs and textures to treasure. Enquire with us to learn more about individual pieces and availability.',images:['pashmina-portrait','pashmina-garden','sapphire-shawl','turquoise-shawl','crimson-shawl','emerald-shawl']},
 jewellery:{title:'Traditional Silver Jewellery',description:'Intricate details and timeless forms. Explore traditional adornments with a distinctive artistic spirit.',images:['silver-jewellery']},
 gemstones:{title:'Precious Stones & Gemstones',description:'Explore a world of colour, light and possibility. Please contact us for details of individual stones, specifications and availability.',images:['gemstones']},
 art:{title:'Handcrafted Decorative Art',description:'Expressive forms and intricate decoration. Artistic treasures selected to bring character to your space.',images:['painted-vases','carved-elephant']},
 textiles:{title:'Pashmina shawl handmade embroidered',description:'A celebration of traditional motifs, flowing floral patterns and beautifully considered detail.',images:['floral-embroidery','fine-embroidery','rose-paisley','blue-paisley','silk-textile']},
 showroom:{title:'Artistic Showroom Displays',description:'Step into the world of Anhaar. A thoughtfully arranged meeting of textiles, adornments and decorative artistry.',images:['showroom']},
 carpets:{title:'Carpets & Textiles',description:'Discover rich patterns and beautiful textures that bring a sense of heritage into your home. Enquire about the pieces that catch your eye.',images:['heritage-carpet','ivory-room-carpet','silk-textile']}
};
const gallery=document.querySelector('#gallery-grid');
// Curated gallery order; showroom photo remains elsewhere on the site.
const galleryOrder=['turquoise-shawl','carved-elephant','pashmina-garden','rose-paisley','gemstones','ivory-room-carpet','emerald-shawl','painted-vases','silk-textile','blue-paisley','silver-jewellery','crimson-shawl','heritage-carpet','fine-embroidery','pashmina-portrait','sapphire-shawl','floral-embroidery'];
let currentFilter='all', lightboxSet=galleryOrder, photoIndex=0, currentCollection='';
function imageButton(id,lightbox=true){const p=photoMap[id];const b=document.createElement('button');b.className='image-button';b.setAttribute('aria-label','Enlarge '+p[1]);b.dataset.lightbox=id;const img=document.createElement('img');img.src=imageSource(id);img.alt=p[1];img.loading='lazy';const dim=window.ANHAAR_IMAGE_SIZES?.[id];if(dim){img.width=dim[0];img.height=dim[1];}b.append(img);return b;}
function renderGallery(filter){currentFilter=filter;if(!gallery)return;gallery.replaceChildren();galleryOrder.filter(id=>filter==='all'||photoMap[id][2]===filter).forEach(id=>{const b=imageButton(id);b.className='gallery-item';const label=document.createElement('span');label.textContent=photoMap[id][1]+' ↗';b.append(label);gallery.append(b);});}
renderGallery('all');
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});renderGallery(button.dataset.filter);}));
const dialogs=[...document.querySelectorAll('dialog')];
function openDialog(d){d.showModal();document.body.classList.add('modal-open');}
function syncModalState(){document.body.classList.toggle('modal-open',dialogs.some(d=>d.open));}
dialogs.forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('close',syncModalState);d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
const collectionDialog=document.querySelector('#collection-dialog');
function openCollection(id){const c=collections[id];if(!c)return;currentCollection=id;document.querySelector('#collection-title').textContent=c.title;document.querySelector('#collection-description').textContent=c.description;const container=document.querySelector('#collection-images');container.replaceChildren(...c.images.map(id=>imageButton(id)));openDialog(collectionDialog);collectionDialog.scrollTop=0;}
const lightbox=document.querySelector('#lightbox');
function showPhoto(){const id=lightboxSet[photoIndex],p=photoMap[id];document.querySelector('#lightbox-image').src=imageSource(id);document.querySelector('#lightbox-image').alt=p[1];document.querySelector('#lightbox-caption').textContent=p[1]+' — '+(photoIndex+1)+' / '+lightboxSet.length;}
function stepPhoto(n){photoIndex=(photoIndex+n+lightboxSet.length)%lightboxSet.length;showPhoto();}
function openPhoto(id,fromCollection){lightboxSet=fromCollection?collections[currentCollection].images:galleryOrder.filter(x=>currentFilter==='all'||photoMap[x][2]===currentFilter);if(!lightboxSet.includes(id))lightboxSet=galleryOrder;photoIndex=lightboxSet.indexOf(id);showPhoto();openDialog(lightbox);}
document.querySelector('.lightbox-prev').addEventListener('click',()=>stepPhoto(-1));document.querySelector('.lightbox-next').addEventListener('click',()=>stepPhoto(1));
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){stepPhoto(1);e.preventDefault();}if(e.key==='ArrowLeft'){stepPhoto(-1);e.preventDefault();}});
const safeUrl=url=>{try{const u=new URL(url);return u.protocol==='https:'||u.protocol==='http:'?u.href:null;}catch{return null;}};
function contactInfo(){
 const container=document.querySelector('#contact-info');container.replaceChildren();
 const phoneDigits=(config.phone||'').replace(/[^\d+]/g,'');
 const whatsappDisplay=config.whatsapp ? (phoneDigits.replace(/\D/g,'')===config.whatsapp ? config.phone : '+'+config.whatsapp) : '[WhatsApp number — to be added]';
 [['STORE ADDRESS',config.address||'[Store address — to be added]'],['PHONE',config.phone||'[Phone number — to be added]'],['WHATSAPP',whatsappDisplay],['EMAIL',config.email||'[Email address — to be added]']].forEach(([label,text])=>{
  const d=document.createElement('div'),small=document.createElement('small');small.textContent=label;d.append(small);
  if(label==='PHONE'&&config.phone){const link=document.createElement('a');link.href='tel:'+phoneDigits;link.textContent=text;d.append(link);}
  else if(label==='WHATSAPP'&&/^\d{7,15}$/.test(config.whatsapp||'')){const link=document.createElement('a');link.href='https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(enquiryText());link.target='_blank';link.rel='noopener noreferrer';link.textContent=text+' ↗';d.append(link);}
  else if(label==='EMAIL'&&config.email){const link=document.createElement('a');link.href='mailto:'+config.email;link.textContent=config.email;d.append(link);}
  else{d.append(document.createTextNode(text));}
  container.append(d);
 });
}
function enquiryText(){return 'Hello Anhaar Arts Emporium, I would like to know more about '+(currentCollection?collections[currentCollection].title:'your collections of handcrafted treasures')+'. Please share details and availability. Thank you.';}
function openContact(type){if(type==='whatsapp'&&/^\d{7,15}$/.test(config.whatsapp||'')){window.open('https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(enquiryText()),'_blank','noopener,noreferrer');return;}if(type==='visit'&&safeUrl(config.mapUrl)){window.open(safeUrl(config.mapUrl),'_blank','noopener,noreferrer');return;}document.querySelector('#contact-title').textContent=type==='visit'?'Visit the emporium.':type==='whatsapp'?'An enquiry, thoughtfully made.':'Let’s connect.';const hasContact=!!(config.phone||config.email||config.whatsapp||config.address);document.querySelector('#contact-message').textContent=hasContact?'We would be delighted to help you discover something timeless. Find our details below.':'Our contact details are awaiting confirmation. Please check back once the store address and enquiry numbers have been added. You can copy an enquiry below to save for later.';document.querySelector('.copy-status').textContent='';contactInfo();const d=document.querySelector('#contact-dialog');if(!d.open)openDialog(d);}
document.addEventListener('click',e=>{const collection=e.target.closest('[data-open]');if(collection){e.preventDefault();openCollection(collection.dataset.open);return;}const photo=e.target.closest('[data-lightbox]');if(photo){openPhoto(photo.dataset.lightbox,!!photo.closest('#collection-images'));return;}const contact=e.target.closest('[data-contact]');if(contact){currentCollection='';openContact(contact.dataset.contact);return;}const social=e.target.closest('[data-social]');if(social){const url=safeUrl(config[social.dataset.social]);if(url)window.open(url,'_blank','noopener,noreferrer');else{openContact('contact');document.querySelector('#contact-message').textContent='Our '+social.dataset.social.charAt(0).toUpperCase()+social.dataset.social.slice(1)+' link is awaiting confirmation. No social media account has been linked yet.';}}});
document.querySelector('#collection-enquire').addEventListener('click',()=>openContact('whatsapp'));
document.querySelector('#copy-enquiry').addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{await navigator.clipboard.writeText(enquiryText());status.textContent='Enquiry copied. Save it or send it when contact details are available.';}catch{status.textContent=enquiryText();}});
['address','phone'].forEach(key=>{if(config[key])document.querySelectorAll('[data-detail="'+key+'"]').forEach(el=>{if(key==='phone'){const a=document.createElement('a');a.href='tel:'+config.phone.replace(/[^\d+]/g,'');a.textContent=config.phone;el.replaceChildren(a);}else{el.textContent=config[key];}});});if(safeUrl(config.instagram)){const small=document.querySelector('.social-link small');if(small)small.remove();}
document.documentElement.classList.add('js');
document.querySelector('#year').textContent=new Date().getFullYear();

// Progressive motion: readable without JavaScript, no scroll hijacking.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let motionUserChoice=null;
try{const saved=localStorage.getItem('anhaar-motion');if(saved!==null)motionUserChoice=saved==='off';}catch{}
let motionPaused=motionPreference.matches||motionUserChoice===true;
const motionButton=document.createElement('button');
motionButton.className='motion-toggle';motionButton.type='button';
document.querySelector('.footer-legal').before(motionButton);
const runningEntrances=new Set();
function applyMotionState(){
 document.documentElement.classList.toggle('motion-paused',motionPaused);
 motionButton.setAttribute('aria-pressed',String(motionPaused));
 motionButton.textContent=motionPaused?'Motion paused · Enable animations':'Pause animations';
 motionButton.setAttribute('aria-label',motionPaused?'Enable website animations':'Pause website animations');
 if(motionPaused)runningEntrances.forEach(a=>a.finish());
 requestMotionFrame();
}
motionButton.addEventListener('click',()=>{motionPaused=!motionPaused;motionUserChoice=motionPaused;try{localStorage.setItem('anhaar-motion',motionPaused?'off':'on');}catch{}applyMotionState();});
motionPreference.addEventListener('change',()=>{motionPaused=motionPreference.matches||motionUserChoice===true;applyMotionState();});
function entrance(el,keyframes,options){
 if(motionPaused||motionPreference.matches)return;
 const a=el.animate(keyframes,options);runningEntrances.add(a);
 a.finished.then(()=>runningEntrances.delete(a)).catch(()=>runningEntrances.delete(a));
}
// Original word-reveal adaptation inspired by Text Reveal on 21st.dev.
function prepareMotionHeading(heading){
 if(heading.dataset.wordReveal)return;
 heading.dataset.wordReveal='true';
 const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  const fragment=document.createDocumentFragment();
  node.textContent.split(/(\s+)/).forEach(part=>{
   if(!part)return;
   if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));return;}
   const word=document.createElement('span');word.className='motion-word';word.textContent=part;fragment.append(word);
  });
  node.replaceWith(fragment);
 });
}
const entranceSeen=new WeakSet();
const entranceObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;entranceObserver.unobserve(target);
 const delay=Number(target.dataset.motionDelay||0);
 const ease='cubic-bezier(.16,1,.3,1)';
 if(target.matches('[data-word-reveal]')){
  target.querySelectorAll('.motion-word').forEach((word,i)=>{
   entrance(word,[{opacity:0,translate:'0 26px',filter:'blur(5px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:850,delay:delay+Math.min(i*55,440),easing:ease,fill:'backwards'});
  });
 }else if(target.matches('.image-button,.gallery-item,.about-main-photo,.story-visual')){
  entrance(target,[{clipPath:'inset(0 0 19% 0)',opacity:.35},{clipPath:'inset(0 0 0% 0)',opacity:1}],{duration:1150,delay,easing:ease,fill:'backwards'});
  const img=target.querySelector('img');
  if(img)entrance(img,[{transform:'scale(1.085)'},{transform:'scale(1)'}],{duration:1450,delay,easing:ease,fill:'backwards'});
 }else if(target.matches('.footer-wordmark')){
  entrance(target,[{opacity:0,translate:'0 35px',clipPath:'inset(70% 0 0 0)'},{opacity:1,translate:'0 0',clipPath:'inset(0% 0 0 0)'}],{duration:1400,delay:80,easing:ease,fill:'backwards'});
 }else{
  entrance(target,[{opacity:0,translate:'0 18px',filter:'blur(2px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:800,delay,easing:ease,fill:'backwards'});
 }
}),{threshold:.1,rootMargin:'0px 0px -15px 0px'});
function registerEntrances(root=document){
 root.querySelectorAll('h1,h2,.about-copy h3,.carpet-feature h3,.card-heading h3,.craft-grid h3').forEach(el=>{if(!el.closest('dialog'))prepareMotionHeading(el);});
 root.querySelectorAll('.hero-content>*,.hero-note,.hero-categories>a,h2,.about-copy>*,.about-principles>div,.card-heading h3,.craft-grid h3,.carpet-feature h3,.collection-card>p,.section-heading .eyebrow,.heading-aside,.story-copy>p,.signature,.image-button,.gallery-item,.about-main-photo,.story-visual,.contact-row>*,.contact-details>div,.footer-overline,.footer-invitation,.footer-conversation,.footer-directory>*,.footer-social-row,.footer-wordmark,.maison-showroom').forEach(el=>{
  if(entranceSeen.has(el)||el.closest('dialog'))return;
  entranceSeen.add(el);
  const index=[...el.parentElement.children].indexOf(el);
  const grid=el.closest('.collection-grid,.craft-grid,#gallery-grid,.about-principles,.footer-directory');
  const gridItem=grid?[...grid.children].find(child=>child===el||child.contains(el)):null;
  const step=gridItem?[...grid.children].indexOf(gridItem)%3:index%3;
  el.dataset.motionDelay=String(el.matches('h1')?120:step*75);
  entranceObserver.observe(el);
 });
}
registerEntrances();
if(gallery)new MutationObserver(()=>registerEntrances(gallery)).observe(gallery,{childList:true});
const ornamentObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('motion-in-view',e.isIntersecting)));
document.querySelectorAll('.tiny-star,.about-flower,.contact-star').forEach(el=>ornamentObserver.observe(el));
const parallaxItems=[...document.querySelectorAll('.hero-photo,.story-visual img,.about-main-photo img')];
const visibleParallax=new Set();
const parallaxObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)visibleParallax.add(e.target);else visibleParallax.delete(e.target);});requestMotionFrame();},{rootMargin:'80px'});
let motionFrame=0;
function requestMotionFrame(){if(!motionFrame)motionFrame=requestAnimationFrame(renderMotionFrame);}
function renderMotionFrame(){
 motionFrame=0;
 const enabled=!motionPaused&&!motionPreference.matches&&innerWidth>760;
 visibleParallax.forEach(img=>{const r=img.parentElement.getBoundingClientRect();const strength=img.classList.contains('hero-photo')?17:13;const progress=Math.max(-1,Math.min(1,(innerHeight/2-r.top-r.height/2)/(innerHeight/2+r.height/2)));img.style.translate=enabled?'0 '+(progress*strength).toFixed(2)+'px':'0 0';});
}
parallaxItems.forEach(img=>parallaxObserver.observe(img));
window.addEventListener('scroll',requestMotionFrame,{passive:true});
window.addEventListener('resize',requestMotionFrame,{passive:true});
// Animate dialog content on opening, not the top-layer dialog's positioning.
new MutationObserver(entries=>entries.forEach(({target})=>{if(target.open){const content=target.querySelector('figure,#collection-images,#contact-info');if(content)entrance(content,[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'ease-out'});}})).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
applyMotionState();

// Gentle magnetic response on primary controls; never moves the hit target far.
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.hero .button,.floating-header .nav-cta,.footer-conversation').forEach(control=>{
 control.classList.add('motion-magnetic');
 let frame=0,point=null;
 const reset=()=>{point=null;if(frame)cancelAnimationFrame(frame);frame=0;control.style.setProperty('--magnet-x','0px');control.style.setProperty('--magnet-y','0px');};
 control.addEventListener('pointermove',event=>{
  if(motionPaused||motionPreference.matches||!finePointer.matches||event.pointerType==='touch')return;
  point={x:event.clientX,y:event.clientY};
  if(frame)return;
  frame=requestAnimationFrame(()=>{frame=0;if(!point)return;const r=control.getBoundingClientRect();control.style.setProperty('--magnet-x',Math.max(-4,Math.min(4,(point.x-r.left-r.width/2)*.055))+'px');control.style.setProperty('--magnet-y',Math.max(-4,Math.min(4,(point.y-r.top-r.height/2)*.075))+'px');});
 });
 control.addEventListener('pointerleave',reset);control.addEventListener('blur',reset);
 finePointer.addEventListener('change',reset);motionPreference.addEventListener('change',reset);
});
// Settle the photograph between lightbox slides, including keyboard navigation.
const lightboxPhoto=document.querySelector('#lightbox-image');
new MutationObserver(()=>{if(lightbox.open)entrance(lightboxPhoto,[{opacity:.4,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'});}).observe(lightboxPhoto,{attributes:true,attributeFilter:['src']});

// Keep all displayed email links in sync with the editable contact configuration.
if(config.email)document.querySelectorAll('[data-detail="email"]').forEach(el=>{const a=document.createElement('a');a.href='mailto:'+config.email;a.textContent=config.email;el.replaceChildren(a);});

