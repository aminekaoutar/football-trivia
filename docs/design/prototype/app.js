/* Clickable prototype of the game flow. Other players are simulated; nothing here is the real game code. */
{
const stage=document.getElementById('stage'),$=s=>stage.querySelector(s),$$=s=>[...stage.querySelectorAll(s)];
let li=(()=>{try{const v=localStorage.getItem('ft-lang');if(v!==null)return +v}catch{}return Math.max(0,['en','fr','ar'].indexOf((navigator.language||'en').slice(0,2)))})(),timers=[],M=null,R=null;
const LANG=['en','fr','ar'];
const t=k=>STR[k][li],tx=a=>a[li],rnd=n=>Math.floor(Math.random()*n);
const later=(f,ms)=>{const i=setTimeout(f,ms);timers.push(i);return i};
const person=id=>PEOPLE.find(p=>p.id===id);
const I={back:'<svg class="dir" viewBox="0 0 24 24"><path d="M15 3L6 12L15 21"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M3 13L9 19L21 5"/></svg>',no:'<svg viewBox="0 0 24 24"><path d="M4 4L20 20M20 4L4 20"/></svg>'};
const ICON={ // one drawn icon per question type
 mc:'<path d="M5 45V8H45V45" fill="none" stroke="#20184f" stroke-width="6"/><circle cx="33" cy="20" r="7" fill="#20184f"/>',
 tf:'<path d="M4 26L13 36L25 14M30 14L46 34M46 14L30 34" fill="none" stroke="#20184f" stroke-width="6"/>',
 pic:'<circle cx="25" cy="18" r="11" fill="#20184f"/><path d="M5 47Q7 30 25 30T45 47Z" fill="#20184f"/>',
 hint:'<path d="M14 18Q14 6 26 6T37 18Q37 26 26 28V34" fill="none" stroke="#20184f" stroke-width="7"/><circle cx="26" cy="44" r="4.5" fill="#20184f"/>',
 line:'<g fill="#20184f"><circle cx="25" cy="8" r="5"/><circle cx="9" cy="24" r="5"/><circle cx="41" cy="24" r="5"/><circle cx="25" cy="42" r="5"/></g><circle cx="25" cy="25" r="5" fill="none" stroke="#20184f" stroke-width="3"/>',
 path:'<path d="M8 42V28H24V16H42V6" fill="none" stroke="#20184f" stroke-width="6"/><circle cx="8" cy="42" r="6" fill="#20184f"/>',
 team:'<rect x="4" y="8" width="42" height="34" fill="none" stroke="#20184f" stroke-width="6"/><circle cx="17" cy="22" r="5" fill="#20184f"/><circle cx="33" cy="22" r="5" fill="#20184f"/><path d="M8 39Q17 26 25 34Q33 26 42 39Z" fill="#20184f"/>',
 flag:'<path d="M9 3V48" stroke="#20184f" stroke-width="6"/><path d="M12 6H46L38 18L46 30H12Z" fill="#20184f"/>',
 kit:'<path d="M16 5L2 14L8 26L13 23V46H37V23L42 26L48 14L34 5Q25 13 16 5Z" fill="#20184f"/>',
 club:'<path d="M6 5H44V24Q44 40 25 47Q6 40 6 24Z" fill="#20184f"/>'};
const icon=k=>`<svg class="ico" viewBox="0 0 50 50" aria-hidden="true">${ICON[k]}</svg>`;
const st=(p,w,o={})=>`<div class="st ${o.c||''}" style="width:${w}px;--bg:${o.bg||'#bfe6ee'}">${bust(o.kit?{...p,k:o.kit}:p,o.sad)}</div>`;
const empty=(w,c='?')=>`<div class="st empty" style="width:${w}px" aria-hidden="true"><span class="d">${c}</span></div>`;
const shirtSvg=(c,s='#fff',ch='')=>`<svg viewBox="0 0 100 92" aria-hidden="true"><path d="M32 6L4 22L14 44L25 39V88H75V39L86 44L96 22L68 6Q50 20 32 6Z" fill="${c}"/><text x="50" y="70" text-anchor="middle" font-family="Dela Gothic One,Lalezar" font-size="44" fill="${s}">${ch}</text></svg>`;

function show(html,cls=''){timers.forEach(clearTimeout);timers=[];R=null;stage.lang=LANG[li];stage.dir=li===2?'rtl':'ltr';stage.innerHTML=`<div class="scr ${cls}">${html}</div>`}
const on=(sel,f)=>$$(sel).forEach(e=>e.onclick=()=>f(e));
const top_=(title,back)=>`<div class="top"><button class="x" id="back" aria-label="${t('back')}">${I.back}</button><h1 class="d">${title}</h1></div>`;

/* ---------- Deck: unseen questions first, never twice in a match ---------- */
{const have=new Set(QS.filter(q=>q.t==='mc').map(q=>q.q[0]));QS.push(...BANK2.filter(q=>q.t!=='mc'||!have.has(q.q[0])));
 const known=Object.fromEntries(Object.entries(PL).map(([k,v])=>[v[0].toLowerCase(),k])),key={};for(const [k,v] of Object.entries(PLAYERS)){const o=known[v[0].toLowerCase()];if(o)key[k]=o;else PL[k]=v}QS.forEach(q=>{if(key[q.ans])q.ans=key[q.ans]});
 const TOO_EASY=['p01','p02','p05','p06','p07','p14','p15','p16'];for(let i=QS.length;i--;){const q=QS[i];if(q.t==='pic'&&TOO_EASY.some(p=>q.img===`img/${p}.jpg`)||q.t==='hint'&&q.ans==='salah')QS.splice(i,1);else if(q.t==='team'&&!q.id.startsWith('g'))q.d=Math.min(4,q.d+1)}}
let seen=[];try{seen=JSON.parse(localStorage.getItem('ft-seen')||'[]')}catch{}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const FIELDS=['wc','ucl','cal','epl','liga','afr','nat','run'],PICKS={br:[1,5,9,13],team:[1,4],duel:[1,4],ffa:[1,4]};let pickOn=true;
function pickQ(level,type,field){const used=M?.used||[],past=used.map(id=>QS.find(q=>q.id===id)).filter(Boolean),last=past.slice(-2).map(q=>q.t),n=(p,v)=>past.filter(q=>(q[p]||q.t)===v).length;
 let pool=QS.filter(q=>(!type||q.t===type)&&!used.includes(q.id));if(field){const f=pool.filter(q=>q.f.includes(field));if(f.length)pool=f}if(!pool.length)pool=QS.filter(q=>!type||q.t===type);
 const cost=q=>(seen.includes(q.id)?10+seen.indexOf(q.id)/QS.length*4:0)+(level?Math.abs(q.d-level)*2:0)+(!type&&last.includes(q.t)?3:0)+(type?0:n('t',q.t)*1.1+n('k',q.k||q.t)*1.6)+Math.random()*1.5;
 const q=pool.map(q=>[cost(q),q]).sort((a,b)=>a[0]-b[0])[0][1];M?.used?.push(q.id);if(q.img)new Image().src=q.img;return q}
function sawQ(q){seen=seen.filter(i=>i!==q.id);seen.push(q.id);try{localStorage.setItem('ft-seen',JSON.stringify(seen))}catch{}}

/* ---------- Home ---------- */
function home(){M=null;
 const m=(k,c)=>`<button class="strip" data-m="${k}" style="background:${c}"><span class="d">${t(k)}</span></button>`;
 show(`<div class="langs">${['EN','FR','ع'].map((l,i)=>`<button data-l="${i}" aria-pressed="${i===li}">${l}</button>`).join('')}</div>
 <svg class="grow" viewBox="0 0 390 385" preserveAspectRatio="xMidYMax slice" style="width:100%;overflow:hidden" aria-hidden="true"><rect y="-400" width="390" height="900" fill="#bfe6ee"/><path d="M-300 380L700 225V500H-300Z" fill="#1c8a4e"/><circle cx="300" cy="150" r="80" fill="#ffb3c6"/><g><path d="M20-30L150-30L176 118L92 136Z" fill="#fff"/><path d="M92 136L176 118L182 150L97 168Z" fill="#8e5230"/><path d="M97 168L182 150L212 286L142 300Z" fill="#ff5a1f"/><path d="M104 194L187 176L191 194L108 212ZM112 230L195 212L199 230L116 248Z" fill="#fff"/><path d="M140 292L212 278L262 306Q290 320 280 342L150 348Q136 322 140 292Z" fill="#20184f"/><path d="M196 300L214 294M210 310L228 303M224 320L242 313" stroke="#fff" stroke-width="6"/></g><g transform="translate(318 306)">${ball(100,'#fff','#20184f').replace('<svg','<svg x="-50" y="-50"')}</g></svg>
 <button class="play" id="pl"><span class="d">${t('play')}</span><span>${t('play_d')}</span></button>
 <button class="cta alt" id="fr" style="clip-path:none;min-height:62px"><span class="d">${t('friends')}</span></button>
 <div class="modes">${m('team','#fff')}${m('duel','#ffb3c6')}${m('ffa','#ffb3c6')}${m('chal','#fff')}${m('line','#fff')}${m('prac','#ffb3c6')}</div>
 <p style="background:var(--ink);color:#fff;text-align:center;font-size:13px;font-weight:400;padding:6px 8px 0">${t('preview')}</p><button id="cr" style="background:var(--ink);color:#fff;text-align:center;font-size:14px;min-height:44px;text-decoration:underline">${t('credits')}</button>`);on('#pl',()=>match('br',[]));on('#cr',credits);
 on('[data-l]',e=>{li=+e.dataset.l;try{localStorage.setItem('ft-lang',li)}catch{}home()});on('[data-m]',e=>e.dataset.m==='prac'?practice():lobby(e.dataset.m));on('#fr',()=>lobby('team',true))}

/* ---------- Practice: every question type ---------- */
const TYPES=['pic','team','flag','kit','line','hint','path','club','mc','tf'];
function practice(){M=null;show(top_(t('choose'))+`<div class="cards two">${TYPES.map((k,i)=>`<button class="card" style="background:${[0,3].includes(i%4)?'#fff':'#ffb3c6'}" data-q="${k}">${icon(k)}<span class="d" style="font-size:clamp(13px,3.9cqw,17px)">${t('t_'+k)}</span></button>`).join('')}</div>`);
 on('#back',home);on('[data-q]',e=>{M={mode:'prac',type:e.dataset.q,players:[P(person('you'))],qi:0,used:[]};ask(pickQ(0,M.type))})}
function credits(){show(top_(t('credits'))+`<div class="grow" style="overflow:auto;background:#fff;padding:4px 16px 20px;font-size:14px;font-weight:400" dir="ltr" lang="en"><p style="padding:10px 0">Photos and flags come from Wikimedia Commons. Some are cropped by the screen and covered at first.</p>${CREDITS.map(c=>`<p style="padding:9px 0;border-top:3px solid var(--air)"><b>${esc(c[1])}</b><br>${esc(c[2])}<br><a href="${esc(c[4])}" style="color:inherit">Source</a>, ${c[5]?`<a href="${esc(c[5])}" style="color:inherit">${esc(c[3])}</a>`:esc(c[3])}</p>`).join('')}</div>`);on('#back',home)}
const esc=x=>String(x).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);

