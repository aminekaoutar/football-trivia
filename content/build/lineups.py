"""Builds clubs2.js, face sprites and photo credits. Run: python3 lineups.py <data folder> <faces folder>"""
import json,re,sys,os,unicodedata
from PIL import Image
D,F=sys.argv[1:3]; O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../docs/design/prototype'); J=lambda n:json.load(open(f'{D}/{n}.json',encoding='utf8'))
P,pq,T,LIC=J('players'),J('pq'),{t['id']+'@'+t['page']:t for t in J('teams')},J('lic')
w22=next(t for t in J('teams22') if t['xi'][0]['title']=='Ahmed Reda Tagnaouti'); w22['id']='wydad22'; T['w22']=w22
for t in T.values():
    for r in t['xi']:
        if r['title'].startswith('??'): r['title']=r['text']=re.search(r'\[\[([^\]|]+)',r['title']).group(1)
byid={t['id']:t for t in T.values() if len(t['id'])>1}
U=['UEFA Champions League','Ligue des champions','دوري الأبطال']; K=['Club World Cup','Coupe du monde des clubs','كأس العالم للأندية']; E=['Europa League','Ligue Europa','الدوري الأوروبي']; C=['UEFA Cup','Coupe UEFA','كأس الاتحاد الأوروبي']; A=['CAF Champions League','Ligue des champions de la CAF','دوري أبطال أفريقيا']; U[0]='Champions League'
# id, names, year, competition, won?, shirt, trim, level (1 easy, 3 hard)
S=[l+(None,) if 0 else l for l in [
('barca15',['Barcelona','Barcelone','برشلونة'],2015,U,1,'#23408e','#d4202c',1),('real18',['Real Madrid','Real Madrid','ريال مدريد'],2018,U,1,'#fff','#20184f',1),
('liv19',['Liverpool','Liverpool','ليفربول'],2019,U,1,'#d4202c','#fff',1),('city23',['Manchester City','Manchester City','مانشستر سيتي'],2023,U,1,'#7cc4ea','#20184f',1),
('bayern20',['Bayern Munich','Bayern Munich','بايرن ميونخ'],2020,U,1,'#d4202c','#fff',1),('psg20',['Paris Saint-Germain','Paris Saint-Germain','باريس سان جيرمان'],2020,U,0,'#20184f','#d4202c',1),
('juve15',['Juventus','Juventus','يوفنتوس'],2015,U,0,'#fff','#20184f',1),('united08',['Manchester United','Manchester United','مانشستر يونايتد'],2008,U,1,'#d4202c','#fff',1),
('tott19',['Tottenham','Tottenham','توتنهام'],2019,U,0,'#fff','#20184f',1),('atleti14',['Atlético Madrid','Atlético Madrid','أتلتيكو مدريد'],2014,U,0,'#d4202c','#fff',1),
('milan05',['Milan','Milan','ميلان'],2005,U,0,'#d4202c','#20184f',2),('barca06',['Barcelona','Barcelone','برشلونة'],2006,U,1,'#23408e','#d4202c',2),
('monaco04',['Monaco','Monaco','موناكو'],2004,U,0,'#d4202c','#fff',3),('lev02',['Bayer Leverkusen','Bayer Leverkusen','باير ليفركوزن'],2002,U,0,'#d4202c','#20184f',3),
('arsenal06',['Arsenal','Arsenal','أرسنال'],2006,U,0,'#d4202c','#fff',2),('valencia01',['Valencia','Valence','فالنسيا'],2001,U,0,'#fff','#ff5a1f',3),
('dort13',['Borussia Dortmund','Borussia Dortmund','بوروسيا دورتموند'],2013,U,0,'#ffc629','#20184f',2),('inter23',['Inter','Inter','إنتر'],2023,U,0,'#1f4fa3','#20184f',2),
('chelsea08',['Chelsea','Chelsea','تشيلسي'],2008,U,0,'#1f4fa3','#fff',2),('juve03',['Juventus','Juventus','يوفنتوس'],2003,U,0,'#fff','#20184f',2),
('raja13',['Raja','Raja','الرجاء'],2013,K,0,'#1c8a4e','#fff',2),('mazembe10',['TP Mazembe','TP Mazembe','مازيمبي'],2010,K,0,'#fff','#20184f',3),
('ahly20',['Al Ahly','Al Ahly','الأهلي المصري'],2020,A,1,'#d4202c','#fff',2),('zamalek20',['Zamalek','Zamalek','الزمالك'],2020,A,0,'#fff','#d4202c',2),('wydad22',['Wydad','Wydad','الوداد'],2022,A,1,'#d4202c','#fff',2),
('alaves01',['Alavés','Alavés','ألافيس'],2001,C,0,'#1f4fa3','#fff',3),('fulham10',['Fulham','Fulham','فولهام'],2010,E,0,'#fff','#20184f',3),('boro06',['Middlesbrough','Middlesbrough','ميدلزبره'],2006,C,0,'#d4202c','#fff',3)]]
LAST={'John Arne Riise','Jimmy Floyd Hasselbaink','José Luis Martí','José Antonio Reyes'}
FIX={'Ahmed "Zizo" Sayed':('Ahmed Sayed *Zizo*','أحمد سيد *زيزو*'),'Mohamed "Afsha" Magdy':('Mohamed Magdy *Afsha*','محمد مجدي *أفشة*'),'Son Heung-min':('*Son* Heung-min','*سون* هيونغ مين'),'Rui Costa':('*Rui Costa*','*روي كوستا*'),'Roberto Carlos':('*Roberto Carlos*','*روبرتو كارلوس*'),'Mahmoud Shikabala':('Mahmoud *Shikabala*','محمود *شيكابالا*'),'Juan Ginés Sánchez':('Juan *Sánchez*','خوان *سانشيز*'),
'Ismail Benlamalem':('Ismail *Benlamalem*','إسماعيل *بلمعلم*'),'Adil Kerrouchy':('Adil *Kerrouchy*','عادل *كروشي*'),'Ahmed Reda Tagnaouti':('Ahmed Reda *Tagnaouti*','أحمد رضا *التكناوتي*'),'Ayoub El Amloud':('Ayoub *El Amloud*','أيوب *العملود*'),'Achraf Dari':('Achraf *Dari*','أشرف *داري*'),'Amine Farhane':('Amine *Farhane*','أمين *فرحان*'),'Yahia Attiyat Allah':('Yahia *Attiyat Allah*','يحيى *عطية الله*'),'Jalal Daoudi':('Jalal *Daoudi*','جلال *الداودي*'),'Yahya Jabrane':('Yahya *Jabrane*','يحيى *جبران*'),'Reda Jaadi':('Reda *Jaadi*','رضا *الجعدي*'),'Ayman El Hassouni':('Ayman *El Hassouni*','أيمن *الحسوني*'),'Guy Mbenza':('Guy *Mbenza*','غي *مبينزا*'),'Zouhair El Moutaraji':('Zouhair *El Moutaraji*','زهير *المترجي*'),
'Isco':('*Isco*','*إيسكو*'),'Keylor Navas':('Keylor *Navas*','كيلور *نافاس*'),'Marc-André ter Stegen':('Marc-André *ter Stegen*','مارك أندريه *تير شتيغن*'),'Cody Gakpo':('Cody *Gakpo*','كودي *خاكبو*'),
'Akis Zikos':('Akis *Zikos*','أكيس *زيكوس*'),'Zoltán Sebescen':('Zoltán *Sebescen*','زولتان *زيبيشن*'),'Eric Nkulukuta':('Eric *Nkulukuta*','إيريك *نكولوكوتا*'),'Mbenza Bedi':('Mbenza *Bedi*','مبينزا *بيدي*'),'Mihayo Kazembe':('Mihayo *Kazembe*','ميهايو *كازيمبي*'),'Narcisse Ekanga':('Narcisse *Ekanga*','نارسيس *إيكانغا*'),'Ngandu Kasongo':('Ngandu *Kasongo*','نغاندو *كاسونغو*'),'Antonio Karmona':('Antonio *Karmona*','أنطونيو *كارمونا*'),'Óscar Téllez':('Óscar *Téllez*','أوسكار *تييز*'),'Mostafa Mohamed':('Mostafa *Mohamed*','مصطفى *محمد*'),'Trent Alexander-Arnold':('Trent *Alexander-Arnold*','ترينت *ألكسندر أرنولد*')}
clean=lambda s:re.sub(r'\s*[(（].*?[)）]','',s).strip(); star=lambda s,last:(lambda w:'*'+s+'*' if len(w)==1 else ' '.join(w[:-1] if last else w[:1])+' *'+' '.join(w[-1:] if last else w[1:])+'*')(s.split(' '))
ROW={'GK':0,'RB':1,'LB':1,'CB':1,'SW':1,'DF':1,'RWB':2,'LWB':2,'DM':2,'CM':3,'RM':3,'LM':3,'MF':3,'AM':4,'SS':4,'RW':4,'LW':4,'RF':5,'LF':5,'CF':5,'FW':5}
def place(xi):
    rows={}
    for i,r in enumerate(xi):
        k=ROW[r['pos']]; rows.setdefault(k,[]).append(i)
    def merge(a,b):
        if a in rows and b in rows: rows[b]=rows[b]+rows.pop(a)
    if 2 in rows and any(xi[i]['pos'] in('RWB','LWB') for i in rows[2]) : merge(2,3)
    if len(rows)>5: merge(2,3)
    if len(rows)>5: merge(5,4)
    if len(rows)==5 and len(rows.get(3,[]))==1: merge(2,3)
    out={}; ks=sorted(rows,reverse=True)
    for n,k in enumerate(ks):
        side=lambda i:-1 if xi[i]['pos'][0]=='L' else 1 if xi[i]['pos'][0]=='R' else 0
        r=sorted(reversed(rows[k]),key=side); w=len(r); y=9+n*(80/(len(ks)-1))
        for j,i in enumerate(r): out[i]=(50 if w==1 else 30+40*j if w==2 else 18+32*j if w==3 else 12+25.3*j if w==4 else 9+20.5*j,round(y,1))
    return out
