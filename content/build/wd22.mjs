import fs from 'node:fs';const D=process.argv[2],H={headers:{'User-Agent':'football-quiz-data-lookup/1.0'}},sleep=ms=>new Promise(r=>setTimeout(r,ms));
export const api=async(h,p)=>{for(let i=0;i<4;i++){try{const r=await fetch(`https://${h}/w/api.php`,{method:'POST',headers:{...H.headers,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({format:'json',formatversion:2,maxlag:5,...p})});if(r.ok){const j=await r.json();if(!j.error)return j;console.log('err',j.error.code)}else console.log(h,r.status)}catch(e){console.log(e.message)}await sleep(2500*(i+1))}return {}};
// page title -> [team id, which of the two teams (0/1)]
const T={'2022 CAF Champions League final':[['wydad22',0],['ahly22',1]]};
const j=await api('en.wikipedia.org',{action:'query',prop:'revisions',rvprop:'content',rvslots:'main',redirects:1,titles:Object.keys(T).join('|')});
const back=Object.fromEntries((j.query.redirects||[]).map(r=>[r.to,r.from]));const teams=[];
for(const p of j.query.pages){const k=T[p.title]?p.title:back[p.title];if(p.missing||!T[k]){console.log('missing',p.title);continue}const w=p.revisions[0].slots.main.content;
 const rows=[];for(const l of w.split('\n')){const m=l.match(/^\|\s*(GK|SW|RB|LB|CB|RWB|LWB|WB|FB|DM|CM|RM|LM|AM|CF|SS|RW|LW|FW|DF|MF|RF|LF|IF|OR|OL|IR|IL|RH|LH|CH|ST|RCB|LCB|RCM|LCM|RDM|LDM)\s*\|\|\s*'*(\d*)'*\s*\|\|.*?\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/);if(m)rows.push({pos:m[1],no:m[2],title:m[3],text:m[4]||m[3]});else if(/^\|\s*(GK|[A-Z]{2,3})\s*\|\|/.test(l))rows.push({pos:l.slice(1,5).trim(),title:(l.match(/\[\[([^\]|]+)/)||[,'?'])[1],text:(l.match(/\[\[([^\]|]+)/)||[,'?'])[1]})}
 const gk=rows.map((r,i)=>r.pos==='GK'?i:-1).filter(i=>i>=0);
 // line-ups are listed starters first (11), then substitutes; the second team begins at the first GK that opens another block of 11 outfield-ordered rows
 const starts=gk.filter(i=>rows.slice(i+1,i+11).length===10&&rows.slice(i+1,i+11).every(r=>r.pos!=='GK'));const s2=starts.filter(i=>i>=11).find(i=>!rows.slice(i,i+11).some(r=>["DF","MF","FW"].includes(r.pos)))??starts.find(i=>i>=11);
 [[0,starts[0]],[1,s2]].forEach(([n,i])=>teams.push({page:k,id:T[k][n][0],xi:i===undefined?[]:rows.slice(i,i+11)}))}
fs.writeFileSync(D+'/teams22.json',JSON.stringify(teams,null,1));
teams.filter(t=>t.id.length>1).forEach(t=>console.log(t.page.slice(0,34),t.id,t.xi.length,t.xi.map(r=>r.pos+' '+r.text).join(', ')));