/* ---------- Lobby: invite friends, then look for opponents ---------- */
const SIZE={br:6,duel:2,team:6,ffa:4,chal:2,line:4};
const OR='#ff5a1f',NA='#ffffff';
const P=(p,team=0)=>({p,team,score:0,lives:2,out:false,locked:false,ok:null,got:0,streak:0,save:false,card:''});
function lobby(mode,room=false,party=[]){
 const cap=mode==='team'?3:SIZE[mode],state={};party=party.slice(0,cap-1);party.forEach(p=>state[p.id]='joined');
 const slots=()=>{const mine=[person('you'),...party],w=mode==='team'?62:mode==='br'?48:66;
  const box=i=>`<div style="width:${w}px">${mine[i]?st(mine[i],w,{c:i?'pop':'',kit:mode==='team'?OR:0}):`<div role="img" aria-label="${t('open')}">${empty(w,'+')}</div>`}<p class="cap">${mine[i]?tx(mine[i].n):'&nbsp;'}</p></div>`;
  if(mode==='team')return `<p class="cap" style="font-size:16px;margin-bottom:8px">${t('yourteam')}</p><div class="row" style="grid-template-columns:repeat(3,max-content);gap:14px">${[0,1,2].map(box).join('')}</div>`;
  return `<div class="row" style="grid-template-columns:repeat(${cap},max-content);gap:${mode==='br'?7:16}px">${Array.from({length:cap},(_,i)=>box(i)).join('')}</div>`};
 const cta=()=>mode==='team'?t(party.length===2?'f_team':'f_fill'):party.length===cap-1?t('start'):t(cap===2?'f_one':'f_many');
 const list=()=>PEOPLE.filter(p=>p.f).map(p=>{const s=p.f===2?'off':state[p.id];return `<div class="fr">${st(p,44)}<b>${tx(p.n)}<small>${t(p.f===2?'offline':'online')}</small></b>${s==='off'?'':s?`<em>${t(s)}</em>`:party.length>=cap-1?'':`<button data-i="${p.id}" aria-label="${t('invite')} ${tx(p.n)}">${t('invite')}</button>`}</div>`}).join('');
 show(top_(room?t('friends'):t(mode))+(room?`<div class="chips">${Object.keys(SIZE).map(k=>`<button data-c="${k}" aria-pressed="${k===mode}">${t(k)}</button>`).join('')}</div>`:'')+
 `<p style="padding:0 16px 12px;font-weight:400">${t(mode+'_d')}</p>${PICKS[mode]?`<button class="sw" id="sw" role="switch" aria-checked="${pickOn}"><span>${t('opt')}</span><b>${t(pickOn?'on':'off')}</b></button>`:''}<div class="pitch" id="slots" style="padding:16px 8px"></div>
 <div class="code"><div><small style="font-size:14px">${t('code')}</small><div class="d">7K4P</div></div><button id="share">${t('share')}</button></div>
 <div class="grow" style="overflow:auto;background:#fff"><h2 style="font-size:16px;padding:10px 16px 2px">${t('yourfriends')}</h2><div id="list"></div></div><button class="cta" id="go"><span class="d"></span></button>`);
 const draw=()=>{$('#slots').innerHTML=slots();$('#list').innerHTML=list();$('#go span').textContent=cta();
  on('[data-i]',e=>{const p=person(e.dataset.i);state[p.id]='invited';draw();later(()=>{if(party.length<cap-1){party.push(p);state[p.id]='joined'}else delete state[p.id];draw()},900)})};draw();
 on('#sw',e=>{pickOn=!pickOn;e.setAttribute('aria-checked',pickOn);e.querySelector('b').textContent=t(pickOn?'on':'off')});on('#back',home);on('[data-c]',e=>lobby(e.dataset.c,true,party));on('#share',()=>toast(t('sharemsg')));on('#go',()=>match(mode,party.slice()))}
function toast(s){$('.toast')?.remove();$('.scr').insertAdjacentHTML('beforeend',`<div class="toast" role="status">${s}</div>`);later(()=>$('.toast')?.remove(),2600)}

