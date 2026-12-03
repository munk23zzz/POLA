import {readFile,writeFile,readdir} from 'node:fs/promises';
const files=await readdir('dist/assets');
let css=await readFile('dist/assets/'+files.find(f=>f.endsWith('.css')),'utf8');
for(const match of [...css.matchAll(/url\((?:["'])?(\/fonts\/[^)"']+)(?:["'])?\)/g)]){
 const data=await readFile('public'+match[1]);css=css.replace(match[0],`url(data:font/ttf;base64,${data.toString('base64')})`);
}
const js=(await readFile('dist/assets/'+files.find(f=>f.endsWith('.js')),'utf8')).replace(/<\/script/gi,'<\\/script');
await writeFile('../POLA-PREVIEW-V4.html',`<!doctype html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>POLA V4 — Preview</title><style>${css}</style></head><body><div id="root"></div><script type="module">${js}</script></body></html>`);
console.log('Preview mandiri: ../POLA-PREVIEW-V4.html');
