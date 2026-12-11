
import {icon} from './icons.mjs';
const $=id=>document.getElementById(id);
function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x}
function anchor(text,href,cls){const a=el('a',cls,text);a.href=href;return a}
function intro(id,index,title,description){const section=el('section','studio-section-intro'),left=el('div');section.id=id;left.append(el('span','studio-index',index),el('h2','',title));section.append(left,el('p','',description));return section}
function mount(){
 const hero=$('overview'),top=document.querySelector('.topbar'),sidebar=document.querySelector('.sidebar'),rail=document.querySelector('.atelier-rail'),cards=document.querySelector('.atelier-bento'),stats=$('vi-stats'),grid=document.querySelector('.grid');
 if(!hero||!top||!sidebar||!rail||!cards||!stats||!grid||document.body.classList.contains('studio-edition'))return;
 document.body.classList.add('studio-edition');
 const brand=anchor('','#overview','studio-brand'),mark=el('span','studio-brand-mark','C');mark.setAttribute('aria-hidden','true');brand.append(mark,el('span','','ContextHeist.'));
 const nav=el('nav','studio-header-links');nav.setAttribute('aria-label','Main website');
 [['Home','#overview'],['Process','#studio-process'],['Workspace','#studio-tools'],['Vault','#vault']].forEach(([name,hash],i)=>{const a=anchor(name,hash);a.append(el('small','','0'+(i+1)));nav.append(a)});
 top.prepend(brand,nav);
 const menu=el('button','studio-menu');menu.type='button';sidebar.id='studio-menu-panel';menu.setAttribute('aria-controls',sidebar.id);menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.title='Open navigation';
 const bars=el('span','studio-hamburger');bars.setAttribute('aria-hidden','true');for(let i=0;i<3;i++)bars.append(el('i'));menu.append(bars);top.append(menu);sidebar.hidden=true;
 // Keep the complete navigation in a single compact, keyboard-accessible drawer.
 const navFooter=sidebar.querySelector('.sidebar-footer');
 for(const [name,hash,symbol] of [['Guided case','#guidedDemo','fingerprint'],['About ContextHeist','#signature-about','sparkles'],['Investigation process','#studio-process','network'],['Full workspace','#studio-tools','dashboard']]){
   const a=anchor('',hash,'nav-link');a.innerHTML=icon(symbol);a.append(el('span','',name));sidebar.insertBefore(a,navFooter);
 }
 const drawerTitle=el('div','studio-drawer-title','Navigate workspace');sidebar.prepend(drawerTitle);
 const menuGrid=el('div','cinema-menu-grid'),primary=el('div','cinema-menu-primary'),tools=el('div','cinema-menu-tools');
 primary.append(el('span','cinema-menu-kicker','01 / EXPLORE CONTEXTHEIST'));tools.append(el('span','cinema-menu-kicker','02 / INVESTIGATION TOOLS'));
 const featured=['#overview','#signature-about','#studio-process','#studio-tools','#guidedDemo'];
 for(const hash of featured){const a=sidebar.querySelector('a[href="'+hash+'"]');if(a)primary.append(a)}
 for(const a of [...sidebar.querySelectorAll(':scope > a')])tools.append(a);
 menuGrid.append(primary,tools);sidebar.insertBefore(menuGrid,navFooter);
 const backdrop=el('div','studio-menu-backdrop');backdrop.hidden=true;backdrop.setAttribute('aria-hidden','true');document.body.append(backdrop);
 function open(v){sidebar.hidden=!v;backdrop.hidden=!v;document.body.classList.toggle('cinema-menu-open',v);menu.setAttribute('aria-expanded',String(v));menu.setAttribute('aria-label',v?'Close navigation':'Open navigation');menu.title=v?'Close navigation':'Open navigation';if(v)sidebar.querySelector('a')?.focus({preventScroll:true});}
 menu.onclick=()=>{const wasOpen=!sidebar.hidden;open(!wasOpen);if(wasOpen)menu.focus()};
 sidebar.addEventListener('click',e=>{if(e.target.closest('a')){open(false);menu.focus({preventScroll:true})}});
 backdrop.onclick=()=>{open(false);menu.focus({preventScroll:true})};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sidebar.hidden){open(false);menu.focus()}if(e.key==='Tab'&&!sidebar.hidden){const links=[...sidebar.querySelectorAll('a'),menu];const active=document.activeElement;if(e.shiftKey&&active===links[0]){e.preventDefault();menu.focus()}else if(!e.shiftKey&&active===menu){e.preventDefault();links[0]?.focus()}else if(!e.shiftKey&&active===links[links.length-2]){e.preventDefault();menu.focus()}else if(e.shiftKey&&active===menu){e.preventDefault();links[links.length-2]?.focus()}}});
 document.addEventListener('pointerdown',e=>{if(!sidebar.hidden&&!sidebar.contains(e.target)&&!menu.contains(e.target)&&e.target!==backdrop)open(false)});
 window.addEventListener('hashchange',()=>{for(const a of sidebar.querySelectorAll('a')){const active=a.hash===(location.hash||'#overview');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}});
 const mast=el('div','studio-masthead');mast.append(el('span','','Independent knowledge intelligence / 2026'),el('span','','Powered by Netlify AI Gateway + Database'));hero.before(mast);
 const h=hero.querySelector('h1');h.innerHTML='Nothing<br>important<br>gets <em>lost.</em>';
 hero.querySelector('.eyebrow').textContent='CONTEXTHEIST — HANDOVER INTELLIGENCE';
 hero.querySelector('.vi-copy p').textContent='Find the missing knowledge in a workplace handover. Investigate evidence, ask better questions, and verify what has been recovered.';
 const cta=hero.querySelectorAll('.vi-cta a');if(cta[0]){cta[0].textContent='Open workspace ↗';cta[0].href='#studio-tools'}if(cta[1]){cta[1].textContent='Try guided case →';cta[1].href='#guidedDemo'}
 const stage=hero.querySelector('.vi-stage');if(stage){stage.append(el('span','studio-art-caption','FIG. 01 / LIVE'));stage.querySelector('.vi-stage-label').textContent='EVIDENCE IN MOTION';stage.querySelector('.vi-stage-caption').textContent='CURRENT CONTRACT • NOT A LIVE RISK ASSESSMENT'}
 const ticker=el('div','studio-ticker'),track=el('div','studio-ticker-track');ticker.setAttribute('aria-hidden','true');
 for(let k=0;k<2;k++){const line=el('span');for(const word of ['Capture context','Challenge assumptions','Follow evidence','Repair responsibly','Verify recovery','Preserve knowledge']){line.append(el('span','',word),el('b','','✳'))}track.append(line)}ticker.append(track);stats.after(ticker);
 rail.before(intro('studio-process','01 / THE PROCESS','Six moves. One complete handover.','A connected investigation, not a collection of disconnected AI tools. Choose any stage to enter the real workspace.'));
 Array.from(cards.children).forEach((card,i)=>{card.querySelector('.atelier-card-head')?.append(el('span','studio-card-index',String(i+1).padStart(2,'0')+'/06'))});
 grid.before(intro('studio-tools','02 / THE WORKSPACE','Make knowledge visible.','Start with the existing sample or import your own notes. Review literal evidence coverage, then investigate with AI only when you choose.'));
 const footer=el('footer','studio-footer'),meta=el('div','studio-footer-meta');footer.append(el('strong','','ContextHeist.'));meta.append(el('span','','BUILT BY MANU BHARADWAJ / 2026'),anchor('GitHub ↗','https://github.com/Manu577228/ContextHeist'),anchor('Back to top ↑','#overview'));footer.append(meta);document.querySelector('.workspace').append(footer);
 // Keep deep links and keyboard navigation intact while mounting the new visual shell.
 if(location.hash){const target=$(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}))}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