used={}; out=[]; miss=[]; os.makedirs(O+'/img/teams',exist_ok=True); [os.remove(O+'/img/teams/'+f) for f in os.listdir(O+'/img/teams')]
def sprite(name,ids):
    have=[i if i and os.path.exists(f'{F}/{i}.jpg') else None for i in ids]
    im=Image.new('RGB',(120*11,120),(191,230,238))
    for n,i in enumerate(have):
        if i: im.paste(Image.open(f'{F}/{i}.jpg').resize((120,120)),(n*120,0)); used[i]=1
    if any(have): im.save(f'{O}/img/teams/{name}.jpg',quality=74,optimize=True)
    return [1 if i else 0 for i in have]
for id,n,y,comp,won,c,s,lv in S:
    t=byid[id]; xi=t['xi']; assert len(xi)==11,id; pos=place(xi); ids=[pq.get(r['title']) for r in xi]; men=[]
    for i,r in enumerate(xi):
        p=P.get(ids[i]); tx=clean(r['text'])
        if tx in FIX: a,b=FIX[tx]
        else:
            ar=clean(p['l'][2]) if p else ''; 
            if not ar: miss.append((id,tx)); ar=tx
            ar1=re.sub(r'^(عبد) (\S+) ',lambda m:m.group(1)+'\u00a0'+m.group(2)+' ',re.sub(r'^(\S+) الدين ',lambda m:m.group(1)+'\u00a0الدين ',ar)); a,b=star(tx,tx in LAST),star(ar1,tx in LAST).replace('\u00a0',' ')
            if ' ' not in tx: a='*'+tx+'*'; b='*'+ar.split(' ')[0]+'*'+ar[len(ar.split(' ')[0]):]
        men.append({'n':a,'a':b,'x':round(pos[i][0],1),'y':pos[i][1]})
    f=sprite(id,ids)
    for m,h in zip(men,f): m['p']=h
    ti=[f'{n[0]}, {y} {comp[0]} '+('winners' if won else 'finalists'),f'{n[1]}, '+('vainqueur' if won else 'finaliste')+f' de la {comp[1]} {y}',f'{n[2]}، '+('بطل' if won else 'وصيف')+f' {comp[2]} {y}']
    out.append({'id':id,'title':ti,'lv':lv,'c':c,'s':s,'men':men,'faces':sum(f),'src':'https://en.wikipedia.org/wiki/'+t['page'].replace(' ','_')})
