const header=document.querySelector('.header');
const menu=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
const setMenu=open=>{header.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Închide meniul':'Deschide meniul');if(open&&!matchMedia('(min-width:801px)').matches)animateSiteElement(navigation,{opacity:[.15,1],transform:['translateY(-12px)','translateY(0)']},.38);else cancelSiteElement(navigation);};
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('menu-open')){setMenu(false);menu.focus();}});
header.addEventListener('focusout',()=>setTimeout(()=>{if(!header.contains(document.activeElement))setMenu(false)},0));
const updateHeader=()=>header.classList.toggle('scrolled',scrollY>40);
addEventListener('scroll',updateHeader,{passive:true});updateHeader();
matchMedia('(min-width:801px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

// Motion Mini animates CSS properties through WAAPI. Original scroll and hover
// keep their separate translate/scale properties. No layout or Hero color changes.
const siteEffects=new Map();
const motionStatus={engine:window.Motion?.animateMini?'Motion Mini':'Web Animations',started:0,fallbacks:0,lastError:null};
window.veloraMotion=motionStatus;
function cancelSiteElement(element){siteEffects.get(element)?.cancel();}
function animateSiteElement(element,keyframes,duration=.8,delay=0){
 cancelSiteElement(element);
 if(!element||reduced.matches||document.hidden)return false;
 const useMotion=typeof window.Motion?.animateMini==='function';
 if(!useMotion&&typeof element.animate!=='function')return false;
 const saved=Object.keys(keyframes).map(key=>[key,element.style.getPropertyValue?.(key)||'',element.style.getPropertyPriority?.(key)||'']);
 let controls,done=false;
 const effect={cancel(){
  if(done)return;done=true;controls?.cancel();
  saved.forEach(([key,value,priority])=>value?element.style.setProperty(key,value,priority):element.style.removeProperty?.(key));
  if(siteEffects.get(element)===effect)siteEffects.delete(element);
 }};
 const native=()=>element.animate(keyframes,{duration:duration*1000,delay:delay*1000,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
 try{
  if(useMotion){
   try{controls=window.Motion.animateMini(element,keyframes,{duration,delay,ease:[.2,.7,.2,1]});}
   catch(error){motionStatus.lastError=String(error.message||error);motionStatus.fallbacks++;if(typeof element.animate!=='function')return false;controls=native();}
  }else controls=native();
  siteEffects.set(element,effect);motionStatus.started++;
  Promise.resolve(controls.finished).then(effect.cancel,effect.cancel);
  return true;
 }catch(error){motionStatus.lastError=String(error.message||error);effect.cancel();return false;}
}
const cancelAllSiteEffects=()=>[...siteEffects.values()].forEach(effect=>effect.cancel());
reduced.addEventListener('change',()=>{if(reduced.matches)cancelAllSiteEffects();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAllSiteEffects();});
document.addEventListener('focusin',event=>{for(const element of siteEffects.keys())if(element.contains(event.target))cancelSiteElement(element);});

// Mișcarea este inițializată mai jos; conținutul rămâne vizibil fără JavaScript.
const heroVideo=document.querySelector('#hero-video');
const toggle=document.querySelector('#video-toggle');
if(heroVideo){
 let userPaused=false,heroInView=true;
 heroVideo.defaultPlaybackRate=.85;heroVideo.playbackRate=.85;
 const syncVideo=()=>{toggle.setAttribute('aria-label',heroVideo.paused?'Redă videoclipul':'Pune videoclipul pe pauză');toggle.innerHTML=heroVideo.paused?'▷ <span>Redare</span>':'Ⅱ <span>Pauză</span>';heroVideo.style.animationPlayState=heroVideo.paused?'paused':'running';};
 if(!reduced.matches&&!navigator.connection?.saveData&&innerWidth>800){heroVideo.src=heroVideo.dataset.src;heroVideo.autoplay=true;heroVideo.play().then(()=>{toggle.hidden=false;syncVideo()}).catch(()=>{heroVideo.hidden=true})}
 toggle.addEventListener('click',()=>{userPaused=!heroVideo.paused;if(heroVideo.paused)heroVideo.play().catch(()=>{});else heroVideo.pause()});
 heroVideo.addEventListener('play',syncVideo);heroVideo.addEventListener('pause',syncVideo);
 reduced.addEventListener('change',e=>{if(e.matches){heroVideo.pause();heroVideo.removeAttribute('src');heroVideo.load();toggle.hidden=true}});
 const resumeHero=()=>{if(!document.hidden&&heroInView&&!userPaused&&!reduced.matches&&heroVideo.getAttribute('src'))heroVideo.play().catch(()=>{})};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)heroVideo.pause();else resumeHero()});
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{heroInView=entries[0].isIntersecting;if(!heroInView)heroVideo.pause();else resumeHero()},{threshold:.05}).observe(heroVideo.closest('.hero'));}
}
const form=document.querySelector('#formular');
if(form){form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA')e.preventDefault()});}
document.querySelectorAll('.faq details').forEach(details=>details.addEventListener('toggle',()=>{const answer=details.querySelector('p');if(details.open)animateSiteElement(answer,{opacity:[.15,1],transform:['translateY(-10px)','translateY(0)']},.42);else cancelSiteElement(answer);}));
const dialog=document.querySelector('.lightbox');
if(dialog){const picture=dialog.querySelector('img');picture.addEventListener('load',()=>{if(dialog.open)animateSiteElement(picture,{opacity:[.25,1],transform:['scale(.975)','scale(1)']},.38);});const photos=[...document.querySelectorAll('[data-gallery]')];let current=0,opener;
 const show=i=>{current=(i+photos.length)%photos.length;dialog.querySelector('img').src=photos[current].dataset.gallery;dialog.querySelector('img').alt=photos[current].querySelector('img').alt;};
 photos.forEach((p,i)=>p.addEventListener('click',()=>{opener=p;show(i);dialog.showModal();document.body.classList.add('locked');dialog.querySelector('.lightbox-close').focus()}));
 dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('.lightbox-prev').addEventListener('click',()=>show(current-1));dialog.querySelector('.lightbox-next').addEventListener('click',()=>show(current+1));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});
 dialog.addEventListener('close',()=>{cancelSiteElement(picture);document.body.classList.remove('locked');opener?.focus()});
}
const clinicVideo=document.querySelector('.clinic-video');
if(clinicVideo&&'IntersectionObserver' in window){new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)clinicVideo.pause()})},{threshold:.1}).observe(clinicVideo);}

