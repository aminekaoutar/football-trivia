"""Builds docs/design/prototype/bank2.js from Wikidata exports. Run: python3 questions.py <data folder>
Every question carries its source. All stay drafts until reviewed."""
import json,re,sys,os,random,unicodedata,hashlib,collections
if os.environ.get('PYTHONHASHSEED')!='0': os.environ['PYTHONHASHSEED']='0'; os.execv(sys.executable,[sys.executable]+sys.argv)  # same input, same questions
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from names import CLUBS,LAND; from runs import RUNS
D=sys.argv[1]; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../docs/design/prototype/bank2.js')
J=lambda n:json.load(open(f'{D}/{n}.json',encoding='utf8')); P,T,V,LIC=J('players'),J('clubs'),J('venues'),J('lic'); R=random.Random(7)
PICS=json.load(open(f'{D}/pics.json')) if os.path.exists(f'{D}/pics.json') else {}
club={c[0]:{'n':c[1:4],'g':c[4]} for c in CLUBS}; bykey={c[1]:club[c[0]] for c in CLUBS}; land={l[0]:{'n':l[1:4],'g':l[4]} for l in LAND}
WD='https://www.wikidata.org/wiki/'; Q=[]
clean=lambda s:re.sub(r'\s*[(（].*?[)）]','',s).strip()
def add(k,t,d,q,o,f,src,**x):
    if o: assert len({tuple(i) for i in o})==len(o)==4,(q,o)
    e={'t':t,'d':d,'k':k,'q':q,'o':o,'f':sorted(set(f)),'s':src,**x}; e['id']='g'+hashlib.md5(json.dumps([k,q,o and o[0],None if x.get('img') else 0,x.get('ans'),x.get('path')],ensure_ascii=False).encode()).hexdigest()[:8]; Q.append(e)
YOUTH=re.compile(r"national|regional|under-|U-?\d\d|Olympic (?!Lyon)| II$| B$| C$|Castilla|Atl[eè]tic$|reserve|academy|youth|Juvenil|Primavera|Jong |Mestalla",re.I)
ALIAS={}
for p in P.values():
    p['n']=[clean(x).replace('\u0391','A') for x in p['l']]; p['any']={T[t['t']]['l'][0] for t in p['teams'] if t['t'] in T}
    sen=[(t['a'],t['b'],T[t['t']]['l'][0]) for t in p['teams'] if t['t'] in T and not YOUTH.search(T[t['t']]['l'][0])]
    by=p['born'] or 0; p['dated']=all(a for a,b,c in sen); sen=[s for s in sen if s[0] and by and s[0]-by>=17 and s[0]<2025]; ys=[s[0] for s in sen]; p['tie']=len(ys)!=len(set(ys)); path=[]
    for a,b,c in sorted((s for s in sen if s[0]),key=lambda s:(s[0],s[1] or 9999)):
        if c in club and (not path or path[-1]!=c): path.append(c)
    p['path']=path; p['clubs']={c for a,b,c in sen if c in club}
    nat={m.group(1) for x in p['any'] if (m:=re.match(r"^(.+?) (?:men's )?national (?:association )?football team$",x))}
    sp=[T[s]['l'][0] for s in p['sport']]; p['land']=sp[0] if len(sp)==1 and sp[0] in land and nat=={sp[0]} else None
    p['ok']=bool(p['n'][2]) and not re.search('[A-Za-z]',p['n'][2]) and p['born']
ok=[p for p in P.values() if p['ok']]; ok.sort(key=lambda p:p['id'])
dif=lambda f:1 if f>=88 else 2 if f>=62 else 3 if f>=42 else 4
LG={'liga','cal','epl','afr'}; fc=lambda cs:[club[c]['g'] for c in cs if club[c]['g'] in LG]
fp=lambda p:fc(p['clubs'])+(['afr'] if p['land'] and land[p['land']]['g'] in('af','wa') or p['land'] in('Saudi Arabia','Qatar','Iraq') else [])
def others(p,test,n=3,key=None):
    c=[q for q in ok if q is not p and q['n']!=p['n'] and test(q)]; c.sort(key=lambda q:abs((q['born'] or 0)-p['born'])*2+abs(q['fame']-p['fame'])*.35+(0 if q['land'] and p['land'] and land[q['land']]['g']==land[p['land']]['g'] else 8)+R.random()*8); return c[:n]