/* ---------- Matchmaking ---------- */
function match(mode,party){
 const pool=PEOPLE.filter(p=>p.id!=='you'&&!p.f).sort(()=>Math.random()-.5),all=[person('you'),...party];while(all.length<SIZE[mode])all.push(pool.pop());
 const players=all.map((p,i)=>P(p,mode==='team'?(i<3?0:1):i));let have=1+party.length;
 if(have>=SIZE[mode])return intro(mode,players);
 const pos=mode==='team'?[[22,20],[22,50],[22,80],[78,20],[78,50],[78,80]]:SIZE[mode]===2?[[50,24],[50,76]]:SIZE[mode]===4?[[28,24],[72,24],[28,74],[72,74]]:[[25,18],[75,18],[25,50],[75,50],[25,82],[75,82]];
 show(`<div class="top"><h1 class="d" style="text-align:center" id="ttl"></h1></div>${mode==='team'?`<div style="display:grid;grid-template-columns:1fr 1fr;text-align:center;padding-bottom:8px"><b>${t('yourteam')}</b><b>${t('them')}</b></div>`:''}<div class="pitch grow" id="mm" dir="ltr">${mode==='team'?'<div style="position:absolute;left:50%;top:0;bottom:0;border-left:5px solid #fff"></div>':''}</div><button class="cta alt" id="back"><span class="d">${t('cancel')}</span></button>`);
 on('#back',()=>lobby(mode,false,party));const mm=$('#mm');
 const X=x=>li===2&&mode==='team'?100-x:x;
 const draw=n=>{$('#ttl').textContent=t(mode==='team'&&have>=3?'findteam':'finding');mm.querySelectorAll('.slot').forEach(e=>e.remove());pos.forEach(([x,y],i)=>mm.insertAdjacentHTML('beforeend',`<div class="slot" style="position:absolute;left:${X(x)}%;top:${y}%;margin:-50px 0 0 -32px;width:64px">${i<have?st(all[i],64,{c:i===n?'pop':'',kit:mode==='team'?(i<3?OR:NA):0}):empty(64)}<p class="cap">${i<have?tx(all[i].n):''}</p></div>`))};draw();
 mm.insertAdjacentHTML('beforeend',`<div id="ball" style="position:absolute;width:34px;height:34px;margin:-17px;z-index:6;transition:left .4s,top .4s;left:50%;top:50%">${ball(34,'#fff','#20184f')}</div>`);
 let k=0;const pass=()=>{const [x,y]=pos[k++%have];const b=$('#ball');b.style.left=X(x)+'%';b.style.top=`calc(${y}% + 42px)`;later(pass,520)};pass();
 const join=()=>{have++;draw(have-1);have<SIZE[mode]?later(join,430):later(()=>intro(mode,players),650)};later(join,1000)}

function intro(mode,players){M={mode,players,qi:0,used:[],sudden:false,vars:1,fields:pickOn&&!!PICKS[mode],taken:[],field:null};
 const side=(ps,kit,bg,big)=>`<div class="grow" style="background:${bg};display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:12px">${ps.map(x=>`<div>${st(x.p,big,{kit,c:'pop'})}<p class="cap" style="color:var(--ink);font-size:16px">${tx(x.p.n)}</p></div>`).join('')}</div>`;
 const v=`<div class="d" style="background:var(--ink);color:#fff;text-align:center;font-size:34px;padding:8px;transform:rotate(-2deg) scale(1.05);z-index:2">${mode==='team'?`${t('yourteam')} ${t('vs')} ${t('them')}`.replace(/^/,''):t(mode)}</div>`;
 show(mode==='team'?side(players.slice(0,3),OR,'#ffb3c6',88)+v.replace('34px','23px')+side(players.slice(3),NA,'#bfe6ee',88):SIZE[mode]===2?side([players[0]],0,'#ffb3c6',150)+v+side([players[1]],0,'#bfe6ee',150):v+side(players,0,'#ffb3c6',SIZE[mode]===6?92:124));
 later(()=>mode==='chal'?challenge():mode==='line'?lineup():nextQ(),1900)}

/* ---------- What comes next; Battle Royale has its own rhythm ---------- */
const RAMP=[1,1,2,2,3,2,3,3,4,3,4,4,4,4,4],RAMP7=[1,2,2,3,2,3,4];
function nextQ(){const br=M.mode==='br',q=pickQ((br?RAMP:RAMP7)[M.qi]||4,'',M.field);
 M.deciding=M.fields&&(PICKS[M.mode].includes(M.qi+1)||M.owed);
 if(!br){if(M.qi===0&&M.fields){splash('kick','#ff5a1f',shirtIcons(),t('kick_d'));return later(()=>ask(q),2100)}return ask(q)}
 const alive=M.players.filter(x=>!x.out);let k='';
 if(M.qi===0)k='warm';else if(alive.length===2){if(!M.sudden)k='fin';M.sudden=true}else if([4,8,12].includes(M.qi))k='gold';
 M.round=k==='fin'?'fin':k||(M.sudden?'fin':'');if(!k)return ask(q);
 const pic=k==='gold'?ball(150,'#ffc62b','#20184f'):k==='warm'?`<div style="width:150px">${keeper}</div>`:`<div style="display:flex;gap:14px">${alive.map(x=>st(x.p,120)).join('')}</div>`;
 splash(k,k==='gold'?'#20184f':k==='fin'?'#e01f2d':'#1c8a4e',pic,t(k+'_d')+(M.deciding&&k!=='fin'?`<br><br>${t('kick_d')}`:''));later(()=>ask(q),k==='warm'?2600:2100)}
const shirtIcons=()=>`<div style="display:grid;grid-template-columns:repeat(4,54px);gap:12px">${FIELDS.map(f=>fieldIcon(f,54,'#fff')).join('')}</div>`;
function splash(k,bg,pic,text){show(`<div class="grow" style="background:${bg};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;padding:24px"><div class="pop">${pic}</div><h1 class="d" style="font-size:38px">${t(k)}</h1><p style="font-size:19px;max-width:310px">${text}</p></div>`)}