# faces for the eleven finals already in clubs.js
nz=lambda s:re.sub('[^a-z]','',unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()); old={}
cj=open(O+'/clubs.js',encoding='utf8').read()
for m in re.finditer(r"team\('(\w+)'.*?xi\('[^']+','[^']+',`(.*?)`\)",cj,re.S):
    names=[q.split('|')[0].strip() for q in re.split(r'[,\n]',m.group(2).strip())]; full=[nz(x) for x in names]
    best=max(T.values(),key=lambda t:sum(any(nz(r['text'])==f for f in full) for r in t['xi']))
    if sum(any(nz(r['text'])==f for f in full) for r in best['xi'])<6: print(m.group(1),'no page, stays as shirts'); continue
    mp={nz(r['text']):pq.get(r['title']) for r in best['xi']}; mp['johnobimikel']=mp.get('mikel') or pq.get('John Obi Mikel')
    ids=[mp.get(f) or next((v for k,v in mp.items() if v and (f in k or k in f)),None) for f in full]; f=sprite(m.group(1),ids); old[m.group(1)]=f; print(m.group(1),best['page'],sum(f),[n for n,i in zip(names,ids) if not i])
open(O+'/clubs2.js','w',encoding='utf8').write('/* Generated by content/build/lineups.py. Line-ups: Wikipedia match pages (src). Names: Wikidata. Drafts. p = has a face in img/teams/<id>.jpg */\nCLUBS.push(...'+json.dumps(out,ensure_ascii=False,separators=(',',':'))+');\nconst FACES='+json.dumps(old)+';\n')
json.dump(sorted(used),open(f'{D}/usedfaces.json','w')); print(len(out),'teams; faces',{t['id']:t['faces'] for t in out}); print('no arabic',miss)
if '-v' in sys.argv:
    for t in out: print(t['title'][0],'|',' '.join(m['n'].replace('*','_',1).split('_')[-1].strip('*')+'='+(re.search(r'\*(.+?)\*',m['a']) or [0,'??'])[1] for m in t['men']))