# 1 national team
g=collections.defaultdict(list)
for l,v in land.items(): g[v['g']].append(l)
near={'af':['wa'],'wa':['af'],'as':['af'],'sa':['na'],'na':['sa'],'uk':['no'],'no':['uk'],'ce':['ba'],'ba':['ce'],'we':['ce']}
old={'West Germany','Soviet Union','Czechoslovakia'}
cand=[p for p in ok if p['land'] and 34<=p['fame']<=100]; R.shuffle(cand); cnt=collections.Counter()
for p in cand:
    if cnt[p['land']]>=5: continue
    cnt[p['land']]+=1; same=[l for l in g[land[p['land']]['g']] if l!=p['land'] and l not in old]; R.shuffle(same); ex=[l for x in near[land[p['land']]['g']] for l in g[x] if l not in old]; R.shuffle(ex); w=(same+ex)[:3]; n=p['n']
    add('nat','mc',dif(p['fame']),[f'Which country did {n[0]} play for?',f'Pour quel pays {n[1]} a-t-il joué ?',f'لأي منتخب لعب {n[2]}؟'],[land[x]['n'] for x in [p['land']]+w],['nat'],WD+p['id'])
# 2 who played for this club
per=collections.Counter(); used=collections.Counter(); c2=[(p,c) for p in ok if p['fame']>=36 for c in sorted(p['clubs'])]; R.shuffle(c2)
for p,c in c2:
    if per[c]>=(4 if club[c]['g'] in LG else 1) or used[p['id']]>=1: continue
    cl=club[c]; o=others(p,lambda q:c not in q['any'] and q['fame']>=36 and any(club[x]['g']==cl['g'] for x in q['clubs']))
    if len(o)<3: continue
    per[c]+=1; used[p['id']]+=1; n=cl['n']; d=dif(p['fame']); d=min(4,d+(1 if len(p['clubs'])>5 else 0))
    add('for','mc',d,[f'Which of these players played for {n[0]}?',f'Lequel a joué dans ce club : {n[1]} ?',f'أي لاعب من هؤلاء لعب في {n[2]}؟'],[x['n'] for x in [p]+o],[cl['g']] if cl['g'] in LG else [],WD+p['id'])
# 3 both clubs
used.clear(); pairs=collections.Counter(); c3=[(p,a,b) for p in ok if p['fame']>=45 for a in sorted(p['clubs']) for b in sorted(p['clubs']) if a<b]; R.shuffle(c3)
for p,a,b in c3:
    if used[p['id']] or pairs[a]>=3 or pairs[b]>=3: continue
    o=others(p,lambda q:q['fame']>=45 and ((a in q['any'])!=(b in q['any'])))
    if len(o)<3: continue
    used[p['id']]+=1; pairs[a]+=1; pairs[b]+=1; A,B=club[a]['n'],club[b]['n']
    add('both','mc',max(2,dif(p['fame'])),[f'Who played for both {A[0]} and {B[0]}?',f'Qui a joué dans ces deux clubs : {A[1]} et {B[1]} ?',f'من لعب في {A[2]} و{B[2]} معًا؟'],[x['n'] for x in [p]+o],fc([a,b]),WD+p['id'])
# 4 career path, only when every senior club has dates and at least three are in our list
used.clear(); c4=[p for p in ok if p['dated'] and not p['tie'] and 3<=len(p['path'])<=6 and 38<=p['fame']<=135 and len(set(p['path']))>=3]; R.shuffle(c4)
for p in c4[:150]:
    s=set(p['path']); o=others(p,lambda q:not s<=q['any'] and q['fame']>=38)
    add('path','path',dif(p['fame']),['Who played for these clubs, in this order?','Qui a joué dans ces clubs, dans cet ordre ?','من لعب في هذه الأندية بهذا الترتيب؟'],[x['n'] for x in [p]+o],fp(p),WD+p['id'],path=[club[c]['n'] for c in p['path']])