/* ---------- The fastest right answer chooses the field ---------- */
const FI={ucl:'<path d="M12 4H38V20Q38 32 28 35V41H36V47H14V41H22V35Q12 32 12 20Z"/><path d="M12 10Q2 8 4 18Q6 27 14 27M38 10Q48 8 46 18Q44 27 36 27" fill="none" stroke-width="4"/>',run:'<path d="M28 2L8 29H22L18 48L42 19H27Z"/>',wc:'<path d="M13 5H37V18Q36 30 28 33V38H35V45H15V38H22V33Q14 30 13 18Z"/><path d="M13 9H5Q5 21 14 23M37 9H45Q45 21 36 23" fill="none" stroke-width="4"/>',cal:'<path d="M6 8L20 5L25 17L44 25Q49 28 48 35H7Q3 22 6 8Z"/><path d="M9 38H15V44H9ZM22 38H28V44H22ZM37 38H43V44H37Z"/>',nat:'<path d="M8 3H13V47H8Z"/><path d="M15 6H46L39 17L46 28H15Z"/>',epl:'<path d="M5 40L3 13L15 24L25 6L35 24L47 13L45 40Z"/>',liga:'<circle cx="25" cy="25" r="11"/><path d="M25 2V10M25 40V48M2 25H10M40 25H48M9 9L14 14M36 36L41 41M41 9L36 14M14 36L9 41" stroke-width="5"/>',afr:'<path d="M25 2L31 18L48 19L35 30L39 47L25 38L11 47L15 30L2 19L19 18Z"/>'};
const fieldIcon=(f,w,c)=>`<svg viewBox="0 0 50 50" width="${w}" height="${w}" fill="${c}" stroke="${c}" aria-hidden="true">${FI[f]}</svg>`;
function chooseField(w){M.owed=false;const me=w.p.id==='you',free=FIELDS.filter(f=>!M.taken.includes(f));let done=false;const T0=performance.now();
 show(`<div style="background:var(--ink);color:#fff;display:flex;align-items:center;gap:14px;padding:14px 16px">${st(w.p,58,{c:'pop',kit:M.mode==='team'?(w.team?NA:OR):0})}<h1 class="d" style="font-size:22px;flex:1">${me?t('youpick'):`${tx(w.p.n)} ${t('theypick')}`}</h1>${me?'<b class="d" id="sec" dir="ltr" style="font-size:30px"></b>':''}</div>
 <div class="zones" dir="ltr"><svg viewBox="0 0 100 150" preserveAspectRatio="none" fill="none" stroke="#fff" stroke-width="5" aria-hidden="true"><g><path vector-effect="non-scaling-stroke" d="M2 1.5H98V148.5H2ZM2 75H98M28 1.5V20H72V1.5M28 148.5V130H72V148.5"/><ellipse vector-effect="non-scaling-stroke" cx="50" cy="75" rx="19" ry="14"/></g></svg>${FIELDS.map(f=>`<button data-f="${f}" ${me&&free.includes(f)?'':'disabled'} class="${free.includes(f)?'':'used'}">${fieldIcon(f,32,'#20184f')}<span class="d">${t('f_'+f)}</span>${free.includes(f)?'':`<small>${t('played')}</small>`}</button>`).join('')}<div id="ball">${ball(38,'#fff','#20184f')}</div></div>`);
 const take=f=>{if(done)return;done=true;M.field=f;M.taken.push(f);const z=$(`[data-f="${f}"]`),b=$('#ball').getBoundingClientRect(),r=z.getBoundingClientRect();$('#ball').style.transform=`translate(${r.left+r.width/2-b.left-19}px,${r.top+16-b.top}px) rotate(500deg)`;later(()=>{z.classList.add('won')},380);later(nextQ,1500)};
 on('[data-f]',e=>take(e.dataset.f));if(!me)return later(()=>take(free[rnd(free.length)]),1700);
 const c=()=>{if(done)return;const s=8-(performance.now()-T0)/1000;const e=$('#sec');if(e)e.textContent=Math.max(0,Math.ceil(s));s<=0?take(free[rnd(free.length)]):later(c,150)};c()}

/* ---------- Scoreboard, different for each mode ---------- */
function mark(x){return x.ok===true?`<span class="mark ok">${I.ok}</span>`:x.ok===false?`<span class="mark no">${I.no}</span>`:x.locked?`<span class="mark"><svg viewBox="-50 -50 100 100"><circle r="38" style="fill:#fff"/></svg></span>`:''}
function hud(){const h=$('#hud');if(!h||!M)return;const ps=M.players;
 const face=(x,w,extra='',kit=0)=>`<div class="hp ${x.p.id==='you'?'me':''}"><div style="position:relative;width:${w}px;margin:auto">${st(x.p,w,{kit,c:x.out?'gone':''})}${x.out?'':mark(x)}${x.save&&!x.out?`<span class="glove" role="img" aria-label="${t('save')}"><svg viewBox="0 0 24 24"><path d="M5 22V12L3 7L6 6L8 10V3H11V9V2H14V9V4H17V11L20 8L22 10L17 17V22Z" fill="#20184f"/></svg></span>`:''}${x.card?`<span class="rc ${x.card}"></span>`:''}</div>${extra}</div>`;
 const nm=x=>`<b>${tx(x.p.n)}</b>`;
 if(M.mode==='prac'){h.innerHTML=`<div class="hr" style="justify-content:flex-start"><button class="x" id="quit" style="background:#fff" aria-label="${t('back')}">${I.back.replace('class="dir"','class="dir" style="stroke:#20184f"')}</button><b class="d" style="font-size:18px">${t('t_'+M.type)}</b></div>`;on('#quit',practice);return}
 if(M.mode==='br')h.innerHTML=`<div class="tag"><b>${ps.filter(x=>!x.out).length} ${t('left')}</b><b>${M.spec?t('watching'):M.round?t(M.round):''}</b></div><div class="hr">${ps.map(x=>face(x,46,nm(x)+`<div class="pips" role="img" aria-label="${x.lives}">${[0,1].map(i=>`<i class="${i<x.lives?'':'off'}"></i>`).join('')}</div>`)).join('')}</div>`;
 else if(M.mode==='team'){const T=[0,1].map(k=>ps.filter(x=>x.team===k)),s=T.map(a=>a.reduce((n,x)=>n+x.score,0));
  h.innerHTML=`<div class="tag"><b>${t('yourteam')}</b><b>${t('them')}</b></div><div class="hr"><div class="hr" style="gap:3px">${T[0].map(x=>face(x,40,nm(x),OR)).join('')}</div><b class="d sc" style="font-size:21px">${s[0]}</b><b class="d sc" style="font-size:21px;color:var(--air)">${s[1]}</b><div class="hr" style="gap:3px">${T[1].map(x=>face(x,40,nm(x),NA)).join('')}</div></div>`}
 else if(M.mode==='ffa')h.innerHTML=`<div class="hr" style="justify-content:space-around">${[...ps].sort((a,b)=>b.score-a.score).map(x=>face(x,48,nm(x)+`<b class="d" style="font-size:18px;background:none;color:#fff">${x.score}</b>`)).join('')}</div>`;
 else h.innerHTML=`<div class="hr">${face(ps[0],48,nm(ps[0]))}<b class="d sc">${ps[0].score}</b><b class="d" style="font-size:16px">${t(M.mode)}</b><b class="d sc">${ps[1].score}</b>${face(ps[1],48,nm(ps[1]))}</div>`}

