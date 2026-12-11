
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const link=(txt,href)=>{const a=el('a','',txt);a.href=href;return a};
const art={
 ingest:'<g transform="translate(300 200)"><g fill="none" stroke="currentColor" opacity=".18"><circle r="145"/><circle r="170"/><path d="M-190 0h380M0-180v360"/></g><g class="sig-float" stroke="#1c2029" stroke-width="2.4" stroke-linejoin="round"><path d="m-145 38 146-82 146 82L1 121z" fill="#85aefb"/><path d="m-145 10 146-82 146 82L1 93z" fill="#d5f1ff"/><path d="m-145-20 146-82 146 82L1 63z" fill="#eefcff"/><path d="m-91-22 92-52 93 52-93 52z" fill="none"/><path d="m-56-19 57-32 60 33M-32-4 33-41" fill="none"/></g><path d="M0-151v41m-10-12 10 12 10-12" fill="none" stroke="currentColor" stroke-width="2"/></g>',
 detect:'<g transform="translate(300 200)"><g class="sig-rotate" fill="none" stroke="currentColor"><circle r="150" stroke-dasharray="1 8" stroke-width="4"/><circle r="119" stroke-width="1"/><path d="M0-141V-110M141 0h-31M0 141v-31M-141 0h31" stroke-width="2"/></g><circle r="87" fill="#f2b4b4" stroke="currentColor" stroke-width="2"/><path d="M0-87A87 87 0 0 1 87 0L0 0Z" fill="#232323"/><path d="M-55 52 51-54M-38-39 39 38" stroke="#232323" stroke-width="4"/><circle class="sig-pulse" cx="35" cy="-38" r="12" fill="#f6f6f6"/><path d="M-164 0h40m248 0h40" stroke="currentColor"/></g>',
 investigate:'<g transform="translate(300 200)" fill="none" stroke="currentColor"><ellipse rx="190" ry="124" opacity=".35"/><ellipse rx="155" ry="95" opacity=".4" transform="rotate(-27)"/><ellipse rx="155" ry="95" opacity=".4" transform="rotate(27)"/><g stroke-width="2" opacity=".8"><path d="M0 0-149-67M0 0 131-89M0 0 161 64M0 0-115 100M0 0 0-145"/></g><g class="sig-pulse" fill="#9ec1ff" stroke-width="2"><path d="m0-64 62 35v66L0 73-62 37v-66z"/><path d="m-62-29 62 35 62-35M0 6v67"/></g><g fill="#c1f1ff" stroke-width="1.5"><circle cx="-149" cy="-67" r="10"/><circle cx="131" cy="-89" r="10"/><circle cx="-115" cy="100" r="10"/></g><g fill="#ff6e6e" stroke-width="1.5"><rect x="151" y="54" width="20" height="20"/><rect x="-10" y="-155" width="20" height="20"/></g></g>',
 repair:'<g transform="translate(300 200)"><g fill="none" stroke="currentColor" opacity=".2"><path d="M-195 0h390M0-180v360"/><circle r="160" stroke-dasharray="2 7"/></g><g class="sig-float" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m-118 57 118-67 118 67L0 125z" fill="#acd8ff"/><path d="m-118 14 118-67 118 67L0 82z" fill="#d1efff"/><path d="m-118-29 118-67 118 67L0 39z" fill="#f0f0f0"/><path d="m-53-27 53-30 53 30L0 3z" fill="#1d2027"/><path d="M0-145v48m-10-12 10 12 10-12" fill="none"/></g></g>',
 verify:'<g transform="translate(300 200)"><g fill="none" stroke="currentColor" opacity=".25"><circle r="155"/><circle r="168" stroke-dasharray="1 8" stroke-width="3"/></g><g stroke-width="17" fill="none"><circle cx="-76" r="61" stroke="#cacaca"/><path d="M-76-61a61 61 0 0 1 0 122" stroke="#c44545"/><circle cx="76" r="61" stroke="#496fb7"/></g><path d="M-4-8H12M4-15l8 7-8 7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m53 1 16 16 32-35" fill="none" stroke="#496fb7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>',
 vault:'<g transform="translate(300 200)" stroke="currentColor" fill="none"><circle r="153" opacity=".25"/><circle r="171" stroke-dasharray="2 8" opacity=".3"/><g class="sig-float" stroke-width="2" stroke-linejoin="round"><path d="m0-117 111 57v117L0 116l-111-59V-60z" fill="#3a3a3a"/><path d="m-111-60 111 59 111-59M0-1v117"/><path d="m20 24 60-32v47L20 70z" fill="#171717" stroke="#afe4ff"/><path d="m35 29 12 5 20-21" stroke="#afe4ff" stroke-width="4"/><path d="m-82-40 59 32v65l-59-31z" opacity=".5"/></g></g>'
};

