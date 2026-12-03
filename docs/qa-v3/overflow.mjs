import { chromium } from 'playwright';
import fs from 'fs';
const BASE='http://127.0.0.1:5198';
const widths=[320,375,390,768,1024,1440];
const userPages=[
 ['landing','/user'],['chat','/user/chat'],['formulir','/user/lapor/formulir'],['tinjau','/user/lapor/tinjau'],
 ['riwayat','/user/riwayat'],['bantuan','/user/bantuan'],['cara-melapor','/user/cara-melapor'],
 ['personalisasi','/user/personalisasi'],['sesi-berakhir','/user/sesi-berakhir'],['404','/user/tidak-ada'],
];
const out=[];
const b=await chromium.launch();
for (const w of widths) {
  const ctx=await b.newContext({viewport:{width:w,height:w<768?800:900}});
  const p=await ctx.newPage();
  for (const [name,path] of userPages) {
    await p.goto(BASE+path,{waitUntil:'networkidle'});
    const m=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth, vw:innerWidth}));
    out.push({page:name,width:w,ok:!m.sw||m.sw<=m.cw+1,sw:m.sw,cw:m.cw});
  }
  // admin
  await p.goto(BASE+'/admin',{waitUntil:'networkidle'});
  const enter=p.getByRole('button',{name:/Masuk sebagai/i});
  if (await enter.count()) { await enter.first().click(); await p.waitForTimeout(600); }
  const m1=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth, tbl:(()=>{const t=document.querySelector('.staff-table-wrap');return t?{tw:t.scrollWidth,cw:t.clientWidth}:null})()}));
  out.push({page:'admin-antrean',width:w,ok:!m1.sw||m1.sw<=m1.cw+1,sw:m1.sw,cw:m1.cw,table:m1.tbl});
  await p.locator('a',{hasText:'Tinjau'}).first().click();
  await p.waitForTimeout(600);
  const m2=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth, innerTabs:!!document.querySelector('.staff-tabs')}));
  out.push({page:'admin-detail',width:w,ok:!m2.sw||m2.sw<=m2.cw+1,sw:m2.sw,cw:m2.cw});
  await ctx.close();
}
await b.close();
fs.writeFileSync('docs/qa-v3/evidence/overflow.json',JSON.stringify(out,null,1));
for (const r of out) console.log(`${r.page}@${r.width} ${r.ok?'OK':'OVERFLOW'} ${r.sw}/${r.cw}${r.table?` table=${r.table.tw}/${r.table.cw}`:''}`);