/* ---------- Question screens ---------- */
const ring=(big='')=>`<div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(32,24,79,.22)" stroke-width="8"/><circle id="arc" cx="32" cy="32" r="27" fill="none" stroke="#20184f" stroke-width="8" pathLength="100" stroke-dasharray="100" transform="rotate(-90 32 32)"/></svg><b class="d" id="sec" dir="ltr"></b></div>`;
const field=(men)=>`<div class="field" dir="ltr"><svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff" stroke-width="3" aria-hidden="true"><g><path vector-effect="non-scaling-stroke" d="M0 0H100V100H0ZM0 0M25 100V83H75V100"/><ellipse vector-effect="non-scaling-stroke" cx="50" cy="0" rx="17" ry="11"/></g></svg>${men}</div>`;
const man=([k,x,y,a,b],hid,col)=>`<div class="man ${hid==='q'?'miss':''}" data-k="${k}" style="left:${x}%;top:${y}%">${hid?shirtSvg(OR,'#fff',li===2?'؟':'?'):shirtSvg(col)}<b>${hid?'':li===2?b:a}</b></div>`;
const KITS={check:'<rect width="100" height="92" fill="#fff"/>'+Array.from({length:40},(_,i)=>(i%8+Math.floor(i/8))%2?'':`<rect x="${i%8*12.5}" y="${Math.floor(i/8)*18.4}" width="12.5" height="18.4" fill="#e01f2d"/>`).join(''),sash:'<rect width="100" height="92" fill="#fff"/><path d="M25 10L42 4L78 78V92H64Z" fill="#e01f2d"/>',sky:'<rect width="100" height="92" fill="#fff"/>'+[8,30,52,74,96].map(x=>`<rect x="${x-5}" width="11" height="92" fill="#7cc4ea"/>`).join(''),orange:'<rect width="100" height="92" fill="#ff7a00"/><path d="M4 22L14 44M96 22L86 44" stroke="#20184f" stroke-width="7"/>',stripes:'<rect width="100" height="92" fill="#fff"/>'+[5,23,41,59,77,95].map(x=>`<rect x="${x-4.5}" width="9" height="92" fill="#e01f2d"/>`).join('')};
const kitSvg=k=>`<svg viewBox="0 0 100 92" style="height:86%;max-width:84%" aria-hidden="true"><defs><clipPath id="kc"><path d="M32 6L4 22L14 44L25 39V88H75V39L86 44L96 22L68 6Q50 20 32 6Z"/></clipPath></defs><g clip-path="url(#kc)">${KITS[k]}</g><path d="M32 6L4 22L14 44L25 39V88H75V39L86 44L96 22L68 6Q50 20 32 6Z" fill="none" stroke="#20184f" stroke-width="3"/></svg>`;
function figure(q){
 if(q.t==='line')return `<div class="fig">${field(q.men.map(m=>man(m,m[0]?'q':0,'#20184f')).join(''))}</div>`;
 if(q.t==='pic')return `<div class="fig photo">${q.img.includes('#')?`<img src="${q.img}" alt="" style="display:none"><div class="crop" style="background-image:url(${q.img.split('#')[0]});background-position:${q.img.split('#')[1]%3*50}% ${q.img.split('#')[1]>2?100:0}%"></div>`:`<img src="${q.img}" alt="">`}<div class="tiles">${shuffle([...Array(20).keys()]).map((o,i)=>`<i data-o="${[7,11,12,6].includes(i)?14+o%6:o%16}"></i>`).join('')}</div></div>`;
 if(q.img)return `<div class="fig photo ${q.t}"><img src="${q.img}" alt=""></div>`;
 if(q.t==='kit')return `<div class="fig" style="background:#ffb3c6;display:grid;place-items:center">${kitSvg(q.kit)}</div>`;
 if(q.t==='path')return `<div class="fig"><ol class="path" style="padding-top:0">${q.path.map((c,i)=>`<li><span class="d" style="width:22px">${i+1}</span>${tx(c)}</li>`).join('')}</ol></div>`;
 if(q.t==='club')return `<div class="fig" style="display:grid;place-items:center"><svg viewBox="0 0 200 220" style="height:100%;max-width:92%" aria-hidden="true"><path d="M12 10H188V110Q188 180 100 214Q12 180 12 110Z" fill="#20184f"/><path d="M26 24H174V108Q174 168 100 198Q26 168 26 108Z" fill="#ffb3c6"/><text x="100" y="160" text-anchor="middle" font-family="Dela Gothic One" font-size="150" fill="#20184f" opacity=".16">?</text></svg><div id="clues" style="position:absolute;top:13%;left:20%;right:20%"></div></div>`;
 return ''}
function ask(q,done){
 sawQ(q);const spec=M.spec;M.players.forEach(x=>{x.ok=null;x.locked=false;x.card=''});
 const opt=(i)=>q.o[i]?`<button class="opt" data-a="${i}">${tx(q.o[i])}</button>`:'',ord=!q.o?[]:q.t==='tf'?(q.v?[0,1]:[1,0]):shuffle([0,1,2,3]),opts=ord.map(opt).join('');
 const strip=M.fields?`<div class="fld"><b>${M.field?fieldIcon(M.field,18,'#20184f'):''}${t('f_'+(M.field||'mix'))}</b>${M.deciding?`<b class="fast">${t('fastpick')}</b>`:''}</div>`:'';
 const head=`<div id="hud"></div>${strip}<div class="qh"><h1 class="d">${tx(q.q)}</h1>${ring()}</div>`;let body;
 if(q.t==='mc'||q.t==='tf')body=`<div class="goal"><svg viewBox="0 0 360 260" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><path id="net" d="${net(360,260)}" stroke="#8b86b8" stroke-width="1.5" fill="none" style="transform-origin:center"/></svg><div id="keep">${keeper}</div><div class="opts" ${q.t==='tf'?'style="align-content:center"':''}>${opts}</div></div><div class="spot"><div id="ball">${ball(66,'#fff','#20184f')}</div></div>`;
 else if(q.t==='hint')body=`<div class="find"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('type')}" placeholder="${t('type')}" ${spec?'disabled':''}><div class="sug" hidden></div></div><div id="clues" class="grow" style="overflow:auto">${q.h.map(()=>'<div class="clue off"></div>').join('')}</div>`;
 else body=figure(q)+`<div class="opts">${opts}</div>`;
 show(head+body+(M.mode==='team'?`<div class="msgs">${['m1','m2','m3'].map(k=>`<button data-msg="${k}">${t(k)}</button>`).join('')}</div>`:'')+(M.mode==='br'&&!spec&&M.vars&&q.o?.length===4?`<button class="var" id="var"><svg viewBox="0 0 30 22" aria-hidden="true"><rect x="2" y="2" width="26" height="16" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 6L20 10L12 14Z" fill="currentColor"/></svg>${t('varb')}</button>`:''));
 on('#var',e=>{if(!R?.open)return;M.vars=0;e.remove();shuffle($$('[data-a]').filter(b=>b.dataset.a!=='0')).slice(0,2).forEach(b=>{b.style.visibility='hidden'})});
 R={q,open:!spec,limit:q.limit||15,t0:performance.now(),choice:null,done,clues:0};hud();
 on('[data-a]',e=>choose(+e.dataset.a,e));on('[data-msg]',e=>bubble(0,t(e.dataset.msg)));
 if(q.t==='hint'&&!spec)finder($('#in'),k=>{$('#in').value=tx(PL[k]);$('#in').disabled=true;choose(k===q.ans?0:1,$('#in'))});
 if(M.mode!=='chal')others().forEach(x=>later(()=>{if(R&&!R.over){x.locked=true;hud()}},spec?500+rnd(1800):2200+rnd(8000)));
 if(M.mode==='team')later(()=>bubble(1+rnd(2),t('m3')),3200);
 if(spec)later(()=>reveal(),3000);const im=$('.photo img');if(im&&!im.complete){R.t0=1e15;im.onload=im.onerror=()=>{if(R)R.t0=performance.now()};later(()=>{if(R&&R.t0===1e15)R.t0=performance.now()},3000)}tick()}
const others=()=>M.players.filter(x=>x.p.id!=='you'&&!x.out);
function bubble(i,s){const e=$$('#hud .hp')[i];if(!e)return;$('.bub')?.remove();e.insertAdjacentHTML('beforeend',`<div class="bub">${s}</div>`);later(()=>$('.bub')?.remove(),1700)}
function tick(){if(!R||R.over)return;const s=Math.max(0,(performance.now()-R.t0)/1000),v=Math.min(1,s/R.limit),q=R.q;
 if(R.choice===null){$('#arc')?.setAttribute('stroke-dashoffset',v*100);const e=$('#sec');if(e)e.textContent=Math.ceil(R.limit-s);
 $$('.tiles i').forEach(e=>{if(s*1.6>+e.dataset.o+.6)e.classList.add('off')});
 if(q.h){const n=Math.min(q.h.length,1+Math.floor(s/4));while(R.clues<n){const h=`<div class="clue" ${q.t==='club'?'style="margin:0 0 8px;text-align:center;padding:9px 8px;font-size:15px"':''}>${tx(q.h[R.clues])}</div>`;if(q.t==='hint')$$('.clue.off')[0].outerHTML=h;else $('#clues').insertAdjacentHTML('beforeend',h);R.clues++}}
 if(v>=1&&R.open){R.open=false;R.choice=-1;return reveal()}}
 later(tick,100)}