# 5 who is in the picture (faces already known from the photo's own Wikidata record)
for i in sorted(PICS):
    p=P[i]; o=others(p,lambda q:q['fame']>=34); f=p['fame']
    add('pic','pic',1 if f>=76 else 2 if f>=58 else 3 if f>=44 else 4,['Who is this player?','Qui est ce joueur ?','من هذا اللاعب؟'],[x['n'] for x in [p]+o],fp(p),WD+i,img=PICS[i])
# 6 typed: who am I
c6=[p for p in ok if p['land'] and p['dated'] and not p['tie'] and 45<=p['fame']<=92 and len(set(p['path']))>=3]; R.shuffle(c6); names={}
for p in c6[:110]:
    s=list(dict.fromkeys(p['path'])); a,b=s[:-1][:3],s[-1]; L=land[p['land']]['n']; j=lambda i:', '.join(club[c]['n'][i] for c in a) if i<2 else '، '.join(club[c]['n'][2] for c in a); z=club[b]['n']; b0=p['n']
    names['w'+p['id']]=b0
    add('hint','hint',2 if p['fame']>=70 else 3 if p['fame']>=55 else 4,['Who am I?','Qui suis-je ?','من أنا؟'],None,fp(p),WD+p['id'],ans='w'+p['id'],limit=20,h=[[f"I was born in {p['born']}",f"Je suis né en {p['born']}",f"وُلدت عام {p['born']}"],[f'I played for {j(0)}',f'J’ai joué dans ces clubs : {j(1)}',f'لعبت في: {j(2)}'],[f'Later, I played for {z[0]}',f'Ensuite, j’ai joué ici : {z[1]}',f'ثم لعبت في: {z[2]}'],[f'My national team: {L[0]}. My name starts with {b0[0][0]}',f'Ma sélection : {L[1]}. Mon nom commence par {b0[1][0]}',f'منتخبي: {L[2]}. يبدأ اسمي بحرف {b0[2][0]}']])
for p in ok:
    if p['fame']>=40: names.setdefault('w'+p['id'],p['n'])
# 7 winners by year
COMP={'Q18756':('ucl',lambda y:(f'Who won the {y} Champions League?',f'Qui a gagné la Ligue des champions {y} ?',f'من فاز بدوري أبطال أوروبا {y}؟') if y>=1993 else (f'Who won the {y} European Cup?',f'Qui a gagné la Coupe d’Europe {y} ?',f'من فاز بكأس أوروبا للأندية {y}؟'),1967),
'Q9448':('epl',lambda y:(f'Who won the Premier League in {y-1}–{y%100:02d}?',f'Qui a gagné la Premier League en {y-1}-{y} ?',f'من فاز بالدوري الإنجليزي الممتاز {y-1}–{y}؟'),1993),
'Q324867':('liga',lambda y:(f'Who won La Liga in {y-1}–{y%100:02d}?',f'Qui a gagné la Liga en {y-1}-{y} ?',f'من فاز بالدوري الإسباني {y-1}–{y}؟'),1990),
'Q15804':('cal',lambda y:(f'Who won Serie A in {y-1}–{y%100:02d}?',f'Qui a gagné la Serie A en {y-1}-{y} ?',f'من فاز بالدوري الإيطالي {y-1}–{y}؟'),1985),
'Q13394':('',lambda y:(f'Who won the French league in {y-1}–{y%100:02d}?',f'Qui a gagné le championnat de France en {y-1}-{y} ?',f'من فاز بالدوري الفرنسي {y-1}–{y}؟'),1995),
'Q82595':('',lambda y:(f'Who won the Bundesliga in {y-1}–{y%100:02d}?',f'Qui a gagné la Bundesliga en {y-1}-{y} ?',f'من فاز بالدوري الألماني {y-1}–{y}؟'),1990),
'Q19317':('wc',lambda y:(f'Who won the {y} World Cup?',f'Qui a gagné la Coupe du monde {y} ?',f'من فاز بكأس العالم {y}؟'),1930),
'Q260858':('',lambda y:(f'Who won Euro {y}?',f'Qui a gagné l’Euro {y} ?',f'من فاز ببطولة أوروبا {y}؟'),1960),
'Q83145':('afr',lambda y:(f'Who won the {y} Africa Cup of Nations?',f'Qui a gagné la Coupe d’Afrique {y} ?',f'من فاز بكأس أمم أفريقيا {y}؟'),1970),
'Q178750':('',lambda y:(f'Who won the {y} Copa América?',f'Qui a gagné la Copa América {y} ?',f'من فاز بكوبا أمريكا {y}؟'),1987)}
EXTRA={'Steaua Bucharest':['Steaua Bucharest','Steaua Bucarest','ستيوا بوخارست'],'Red Star Belgrade':['Red Star Belgrade','Étoile rouge de Belgrade','النجم الأحمر']}
def nm(l):
    l=l or ''
    if re.search(r"women|Féminine|W\.F\.C|Frauen",l,re.I): return None
    m=re.match(r"^(.+?) (?:men's )?national (?:association )?football team$",l)
    if m: return tuple(land[m.group(1)]['n']) if m.group(1) in land else ('?',l)
    l={'FC Bayern München':'FC Bayern Munich','Manchester United':'Manchester United F.C.'}.get(l,l)
    if l in club: return tuple(club[l]['n'])
    if re.search('Steaua|FCSB',l): return tuple(EXTRA['Steaua Bucharest'])
    if 'Red Star' in l: return tuple(EXTRA['Red Star Belgrade'])
    return ('?',l)
