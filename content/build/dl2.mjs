import fs from 'node:fs';const D=process.argv[2],UA={'User-Agent':'football-quiz-data-lookup/1.0'},sleep=ms=>new Promise(r=>setTimeout(r,ms));
const P=JSON.parse(fs.readFileSync(D+'/players.json')),pq=JSON.parse(fs.readFileSync(D+'/pq.json')),teams=JSON.parse(fs.readFileSync(D+'/teams.json'));
const strip=s=>(s||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&#160;|&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
const I=JSON.parse(fs.readFileSync(D+'/lic.json'));
const S='barca15 real18 liv19 city23 bayern20 psg20 juve15 united08 tott19 atleti14 milan05 barca06 monaco04 lev02 arsenal06 valencia01 dort13 inter23 chelsea08 juve03 raja13 mazembe10 ahly20 zamalek20 wydad17 alaves01 fulham10 boro06'.split(' ');
const inT=new Set(teams.filter(t=>S.includes(t.id)||t.id.length===1||['porto04','real02','liverpool05'].includes(t.id)).flatMap(t=>t.xi.map(x=>pq[x.title])));
const want=Object.values(P).filter(p=>p.img&&I[p.img]?.ok&&I[p.img].w>=260&&(inT.has(p.id)||(p.fame>=36&&p.fame<=92&&p.born>=1955&&p.l[2]&&(parseInt(p.id.slice(1))%5<4)))).sort((a,b)=>inT.has(b.id)-inT.has(a.id));console.log('to download',want.length);
fs.mkdirSync(D+'/raw',{recursive:true});let n=0,bad=0,gap=250;for(const p of want){const f=`${D}/raw/${p.id}.jpg`;if(fs.existsSync(f)){n++;continue}for(let k=0;k<4;k++){const r=await fetch(I[p.img].thumb,{headers:UA});if(r.ok){fs.writeFileSync(f,Buffer.from(await r.arrayBuffer()));n++;break}if(r.status!==429){bad++;break}gap=Math.min(gap*1.5,2000);{const w=+(r.headers.get('retry-after')||10);console.log('limited',n,w);await sleep(w*1000)}}await sleep(gap)}
console.log('done downloaded',n,'failed',bad,'gap',gap);
