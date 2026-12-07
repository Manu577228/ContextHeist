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

export const demo={title:'The Friday release',notes:'Deploy using the approved release pipeline.\nRun smoke tests on staging.\nAsk the release lead for approval.',tasks:[{question:'Which pipeline should I run?',answer:'approved release pipeline',repair:'Run the approved release pipeline.'},{question:'Which staging URL should I test?',answer:'https://staging.example.com',repair:'Staging URL: https://staging.example.com'},{question:'Who is the release approver?',answer:'Morgan Lee',repair:'Release approver: Morgan Lee.'},{question:'How do I roll back?',answer:'restore the previous deployment',repair:'To roll back, restore the previous deployment.'}]};
const normalize=s=>s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
export function evaluate(notes,tasks){return tasks.map(t=>{const expected=normalize(t.answer);const lines=notes.split(/\r?\n/);const i=expected?lines.findIndex(l=>normalize(l).includes(expected)):-1;return {...t,pass:i>=0,evidence:i>=0?lines[i]:'',line:i>=0?i+1:null};});}
export function parseTasks(value){const rows=value.split(/\r?\n/).filter(x=>x.trim());if(!rows.length||rows.length>30)throw Error('Enter 1–30 checks.');return rows.map((row,i)=>{const [question,answer,...extra]=row.split('|').map(x=>x.trim());if(!question||!answer||extra.length)throw Error(`Check ${i+1}: use question | required evidence`);return {question,answer};});}