// Animații la intrare și mișcare sincronizată cu scrollul, fără a modifica scrollul nativ.
if('IntersectionObserver' in window&&typeof Element!=='undefined'&&Element.prototype.animate){
 const animated=new WeakSet(),active=new Set(),visibleEntrances=new Set();
 const textSelector='main h1, main h2, main h3, main p, main .actions, main .treatment li, main .prices dl>div, main details, .footer-grid>div';
 const textElements=[...document.querySelectorAll(textSelector)];
 const imageElements=[...document.querySelectorAll('main img:not(.line-icon img):not(.lightbox img), .clinic-video')];
 const iconElements=[...document.querySelectorAll('.line-icon, .steps article>span')];
 const reveal=el=>{
  if(animated.has(el)||reduced.matches||document.hidden)return;
  // Retry on visibility/preference changes; an unseen effect is never consumed.
  if(el.contains(document.activeElement)){animated.add(el);enter.unobserve(el);visibleEntrances.delete(el);return;}
  const siblings=[...el.parentElement.children].filter(node=>node.matches?.('h1,h2,h3,p,article,a,li,div,details,span'));
  const delay=Math.min(Math.max(0,siblings.indexOf(el))*90,270)/1000;
  const photo=el.matches('img,video'),title=el.matches('h1,h2'),icon=el.matches('.line-icon,.steps article>span');
  const compact=innerWidth<=800;
  const from=photo?'scale('+ (compact?'1.035':'1.065') +')':icon?'translateY(12px) rotate(-12deg) scale(.8)':'translateY('+(compact?20:title?34:24)+'px) scale(.985)';
  const to=photo?'scale(1)':icon?'translateY(0) rotate(0deg) scale(1)':'translateY(0) scale(1)';
  if(animateSiteElement(el,{opacity:[photo?.4:.15,1],transform:[from,to]},photo?1.05:title?.9:.75,delay)){
   animated.add(el);enter.unobserve(el);visibleEntrances.delete(el);
  }
 };
 const enter=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){visibleEntrances.add(entry.target);reveal(entry.target);}else visibleEntrances.delete(entry.target);});
 },{threshold:.08,rootMargin:'0px 0px -20px 0px'});
 [...textElements,...imageElements.filter(el=>!el.closest('.hero')),...iconElements].forEach(el=>enter.observe(el));
 const resumeEntrances=()=>{if(!document.hidden&&!reduced.matches)[...visibleEntrances].forEach(reveal);};
 document.addEventListener('visibilitychange',resumeEntrances);
 reduced.addEventListener('change',resumeEntrances);
 const scrollElements=[...document.querySelectorAll('main h1,main h2,.wide-photo img,.photo-pair img,.panorama>img,.treatment>img,.team-grid img,.gallery-item img')];
 scrollElements.forEach(el=>el.classList.add('scroll-motion'));
 let frame=0;
 const render=()=>{frame=0;if(reduced.matches||document.hidden)return;
  const compact=innerWidth<=800;
  active.forEach(el=>{const rect=el.getBoundingClientRect();
   const progress=Math.max(-1,Math.min(1,(innerHeight/2-(rect.top+rect.height/2))/(innerHeight/2+rect.height/2)));
   const title=el.matches('h1,h2'),travel=title?(compact?4:8):(compact?4:9);
   el.style.setProperty('--scroll-y',(progress*travel).toFixed(2)+'px');
   // Zoomul acoperă cadrul și la deplasarea maximă, fără margini goale.
   el.style.setProperty('--scroll-scale',title?'1':(1.015+2*travel/Math.max(rect.height,160)+(1-Math.abs(progress))*.012).toFixed(4));
  });
 };
 const requestRender=()=>{if(!frame&&!reduced.matches)frame=requestAnimationFrame(render)};
 const visibility=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)active.add(e.target);else active.delete(e.target)});requestRender()},{rootMargin:'80px'});
 scrollElements.forEach(el=>visibility.observe(el));
 addEventListener('scroll',requestRender,{passive:true});addEventListener('resize',requestRender,{passive:true});
 document.addEventListener('visibilitychange',requestRender);
 reduced.addEventListener('change',()=>{if(reduced.matches){if(frame){cancelAnimationFrame(frame);frame=0;}scrollElements.forEach(el=>{el.style.removeProperty('--scroll-y');el.style.removeProperty('--scroll-scale')});}else requestRender()});
}