/** Kinetic choreography: motion never gates access to content or changes evidence. */
function mountKineticExperience() {
 const body=document.body;
 if(body.dataset.kineticReady||typeof Element.prototype.animate!=='function')return;
 body.dataset.kineticReady='true';
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const allowed=()=>!media.matches&&body.dataset.signatureMotion!=='off';
 const active=new Map();
 const ease='cubic-bezier(.16,1,.3,1)';
 function play(node,frames,options={}){
  if(!node||!allowed()||!node.getClientRects().length)return;
  active.get(node)?.cancel();
  const animation=node.animate(frames,{duration:460,easing:ease,...options});
  active.set(node,animation);
  const clear=()=>{if(active.get(node)===animation)active.delete(node)};
  animation.onfinish=clear;animation.oncancel=clear;
 }
 function stop(){for(const animation of active.values())animation.cancel();active.clear()}
 document.addEventListener('contextheist:motion',()=>{if(!allowed())stop()});
 media.addEventListener?.('change',()=>{if(!allowed())stop()});
 const entrance=[{opacity:.15,translate:'0 42px',scale:'.97'},{opacity:1,translate:'0 0',scale:'1'}];
 const settle=[{opacity:.25,translate:'0 22px',scale:'.96'},{opacity:1,translate:'0 -2px',scale:'1.015',offset:.7},{opacity:1,translate:'0 0',scale:'1'}];
 const heading=document.querySelector('.vi-copy h1');
 if(heading){
  // Animate existing content instead of splitting text or altering accessible names.
  for(const [i,line] of [...heading.querySelectorAll('.eclipse-headline-line')].entries())play(line,[{opacity:0,translate:'0 85px',rotate:'4deg',clipPath:'inset(0 0 100% 0)'},{opacity:1,translate:'0 0',rotate:'0deg',clipPath:'inset(0 0 0 0)'}],{duration:900,delay:i*105,fill:'backwards'});
  for(const [i,node] of [...document.querySelectorAll('.vi-copy .eyebrow,.vi-copy p,.vi-copy .vi-cta,.vi-stage')].entries())play(node,entrance,{duration:850,delay:90+i*85});
  play(document.querySelector('.eclipse-orbit-frame'),[{opacity:0,scale:'.55',rotate:'-45deg'},{opacity:1,scale:'1',rotate:'0deg'}],{duration:1150,delay:100});
 }
 // Reveal sections only when entering the viewport. No hidden pre-animation state.
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    observer.unobserve(entry.target);
    const children=entry.target.matches('.atelier-bento,.vi-stats')?[...entry.target.children]:[entry.target.querySelector('h2')||entry.target];
    children.forEach((node,i)=>play(node,entrance,{duration:560,delay:Math.min(i*65,260)}));
   }
  },{threshold:.12});
  for(const section of document.querySelectorAll('.vi-stats,.sig-about,.studio-section-intro,.atelier-bento,.workspace .panel,.studio-footer'))observer.observe(section);
 }
 // Animate actual changed metrics and newly rendered results; never fake numeric values.
 const watched=['score','summary','repairDelta','beforeValue','afterValue','findingCount','priorityCount','citationCount','vaultCount','vaultScore','vaultDelta','demoTitle','arenaFeedback'];
 for(const id of watched){
  const node=document.getElementById(id);if(!node)continue;
  let previous=node.textContent;
  new MutationObserver(()=>{const next=node.textContent;if(next===previous)return;previous=next;play(node,settle,{duration:380})}).observe(node,{childList:true,characterData:true,subtree:true});
 }
 for(const id of ['results','detectiveFindings','repairChanges','vaultHistory','arenaBody','arenaFinalResults']){
  const region=document.getElementById(id);if(!region)continue;
  new MutationObserver(records=>{
   const nodes=[...new Set(records.flatMap(record=>[...record.addedNodes]).filter(node=>node.nodeType===1))].slice(0,10);
   nodes.forEach((node,i)=>play(node,settle,{duration:420,delay:Math.min(i*38,190)}));
  }).observe(region,{childList:true});
 }
 function arrive(){
  const target=document.getElementById(location.hash.slice(1));if(!target)return;
  const title=target.querySelector('h1,h2')||target;
  play(title,[{opacity:.35,translate:'-25px 0',clipPath:'inset(0 100% 0 0)'},{opacity:1,translate:'0 0',clipPath:'inset(0 0 0 0)'}],{duration:650});
 }
 window.addEventListener('hashchange',arrive);
 document.addEventListener('contextheist:theme',()=>play(document.querySelector('.vi-stage'),[{opacity:.65},{opacity:1}],{duration:340}));
 // Keep short-lived animations from running after a user leaves the page.
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
}


