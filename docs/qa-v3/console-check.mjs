import { chromium } from 'playwright';
const BASE='http://127.0.0.1:5198';
const paths=['/user','/user/chat','/user/lapor/formulir','/user/lapor/tinjau','/user/riwayat','/user/bantuan','/user/cara-melapor','/user/personalisasi','/user/sesi-berakhir','/user/does-not-exist'];
const b=await chromium.launch();
for (const w of [1440,390]) {
  const ctx=await b.newContext({viewport:{width:w,height:w===390?844:900}});
  const p=await ctx.newPage();
  for (const path of paths) {
    const errs=[], reqfail=[];
    p.on('console', m=>{ if(m.type()==='error') errs.push(m.text().slice(0,180)); });
    p.on('pageerror', e=>errs.push('pageerror: '+e.message.slice(0,180)));
    p.on('requestfailed', r=>reqfail.push(r.url().slice(-60)+' '+r.failure()?.errorText));
    await p.goto(BASE+path,{waitUntil:'networkidle'});
    await p.waitForTimeout(300);
    console.log(`${w} ${path} h1="${(await p.locator('h1').first().innerText().catch(()=>'(none)')).replace(/\n/g,' ').slice(0,40)}" errors=${JSON.stringify(errs)} reqfail=${JSON.stringify(reqfail)}`);
    p.removeAllListeners('console'); p.removeAllListeners('pageerror'); p.removeAllListeners('requestfailed');
  }
  await ctx.close();
}
await b.close();