function choose(i,el){if(!R.open)return;$('#var')?.remove();R.open=false;R.choice=i;R.el=el;R.ms=performance.now()-R.t0;el.classList.add('sel');M.players[0].locked=true;hud();
 const slow=M.mode==='chal'?[]:others().filter(x=>!x.locked);if(slow.length)$('.scr').insertAdjacentHTML('beforeend',`<div class="wait" role="status">${t('waiting')}</div>`);
 slow.forEach((x,k)=>later(()=>{x.locked=true;hud()},300+k*260));later(reveal,400+slow.length*260)}
function pts(ok,ms){return ok?100+Math.round(50*(1-Math.min(1,ms/(R.limit*1000)))):0}
function reveal(){if(!R||R.over)return;R.over=true;$('.wait')?.remove();const me=M.players[0],ok=R.choice===0,q=R.q,alive=M.players.filter(x=>!x.out);
 alive.forEach(x=>{if(x===me)x.ok=ok;else if(M.mode!=='chal')x.ok=Math.random()<(M.mode==='br'?[0,.9,.76,.62,.48][q.d]:[0,.85,.72,.6,.45][q.d]);x.got=x===me?(M.mode==='chal'?(ok?q.d*50+50:0):pts(ok,R.ms||0)):pts(x.ok,3000+rnd(8000));if(x.ok!==null)x.score+=x.got});
 R.fast=alive.filter(x=>x.ok).sort((a,b)=>b.got-a.got)[0]||null;if(M.deciding)M.winner=R.fast;
 if(M.mode==='br'){const ev=R.ev=[],nm=x=>tx(x.p.n);
  if(M.round!=='warm'){let miss=alive.filter(x=>!x.ok);if(!M.sudden)miss=miss.filter(x=>{if(!x.save)return true;x.save=false;if(x===me)ev.push(t('save'));return false}).filter(x=>{if(M.qi>=5||x.lives>1)return true;if(x===me)ev.push(t('early'));return false});
   const dead=miss.filter(x=>M.sudden||x.lives===1);if(!(dead.length===alive.length)){miss.forEach(x=>{x.lives=M.sudden?0:x.lives-1;x.card=x.lives?'y':'r'});dead.forEach(x=>{x.out=true;if(x!==me)ev.push(`${nm(x)} ${t('isout')}`)})}}
  else if(!ok)ev.push(t('safe'));
  alive.forEach(x=>{x.streak=x.ok?x.streak+1:0;if(x.streak===3&&!x.saved&&!x.out&&!M.sudden){x.save=x.saved=true;if(x===me)ev.push(t('gotsave'))}});
  if(M.round==='gold'){const w=alive.filter(x=>x.ok).sort((a,b)=>b.got-a.got)[0];if(w){if(w.lives<2)w.lives++;else w.save=true;ev.unshift(w===me?t('yougold'):`${nm(w)} ${t('gotgold')}`)}}}
 const right=$('[data-a="0"]');$$('[data-a]').forEach(b=>{if(b!==right&&b!==R.el)b.classList.add('dim')});let wait=0;
 if($('#ball')&&R.el){wait=430;const z=R.el.getBoundingClientRect(),b=$('#ball').getBoundingClientRect(),g=$('.goal').getBoundingClientRect(),cx=z.left+z.width/2,cy=z.top+4,rt=cx>g.left+g.width/2,up=cy<g.top+g.height*.4;
  $('#ball').style.transform=`translate(${cx-b.left-33}px,${cy-b.top-33}px) scale(.55) rotate(400deg)`;const d=ok?!rt:rt;$('#keep').style.transform=`translate(${d?170:-170}%,${ok?0:up?-120:-20}%) rotate(${d?48:-48}deg)`;if(ok)later(()=>$('#net').style.animation='ripple .5s',380)}
 later(()=>{hud();right?.classList.remove('sel');right?.classList.add('right');if(R.el&&!ok&&R.el!==right){R.el.classList.remove('sel');R.el.classList.add('wrong')}$$('.tiles i').forEach(e=>e.classList.add('off'));
  if(q.t==='line'){const m=$('.man.miss');m.innerHTML=shirtSvg('#20184f')+`<b>${tx(q.o[0]).split(' ').pop()}</b>`}
  const name=q.o?tx(q.o[0]):tx(PL[q.ans]);
  const sub=(M.spec||!ok)?`${t('answer')}: ${name}`:M.mode==='br'||M.mode==='prac'?name:`+${me.got} ${t('pts')}`;
  $('.scr').insertAdjacentHTML('beforeend',`<div class="say ${ok||M.spec?'':'bad'}" role="status" style="${$('#ball')?'top:auto;bottom:4%':''}"><div class="d">${M.spec?name:ok?t('goal'):R.choice===-1?t('late'):t('saved')}${M.spec?'':`<small>${sub}</small>`}${(R.ev||[]).slice(0,3).map(e=>`<small>${e}</small>`).join('')}</div></div>`);
  later(()=>R.done?R.done(ok):next(),2100)},wait)}
function next(){const me=M.players[0];
 if(M.mode==='prac')return ask(pickQ(0,M.type));
 M.qi++;
 if(M.mode==='br'){const alive=M.players.filter(x=>!x.out);M.players.filter(x=>x.out&&!x.rank).forEach(x=>x.rank=alive.length+1);
  if(me.out&&!M.spec){M.spec=true;return outScreen(alive.length)}if(alive.length===1||M.qi>=18)return results()}
 else if(M.qi>=7)return results();onward()}
function onward(){if(M.deciding){M.deciding=false;let w=M.winner;M.winner=null;if(w?.out)w=null;if(w&&M.taken.length<FIELDS.length)return chooseField(w);M.owed=!w}nextQ()}

/* ---------- Knocked out ---------- */
function outScreen(n){const me=M.players[0];show(`<div class="grow" style="background:#ffb3c6;position:relative;overflow:hidden"><svg viewBox="0 0 390 420" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;position:absolute" aria-hidden="true"><path d="M250 40H420V460H210Z" fill="#e01f2d" transform="rotate(8 300 200)"/></svg><div class="pop" style="position:absolute;bottom:-14px;left:12%;width:min(56%,30cqh);transform-origin:50% 100%">${bust(me.p,1)}</div></div>
 <div style="background:var(--red);color:#fff;text-align:center;padding:20px 16px;clip-path:polygon(0 7%,100% 0,100% 100%,0 100%);margin-top:-14px"><h1 class="d" style="font-size:42px">${t('out')}</h1><p class="d" style="font-size:22px;margin-top:4px">${t('place')} <bdi dir="ltr">${me.rank}/6</bdi></p></div>
 <div class="pitch" style="display:flex;justify-content:center;gap:10px;padding:14px">${M.players.filter(x=>!x.out).map(x=>`<div>${st(x.p,56)}<p class="cap">${tx(x.p.n)}</p></div>`).join('')}</div>
 <button class="cta" id="w"><span class="d">${t(n>1?'watch':'result')}</span></button><button class="cta alt" id="h" style="min-height:62px;clip-path:none"><span class="d" style="font-size:18px">${t('leave')}</span></button>`);on('#w',()=>n>1?onward():results());on('#h',home)}