/** Original cinematic chapter experience. Each chapter links to a real tool. */
function mountCinema(hero,stage){
 const copy=hero.querySelector('.vi-copy'),heading=copy.querySelector('h1'),description=copy.querySelector('p'),eyebrow=copy.querySelector('.eyebrow'),actions=copy.querySelectorAll('.vi-cta a');
 const chapters=[
  {id:'discover',label:'Discover',kicker:'01 / THE INVISIBLE COST OF LOST KNOWLEDGE',lines:['Nothing','important','gets lost.'],accent:'lost.',description:'Every handover leaves a shadow. Find the missing context, follow the evidence and recover the knowledge that makes work possible.',action:'Enter the investigation',href:'#studio',secondary:'Explore guided case',secondaryHref:'#guidedDemo'},
  {id:'investigate',label:'Investigate',kicker:'02 / NETLIFY AI GATEWAY',lines:['Follow','the missing','context.'],accent:'context.',description:'Go beyond literal checks. Let the AI Detective identify ambiguous instructions, surface dependencies and formulate questions for the handover author.',action:'Meet the AI Detective',href:'#detective',secondary:'Inspect evidence',secondaryHref:'#knowledgeGraph'},
  {id:'recover',label:'Recover',kicker:'03 / VERIFIED KNOWLEDGE RECOVERY',lines:['Recover','what matters.','Prove it.'],accent:'Prove it.',description:'Lock a baseline. Add human-confirmed clarifications. Retest the same evidence contract and preserve the investigation in your Intelligence Vault.',action:'Explore repair intelligence',href:'#repair',secondary:'Open the Vault',secondaryHref:'#vault'}
 ];
 // Each chapter has a genuinely different full-bleed original illustration.
 const wallpapers=el('div','cinema-wallpapers');wallpapers.setAttribute('aria-hidden','true');
 const layers=chapters.map(ch=>{const layer=el('div','cinema-wallpaper');layer.dataset.wallpaper=ch.id;const img=el('img');img.alt='';img.src='/art/cinema-'+ch.id+'.svg';img.width=1600;img.height=900;img.decoding='async';layer.append(img);wallpapers.append(layer);return layer});
 hero.prepend(wallpapers);
 const featureArt=el('div','cinema-feature-art');featureArt.setAttribute('aria-hidden','true');
 const artSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');artSvg.setAttribute('viewBox','0 0 600 400');featureArt.append(artSvg);stage.append(featureArt);
 const controls=el('nav','cinema-chapters');controls.setAttribute('aria-label','Introduction chapters');
 const counter=el('span','cinema-counter','01 / 03');counter.setAttribute('aria-live','polite');
 const previous=el('button','cinema-arrow','←'),next=el('button','cinema-arrow','→');previous.type=next.type='button';previous.setAttribute('aria-label','Previous introduction chapter');next.setAttribute('aria-label','Next introduction chapter');
 const choices=el('div','cinema-choices');const buttons=chapters.map((ch,i)=>{
  const button=el('button','cinema-choice');button.type='button';button.append(el('small','',String(i+1).padStart(2,'0')),el('span','',ch.label));button.setAttribute('aria-pressed',String(i===0));button.onclick=()=>manualShow(i);choices.append(button);return button;
 });
 const autoplay=el('button','cinema-autoplay','Ⅱ');autoplay.type='button';controls.append(counter,choices,autoplay,previous,next);hero.append(controls);
 let current=-1,transition=null,wallpaperTransition=null,timer=null,manualPause=true;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canPlay=()=>!manualPause&&!reduced.matches&&document.body.dataset.signatureMotion!=='off'&&!document.hidden&&(!document.body.dataset.cinemaPage||document.body.dataset.cinemaPage==='overview');
 function schedule(){
  clearTimeout(timer);const running=canPlay();autoplay.textContent=running?'Ⅱ':'▶';
  autoplay.setAttribute('aria-label',running?'Pause homepage slideshow':'Play homepage slideshow');autoplay.title=running?'Pause slideshow':'Play slideshow';autoplay.disabled=reduced.matches||document.body.dataset.signatureMotion==='off';
  if(running)timer=setTimeout(()=>{if((!hero.matches(':focus-within')||document.activeElement===autoplay)&&(!controls.matches(':hover')||autoplay.matches(':hover')))show(current+1,false,true);else schedule()},8000);
 }
 function manualShow(i){manualPause=true;show(i);schedule()}
 autoplay.onclick=()=>{manualPause=!manualPause;schedule()};
 function show(i,initial=false,automatic=false){
  i=(i+chapters.length)%chapters.length;if(i===current)return;
  const previousIndex=current,direction=i>current?1:-1;current=i;const ch=chapters[i];hero.dataset.chapter=ch.id;
  wallpaperTransition?.cancel();
  layers.forEach((layer,j)=>{layer.classList.toggle('is-active',j===i);layer.classList.toggle('is-outgoing',!initial&&j===previousIndex)});
  if(!initial&&!reduced.matches&&document.body.dataset.signatureMotion!=='off'&&typeof layers[i].animate==='function'){
   wallpaperTransition=layers[i].animate([{clipPath:direction>0?'polygon(100% 0,100% 0,100% 100%,90% 100%)':'polygon(0 0,10% 0,0 100%,0 100%)',transform:'scale(1.08)'},{clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)',transform:'scale(1)'}],{duration:1100,easing:'cubic-bezier(.76,0,.24,1)'});
   wallpaperTransition.onfinish=()=>layers.forEach(layer=>layer.classList.remove('is-outgoing'));
  }else layers.forEach(layer=>layer.classList.remove('is-outgoing'));
  counter.setAttribute('aria-live',automatic?'off':'polite');
  eyebrow.textContent=ch.kicker;description.textContent=ch.description;heading.replaceChildren();
  for(const line of ch.lines){const span=el('span','eclipse-headline-line');if(line.endsWith(ch.accent)){span.append(document.createTextNode(line.slice(0,-ch.accent.length)),el('em','',ch.accent))}else span.textContent=line;heading.append(span)}
  actions[0].textContent=ch.action+' ↗';actions[0].href=ch.href;actions[1].textContent=ch.secondary+' →';actions[1].href=ch.secondaryHref;
  counter.textContent=String(i+1).padStart(2,'0')+' / 03';buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  featureArt.hidden=i===0;
  artSvg.innerHTML=i===1?art.investigate:i===2?art.verify:'';
  const tag=stage.querySelector('.eclipse-stage-tag span:last-child');if(tag)tag.textContent=i===0?'LIVE CONTRACT VISUALIZATION':i===1?'ILLUSTRATION / EVIDENCE NETWORK':'ILLUSTRATION / BEFORE & AFTER';
  const liveCanvas=stage.querySelector('canvas');if(liveCanvas)liveCanvas.hidden=i!==0;
  const caption=stage.querySelector('.vi-stage-caption');if(caption)caption.hidden=i!==0;
  const legend=stage.querySelector('.eclipse-legend');if(legend)legend.hidden=i!==0;
  transition?.cancel();
  if(!initial&&!reduced.matches&&document.body.dataset.signatureMotion!=='off'&&typeof copy.animate==='function'){
   transition=copy.animate([{opacity:.08,translate:(direction*42)+'px 0',clipPath:'inset(0 0 0 100%)'},{opacity:1,translate:'0 0',clipPath:'inset(0 0 0 0)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});
   if(!featureArt.hidden)featureArt.animate([{opacity:0,scale:'.72',rotate:'-8deg'},{opacity:1,scale:'1',rotate:'0deg'}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  schedule();
 }
 // Scroll gestures advance one wallpaper, including trackpad gestures. Never capture scrolling in tool views.
 const hint=el('span','cinema-scroll-hint','SCROLL TO EXPLORE ↓');controls.insertBefore(hint,counter);
 let wheelAmount=0,lastWheel=0,blockedUntil=0,touchStart=null;
 function atHome(){return (!document.body.dataset.cinemaPage||document.body.dataset.cinemaPage==='overview')&&!document.body.classList.contains('cinema-menu-open')&&hero.getBoundingClientRect().bottom>innerHeight*.55&&hero.getBoundingClientRect().top<innerHeight*.55}
 function stepScene(dir){const i=current+dir;if(i<0||i>=chapters.length)return false;manualShow(i);return true}
 window.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||e.defaultPrevented||!atHome()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
  if(e.target.closest?.('input,textarea,select,[contenteditable],.sidebar,.command-palette,.demo-coach'))return;
  const now=performance.now(),dir=Math.sign(e.deltaY);
  if(now<blockedUntil){e.preventDefault();return}
  if(current+dir<0||current+dir>=chapters.length){wheelAmount=0;return}
  e.preventDefault();
  if(now-lastWheel>180||Math.sign(wheelAmount)!==dir)wheelAmount=0;
  lastWheel=now;wheelAmount+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
  if(Math.abs(wheelAmount)>=44){wheelAmount=0;blockedUntil=now+(reduced.matches||document.body.dataset.signatureMotion==='off'?380:1150);stepScene(dir)}
 },{passive:false});
 hero.addEventListener('touchstart',e=>{if(e.touches.length===1)touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
 hero.addEventListener('touchend',e=>{if(!touchStart||!e.changedTouches.length)return;const t=e.changedTouches[0],dy=touchStart.y-t.clientY,dx=touchStart.x-t.clientX;touchStart=null;if(atHome()&&Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.3)stepScene(Math.sign(dy))},{passive:true});
 hero.addEventListener('touchcancel',()=>{touchStart=null},{passive:true});
 window.addEventListener('keydown',e=>{if(!atHome()||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('button,a,input,textarea,select,[contenteditable]'))return;const dir=e.key==='ArrowDown'||e.key==='PageDown'?1:e.key==='ArrowUp'||e.key==='PageUp'?-1:0;if(dir&&stepScene(dir))e.preventDefault()});
 previous.onclick=()=>manualShow(current-1);next.onclick=()=>manualShow(current+1);
 controls.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();manualShow(current+(e.key==='ArrowRight'?1:-1));buttons[current].focus()}});
 document.addEventListener('contextheist:motion',()=>{if(document.body.dataset.signatureMotion==='off'){transition?.cancel();wallpaperTransition?.cancel();layers.forEach(layer=>layer.classList.remove('is-outgoing'));featureArt.getAnimations?.().forEach(a=>a.cancel())}schedule()});
 reduced.addEventListener?.('change',()=>{if(reduced.matches){transition?.cancel();wallpaperTransition?.cancel();layers.forEach(layer=>layer.classList.remove('is-outgoing'))}schedule()});
 document.addEventListener('visibilitychange',schedule);
 window.addEventListener('hashchange',()=>{if(location.hash&&location.hash!=='#overview'){clearTimeout(timer)}else schedule()});
 document.addEventListener('contextheist:page',schedule);
 show(0,true);

}


/** Page-level navigation: keep one mounted investigation, expose only the selected view. */
function mountPageExperience(){
 const workspace=document.querySelector('.workspace'),body=document.body;
 const grid=workspace.querySelector(':scope > .grid'),top=workspace.querySelector(':scope > .topbar');
 if(!grid||!top)return;
 const routes=[
  ['overview','Home','The knowledge investigation engine'],
  ['signature-about','About','Why context matters'],
  ['studio-process','Process','Follow the investigation workflow'],
  ['guidedDemo','Guided case','A fictional interactive investigation'],
  ['studio-tools','All tools','Complete investigation workspace'],
  ['studio','Handover Studio','Capture the source and define the evidence contract.'],
  ['evidence','Evidence Lab','Inspect the actual evidence matches and missing requirements.'],
  ['detective','AI Context Detective','Investigate ambiguous instructions using Netlify AI Gateway.'],
  ['knowledgeGraph','Knowledge Graph','Inspect the connections between source lines and requirements.'],
  ['repair','Repair Intelligence','Lock the baseline, repair the source and compare the result.'],
  ['reports','Verification Report','Review and export the measured evidence coverage.'],
  ['arena','Blind Challenge Arena','Answer independently and verify against source citations.'],
  ['vault','Intelligence Vault','Save and revisit investigation snapshots using Netlify Database.']
 ];
 const definitions=new Map(routes.map(([id,title,description])=>[id,{title,description}]));
 const flow=['studio','evidence','detective','knowledgeGraph','repair','reports','arena','vault'];
 const topChild=node=>{while(node&&node.parentElement!==workspace)node=node.parentElement;return node};
 const byId=id=>document.getElementById(id);
 const tools=flow.map(byId).filter(Boolean);
 const mounts=new Set(tools.map(topChild).filter(Boolean));
 const guide=byId('guidedDemo'),guideMount=topChild(guide);
 const homeNodes=new Set([byId('overview'),byId('vi-stats'),workspace.querySelector('.studio-masthead'),workspace.querySelector('.studio-ticker')].map(topChild).filter(Boolean));
 const processNodes=new Set([byId('studio-process'),workspace.querySelector('.atelier-rail'),workspace.querySelector('.atelier-bento')].map(topChild).filter(Boolean));
 const allHeader=byId('studio-tools'),about=byId('signature-about'),footer=workspace.querySelector('.studio-footer');
 const header=el('section','cinema-page-header'),kicker=el('div','cinema-page-kicker'),title=el('h1','cinema-page-title'),desc=el('p','cinema-page-description');
 header.id='cinema-page-heading';header.tabIndex=-1;header.append(kicker,title,desc);top.after(header);
 const nav=el('nav','cinema-page-nav');nav.setAttribute('aria-label','Investigation page navigation');
 const prev=link('← Home','#overview'),next=link('All tools ↗','#studio-tools'),all=link('All tools','#studio-tools');nav.append(prev,all,next);if(footer)footer.before(nav);else workspace.append(nav);
 const curtain=el('div','cinema-curtain');curtain.setAttribute('aria-hidden','true');curtain.append(el('span','cinema-curtain-mark','ContextHeist.'));body.append(curtain);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let transition=null,current=null;
 const movable=Array.from(workspace.children).filter(n=>n!==top&&n!==header&&n!==nav&&n!==footer);
 const setVisible=(node,on)=>node.toggleAttribute('data-page-hidden',!on);
 function render(id,initial=false){
  const def=definitions.get(id);if(!def)return;
  current=id;body.dataset.cinemaPage=id;document.dispatchEvent(new Event('contextheist:page'));
  const home=id==='overview',process=id==='studio-process',full=id==='studio-tools',isTool=flow.includes(id),guided=id==='guidedDemo';
  for(const n of movable)setVisible(n,home?homeNodes.has(n):process?processNodes.has(n):id==='signature-about'?n===about:guided?n===guideMount:full?mounts.has(n)||n===allHeader||n===guideMount:isTool?n===topChild(byId(id)):false);
  for(const n of [...grid.children])setVisible(n,full||n===byId(id));
  if(full)for(const n of [...grid.children])setVisible(n,true);
  grid.classList.toggle('cinema-single-tool',isTool);
  header.hidden=home;nav.hidden=home;
  kicker.textContent=isTool?'INVESTIGATION / '+String(flow.indexOf(id)+1).padStart(2,'0')+' OF '+String(flow.length).padStart(2,'0'):'CONTEXTHEIST / '+def.title.toUpperCase();
  title.textContent=def.title;desc.textContent=def.description;
  const index=flow.indexOf(id),before=index>0?flow[index-1]:'overview',after=index>=0&&index<flow.length-1?flow[index+1]:id==='studio-tools'?'studio':id==='signature-about'?'studio-process':id==='studio-process'?'studio':id==='guidedDemo'?'studio':'overview';
  prev.href='#'+before;prev.textContent='← '+definitions.get(before).title;next.href='#'+after;next.textContent=definitions.get(after).title+' →';
  document.title=home?'ContextHeist — Knowledge Intelligence':def.title+' | ContextHeist';
  if(!initial){window.scrollTo({top:0,left:0,behavior:'instant'});(id==='studio'&&body.dataset.focusEditor==='true'?byId('notes'):home?byId('overview'):header)?.focus({preventScroll:true});delete body.dataset.focusEditor}
 }
 function navigate(initial=false){
  const hash=location.hash.slice(1),id=definitions.has(hash)?hash:'overview';
  if(id===current){transition?.cancel();transition=null;return;}
  transition?.cancel();
  const animate=!initial&&!reduce.matches&&body.dataset.signatureMotion!=='off'&&typeof curtain.animate==='function';
  if(!animate){render(id,initial);return}
  // Cover the old page, switch the actual visible tool, then uncover the new page.
  const entering=curtain.animate([{transform:'translateY(120%) skewY(-7deg)'},{transform:'translateY(0) skewY(-7deg)'}],{duration:280,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'});
  transition=entering;
  entering.onfinish=()=>{
   if(transition!==entering)return;
   render(id);const leaving=curtain.animate([{transform:'translateY(0) skewY(-7deg)'},{transform:'translateY(-120%) skewY(-7deg)'}],{duration:440,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'});
   transition=leaving;entering.cancel();leaving.onfinish=()=>{if(transition===leaving){leaving.cancel();transition=null}};
  };
 }
 document.addEventListener('contextheist:motion',()=>{if(body.dataset.signatureMotion==='off'){transition?.cancel();transition=null;navigate(true)}});
 reduce.addEventListener?.('change',()=>{if(reduce.matches){transition?.cancel();transition=null;navigate(true)}});
 window.addEventListener('hashchange',()=>navigate());
 // Keep the guided coach mounted outside the page it was launched from.
 const coach=byId('demoCoach');if(coach)body.append(coach);
 // Existing repair buttons focus the editor; reveal that editor first when using a separate view.
 document.addEventListener('click',event=>{
  const button=event.target.closest?.('#results button');if(!button||button.textContent.trim()!=='Repair notes'||current!=='evidence')return;
  body.dataset.focusEditor='true';location.hash='#studio';
 },true);
 // A global motion toggle remains available on every page, including dedicated tools.
 const motion=workspace.querySelector('.sig-motion');if(motion){motion.classList.add('cinema-global-motion');top.insertBefore(motion,top.querySelector('.studio-menu'))}
 byId('overview').tabIndex=-1;
 body.classList.add('cinema-pages');navigate(true);
}

function mount(){
 const body=document.body,hero=document.getElementById('overview'),cards=document.querySelector('.atelier-bento'),process=document.getElementById('studio-process');
 if(!body.classList.contains('studio-edition')||!hero||!cards||!process||body.classList.contains('signature-edition'))return;
 body.classList.add('signature-edition','eclipse-edition','cinema-edition');
 const word=el('div','sig-wordmark');word.setAttribute('aria-hidden','true');word.append(el('strong','','ContextHeist.'),el('sup','','[ CH / 01 ]'));hero.before(word);
 hero.querySelector('h1').innerHTML='<span class="eclipse-headline-line">Nothing</span><span class="eclipse-headline-line">important</span><span class="eclipse-headline-line">gets <em>lost.</em></span>';
 const brand=document.querySelector('.studio-brand-mark');if(brand)brand.textContent='✳';
 const nav=document.querySelector('.studio-header-links');if(nav){const about=link('About','#signature-about');about.append(el('small','','02'));nav.children[0].after(about);Array.from(nav.children).forEach((a,i)=>{const s=a.querySelector('small');if(s)s.textContent=String(i+1).padStart(2,'0')})}
 const about=el('section','sig-about');about.id='signature-about';const idx=el('span','sig-about-index','[ 01 — OUR PURPOSE ]'),copy=el('div'),heading=el('h2');heading.innerHTML='Knowledge should travel with the work. <em>Not disappear with the person who did it.</em>';copy.append(heading,link('Explore the investigation process ↗','#studio-process'));about.append(idx,copy);process.before(about);
 const stage=hero.querySelector('.vi-stage');
 const orbitFrame=el('div','eclipse-orbit-frame');orbitFrame.setAttribute('aria-hidden','true');orbitFrame.innerHTML='<span></span><span></span><span></span><i></i>';stage.prepend(orbitFrame);
 const tag=el('div','eclipse-stage-tag');tag.append(el('span','eclipse-stage-dot'),el('span','','LIVE CONTRACT VISUALIZATION'));stage.append(tag);
 const legend=el('div','eclipse-legend');for(const [label,kind] of [['Matched','match'],['Missing','gap']]){const item=el('span');const dot=el('i','eclipse-'+kind);dot.setAttribute('aria-hidden','true');item.append(dot,document.createTextNode(label));legend.append(item)}stage.append(legend);
 const motion=el('button','sig-motion','Pause motion');motion.type='button';motion.setAttribute('aria-pressed','false');stage.append(motion);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 function setMotion(off){body.dataset.signatureMotion=off?'off':'on';motion.textContent=off?'Resume motion':'Pause motion';motion.setAttribute('aria-pressed',String(off));document.dispatchEvent(new CustomEvent('contextheist:motion',{detail:{paused:off}}))}
 setMotion(media.matches);motion.onclick=()=>setMotion(body.dataset.signatureMotion!=='off');
 for(const [i,card] of Array.from(cards.children).entries()){const key=card.dataset.stage;if(!art[key])continue;const a=el('div','sig-art');a.dataset.stage=key;a.setAttribute('aria-hidden','true');a.innerHTML='<svg viewBox="0 0 600 400" aria-hidden="true">'+art[key]+'</svg>';a.append(el('span','sig-art-tag','CONTEXT / '+key.toUpperCase()),el('span','sig-art-no','0'+(i+1)+' — 06'));card.prepend(a)}
 const index=el('section','sig-index-list');index.append(el('div','','[ 03 — EXPLORE THE TOOLS ]'));const list=el('div');
 for(const [i,card] of Array.from(cards.children).entries()){const a=link('',card.getAttribute('href'));a.append(el('small','',String(i+1).padStart(2,'0')),el('span','',card.querySelector('h3').textContent),el('b','','↗'));list.append(a)}
 index.append(list);cards.after(index);
 mountCinema(hero,stage);
 mountPageExperience();
 mountKineticExperience();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
