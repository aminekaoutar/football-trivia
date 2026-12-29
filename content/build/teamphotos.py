# Real team photos taken before a match: crops them, writes clubs3.js and the credits. Usage: teamphotos.py <folder with <id>.jpg and meta.json>
# Who stands where comes from printed shirt numbers plus the official line-up, or from the photo's own caption. Never from faces.
import json,sys,re,html,os
from PIL import Image
D=sys.argv[1]; O='docs/design/prototype'; M=json.load(open(D+'/meta.json')); W='https://en.wikipedia.org/wiki/'
# id: level, titles, source, crop box, players "shirt number (- = none)|name|Arabic|x|y" in pixels of the downloaded photo
T={
'fra18':(1,['France before the 2018 World Cup final','La France avant la finale du Mondial 2018','فرنسا قبل نهائي كأس العالم 2018'],'2018_FIFA_World_Cup_final',(30,0,1250,740),'''6|Paul *Pogba|بول *بوغبا|188|228
5|Samuel *Umtiti|صامويل *أومتيتي|352|235
21|Lucas *Hernandez|لوكاس *هيرنانديز|518|207
4|Raphaël *Varane|رافاييل *فاران|686|197
9|Olivier *Giroud|أوليفييه *جيرو|881|212
1|Hugo *Lloris|هوغو *لوريس|1037|200
7|Antoine *Griezmann|أنطوان *غريزمان|300|418
14|Blaise *Matuidi|بليز *ماتويدي|508|430
2|Benjamin *Pavard|بنجامان *بافار|715|410
13|N'Golo *Kanté|نغولو *كانتي|893|405
10|Kylian *Mbappé|كيليان *مبابي|1110|360'''),
'por18':(1,['Portugal against Uruguay, 2018 World Cup','Le Portugal contre l’Uruguay, Mondial 2018','البرتغال أمام أوروغواي، كأس العالم 2018'],'2018_FIFA_World_Cup_knockout_stage',(85,30,1225,760),'''3|*Pepe|*بيبي|193|272
14|William *Carvalho|ويليام *كارفاليو|347|258
6|José *Fonte|جوزيه *فونتي|541|258
1|Rui *Patrício|روي *باتريسيو|717|243
7|Cristiano *Ronaldo|كريستيانو *رونالدو|890|258
17|Gonçalo *Guedes|غونزالو *غيديس|1040|303
10|João *Mário|جواو *ماريو|230|444
5|Raphaël *Guerreiro|رافاييل *غيريرو|412|447
11|Bernardo *Silva|برناردو *سيلفا|605|434
23|Adrien *Silva|أدريان *سيلفا|832|467
15|Ricardo *Pereira|ريكاردو *بيريرا|1050|463'''),
'eng18':(1,['England before the 2018 World Cup semi-final','L’Angleterre avant la demi-finale du Mondial 2018','إنجلترا قبل نصف نهائي كأس العالم 2018'],'2018_FIFA_World_Cup_knockout_stage',(40,60,1250,740),'''2|Kyle *Walker|كايل *ووكر|158|258
5|John *Stones|جون *ستونز|293|238
1|Jordan *Pickford|جوردان *بيكفورد|437|228
6|Harry *Maguire|هاري *ماغواير|607|218
18|Ashley *Young|أشلي *يونغ|768|263
20|Dele *Alli|ديلي *ألي|900|235
10|Raheem *Sterling|رحيم *سترلينغ|283|530
8|Jordan *Henderson|جوردان *هندرسون|490|522
9|Harry *Kane|هاري *كين|728|505
12|Kieran *Trippier|كيران *تريبيير|950|515
7|Jesse *Lingard|جيسي *لينغارد|1120|512'''),
'arg26':(1,['Argentina against Egypt, 2026 World Cup','L’Argentine contre l’Égypte, Mondial 2026','الأرجنتين أمام مصر، كأس العالم 2026'],'2026_FIFA_World_Cup_knockout_stage',(0,60,1280,800),'''5|Leandro *Paredes|لياندرو *باريديس|245|293
6|Lisandro *Martínez|ليساندرو *مارتينيز|405|288
13|Cristian *Romero|كريستيان *روميرو|568|253
23|Emiliano *Martínez|إيميليانو *مارتينيز|778|257
26|Nahuel *Molina|ناهويل *مولينا|1015|310
10|Lionel *Messi|ليونيل *ميسي|145|440
7|Rodrigo *De Paul|رودريغو *دي بول|312|462
9|Julián *Alvarez|خوليان *ألفاريز|490|455
20|Alexis *Mac Allister|أليكسيس *ماك أليستر|688|487
3|Nicolás *Tagliafico|نيكولاس *تاليافيكو|867|462
24|Enzo *Fernández|إنزو *فرنانديز|1085|450'''),
'ger18':(1,['Germany against South Korea, 2018 World Cup','L’Allemagne contre la Corée du Sud, Mondial 2018','ألمانيا أمام كوريا الجنوبية، كأس العالم 2018'],'2018_FIFA_World_Cup_Group_F',(70,190,1030,800),'''1|Manuel *Neuer|مانويل *نوير|347|388
8|Toni *Kroos|توني *كروس|435|392
5|Mats *Hummels|ماتس *هوملز|556|382
6|Sami *Khedira|سامي *خضيرة|679|373
3|Jonas *Hector|يوناس *هيكتور|803|378
15|Niklas *Süle|نيكلاس *زوله|901|372
18|Joshua *Kimmich|يوشوا *كيميش|167|512
14|Leon *Goretzka|ليون *غوريتسكا|294|485
11|Marco *Reus|ماركو *رويس|474|502
9|Timo *Werner|تيمو *فيرنر|648|505
10|Mesut *Özil|مسعود *أوزيل|793|485'''),
'che12w':(1,['Chelsea before the 2012 Club World Cup final','Chelsea avant la finale du Mondial des clubs 2012','تشيلسي قبل نهائي كأس العالم للأندية 2012'],'2012_FIFA_Club_World_Cup_final',(80,50,1190,830),'''-|David *Luiz|دافيد *لويز|215|330
-|Branislav *Ivanović|برانيسلاف *إيفانوفيتش|380|330
-|Petr *Čech|بيتر *تشيك|530|300
-|Gary *Cahill|غاري *كاهيل|715|290
-|Frank *Lampard|فرانك *لامبارد|880|300
-|Fernando *Torres|فرناندو *توريس|1060|330
-|Juan *Mata|خوان *ماتا|320|535
-|Victor *Moses|فيكتور *موزيس|470|575
-|Ashley *Cole|أشلي *كول|655|570
-|*Ramires|*راميريس|840|520
-|Eden *Hazard|إيدين *هازارد|1030|500'''),
'cro18':(2,['Croatia before the 2018 World Cup final','La Croatie avant la finale du Mondial 2018','كرواتيا قبل نهائي كأس العالم 2018'],'2018_FIFA_World_Cup_final',(110,105,1150,760),'''6|Dejan *Lovren|ديان *لوفرين|262|262
3|Ivan *Strinić|إيفان *سترينيتش|430|262
17|Mario *Mandžukić|ماريو *ماندجوكيتش|600|255
18|Ante *Rebić|أنتي *ريبيتش|775|262
23|Danijel *Subašić|دانييل *سوباشيتش|935|250
4|Ivan *Perišić|إيفان *بيريشيتش|1050|262
11|Marcelo *Brozović|مارسيلو *بروزوفيتش|235|395
21|Domagoj *Vida|دوماغوي *فيدا|385|385
7|Ivan *Rakitić|إيفان *راكيتيتش|560|390
2|Šime *Vrsaljko|شيمي *فرساليكو|740|405
10|Luka *Modrić|لوكا *مودريتش|925|415'''),
'egy26':(2,['Egypt against Argentina, 2026 World Cup','L’Égypte contre l’Argentine, Mondial 2026','مصر أمام الأرجنتين، كأس العالم 2026'],'2026_FIFA_World_Cup_knockout_stage',(90,145,1220,890),'''23|Mostafa *Shobeir|مصطفى *شوبير|380|340
2|Yasser *Ibrahim|ياسر *إبراهيم|515|345
17|Mohanad *Lasheen|مهند *لاشين|685|335
5|Ramy *Rabia|رامي *ربيعة|800|360
3|Mohamed *Hany|محمد *هاني|943|380
10|Mohamed *Salah|محمد *صلاح|1120|400
11|Mostafa *Ziko|مصطفى *زيكو|210|513
12|Haissem *Hassan|هيثم *حسن|435|523
19|Marwan *Attia|مروان *عطية|633|541
15|Karim *Hafez|كريم *حافظ|846|531
8|Emam *Ashour|إمام *عاشور|1030|519'''),
'ger26':(2,['Germany against Ecuador, 2026 World Cup','L’Allemagne contre l’Équateur, Mondial 2026','ألمانيا أمام الإكوادور، كأس العالم 2026'],'2026_FIFA_World_Cup_Group_E',(50,60,1230,800),'''1|Manuel *Neuer|مانويل *نوير|298|217
7|Kai *Havertz|كاي *هافيرتز|443|217
4|Jonathan *Tah|يوناتان *تاه|564|222
23|Felix *Nmecha|فيليكس *نميتشا|728|262
2|Antonio *Rüdiger|أنطونيو *روديغر|878|287
5|Aleksandar *Pavlović|ألكسندر *بافلوفيتش|1037|287
10|Jamal *Musiala|جمال *موسيالا|188|382
22|David *Raum|دافيد *راوم|351|394
6|Joshua *Kimmich|يوشوا *كيميش|544|422
17|Florian *Wirtz|فلوريان *فيرتز|736|430
19|Leroy *Sané|ليروي *ساني|939|435'''),
'ita82':(3,['Italy against Argentina, 1982 World Cup','L’Italie contre l’Argentine, Mondial 1982','إيطاليا أمام الأرجنتين، كأس العالم 1982'],None,(40,20,825,520),'''-|Dino *Zoff|دينو *زوف|115|205
-|Giancarlo *Antognoni|جانكارلو *أنتونيوني|240|205
-|Gaetano *Scirea|غايتانو *شيريا|357|205
-|Francesco *Graziani|فرانشيسكو *غراتسياني|490|200
-|Fulvio *Collovati|فولفيو *كولوفاتي|600|190
-|Claudio *Gentile|كلاوديو *جنتيلي|712|190
-|Paolo *Rossi|باولو *روسي|155|355
-|Bruno *Conti|برونو *كونتي|280|345
-|Antonio *Cabrini|أنطونيو *كابريني|430|335
-|Gabriele *Oriali|غابرييلي *أوريالي|570|345
-|Marco *Tardelli|ماركو *تارديلي|720|345'''),
'bel18':(3,['Belgium’s second team against England, 2018 World Cup','L’équipe bis de la Belgique contre l’Angleterre, Mondial 2018','الفريق الثاني لبلجيكا أمام إنجلترا، كأس العالم 2018'],'2018_FIFA_World_Cup_Group_G',(60,85,1240,800),'''1|Thibaut *Courtois|تيبو *كورتوا|215|293
19|Mousa *Dembélé|موسى *ديمبيلي|368|320
8|Marouane *Fellaini|مروان *فيلايني|512|330
20|Dedryck *Boyata|ديدريك *بوياتا|735|280
22|Nacer *Chadli|ناصر *الشاذلي|830|300
23|Leander *Dendoncker|لياندر *ديندونكر|993|357
16|Thorgan *Hazard|تورغان *هازارد|295|467
17|Youri *Tielemans|يوري *تيليمانس|470|486
21|Michy *Batshuayi|ميتشي *باتشواي|649|467
3|Thomas *Vermaelen|توماس *فيرمايلين|880|486
18|Adnan *Januzaj|عدنان *يانوزاي|1090|443'''),
}
clean=lambda s:' '.join(html.unescape(re.sub('<[^>]*>',' ',s or '')).split())
clubs=[]; cred=[]
for id,(lv,title,src,(l,t,r,b),txt) in T.items():
    k='che12' if id=='che12w' else id; m=M[k]; im=Image.open(f'{D}/{k}.jpg').convert('RGB'); b=min(b,im.height); r=min(r,im.width); w,h=r-l,b-t
    im=im.crop((l,t,r,b)); im=im.resize((1080,round(1080*h/w)),Image.LANCZOS) if w>1080 else im; im.save(f'{O}/img/x-{id}.jpg',quality=80,optimize=True)
    men=[]
    for i,p in enumerate(txt.split('\n')):
        no,n,a,x,y=p.split('|'); x,y=(int(x)-l)/w*100,(int(y)-t)/h*100; assert 3<x<97 and 5<y<95,(id,n,x,y); men.append({'n':n,'a':a,'x':round(x,1),'y':round(y,1),'no':i+1 if no=='-' else int(no)})
    assert len(men)==11==len({x['no'] for x in men}),id
    clubs.append({'id':id,'lv':lv,'title':title,'src':W+src if src else m['u'],'img':f'img/x-{id}.jpg','ratio':round(w/h,3),'men':men})
    e=m['l']; g=lambda x:clean(e.get(x,{}).get('value')); cred.append(['x-'+id,m['t'][5:].rsplit('.',1)[0]+' (cropped)',g('Artist') or 'Unknown',g('LicenseShortName'),m['u'],g('LicenseUrl')])
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
open(O+'/clubs3.js','w',encoding='utf8').write('/* Generated by content/build/teamphotos.py: real team photos before a match. Drafts. no = shirt number (or 1-11 when none can be read). */\nCLUBS.push(\n'+',\n'.join(map(j,clubs))+');\nCREDITS.push(\n'+',\n'.join(map(j,cred))+');\n')
f='docs/CREDITS.md'; s=open(f,encoding='utf8').read().split('\n## Team photos before a match\n')[0].rstrip()
open(f,'w',encoding='utf8').write(s+'\n\n## Team photos before a match\nGenerated by `content/build/teamphotos.py`. All cropped.\n\n'+''.join(f'- `img/{i}.jpg`: {t}, by {a}, {c}, {u}\n' for i,t,a,c,u,_ in cred))
for c in cred: print(c[:4])
