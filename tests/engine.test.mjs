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

import {test} from 'node:test';import assert from 'node:assert/strict';import {demo,evaluate} from '../public/engine.mjs';
test('baseline finds one required phrase',()=>assert.equal(evaluate(demo.notes,demo.tasks).filter(x=>x.pass).length,1));
test('all sample repairs resolve checks',()=>assert.equal(evaluate(demo.notes+'\n'+demo.tasks.map(t=>t.repair).join('\n'),demo.tasks).filter(x=>x.pass).length,4));
test('empty notes fail all checks',()=>assert.equal(evaluate('',demo.tasks).filter(x=>x.pass).length,0));
import {parseTasks} from '../public/engine.mjs';
test('custom checks parse and quote source lines',()=>{const r=evaluate('first\nOwner: Alex',parseTasks('Who owns it? | alex'));assert.equal(r[0].line,2);assert.equal(r[0].evidence,'Owner: Alex');});
test('reject malformed and empty contracts',()=>{for(const s of ['', 'Question', 'Question | ', ' | answer','a|b|c'])assert.throws(()=>parseTasks(s));});
test('blank expected phrase never passes',()=>assert.equal(evaluate('anything',[{answer:' '}])[0].pass,false));
test('normalize whitespace and case',()=>assert.equal(evaluate('Run  SMOKE tests',parseTasks('What? | run smoke tests'))[0].pass,true));
