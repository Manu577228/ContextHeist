
import {readWorkspace,matchingEvidence} from './evidence.mjs';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ink='#9cebd5', amber='#ffbb78';
function inspectRows(){
  try{
    const w=readWorkspace();
    return {valid:true,title:w.title,rows:w.checks.map(q=>({...q,lines:matchingEvidence(w.lines,q.expected)}))};
  }catch{return {valid:false,title:'No valid evidence contract',rows:[]}}
}
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}
function scene(canvas,{hero=false,onPick=()=>{}}={}){
  const ctx=canvas.getContext('2d');if(!ctx)return {update(){},select(){},reset(){},pause(){}};
  let rows=[],angle=.35,pitch=-.15,zoom=1,selected=-1,paused=reduced.matches,visible=false,frame=0,dirty=true,points=[],last=0,drag=null,moved=false,enabled=true;
  const draw=(now=0)=>{
    frame=0;if(!visible||!enabled)return;
    const dt=Math.min(32,now-last||16);last=now;
    if(!paused&&!drag&&!reduced.matches)angle+=dt*.00022;
    const rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height;
    if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const scale=Math.min(w,h)*.35*zoom,cx=w*.5,cy=h*.52;
    const project=(x,y,z)=>{
      const xx=x*Math.cos(angle)-z*Math.sin(angle),zz=x*Math.sin(angle)+z*Math.cos(angle);
      const yy=y*Math.cos(pitch)-zz*Math.sin(pitch),depth=y*Math.sin(pitch)+zz*Math.cos(pitch);
      const p=3.6/(3.6-depth);
      return {x:cx+xx*scale*p,y:cy+yy*scale*p,z:depth,p};
    };
    const line=(a,b,color,width=1,dash=[])=>{ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([])};
    for(let ring=0;ring<3;ring++){
      const n=80,r=1.12;
      for(let i=0;i<n;i++){const get=j=>{const a=j/n*Math.PI*2;return ring===0?project(r*Math.cos(a),r*Math.sin(a),0):ring===1?project(r*Math.cos(a),0,r*Math.sin(a)):project(0,r*Math.cos(a),r*Math.sin(a))};line(get(i),get(i+1),'#688b8e25',.7)}
    }
    const root=project(0,0,0);
    const n=rows.length;
    points=rows.map((row,i)=>{
      const y=n===1?0:1-2*(i+.5)/n,rr=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));
      return {...project(rr*Math.cos(a),y,rr*Math.sin(a)),i,row};
    }).sort((a,b)=>a.z-b.z);
    for(const p of points){const match=Boolean(p.row.lines.length);line(root,p,match?'#7ce9ce77':'#ffbb7880',p.i===selected?2:1,match?[]:[5,7]);
      if(match&&!paused&&!reduced.matches){const t=(now*.00038+p.i*.17)%1;ctx.beginPath();ctx.fillStyle=ink;ctx.arc(root.x+(p.x-root.x)*t,root.y+(p.y-root.y)*t,2,0,Math.PI*2);ctx.fill()}}
    function dot(p,r,color,active){ctx.save();ctx.shadowColor=color;ctx.shadowBlur=active?20:10;const g=ctx.createRadialGradient(p.x-r*.3,p.y-r*.35,1,p.x,p.y,r);g.addColorStop(0,'#f5fff9');g.addColorStop(.35,color);g.addColorStop(1,'#1b3438');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=color;ctx.stroke();if(active){ctx.beginPath();ctx.arc(p.x,p.y,r+7,0,Math.PI*2);ctx.stroke()}ctx.restore()}
    dot(root,hero?22:25,ink,true);
    for(const p of points){const match=Boolean(p.row.lines.length),r=Math.max(5,9*p.p);dot(p,r,match?ink:amber,p.i===selected);ctx.font='600 10px ui-monospace, monospace';ctx.fillStyle=match?'#c5f5e7':'#ffe0b8';ctx.textAlign=p.x<cx?'right':'left';ctx.fillText(String(p.i+1).padStart(2,'0'),p.x+(p.x<cx?-r-5:r+5),p.y+4)}
    ctx.font='600 10px ui-monospace, monospace';ctx.textAlign='center';ctx.fillStyle='#c2e1d9';ctx.fillText(n?'SOURCE':'NO CONTRACT',root.x,root.y+(hero?40:43));
    dirty=false;
    if(!paused&&!reduced.matches)frame=requestAnimationFrame(draw);
  };
  const request=()=>{dirty=true;if(visible&&enabled&&!frame)frame=requestAnimationFrame(draw)};
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){last=0;request()}else if(frame){cancelAnimationFrame(frame);frame=0}},{threshold:0.01});observer.observe(canvas);
  new ResizeObserver(request).observe(canvas);
  reduced.addEventListener?.('change',()=>{paused=reduced.matches;request()});
  if(!hero){
    canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY};moved=false;canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;angle+=dx*.009;pitch=Math.max(-1.25,Math.min(1.25,pitch+dy*.006));drag={x:e.clientX,y:e.clientY};request()});
    canvas.addEventListener('pointerup',e=>{if(!drag)return;drag=null;if(!moved){const rect=canvas.getBoundingClientRect();const x=e.clientX-rect.left,y=e.clientY-rect.top;const hit=points.slice().reverse().find(p=>Math.hypot(p.x-x,p.y-y)<19);if(hit)onPick(hit.i)}request()});
    canvas.addEventListener('pointercancel',()=>{drag=null;request()});
  }
  return {update(next){rows=next;selected=-1;request()},select(i){selected=i;request()},reset(){angle=.35;pitch=-.15;zoom=1;request()},pause(v){paused=v;request()},zoom(delta){zoom=Math.max(.65,Math.min(1.6,zoom+delta));request()},enable(v){enabled=v;if(!v&&frame){cancelAnimationFrame(frame);frame=0}if(v)request()}};
}
function mount(){
  const hero=$('overview');if(!hero||$('vi-stats'))return;
  hero.classList.add('vi-hero');
  const copy=make('div','vi-copy');
  while(hero.firstChild)copy.append(hero.firstChild);
  hero.append(copy);
  const heading=copy.querySelector('h1');heading.innerHTML='Recover the<br>knowledge <em>left behind.</em>';
  const eyebrow=copy.querySelector('.eyebrow');eyebrow.textContent='CONTEXTHEIST / VISUAL INTELLIGENCE';
  const actions=make('div','vi-cta');
  const start=make('a','','Start investigation');start.href='#guidedDemo';
  const explore=make('a','vi-secondary','Explore evidence network');explore.href='#knowledgeGraph';
  actions.append(start,explore);copy.append(actions);
  const stage=make('div','vi-stage'),label=make('span','vi-stage-label','LIVE CONTRACT / SPATIAL VIEW'),heroCanvas=make('canvas'),caption=make('div','vi-stage-caption','CURRENT WORKSPACE • LITERAL EVIDENCE MATCHES');
  heroCanvas.setAttribute('aria-hidden','true');stage.append(label,heroCanvas,caption);hero.append(stage);
  const stats=make('section','vi-stats');stats.id='vi-stats';stats.setAttribute('aria-label','Current contract metrics');
  const values=[];
  for(const [name,detail] of [['Evidence coverage','Current literal match'],['Supported','Requirements with evidence'],['Unresolved','Requirements without evidence']]){const card=make('div','vi-stat'),value=make('strong','','—');card.append(make('small','',name),value,make('span','',detail));stats.append(card);values.push(value)}
  hero.after(stats);
  const heroScene=scene(heroCanvas,{hero:true});
  let spatialScene=null,renderNodes=()=>{},inspect=null;
  const graph=$('knowledgeGraph'),old=$('graphCanvas'),inspector=$('graphInspector');
  if(graph&&old&&inspector){
    const toolbar=make('div','vi-graph-toolbar'),spatial=make('div','vi-spatial'),canvas=make('canvas'),hud=make('div','vi-spatial-hud','SPATIAL EVIDENCE / ORBITAL PROJECTION'),nodes=make('div','vi-node-list');
    canvas.setAttribute('aria-hidden','true');nodes.setAttribute('aria-label','Select a requirement');
    spatial.append(canvas,hud,nodes);old.before(toolbar,spatial);
    let model=inspectRows(),chosen=-1,isSpatial=true;
    inspect=i=>{const row=model.rows[i];if(!row)return;chosen=i;spatialScene.select(i);
      inspector.textContent=row.question+'\n\n'+(row.lines.length?row.lines.map(l=>'Line '+l.number+': '+l.text).join('\n'):'Required evidence not found: '+row.expected);
      for(const [j,b] of Array.from(nodes.children).entries())b.setAttribute('aria-pressed',String(i===j));
    };
    spatialScene=scene(canvas,{onPick:inspect});
    const button=(text,handler)=>{const b=make('button','vi-mode',text);b.type='button';b.onclick=handler;toolbar.append(b);return b};
    const spatialBtn=button('Spatial 3D',()=>switchMode(true)),mapBtn=button('Evidence map',()=>switchMode(false));
    let paused=reduced.matches;const motion=button(paused?'Resume orbit':'Pause orbit',()=>{paused=!paused;spatialScene.pause(paused);motion.textContent=paused?'Resume orbit':'Pause orbit'});
    const plus=button('Zoom +',()=>spatialScene.zoom(.15)),minus=button('Zoom −',()=>spatialScene.zoom(-.15)),reset=button('Reset view',()=>spatialScene.reset());
    toolbar.append(make('span','vi-help','Drag to orbit · Select a node or numbered requirement'));
    function switchMode(v){isSpatial=v;old.hidden=v;spatial.hidden=!v;spatialBtn.setAttribute('aria-pressed',String(v));mapBtn.setAttribute('aria-pressed',String(!v));for(const b of [motion,plus,minus,reset])b.hidden=!v;spatialScene.enable(v);if(v)renderNodes(inspectRows());else $('graphRefresh')?.click()}
    renderNodes=data=>{model=data;chosen=-1;nodes.replaceChildren();spatialScene.update(data.rows);
      for(const [i,row] of data.rows.entries()){const b=make('button','vi-node',String(i+1).padStart(2,'0')+' · '+(row.lines.length?'Matched':'Gap'));b.type='button';b.dataset.match=String(Boolean(row.lines.length));b.setAttribute('aria-label',row.question+': '+(row.lines.length?'Evidence matched':'Missing evidence'));b.setAttribute('aria-pressed','false');b.title=row.question;b.onclick=()=>inspect(i);nodes.append(b)}
      if(isSpatial)inspector.textContent=data.valid?'Select a numbered requirement to inspect its source evidence.':'Add a valid evidence contract to explore its network.';
    };
    switchMode(true);
  }
  let pending;
  function refresh(){const data=inspectRows(),total=data.rows.length,count=data.rows.filter(r=>r.lines.length).length;
    values[0].textContent=total?Math.round(count/total*100)+'%':'—';values[1].textContent=total?String(count):'—';values[2].textContent=total?String(total-count):'—';
    heroScene.update(data.rows);renderNodes(data);
  }
  function schedule(){clearTimeout(pending);pending=setTimeout(refresh,70)}
  for(const id of ['title','notes','checks'])$(id)?.addEventListener('input',schedule);
  for(const id of ['run','reset','new','graphRefresh','repairRetest'])$(id)?.addEventListener('click',schedule);
  const results=$('results');if(results)new MutationObserver(schedule).observe(results,{childList:true,subtree:true});
  refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
