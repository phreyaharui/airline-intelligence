'use strict';
// A successful Pages build is not enough: wait until the served files match HEAD.
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {createHash}=require('node:crypto');
const base='https://phreyaharui.github.io/airline-intelligence/';
const files=[
  'index.html','atlas.js','atlas.css','site-nav.css','site-credit.css','source-links.js','browser-memory.js','browser-memory.css',
  'airlines.js','birthday.js','catalog.js','travel.js','lounges.js','lounge-rules.js','earning.js','services.js',
  'cards/index.html','cards/data.js','cards/cards.js','cards/cards.css',
  'awards/index.html','awards/awards.css','awards/awards.js','awards/data.js',
  'awards/krisflyer.js','awards/partners.js','awards/upgrade.js','mark.svg','sky.svg','marks/credits.html'
];
const digest=content=>createHash('sha256').update(content).digest('hex');
const local=new Map(files.map(path=>[path,digest(readFileSync(resolve(__dirname,'..',path)))]));
(async()=>{
  const deadline=Date.now()+5*60*1000;
  let failures=[];
  do{
    failures=(await Promise.all(files.map(async path=>{
      try{
        const url=new URL(path,base);
        url.searchParams.set('acceptance',(process.env.GITHUB_SHA||'local')+'-'+Date.now());
        const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});
        if(!response.ok)return path+' HTTP '+response.status;
        return digest(Buffer.from(await response.arrayBuffer()))===local.get(path)?null:path+' differs from checkout';
      }catch(error){return path+' '+error.message}
    }))).filter(Boolean);
    if(!failures.length){console.log('Deployment matches checkout: '+files.length+' files');return}
    console.log('Waiting for deployment: '+failures.join('; '));
    if(Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,15000));
  }while(Date.now()<deadline);
  throw new Error('Public deployment not verified: '+failures.join('; '));
})().catch(error=>{console.error(error);process.exitCode=1});