win=collections.defaultdict(lambda:collections.defaultdict(set)); src={}
for x in J('sp_win'):
    if x['s'] not in COMP or re.search(r"women|youth|U-?\d\d|U20|qualif",x['el'],re.I): continue
    m=re.match(r'.*?(\d{4})[–-](\d{2,4})',x['el']) if x['s'] in('Q18756','Q9448','Q324867','Q15804','Q13394','Q82595') else re.match(r'.*?(\d{4})',x['el'])
    if not m: continue
    y=int(m.group(1))+(1 if m.lastindex==2 else 0); v=nm(x.get('en'))
    if v==tuple(land['Germany']['n']) and y<=1990: v=tuple(land['West Germany']['n'])
    if v: win[x['s']][y].add(v); src[x['s'],y]=x['e']
skip=[]
for s,(f,q,lo) in COMP.items():
    good={y:next(iter(v)) for y,v in win[s].items() if len(v)==1 and '?' not in next(iter(v))}
    for y,v in sorted(win[s].items()):
        if y>=lo and y not in good: skip.append((q(y)[0],[z[0] if z[0]!='?' else z for z in v]))
    for y,w in sorted(good.items()):
        if y<lo or y>2025 or (s=='Q15804' and y in(2005,2006)): continue
        W={'Germany','West Germany'}; c=sorted({v for v in good.values() if v!=w and not (v[0] in W and w[0] in W) and v!=tuple(land['West Germany']['n'])},key=lambda v:min(abs(y-b) for b,z in good.items() if z==v)+R.random()*6)[:3]
        if len(c)<3: continue
        n='ucl' if s=='Q18756' else f; add('win','mc',min(4,(1 if y>=2015 else 2 if y>=2004 else 3 if y>=1990 else 4)+(1 if s in('Q83145','Q178750','Q13394','Q82595') else 0)-(1 if s=='Q19317' and y>=1990 else 0) or 1),list(q(y)),[list(z) for z in [w]+c],[n] if n else [],WD+src[s,y])
# 8 hosts
host=collections.defaultdict(set)
for x in J('sp_host'):
    m=re.match(r'.*?(\d{4})',x['el'])
    if m and not re.search('women',x['el'],re.I): host[x['s'],int(m.group(1))].add((x.get('en'),x['e']))
