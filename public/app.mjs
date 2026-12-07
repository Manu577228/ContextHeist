/*
 * ╔═════════════════════════════════════════════════════════════════════════════════════╗
 * ║                                                                                     ║
 * ║  █   █  ███  █   █ █   █     ████  █   █  ███  ████   ███  ████  █   █  ███    ███  ║
 * ║  ██ ██ █   █ ██  █ █   █     █   █ █   █ █   █ █   █ █   █ █   █ █   █ █   █     █  ║
 * ║  █ █ █ █████ █ █ █ █   █     ████  █████ █████ ████  █████ █   █ █ █ █ █████     █  ║
 * ║  █   █ █   █ █  ██ █   █     █   █ █   █ █   █ █  █  █   █ █   █ ██ ██ █   █ █   █  ║
 * ║  █   █ █   █ █   █  ███      ████  █   █ █   █ █   █ █   █ ████  █   █ █   █  ███   ║
 * ║                                                                                     ║
 * ║  CONTEXTHEIST — Designed & Developed                                                ║
 * ║                                                                                     ║
 * ║  AUTHOR    : Manu Bharadwaj                                                         ║
 * ║  GITHUB    : https://github.com/Manu577228                                          ║
 * ║  YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj                           ║
 * ║  PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/                           ║
 * ║                                                                                     ║
 * ║  © 2026 Manu Bharadwaj. All rights reserved.                                        ║
 * ║                                                                                     ║
 * ╚═════════════════════════════════════════════════════════════════════════════════════╝
 */

import {demo,evaluate,parseTasks} from './engine.mjs';
const $=id=>document.getElementById(id);let baseline=null,last=[],signature='',lastNotes='';
function taskText(tasks){return tasks.map(t=>`${t.question} | ${t.answer}`).join('\n');}
function reset(){ $('title').value=demo.title;$('notes').value=demo.notes;$('checks').value=taskText(demo.tasks);baseline=null;signature='';run(); }
function save(){try{localStorage.setItem('contextheist-v2',JSON.stringify({title:$('title').value,notes:$('notes').value,checks:$('checks').value,baseline,signature}));}catch{}}
function run(){let tasks;try{tasks=parseTasks($('checks').value);$('error').textContent='';}catch(e){$('error').textContent=e.message;return false;}
const key=JSON.stringify([$('title').value,tasks]);if(key!==signature){baseline=null;signature=key;}lastNotes=$('notes').value;last=evaluate(lastNotes,tasks);const count=last.filter(t=>t.pass).length;if(baseline===null)baseline=count; $('score').textContent=`${count}/${tasks.length}`;$('bar').style.width=`${count/tasks.length*100}%`;$('summary').textContent=`${tasks.length-count} evidence gaps · ${Math.round(count/tasks.length*100)}% coverage`;$('results').replaceChildren();last.forEach(t=>{const el=document.createElement('div');el.className='case';const heading=document.createElement('strong');heading.className=t.pass?'pass':'fail';heading.textContent=(t.pass?'FOUND · ':'MISSING · ')+t.question;el.append(heading);const evidence=document.createElement('div');evidence.className='small';evidence.textContent=t.pass?`Line ${t.line}: ${t.evidence}`:'Expected evidence: '+t.answer;el.append(evidence);if(!t.pass){const b=document.createElement('button');b.className='secondary';b.textContent='Repair notes';b.onclick=()=>{$('notes').focus();$('repairHint').textContent='Add verified information for: '+t.question;};el.append(b);const example=demo.tasks.find(x=>x.question===t.question&&x.answer===t.answer);if(example&&$('title').value===demo.title){const sample=document.createElement('button');sample.className='secondary';sample.textContent='Use fictional demo fix';sample.onclick=()=>{$('notes').value+='\n'+example.repair;run()};el.append(sample);}}$('results').append(el)});$('comparison').textContent=`Baseline: ${baseline}/${tasks.length} → Current: ${count}/${tasks.length} · ${count-baseline>=0?'+':''}${count-baseline} checks`; $('repairHint').textContent='';save();return true;}
$('run').onclick=run;$('reset').onclick=reset;$('new').onclick=()=>{$('title').value='';$('notes').value='';$('checks').value='';baseline=null;signature='';last=[];$('results').replaceChildren();$('score').textContent='—';$('bar').style.width='0';$('summary').textContent='Define your own evidence checks.';$('comparison').textContent='No baseline yet.';$('error').textContent='';$('repairHint').textContent='';save();$('title').focus();};
$('download').onclick=()=>{if(!run())return;const blob=new Blob([JSON.stringify({version:2,scenario:$('title').value,notes:lastNotes,baseline,checks:last,method:'literal evidence coverage, not execution proof'},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='contextheist-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('ai').onclick=async()=>{const b=$('ai');b.disabled=true;$('aiStatus').textContent='Analyzing…';$('aiResult').textContent='';try{const r=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:$('title').value,notes:$('notes').value})});const data=await r.json();if(!r.ok)throw Error(data.error||'Analysis failed');$('aiResult').textContent=data.analysis;$('aiStatus').textContent='AI analysis complete — review suggestions before use.'}catch(e){$('aiStatus').textContent=e.message+' (Live AI requires a configured Netlify deployment.)'}finally{b.disabled=false}};
try{const saved=JSON.parse(localStorage.getItem('contextheist-v2'));if(saved){for(const id of ['title','notes','checks'])$(id).value=saved[id]||'';baseline=saved.baseline;signature=saved.signature;run();}else reset();}catch{reset();}
