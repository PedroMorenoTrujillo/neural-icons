import { chromium } from '@playwright/test';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const groups = JSON.parse(readFileSync('tools/neural-batches.json'));
const id = process.argv[2] || '02';
const retained = id === 'retained';
const status = retained ? 'separate-review' : null;
const names = status ? readFileSync('docs/qa/catalog-artwork.csv', 'utf8').split('\n')
  .filter(row => row.split(',')[5] === status).map(row => row.split(',')[0])
  : Object.entries(groups).filter(([k]) => k === id || (id === '02' && k === '01') || (id === 'review' && +k >= 7 && +k <= 13)).flatMap(([,v])=>v);
if (id === 'review') names.sort();
assert.ok(names.length);
if (retained) assert.equal(names.length, 24);
const out = process.env.NEURAL_QA_DIR || 'dist/artwork';
mkdirSync(out, { recursive: true });
const count = Math.ceil(names.length / 8);
const svg = n => readFileSync('packages/core/svg/'+n+'.svg','utf8');
const grid = names.map(name => ({ name, pair: [svg(name), svg(name+'-filled')] }));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  const errors = [];
  page.on('console', msg => { if(msg.type()==='error') errors.push(msg.text()); });
  const data = await page.evaluate(async rows => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d',{willReadFrequently:true});
    const result=[];
    for (const {name,pair} of rows) {
      for (const [v,xml] of pair.entries()) {
        const image=new Image();
        image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
        await image.decode();
        const samples=[];
        for (const size of [16,20,24,32,96]) {
          canvas.width=canvas.height=size;
          ctx.drawImage(image,0,0,size,size);
          const pixels=ctx.getImageData(0,0,size,size).data;
          let mass=0,l=size,t=size,r=0,b=0;
          for(let i=3;i<pixels.length;i+=4) {
            const a=pixels[i]/255;
            if(a<0.08)continue;
            const x=((i-3)/4)%size,y=Math.floor((i-3)/4/size);
            l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);mass+=a;
          }
          samples.push([size,Math.round(mass*1000/(size*size)),l,t,size-1-r,size-1-b]);
        }
        result.push({name,v,samples});
      }
    }
    return result;
  },grid);
  assert.deepEqual(errors,[]);
  const flags=data.filter(({samples})=>samples.some(([s,m,...p])=>m<24||m>760||(s===96&&Math.min(...p)<2)));
  writeFileSync(out+'/metrics-'+id+'.json',JSON.stringify(data));
  console.log('Samples',data.length*5,'flags',flags.map(f=>f.name+'-'+f.v).join(' '));
  const style='<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;color:#162946}section{display:grid;grid-template-columns:repeat(4,1fr);break-after:page}div{display:flex;align-items:center;justify-content:center;gap:12px}svg{width:var(--size);height:var(--size)}b{display:block;text-align:center;font-size:13px;font-weight:550;margin:3px 0 7px}.dark{background:#122139;color:#a8cdff}.light{background:#f1f6fc;color:#1955af}article{padding:5px;border:1px solid #fff}*{-webkit-print-color-adjust:exact}</style>';
  const images=(pair,size)=>'<div style="--size:'+size+'px">'+pair.join('')+'</div>';
  for (let i=0;i<names.length;i+=40) {
    await page.setContent(style+'<section>'+grid.slice(i,i+40).map(({name,pair})=>'<article><b>'+name+'</b><div class="light">'+images(pair,42)+images(pair,16)+'</div><div class="dark">'+[16,20,24,32].map(s=>images(pair,s)).join('')+'</div></article>').join('')+'</section>');
    await page.addStyleTag({content:'div{gap:6px}.dark,.light{gap:10px;padding:4px}section{grid-template-columns:repeat(4,250px)}'});
    await page.locator('section').screenshot({path:out+'/proof-'+id+'-'+i/40+'.png'});
  }
  if(process.argv.includes('--proof'))process.exitCode=flags.length?1:0;
  else {
    const css='<style>@page{size:540px 928px;margin:0}section{display:block;width:540px;height:928px;padding:20px;break-after:page}section:last-child{break-after:auto}header,footer{display:flex;justify-content:space-between;font-size:13px;color:#425870}h1{font-size:23px;margin:8px 0 12px;letter-spacing:-.6px}article{height:95px;display:grid;grid-template-columns:1fr 142px 142px;padding:0;gap:5px;align-items:center;border:0;border-bottom:1px solid #d5e0ed}b{font-size:16px;text-align:left;overflow-wrap:anywhere;padding-right:6px;margin:0}small{display:block;color:#567091;font-size:12px;margin-bottom:3px}.dark,.light{height:80px;border-radius:8px;flex-direction:column;gap:4px}footer{margin-top:13px}header{font-weight:600}</style>';
    const sheets=[];
    for(let i=0;i<count;i++){
      sheets.push('<section><header><span>NEURAL ICONS &nbsp; / &nbsp; '+(id === 'review' ? 'REVISIÓN' : id)+'</span><span>'+String(i+1).padStart(2,'0')+' / '+count+'</span></header><h1>' + (retained ? 'Obras acreditadas · sin redibujar' : 'Contorno y relleno') + '</h1><header><span>Familia</span><span>Claro &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Oscuro &nbsp; &nbsp; &nbsp; &nbsp;</span></header>'+grid.slice(i*8,i*8+8).map(({name,pair},j)=>'<article><b><small>'+String(8*i+j+1).padStart(3,'0')+'</small>'+name+'</b>'+['light','dark'].map(theme=>'<div class="'+theme+'">'+images(pair,44)+images(pair,20)+'</div>').join('')+'</article>').join('')+'<footer><span>44 y 20 px · revisión interna</span><span>'+names.length+' familias</span></footer></section>');
    }
    await page.setContent(style+css+sheets.join(''));
    assert.equal(await page.locator('section').count(),count);
    assert.ok(await page.locator('article,section').evaluateAll(nodes=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1&&n.scrollHeight<=n.clientHeight+1)));
    await page.pdf({path:out+'/neural-'+id+'.pdf',printBackground:true,preferCSSPageSize:true});
    await page.locator('section').first().screenshot({path:out+'/mobile-'+id+'.png'});
    console.log('Mobile sheets',count);
  }
  assert.equal(flags.length,0);
} finally { await browser.close(); }