H={'Q19317':lambda y:(f'Where was the {y} World Cup played?',f'Où s’est jouée la Coupe du monde {y} ?',f'أين أقيمت كأس العالم {y}؟'),'Q260858':lambda y:(f'Where was Euro {y} played?',f'Où s’est joué l’Euro {y} ?',f'أين أقيمت بطولة أوروبا {y}؟'),'Q83145':lambda y:(f'Where was the {y} Africa Cup of Nations played?',f'Où s’est jouée la Coupe d’Afrique {y} ?',f'أين أقيمت كأس أمم أفريقيا {y}؟')}
FIXH={'Q260858':{1968:'Italy',1972:'Belgium',1976:'Yugoslavia'}}
for (s,y),v in sorted(host.items()):
    if len(v)!=1 or y>2025 or y<1954: continue
    c,e=next(iter(v)); al={'Kingdom of the Netherlands':'Netherlands'}; c=al.get(c,c)
    if c not in land: skip.append(('host',y,c)); continue
    pool=sorted({al.get(next(iter(z))[0],next(iter(z))[0]) for (s2,y2),z in host.items() if s2==s and len(z)==1}-{c}); pool=[x for x in pool if x in land and x not in old]; R.shuffle(pool)
    if s=='Q19317' and y==1974 or len(pool)<3: continue
    add('host','mc',2 if y>=1998 else 3,list(H[s](y)),[land[x]['n'] for x in [c]+pool[:3]],['wc'] if s=='Q19317' else ['afr'] if s=='Q83145' else [],WD+e)
# 9 stadiums, clubs with one current ground that no other club in the list shares
vv=collections.defaultdict(list); share=collections.Counter()
for x in V: vv[x['cen']].append(x)
one={}
for c,l in vv.items():
    pr=[x for x in l if x['rk'].endswith('PreferredRank')] or l
    if c in club and len({x['v'] for x in pr})==1 and pr[0].get('ar'): one[c]=pr[0]; share[pr[0]['v']]+=1
BADV={'Everton F.C.','Leicester City F.C.','Beşiktaş J.K.','AFC Ajax','Juventus FC','Paris Saint-Germain FC','SSC Napoli'}
for c,x in sorted(one.items()):
    if share[x['v']]>1 or x['v'] in {'Q0'}: continue
    lab=x.get('en') or ''; 
    if not lab or any(w in lab for w in club[c]['n'][0].split() if len(w)>4) or c in {'Atalanta BC','Clube de Regatas do Flamengo','Genoa CFC'}: continue
    w=[k for k in club if k!=c and club[k]['g']==club[c]['g']]; R.shuffle(w)
    lab=lab.replace('Bernabéu','Santiago Bernabéu').replace('Estadio Municipal de Abanca Riazor','Riazor').replace('Abanca Balaídos Stadium','Balaídos'); fr=lab.replace(' Stadium','')
    add('home','mc',2 if club[c]['g'] in('epl','liga','cal') else 3,[f'Which club plays at {lab}?',f'Quel club joue dans ce stade : {fr} ?',f"أي نادٍ يلعب على {x['ar']}؟"],[club[k]['n'] for k in [c]+w[:3]],[club[c]['g']] if club[c]['g'] in LG else [],WD+x['p'])
# 10 Ballon d'Or
b=collections.defaultdict(set)
for x in J('sp_ballon'):
    if x.get('y'): b[int(x['y'])].add(x['w'])
bal={y:next(iter(v)) for y,v in b.items() if len(v)==1 and next(iter(v)) in P and P[next(iter(v))]['ok']}
for y,i in sorted(bal.items()):
    w=sorted({v for v in bal.values() if v!=i},key=lambda v:min(abs(y-z) for z,u in bal.items() if u==v)+R.random()*3)[:3]
    add('ballon','mc',2 if y>=2005 else 3 if y>=1990 else 4,[f'Who won the Ballon d’Or in {y}?',f'Qui a gagné le Ballon d’Or en {y} ?',f'من فاز بالكرة الذهبية عام {y}؟'],[P[k]['n'] for k in [i]+w],['ucl'] if 0 else [],WD+i)
