
import {icon} from './icons.mjs';
import {readWorkspace,matchingEvidence} from './evidence.mjs';
const $=id=>document.getElementById(id);
const stages=[
 {key:'ingest',title:'Handover Studio',verb:'Ingest',description:'Bring in the handover.',target:'studio',icon:'document'},
 {key:'detect',title:'Knowledge Gap Detection',verb:'Detect',description:'Surface what is missing.',target:'detective',icon:'radar'},
 {key:'investigate',title:'3D Evidence Network',verb:'Investigate',description:'Follow the source evidence.',target:'knowledgeGraph',icon:'network'},
 {key:'repair',title:'Repair Intelligence',verb:'Repair',description:'Rebuild missing context.',target:'repair',icon:'sparkles'},
 {key:'verify',title:'Verification Report',verb:'Verify',description:'Measure the improvement.',target:'reports',icon:'shield'},
 {key:'vault',title:'Intelligence Vault',verb:'Vault',description:'Preserve investigation history.',target:'vault',icon:'database'}
];
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function themedIcon(name){return icon(name)}
function makeLink(stage,cls){const a=element('a',cls);a.href='#'+stage.target;a.dataset.stage=stage.key;return a}
const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>';
const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13z"/></svg>';
function setTheme(theme,toggle){
 document.documentElement.dataset.theme=theme;
 try{localStorage.setItem('contextheist-theme',theme)}catch{}
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='dark'?'#0c1015':'#ffffff');
 const isDark=theme==='dark';toggle.innerHTML=(isDark?sun:moon)+(isDark?' Light':' Dark');
 toggle.setAttribute('aria-label',isDark?'Switch to light mode':'Switch to dark mode');toggle.setAttribute('aria-pressed',String(isDark));
 document.dispatchEvent(new Event('contextheist:theme'));
}
function miniGraphic(key){
 const shapes={
 ingest:'<path d="M20 9h28l12 12v38H20z" fill="currentColor" opacity=".12"/><path d="M20 9h28l12 12v38H20zM48 9v12h12M29 31h22M29 40h22M29 49h15" stroke="currentColor" fill="none" stroke-width="2.3" stroke-linejoin="round"/>',
 detect:'<circle cx="38" cy="33" r="24" fill="none" stroke="currentColor" stroke-width="7" opacity=".15"/><circle cx="38" cy="33" r="24" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="72 151" stroke-linecap="round" transform="rotate(-90 38 33)"/><path d="M38 21v14m0 7v2" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 investigate:'<g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M38 34 12 13m26 21 27-21m-27 21L12 54m26-20 27 20"/><path d="m38 17 17 10v20L38 57 21 47V27z" fill="currentColor" fill-opacity=".12"/><path d="m21 27 17 10 17-10M38 37v20"/><circle cx="12" cy="13" r="5" fill="currentColor"/><circle cx="65" cy="13" r="5" fill="currentColor"/><circle cx="12" cy="54" r="5" fill="currentColor"/><circle cx="65" cy="54" r="5" fill="currentColor"/></g>',
 repair:'<g stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m38 34 27 13-27 13L11 47z" fill="currentColor" fill-opacity=".18"/><path d="m38 21 27 13-27 13L11 34z" fill="currentColor" fill-opacity=".28"/><path d="m38 7 27 13-27 13L11 20z" fill="currentColor" fill-opacity=".13"/></g>',
 verify:'<circle cx="38" cy="33" r="24" fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-width="2"/><path d="m25 33 9 9 17-19" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 vault:'<g fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="2"><rect x="12" y="12" width="54" height="45" rx="8"/><rect x="21" y="20" width="36" height="29" rx="5"/><circle cx="39" cy="34.5" r="8"/><path d="M39 29v11m-5-5h10"/></g>'
 };
 return '<svg viewBox="0 0 78 68" class="atelier-card-graphic" aria-hidden="true">'+shapes[key]+'</svg>';
}
function mount(){
 const hero=$('overview'),stats=$('vi-stats'),top=document.querySelector('.topbar');if(!hero||!stats||!top||$('atelier-theme-toggle'))return;
 const brand=document.querySelector('.sidebar .brand');if(brand){brand.after(element('span','brand-sub','KNOWLEDGE INVESTIGATION ENGINE'))}
 const nav=element('nav','atelier-header-nav');nav.setAttribute('aria-label','Workflow navigation');
 const home=element('a','','Home');home.href='#overview';nav.append(home);
 for(const s of stages){const a=makeLink(s,'');a.innerHTML=themedIcon(s.icon)+s.verb;nav.append(a)}
 const theme=element('div','atelier-theme'),toggle=element('button');toggle.id='atelier-theme-toggle';toggle.type='button';theme.append(toggle);top.append(nav,theme);
 toggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',toggle));
 setTheme(document.documentElement.dataset.theme==='dark'?'dark':'light',toggle);
 function sync(){const hash=location.hash||'#overview';for(const a of nav.querySelectorAll('a')){if(a.hash===hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 window.addEventListener('hashchange',sync);sync();
 const flow=element('aside','atelier-flow');flow.setAttribute('aria-label','Investigation flow');
 const fh=element('h2');fh.innerHTML='The <em>Investigation</em> Flow';flow.append(fh,element('p','','A clear path from incomplete notes to documented evidence.'));
 stages.forEach((s,i)=>{const a=makeLink(s,'');const desc=element('div');desc.append(element('strong','',s.verb),element('small','',s.description));a.append(element('span','atelier-step-number',String(i+1)),desc);flow.append(a)});hero.append(flow);
 const fourth=element('div','vi-stat');fourth.append(element('small','','Evidence requirements'),element('strong','','—'),element('span','','Defined in current contract'));stats.append(fourth);
 const rail=element('nav','atelier-rail');rail.setAttribute('aria-label','Investigation stages');
 const bento=element('section','atelier-bento');bento.setAttribute('aria-label','Investigation tools');
 const cardValues=new Map();
 for(const s of stages){
   const a=makeLink(s,'');a.innerHTML=themedIcon(s.icon)+s.verb;rail.append(a);
   const c=makeLink(s,'atelier-card'),head=element('div','atelier-card-head'),sym=element('span','atelier-card-icon'),copy=element('div');
   sym.innerHTML=themedIcon(s.icon);copy.append(element('h3','',s.title),element('p','',s.description));head.append(sym,copy);
   const visual=element('div','atelier-card-visual'),valueBox=element('div'),value=element('div','atelier-card-value','—'),hint=element('small','','Open workspace'),graphic=element('div');graphic.innerHTML=miniGraphic(s.key);valueBox.append(value,hint);visual.append(valueBox,graphic);
   const foot=element('div','atelier-card-bottom');foot.append(element('span','','OPEN '+s.verb.toUpperCase()),element('b','','↗'));c.append(head,visual,foot);bento.append(c);cardValues.set(s.key,{value,hint});
 }
 stats.after(rail,bento);
 function updateCard(key,value,hint){const x=cardValues.get(key);x.value.textContent=value;x.hint.textContent=hint}
 function refresh(){
  let w;try{w=readWorkspace()}catch{w=null}
  const total=w?.checks.length||0,matched=w?.checks.filter(c=>matchingEvidence(w.lines,c.expected).length).length||0,gaps=total-matched;
  fourth.querySelector('strong').textContent=total?String(total):'—';
  updateCard('ingest',w?String(w.lines.length):'—','Nonempty source lines');
  updateCard('detect',total?String(gaps):'—','Literal evidence gaps');
  updateCard('investigate',total?String(total):'—','Requirement nodes');
  updateCard('repair',total?String(gaps):'—','Requirements to clarify');
  updateCard('verify',total?Math.round(matched/total*100)+'%':'—','Current phrase coverage');
  const count=$('vaultCount')?.textContent?.trim();updateCard('vault',count&&count!=='—'?count:'—','Saved snapshots • load Vault');
 }
 let timer;const schedule=()=>{clearTimeout(timer);timer=setTimeout(refresh,90)};
 for(const id of ['title','notes','checks'])$(id)?.addEventListener('input',schedule);
 for(const id of ['run','reset','new','repairRetest','vaultRefresh'])$(id)?.addEventListener('click',schedule);
 for(const id of ['results','vaultCount']){const el=$(id);if(el)new MutationObserver(schedule).observe(el,{childList:true,subtree:true,characterData:true})}
 refresh();
 // Local-only text import. Explicit user approval before replacing editor content.
 const notes=$('notes');if(notes){
  const area=element('div','atelier-import'),header=element('div','atelier-import-head'),info=element('div'),file=element('input'),pick=element('button','secondary','Choose text file'),status=element('p','atelier-import-status','');
  info.append(element('strong','','Import handover notes'),element('p','','TXT / Markdown · Local browser only · Up to 200 KB'));header.append(info,pick);
  file.type='file';file.accept='.txt,.md,.markdown,text/plain,text/markdown';file.hidden=true;pick.type='button';status.setAttribute('role','status');area.append(header,file,status);notes.before(area);
  pick.onclick=()=>file.click();
  async function readFile(f){
   if(!f)return;
   if(!/\.(txt|md|markdown)$/i.test(f.name)||f.size>200000){status.textContent='Choose a TXT or Markdown file of 200 KB or less.';return}
   try{
    const content=await f.text();if(!content.trim()||content.includes('\u0000'))throw Error('The file does not contain readable text.');
    if(notes.value.trim()&&!confirm('Replace current handover notes with '+f.name+'?')){status.textContent='Import cancelled. Existing notes preserved.';return}
    notes.value=content;notes.dispatchEvent(new Event('input',{bubbles:true}));status.textContent='Loaded '+f.name+' locally. Run challenge to evaluate.';notes.focus();
   }catch(e){status.textContent=e.message||'Unable to read file.'}
  }
  file.onchange=()=>{readFile(file.files?.[0]);file.value=''};
  area.addEventListener('dragover',e=>{e.preventDefault()});area.addEventListener('drop',e=>{e.preventDefault();readFile(e.dataTransfer.files?.[0])});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