/* ---------- Results, different for each mode ---------- */
function results(){const ps=M.players,me=ps[0],mode=M.mode;let title,hero,rows;
 const line=(x,v,i)=>`<div class="tab ${x===me?'mine':''}">${i?`<span class="d" style="width:20px">${i}</span>`:''}${st(x.p,40,{kit:mode==='team'?(x.team?NA:OR):0})}<b>${tx(x.p.n)}</b><span class="d" style="font-size:18px">${v}</span></div>`;
 if(mode==='team'){const s=[0,1].map(k=>ps.filter(x=>x.team===k).reduce((n,x)=>n+x.score,0));title=s[0]>s[1]?t('teamwin'):s[0]===s[1]?t('draw'):t('lose');const w=ps.filter(x=>x.team===(s[0]>=s[1]?0:1));
  hero=w.map(x=>st(x.p,92,{kit:x.team?NA:OR,c:'pop'})).join('');rows=[0,1].map(k=>`<div class="top" style="background:var(--ink);color:#fff;min-height:44px;padding:6px 18px"><b style="flex:1">${t(k?'them':'yourteam')}</b><b class="d" style="font-size:22px">${s[k]}</b></div>`+ps.filter(x=>x.team===k).sort((a,b)=>b.score-a.score).map(x=>line(x,x.score)).join('')).join('')}
 else{const r=[...ps].sort((a,b)=>mode==='br'?(a.out-b.out)||((a.rank||0)-(b.rank||0))||b.lives-a.lives||b.score-a.score:b.score-a.score||(b.lives-a.lives));const tie=mode!=='br'&&r[0].score===r[1].score&&r[0].lives===r[1].lives;title=tie?t('draw'):r[0]===me?t('win'):t('lose');hero=(tie?r.slice(0,2):r.slice(0,1)).map(x=>st(x.p,mode==='ffa'?130:150,{c:'pop'})).join('');rows=r.map((x,i)=>line(x,mode==='br'?'':x.score,i+1)).join('')}
 const back=mode;show(`<div class="grow" style="background:var(--orange);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:190px;padding:12px"><h1 class="d" style="font-size:36px;color:#fff;text-align:center">${title}</h1><div style="display:flex;gap:10px">${hero}</div></div><div style="overflow:auto;flex:none;max-height:56cqh">${rows}</div><div style="display:grid;grid-template-columns:2fr 1fr;flex:none"><button class="cta alt" id="ag" style="clip-path:none"><span class="d">${t('again')}</span></button><button class="cta" id="h" style="clip-path:none;background:#ffb3c6;padding-inline:6px"><span class="d" style="font-size:18px">${t('home')}</span></button></div>`);
 const party=ps.slice(1).filter(x=>x.p.f).map(x=>x.p);on('#ag',()=>lobby(back,party.length>0,party));on('#h',home)}

/* ---------- Challenge: pick your opponent's question ---------- */
function challenge(turn=0){if(turn>=6)return results();const op=M.players[1];
 const pickThree=()=>[1,2+rnd(2),4].map(d=>pickQ(d));
 const bdg=q=>`${icon(q.t)}<span><span class="d" style="font-size:20px">${t('t_'+q.t)}</span><span class="balls" role="img" aria-label="${t('diff')} ${q.d}/5">${[1,2,3,4,5].map(i=>`<i class="${i<=q.d?'on':''}"></i>`).join('')}</span></span><span style="text-align:center"><b class="d" style="font-size:25px;display:block">${q.d*50+50}</b><small style="font-size:14px">${t('pts')}</small></span>`;
 if(turn%2===0){const c=pickThree();show(`<div id="hud"></div><div class="qh"><h1 class="d">${t('pick')}${li===2?'':' '}${tx(op.p.n)}</h1>${st(op.p,54)}</div><div class="cards" style="padding-bottom:16px">${c.map((q,i)=>`<button class="card" data-c="${i}">${bdg(q)}</button>`).join('')}</div>`);hud();
  on('[data-c]',e=>{const q=c[+e.dataset.c],ok=Math.random()<[0,.9,.72,.55,.35][q.d];M.players.forEach(x=>{x.ok=null;x.locked=false});show(`<div id="hud"></div><div class="grow" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#ffb3c6;position:relative">${st(op.p,170)}<h1 class="d" style="font-size:26px">${tx(op.p.n)} ${t('answering')}</h1></div><div class="card" style="clip-path:none;flex:none;padding:18px">${bdg(q)}</div>`);hud();
   later(()=>{op.ok=ok;if(ok)op.score+=q.d*50+50;hud();$('.scr').insertAdjacentHTML('beforeend',`<div class="say ${ok?'':'bad'}" style="top:24%"><div class="d">${ok?t('goal'):I.no.replace('<svg','<svg width="44" fill="none" stroke="currentColor" stroke-width="5"')}<small>+${ok?q.d*50+50:0} ${t('pts')}</small></div></div>`);later(()=>challenge(turn+1),1900)},2000)})}
 else{const q=pickQ(2+rnd(2));M.players.forEach(x=>{x.ok=null;x.locked=false});show(`<div id="hud"></div><div class="grow" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:16px">${st(op.p,120)}<h1 class="d" style="font-size:24px;text-align:center">${tx(op.p.n)} ${t('picked')}</h1></div><div class="card" style="clip-path:none;flex:none;padding:20px 18px">${bdg(q)}</div><button class="cta" id="s"><span class="d">${t('ready')}</span></button>`);hud();on('#s',()=>ask(q,()=>challenge(turn+1)))}}