# 11 beaten finalists
LOSE={1989:'S',1995:'Milan',1996:'Ajax',1997:'Juventus',1998:'Juventus',1999:'Bayern Munich',2000:'Valencia',2001:'Valencia',2002:'Bayer Leverkusen',2003:'Juventus',2004:'Monaco',2005:'Milan',2006:'Arsenal',2007:'Liverpool',2008:'Chelsea',2009:'Manchester United',2010:'Bayern Munich',2011:'Manchester United',2012:'Bayern Munich',2013:'Borussia Dortmund',2014:'Atlético Madrid',2015:'Juventus',2016:'Atlético Madrid',2017:'Juventus',2018:'Liverpool',2019:'Tottenham',2020:'Paris Saint-Germain',2021:'Manchester City',2022:'Liverpool',2023:'Inter',2024:'Borussia Dortmund'}
ln=lambda k:EXTRA['Steaua Bucharest'] if k=='S' else bykey[k]['n']
for y,k in LOSE.items():
    champ=next(iter(win['Q18756'][y])) if len(win['Q18756'][y])==1 else None
    w=sorted({v for v in LOSE.values() if v!=k and tuple(ln(v))!=champ},key=lambda v:min(abs(y-z) for z,u in LOSE.items() if u==v)+R.random()*5)[:3]
    q=[f'Who lost the {y} Champions League final?',f'Qui a perdu la finale de la Ligue des champions {y} ?',f'من خسر نهائي دوري أبطال أوروبا {y}؟'] if y>=1993 else [f'Who lost the {y} European Cup final?',f'Qui a perdu la finale de la Coupe d’Europe {y} ?',f'من خسر نهائي كأس أوروبا للأندية {y}؟']
    add('lost','mc',2 if y>=2010 else 3,q,[ln(x) for x in [k]+w],['ucl','run'],f"https://en.wikipedia.org/wiki/{y}_{'UEFA_Champions_League' if y>=1993 else 'European_Cup'}_final")
# 12 great runs, written by hand
def opt(s):
    if s[:2]=='c:': return bykey[s[2:]]['n']
    if s[:2]=='n:': return land[s[2:]]['n']
    a,b=s.split('/'); return [a,a,b]
for l in RUNS.split('\n'):
    d,e,fr,ar,o,f=l.split('|'); add('run','mc',int(d),[e,fr,ar],[opt(x) for x in o.split(',')],['run']+f.split(),'to find')
# reviewed by hand: never really played there, wrong in the source, two right answers, or too recent to confirm
BLOCK={('Frank Rijkaard','Sporting CP'),('Giorgio Chiellini','Roma'),('Leonardo Bonucci','Genoa'),('Akram Afif','Villarreal'),('Goran Pandev','Parma'),('Bixente Lizarazu','Paris Saint-Germain')}
def bad(q):
    who=(q['o'][0][0] if q['o'] else names[q['ans']][0]); txt=q['q'][0]+' '+' '.join(c[0] for c in q.get('path',[]))+' '+' '.join(h[0] for h in q.get('h',[]))
    return any(who==a and b in txt for a,b in BLOCK) or 'Cairo International' in txt or q['k']=='ballon' and '2026' in txt
Q=[q for q in Q if not bad(q)]
# checks
ids=[q['id'] for q in Q]; assert len(ids)==len(set(ids)),[i for i,c in collections.Counter(ids).items() if c>1]
txt='/* Generated by content/build/questions.py from Wikidata (CC0). Drafts. s = source, k = template, f = fields. */\nconst PLAYERS='+json.dumps(names,ensure_ascii=False,separators=(',',':'))+';\nconst BANK2=[\n'+',\n'.join(json.dumps(q,ensure_ascii=False,separators=(',',':')) for q in Q)+'\n];\n'
open(OUT,'w',encoding='utf8').write(txt)
print(len(Q),dict(collections.Counter(q['k'] for q in Q)),'levels',sorted(collections.Counter(q['d'] for q in Q).items()),'fields',dict(collections.Counter(f for q in Q for f in q['f'])),'KB',len(txt.encode())//1024)
print('skipped',len(skip),skip[:60])
if '-v' in sys.argv:
    for k in sorted({q['k'] for q in Q}):
        for q in R.sample([q for q in Q if q['k']==k],min(9,sum(q['k']==k for q in Q))): print(k,q['d'],q['q'][0],'|',' / '.join(o[0] for o in q['o'] or []),'|',' > '.join(c[0] for c in q.get('path',[])) or ' ; '.join(h[0] for h in q.get('h',[])))
