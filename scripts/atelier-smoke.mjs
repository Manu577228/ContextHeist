
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,...(process.env.ATELIER_BROWSER?{executablePath:process.env.ATELIER_BROWSER}:{})});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>d.accept());
 await page.route('https://fonts.googleapis.com/**',r=>r.abort());
 await page.route('**/.netlify/functions/investigate',async r=>{requests.push('ai');await r.fulfill({json:{findings:[],verifiedCitations:0,summary:'Synthetic transport test — no live AI request.'}})});
 await page.route('**/.netlify/functions/vault*',async r=>{requests.push('vault:'+r.request().method());await r.fulfill({json:{investigations:[]}})});
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await page.locator('#atelier-theme-toggle').waitFor();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 await page.screenshot({path:'atelier-initial-light.png',fullPage:false});
 assert.equal(await page.locator('.atelier-card').count(),6);
 if(await page.locator('body').evaluate(e=>e.classList.contains('studio-edition'))){
  assert.equal(await page.locator('.studio-brand').count(),1);
  if(await page.locator('body').evaluate(e=>e.classList.contains('signature-edition'))){
   assert.equal(await page.locator('.sig-art').count(),6);
   assert.equal(await page.locator('.sig-about').count(),1);
   assert.equal(await page.locator('body').getAttribute('data-signature-motion'),'off');
   await page.locator('.sig-motion').click();
   assert.equal(await page.locator('body').getAttribute('data-signature-motion'),'on');
   await page.locator('.sig-motion').click();
  }
  assert.equal(await page.locator('#studio-menu-panel').isVisible(),false);
  await page.getByRole('button',{name:'Menu +',exact:true}).click();
  assert.equal(await page.locator('#studio-menu-panel').isVisible(),true);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#studio-menu-panel').isVisible(),false);
  await page.locator('.vi-cta a').first().click();
  assert.equal(new URL(page.url()).hash,'#studio-tools');
  await page.locator('.studio-brand').click();
  assert.equal(new URL(page.url()).hash,'#overview');
 }
 assert.equal(await page.locator('.atelier-rail a').count(),6);
 for(const a of await page.locator('.atelier-rail a').all()){const hash=await a.getAttribute('href');assert.equal(await page.locator(hash).count(),1,hash)}
 await page.screenshot({path:'atelier-signature-light.png',fullPage:false});
 await page.locator('#atelier-theme-toggle').click();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.screenshot({path:'atelier-initial-dark.png',fullPage:false});
 await page.screenshot({path:'atelier-signature-dark.png',fullPage:false});
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#atelier-theme-toggle').waitFor();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.locator('#atelier-theme-toggle').click();
 await page.locator('#title').fill('Browser smoke test');
 await page.locator('#notes').fill('Deploy to staging.');
 await page.locator('#checks').fill('Where? | staging\nRollback? | previous release');
 await page.locator('#run').click();
 await page.waitForFunction(()=>document.querySelector('.vi-stat strong').textContent==='50%');
 assert.equal(await page.locator('#score').textContent(),'1/2');
 await page.locator('#repairCapture').click();
 await page.locator('#notes').fill('Deploy to staging.\nRestore the previous release.');
 await page.locator('#run').click();
 await page.locator('#repairRetest').click();
 await page.waitForFunction(()=>document.querySelector('.vi-stat strong').textContent==='100%');
 assert.equal(await page.locator('#score').textContent(),'2/2');
 assert.match(await page.locator('#repairDelta').textContent(),/\+50 pp/);
 // Regression: valid responses auto-cite; invalid responses never receive a passing score.
 await page.locator('#arenaStart').click();
 await page.locator('#arenaAnswer').fill('wrong answer');
 await page.locator('#arenaSubmit').click();
 assert.match(await page.locator('#arenaFeedback').textContent(),/revise and try again/);
 assert.equal(await page.locator('#arenaAnswer').isEnabled(),true);
 await page.locator('#arenaAnswer').fill('staging');
 await page.locator('#arenaSubmit').click();
 assert.match(await page.locator('#arenaSelected').textContent(),/Selected line 1/);
 assert.match(await page.locator('#arenaFeedback').textContent(),/Evidence verified/);
 await page.getByRole('button',{name:'Next question →',exact:true}).click();
 await page.locator('#arenaAnswer').fill('previous release');
 await page.locator('#arena .source-line').first().click();
 await page.locator('#arenaSubmit').click();
 assert.match(await page.locator('#arenaFeedback').textContent(),/Supporting citation: No/);
 await page.locator('#arena .source-line').nth(1).click();
 await page.locator('#arenaSubmit').click();
 await page.getByRole('button',{name:'View investigation report',exact:true}).click();
 assert.equal(await page.locator('#arena .metric').textContent(),'100%');
 assert.match(await page.locator('#arenaFinalResults').textContent(),/Assisted selection/);
 // Verify the exact Friday release scenario with no manual source clicks.
 await page.locator('#notes').fill('Deploy using the approved release pipeline.\nStaging URL: https://staging.example.com\nRelease approver: Morgan Lee.\nRestore the previous deployment.');
 await page.locator('#checks').fill('Which pipeline should I run? | approved release pipeline\nWhich staging URL should I test? | https://staging.example.com\nWho is the release approver? | Morgan Lee\nHow do I roll back? | restore the previous deployment');
 await page.locator('#arenaStart').click();
 for (const [i, answer] of ['Run the approved release pipeline.','https://staging.example.com','Morgan Lee','Restore the previous deployment.'].entries()) {
   await page.locator('#arenaAnswer').fill(answer);
   await page.locator('#arenaSubmit').click();
   assert.match(await page.locator('#arenaFeedback').textContent(),/Evidence verified/);
   await page.getByRole('button',{name:i===3?'View investigation report':'Next question →',exact:true}).click();
 }
 assert.equal(await page.locator('#arena .metric').textContent(),'100%');
 assert.equal(await page.locator('#arenaFinalResults .case').count(),4);
 await page.locator('#notes').fill('Deploy to staging.\nRestore the previous release.');
 await page.locator('#checks').fill('Where? | staging\nRollback? | previous release');
 await page.locator('#run').click();
 await page.locator('.vi-node').first().click();
 assert.match(await page.locator('#graphInspector').textContent(),/Line 1/);
 await page.getByRole('button',{name:'Evidence map',exact:true}).click();
 assert.equal(await page.locator('#graphCanvas').isVisible(),true);
 await page.getByRole('button',{name:'Spatial 3D',exact:true}).click();
 await page.getByRole('button',{name:'Zoom +',exact:true}).click();
 await page.getByRole('button',{name:'Reset view',exact:true}).click();
 await page.locator('#detectiveConsent').check();
 await page.locator('#detectiveRun').click();
 await page.waitForFunction(()=>!document.querySelector('#detectiveOutput').hidden);
 assert.ok(requests.includes('ai'));
 await page.locator('#vaultConsent').check();
 await page.locator('#vaultSave').click();
 await page.waitForFunction(()=>!document.querySelector('#vaultSave').disabled);
 assert.ok(requests.includes('vault:POST'));
 await page.locator('.atelier-import input[type=file]').setInputFiles({name:'smoke.md',mimeType:'text/markdown',buffer:Buffer.from('Imported handover text.')});
 await page.waitForFunction(()=>document.querySelector('#notes').value==='Imported handover text.');
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:'atelier-desktop.png',fullPage:false});
 await page.locator('#atelier-theme-toggle').click();
 await page.screenshot({path:'atelier-dark.png',fullPage:false});
 await page.setViewportSize({width:390,height:844});
 await page.locator('#atelier-theme-toggle').click();
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:'atelier-mobile.png',fullPage:false});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Mobile horizontal overflow');
 assert.deepEqual(errors,[],'Uncaught browser errors');
 console.log('Atelier browser smoke passed; AI/Vault transport mocked, not production services.');
}finally{await browser.close()}