/* ---------- Typed names: works in Arabic and Latin letters ---------- */
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655\u0670\u0640]/g,'').toLowerCase().replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[ىئ]/g,'ي').replace(/ؤ/g,'و').replace(/[’'\-]/g,'');
function finder(inp,pick){const box=$('.sug');const run=()=>{const v=norm(inp.value.trim());const hits=v.length<2?[]:Object.keys(PL).filter(k=>PL[k].some(n=>norm(n).split(' ').some((w,i,a)=>a.slice(i).join(' ').startsWith(v)))).slice(0,4);
 box.hidden=!hits.length;box.innerHTML=hits.map(k=>`<button data-k="${k}">${tx(PL[k])}</button>`).join('');box.querySelectorAll('button').forEach(b=>b.onclick=()=>{box.hidden=true;pick(b.dataset.k)})};inp.oninput=run;inp.onkeydown=e=>{if(e.key==='Enter')box.querySelector('button')?.click()}}

/* ---------- Lineup mode: everyone writes the names at the same time, each on a private sheet ---------- */
const LN={secs:75,letters:25,teams:3,name:10,first:5,full:20};
const plain=n=>n.replace(/\*/g,''),shortN=n=>(n.match(/\*([^*]+)/)||[,n])[1].trim();
const nameOf=m=>li===2?m.a:m.n;
function near(a,b){const max=b.length>=9?2:b.length>=5?1:0;if(a===b)return true;if(b.length===5&&a.length===5)return false;if(!max||Math.abs(a.length-b.length)>max)return false;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]<=max}
const forms=m=>[m.n,m.a].flatMap(n=>{const w=norm(plain(n)).split(' ');return[...w.map((_,i)=>w.slice(i).join(' ')),norm(shortN(n))]});
/* exact spellings win over near ones, so a close surname never steals another player's place */
function whoIs(team,typed,have){const v=norm(typed.trim()).replace(/\s+/g,' ');if(v.length<2)return -1;for(const f of [(x)=>x===v,x=>near(v,x)]){const hits=team.men.map((m,i)=>forms(m).some(f)?i:-1).filter(i=>i>=0);if(hits.length)return hits.find(i=>!have.has(i))??hits[0]}return -1}
let clubSeen=[];try{clubSeen=JSON.parse(localStorage.getItem('ft-clubs')||'[]')}catch{}
const LV={milan89:3,barca11:1,united99:2,liverpool05:2,inter10:2,real02:2,ajax95:3,celtic67:4,juve96:3,chelsea12:1,porto04:2};CLUBS.forEach(c=>{c.lv??=c.img?4:LV[c.id];const f=FACES[c.id];if(f)c.men.forEach((m,i)=>m.p=f[i])});
/* every match opens with a real team photo; then a drawn medium team, then a hard one, which is sometimes an old photo */
function pickClub(n,used){const old=Math.random()<.4,ok=c=>n===0?c.img&&c.lv<3:n===1?!c.img&&c.lv<3:old?c.img&&c.lv>2:!c.img&&c.lv===3,at=c=>clubSeen.indexOf(c.id);const p=shuffle(CLUBS.filter(c=>ok(c)&&!used.includes(c.id))).sort((a,b)=>at(a)-at(b))[0];clubSeen=clubSeen.filter(i=>i!==p.id).concat(p.id);try{localStorage.setItem('ft-clubs',JSON.stringify(clubSeen))}catch{}return p}
function lineup(n=0,force){const ps=M.players,me=ps[0],T=force||pickClub(n,M.used);M.used.push(T.id);M.club=T;const men=T.men,have=new Set(),firstBy={},T0=performance.now();let over=false,letters=false;
 ps.forEach(x=>{x.n=0;x.lives=0});
 const bots=ps.slice(1).flatMap(x=>{const k=4+rnd(6);return shuffle(men.map((_,i)=>i)).slice(0,k).map(i=>({x,i,at:6+Math.random()*(LN.secs-10)}))}).sort((a,b)=>a.at-b.at);
 const cell=i=>{const m=men[i],ok=have.has(i);return ok||over?shortN(nameOf(m)):letters?shortN(nameOf(m))[0]+'…':''};
 const marks=()=>T.img?men.map((m,i)=>`<i class="mk ${have.has(i)?'ok':''}" style="left:${m.x}%;top:${m.y}%">${m.no||i+1}</i>`).join(''):men.map((m,i)=>{const ok=have.has(i);return `<div class="man ${ok||over?'':'hid'} ${over&&!ok?'lost':''}" style="left:${m.x}%;top:${m.y}%">${m.p?`<i class="face" style="background-image:url(img/teams/${T.id}.jpg);background-position:${i*10}% 0;border-color:${T.c}"></i>`:shirtSvg(T.c,T.c==='#fff'?T.s:'#fff',ok||over?'':li===2?'؟':'?')}<b>${cell(i)}</b></div>`}).join('');
 const sheet=()=>T.img?`<ol class="sheet">${men.map((m,i)=>`<li class="${have.has(i)?'ok':over?'lost':''}"><i>${m.no||i+1}</i><b>${cell(i)}</b>${have.has(i)?I.ok:''}</li>`).join('')}</ol>`:'';
 show(`<div id="lh"></div><div class="lt"><b>${tx(T.title)}</b><span dir="ltr">${n+1}/${LN.teams}</span></div>
 <form class="wr" id="wr"><input id="in" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="${t('ln_ph')}" placeholder="${t('ln_ph')}"><button>${t('ln_ok')}</button></form><p class="fb" id="fb" role="status">${t('ln_help')}</p>
 ${T.img?`<div class="lp" dir="ltr" style="aspect-ratio:${T.ratio};width:min(100%,calc(${T.ratio}*var(--ph,42vh)))"><img src="${T.img}" alt="${tx(T.title)}"><div id="mk"></div></div><div id="sh" class="grow"></div>`:`<div class="fig">${field('<div id="mk"></div>')}</div>`}<button class="cta alt" id="dn" style="min-height:54px;clip-path:none"><span class="d" style="font-size:18px">${t('ln_done')}</span></button>`);
 const head=()=>{const h=$('#lh');h.innerHTML=ps.map(x=>`<div>${st(x.p,36)}<span><b class="d">${x.n}</b><small>${x===me?t('you'):tx(x.p.n)}</small></span></div>`).join('')+`<b class="d" id="sec" dir="ltr"></b>`};
 const draw=()=>{$('#mk').innerHTML=marks();if($('#sh'))$('#sh').innerHTML=sheet()};
 const say=(s,c='')=>{const f=$('#fb');f.className='fb '+c;f.textContent=s;f.style.animation='none';f.offsetWidth;f.style.animation=''};
 const give=(x,i)=>{x.n++;x.score+=LN.name;const f=firstBy[i]===undefined;if(f){firstBy[i]=x;x.score+=LN.first}if(x.n===men.length)x.score+=LN.full;return f};
 head();draw();const inp=$('#in');inp.focus({preventScroll:true});
 $('#wr').onsubmit=e=>{e.preventDefault();if(over||!inp.value.trim())return;const i=whoIs(T,inp.value,have);
  if(i<0)say(`${t('ln_no')}: ${inp.value.trim().slice(0,24)}`,'bad');else if(have.has(i))say(t('ln_dup'),'bad');else{have.add(i);const f=give(me,i);head();draw();say(plain(nameOf(men[i]))+(f?`. ${t('ln_first')}`:''),'good');if(have.size===men.length)return later(end,500)}
  inp.value='';inp.focus({preventScroll:true})};
 const run=u=>{let c=false;while(bots.length&&bots[0].at<=u){const b=bots.shift();give(b.x,b.i);c=true}if(c)head()};
 function end(){if(over)return;over=true;inp.blur();run(1e9);head();draw();$('#wr').remove();say(have.size===men.length?t('ln_all'):`${t('ln_you')} ${have.size}/${men.length}`,have.size===men.length?'good':'');const last=n+1>=LN.teams;$('#dn').innerHTML=`<span class="d" style="font-size:20px">${t(last?'result':'ln_next')}</span>`;$('#dn').classList.remove('alt');$('#dn').onclick=()=>last?results():lineup(n+1)}
 $('#dn').onclick=end;
 const c=()=>{if(over)return;const u=(performance.now()-T0)/1000,s=LN.secs-u;run(u);const e=$('#sec');if(e){e.textContent=Math.max(0,Math.ceil(s));e.classList.toggle('hot',s<=10)}if(!letters&&s<=LN.letters){letters=true;draw();say(t('ln_letters'))}s<=0?end():later(c,150)};c()}

window.__go={names:{plain,shortN,whoIs,norm},play:()=>{M={mode:"line",players:PEOPLE.slice(0,4).map((p,i)=>P(p,i)),qi:0,used:[]};lineup()},line:id=>{M={mode:'line',players:PEOPLE.slice(0,4).map((p,i)=>P(p,i)),qi:0,used:[]};lineup(0,CLUBS.find(c=>c.id===id))},field:(i,taken=[],mode='team')=>{M={mode,players:[...PEOPLE.slice(0,3),...PEOPLE.slice(5,8)].map((p,i)=>P(p,i<3?0:1)),qi:4,used:[],vars:1,fields:true,taken,field:null};chooseField(M.players[i])},home,practice,credits,lobby,intro,lang:i=>{li=i},M:()=>M,
 out:()=>{M={mode:'br',players:PEOPLE.slice(0,6).map((p,i)=>P(p,i)),qi:3,used:[],spec:true};M.players[0].out=M.players[5].out=true;M.players[0].rank=5;M.players[0].lives=0;outScreen(4)},
 ask:(mode,find)=>{const q=typeof find==='string'?QS.find(q=>q.t===find||q.img===find||q.kit===find||q.id===find):find;M={mode,type:q.t,players:[...PEOPLE.slice(0,3),...PEOPLE.slice(5,8)].slice(0,SIZE[mode]||1).map((p,i)=>P(p,mode==='team'?(i<3?0:1):i)),qi:1,used:[],vars:1};ask(q)},
 round:(qi,n)=>{M={mode:'br',players:PEOPLE.slice(0,6).map((p,i)=>P(p,i)),qi,used:[],vars:1};M.players.slice(n).forEach(x=>{x.out=true;x.lives=0});nextQ()}};
home();
}
