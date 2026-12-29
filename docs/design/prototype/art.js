/* Original artwork, drawn in code. Characters are fictional. */
const hair={
 afro:c=>`<circle cx="50" cy="33" r="29" fill="${c}"/><circle cx="26" cy="44" r="12" fill="${c}"/><circle cx="74" cy="44" r="12" fill="${c}"/>`,
 crop:c=>`<path d="M26 48Q22 16 50 16T74 48Q70 32 50 32T26 48" fill="${c}"/>`,
 long:c=>`<path d="M22 82Q16 14 50 14T78 82Q68 88 66 60L34 60Q32 88 22 82" fill="${c}"/>`,
 mohawk:c=>`<path d="M40 34L36 6L46 14L50 2L56 13L65 7L61 34Z" fill="${c}"/>`,
 bun:c=>`<circle cx="50" cy="10" r="10" fill="${c}"/><path d="M26 46Q24 15 50 15T74 46Q66 30 50 30T26 46" fill="${c}"/>`,
 scarf:c=>`<path d="M20 92Q16 12 50 12T80 92Q66 104 50 100T20 92" fill="${c}"/>`};
function bust(p,sad){const over=p.h!=='scarf'&&p.h!=='long'&&p.h!=='afro';return `<svg viewBox="0 0 100 124" width="100%" height="100%" aria-hidden="true">
 ${over?'':hair[p.h](p.hc)}<path d="M6 124Q6 96 34 92L66 92Q94 96 94 124Z" fill="${p.k}" stroke="#14205c" stroke-width="3"/><path d="M36 91L50 106L64 91Z" fill="${p.s}" stroke="#14205c" stroke-width="3"/>
 <rect x="40" y="74" width="20" height="21" fill="${p.s}"/><circle cx="25" cy="58" r="6" fill="${p.s}"/><circle cx="75" cy="58" r="6" fill="${p.s}"/>
 <path d="M27 46Q27 28 50 28T73 46L72 64Q68 86 50 86T28 64Z" fill="${p.s}"/>${over?hair[p.h](p.hc):p.h==='afro'?`<path d="M27 46Q38 30 50 34T73 46Q70 24 50 24T27 46" fill="${p.hc}"/>`:p.h==='scarf'?`<path d="M25 50Q26 25 50 25T75 50Q68 34 50 34T25 50" fill="${p.hc}"/>`:`<path d="M27 48Q30 26 52 26T73 48Q62 40 56 32Q44 46 27 48" fill="${p.hc}"/>`}
 <ellipse cx="40" cy="55" rx="6" ry="7" fill="#fff"/><ellipse cx="60" cy="55" rx="6" ry="7" fill="#fff"/><circle cx="${sad?39:42}" cy="${sad?58:55}" r="3.4" fill="#14205c"/><circle cx="${sad?59:62}" cy="${sad?58:55}" r="3.4" fill="#14205c"/>
 <path d="${sad?'M32 45L45 41M55 41L68 45':'M33 43Q39 38 46 43M54 43Q61 38 67 43'}" stroke="#14205c" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M50 57Q55 66 48 66" stroke="#14205c" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>
 <path d="${sad?'M41 78Q50 70 59 78':p.m===1?'M39 71Q50 85 61 71Z':p.m===2?'M41 73Q50 80 59 73':'M42 75L58 72'}" stroke="#14205c" stroke-width="3" fill="${p.m===1&&!sad?'#fff':'none'}" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
const ball=(s,a='#fff',b='#14205c')=>`<svg viewBox="-50 -50 100 100" width="${s}" height="${s}" aria-hidden="true"><circle r="47" fill="${a}" stroke="${b}" stroke-width="5"/><path d="M0-19L18-6L11 15L-11 15L-18-6Z" fill="${b}"/>${[0,72,144,216,288].map(r=>`<g transform="rotate(${r})"><path d="M0-19V-35M-13-44L0-35L13-44" stroke="${b}" stroke-width="5" fill="none"/><path d="M-14-46L0-35L14-46Z" fill="${b}"/></g>`).join('')}</svg>`;
const net=(w,h)=>{let s='';for(let i=0;i<=w;i+=16)s+=`M${i} 0V${h}`;for(let i=0;i<=h;i+=16)s+=`M0 ${i}H${w}`;return s};
const keeper=`<svg viewBox="0 0 120 130" width="100%" height="100%" aria-hidden="true"><path d="M44 48L12 20L20 8L52 34H68L100 8L108 20L76 48L74 84H46Z" fill="#ff5a1f"/><circle cx="14" cy="11" r="10" fill="#fff"/><circle cx="106" cy="11" r="10" fill="#fff"/><circle cx="60" cy="19" r="14" fill="#8e5230"/><path d="M46 17Q48 2 62 4T74 17Z" fill="#20184f"/><path d="M46 82H74L78 104H63L60 94L57 104H42Z" fill="#20184f"/><path d="M43 104H56L54 128H40ZM64 104H77L80 128H66Z" fill="#ffb3c6"/></svg>`;
