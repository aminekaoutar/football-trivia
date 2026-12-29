/* Every text is [English, French, Arabic]. In each question the first option is the right one. */
const STR={
preview:['Preview: the other players are simulated','Aperçu : les autres joueurs sont simulés','نسخة تجريبية: بقية اللاعبين محاكاة'],
br:['Battle Royale','Battle Royale','معركة البقاء'],duel:['Duel','Duel','مواجهة'],team:['3 v 3','3 c 3','3 ضد 3'],ffa:['Free-for-all','Chacun pour soi','الكل ضد الكل'],chal:['Challenge','Défi','التحدي'],line:['Lineup','Compo','التشكيلة'],prac:['Practice','Solo','تدريب'],
friends:['Play with friends','Jouer entre amis','العب مع أصدقائك'],
br_d:['6 players, 2 lives. Last one standing wins.','6 joueurs, 2 vies. Le dernier en jeu gagne.','6 لاعبين وفرصتان لكل لاعب، والفوز لآخر من يبقى.'],
duel_d:['You against one player. Most points wins.','Toi contre un joueur. Le plus de points gagne.','أنت ضد لاعب واحد، والفوز لصاحب أكبر عدد من النقاط.'],
team_d:['Three against three. Your points add up.','Trois contre trois. Vos points s’additionnent.','ثلاثة ضد ثلاثة، ونقاط الفريق تُجمع معًا.'],
ffa_d:['Four players, everyone for themselves.','Quatre joueurs, chacun pour soi.','أربعة لاعبين، وكل واحد يلعب لنفسه.'],
chal_d:['Choose the question your opponent must answer.','Choisis la question de ton adversaire.','اختر السؤال الذي سيجيب عنه خصمك.'],
line_d:['Take turns naming a famous lineup.','Nommez à tour de rôle une équipe célèbre.','تناوبا على تسمية لاعبي تشكيلة شهيرة.'],
you:['You','Toi','أنت'],yourteam:['Your team','Ton équipe','فريقك'],them:['Opponents','Adversaires','الخصوم'],open:['Open spot','Place libre','مكان شاغر'],
invite:['Invite','Inviter','ادعُ'],invited:['Invited','Invité','تمت الدعوة'],joined:['Joined','Dans la salle','انضم'],offline:['Offline','Hors ligne','غير متصل'],online:['Online','En ligne','متصل'],
yourfriends:['Your friends','Tes amis','أصدقاؤك'],code:['Room code','Code de la salle','رمز الغرفة'],share:['Share link','Partager le lien','شارك الرابط'],sharemsg:['In the real app, your phone’s share menu opens here.','Dans la vraie appli, le menu de partage s’ouvre ici.','في التطبيق الحقيقي تُفتح هنا قائمة المشاركة في هاتفك.'],
f_team:['Find opponents','Trouver des adversaires','ابحث عن خصوم'],f_fill:['Find teammates and opponents','Trouver coéquipiers et adversaires','ابحث عن زملاء وخصوم'],f_one:['Find an opponent','Trouver un adversaire','ابحث عن خصم'],f_many:['Find players','Trouver des joueurs','ابحث عن لاعبين'],start:['Start match','Lancer le match','ابدأ المباراة'],
finding:['Finding players','Recherche de joueurs','جارٍ البحث عن لاعبين'],findteam:['Finding a team to face you','Recherche d’une équipe adverse','جارٍ البحث عن فريق منافس'],cancel:['Cancel','Annuler','إلغاء'],vs:['v','c','ضد'],
left:['left','en jeu','متبقون'],sudden:['Sudden death','Mort subite','الموت المفاجئ'],goal:['Goal!','But !','هدف!'],saved:['Missed!','Raté !','أخطأت!'],late:['Time’s up!','Temps écoulé !','انتهى الوقت!'],waiting:['Answer locked. Waiting for the others.','Réponse validée. On attend les autres.','تم تثبيت إجابتك. ننتظر الآخرين.'],
answer:['Answer','Réponse','الإجابة'],out:['You’re out','Éliminé','خرجت من المباراة'],place:['Place','Place','المركز'],watch:['Watch the match','Regarder le match','شاهد المباراة'],result:['See the result','Voir le résultat','شاهد النتيجة'],leave:['Leave','Quitter','غادر'],watching:['You’re watching','Tu regardes','أنت تشاهد'],
win:['You win!','Victoire !','فزت!'],teamwin:['Your team wins!','Ton équipe gagne !','فاز فريقك!'],lose:['Full time','Fin du match','نهاية المباراة'],draw:['It’s a draw','Match nul','تعادل'],again:['Play again','Rejouer','العب مجددًا'],home:['Home','Accueil','الرئيسية'],back:['Back','Retour','رجوع'],
pick:['Pick a question for','Choisis une question pour','اختر سؤالًا لـ'],picked:['picked this for you','a choisi ceci pour toi','اختار لك هذا السؤال'],answering:['is answering','répond','يجيب الآن'],ready:['Take the shot','Tirer','سدّد'],diff:['Difficulty','Difficulté','الصعوبة'],pts:['points','points','نقطة'],
type:['Type a player’s name','Écris le nom d’un joueur','اكتب اسم لاعب'],yourturn:['Your turn: name a player','À toi : nomme un joueur','دورك: سمِّ لاعبًا'],theirturn:['is thinking','réfléchit','يفكر'],already:['Already named','Déjà nommé','سبق ذكره'],notin:['Not in this team','Pas dans cette équipe','ليس في هذه التشكيلة'],
choose:['Choose a question type','Choisis un type de question','اختر نوع السؤال'],another:['Try another type','Essayer un autre type','جرّب نوعًا آخر'],
m1:['Nice one!','Bien joué !','أحسنت!'],m2:['My mistake','C’est ma faute','خطئي'],m3:['We’ve got this','On va gagner','سنفوز'],
t_mc:['Four answers','Quatre réponses','أربع إجابات'],t_tf:['True or false','Vrai ou faux','صح أم خطأ'],t_pic:['Who’s in the picture?','Qui est sur l’image ?','من في الصورة؟'],t_hint:['Guess the player','Devine le joueur','خمّن اللاعب'],t_line:['Missing player','Joueur manquant','اللاعب الناقص'],t_path:['Career path','Parcours','مسيرة لاعب'],t_club:['Guess the club','Devine le club','خمّن النادي']};

const PEOPLE=[
{id:'you',n:['You','Toi','أنت'],s:'#a5623a',h:'afro',hc:'#2a1a2e',k:'#ff5a1f',m:1},
{id:'nour',n:['Nour','Nour','نور'],s:'#e2a878',h:'scarf',hc:'#20184f',k:'#ffffff',m:2,f:1},
{id:'idris',n:['Idris','Idris','إدريس'],s:'#7a4427',h:'crop',hc:'#1d1420',k:'#ffb3c6',m:3,f:1},
{id:'lea',n:['Lea','Lea','ليا'],s:'#f6c9a4',h:'bun',hc:'#d9541e',k:'#1c8a4e',m:1,f:1},
{id:'yanis',n:['Yanis','Yanis','يانيس'],s:'#c98a5b',h:'crop',hc:'#4a2a1a',k:'#ffffff',m:1,f:2},
{id:'omar',n:['Omar','Omar','عمر'],s:'#c98a5b',h:'mohawk',hc:'#2a1a2e',k:'#ff5a1f',m:2},
{id:'zoe',n:['Zoe','Zoe','زوي'],s:'#8e5230',h:'long',hc:'#3a1c12',k:'#ffffff',m:3},
{id:'sami',n:['Sami','Sami','سامي'],s:'#e2a878',h:'crop',hc:'#2a1a2e',k:'#1c8a4e',m:1},
{id:'ines',n:['Ines','Inès','إيناس'],s:'#d79a6b',h:'bun',hc:'#2a1a2e',k:'#ffb3c6',m:2},
{id:'mia',n:['Mia','Mia','ميا'],s:'#f6c9a4',h:'long',hc:'#e0a12e',k:'#ff5a1f',m:1},
{id:'kofi',n:['Kofi','Kofi','كوفي'],s:'#5f3520',h:'afro',hc:'#15101c',k:'#ffffff',m:1}];

/* name: [English, French, Arabic] */
const PL={barthez:['Fabien Barthez','','فابيان بارتيز'],thuram:['Lilian Thuram','','ليليان تورام'],leboeuf:['Frank Leboeuf','','فرانك لوبوف'],desailly:['Marcel Desailly','','مارسيل دوسايي'],lizarazu:['Bixente Lizarazu','','بيكسنتي ليزارازو'],karembeu:['Christian Karembeu','','كريستيان كاريمبو'],deschamps:['Didier Deschamps','','ديدييه ديشان'],petit:['Emmanuel Petit','','إيمانويل بوتي'],zidane:['Zinedine Zidane','Zinédine Zidane','زين الدين زيدان'],djorkaeff:['Youri Djorkaeff','','يوري دجوركاييف'],guivarch:['Stéphane Guivarc’h','','ستيفان غيفارش'],
blanc:['Laurent Blanc','','لوران بلان'],vieira:['Patrick Vieira','','باتريك فييرا'],henry:['Thierry Henry','','تييري هنري'],trezeguet:['David Trezeguet','','دافيد تريزيغيه'],pires:['Robert Pires','Robert Pirès','روبير بيريس'],anelka:['Nicolas Anelka','','نيكولا أنيلكا'],ronaldo:['Ronaldo Nazário','','رونالدو نازاريو'],rivaldo:['Rivaldo','','ريفالدو'],cafu:['Cafu','','كافو'],maldini:['Paolo Maldini','','باولو مالديني'],figo:['Luís Figo','','لويس فيغو'],salah:['Mohamed Salah','','محمد صلاح'],platini:['Michel Platini','','ميشيل بلاتيني'],cantona:['Eric Cantona','Éric Cantona','إريك كانتونا'],drogba:['Didier Drogba','','ديدييه دروغبا'],
capdevila:['Joan Capdevila','','خوان كابديفيلا'],arbeloa:['Álvaro Arbeloa','','ألفارو أربيلوا'],marchena:['Carlos Marchena','','كارلوس مارتشينا'],albiol:['Raúl Albiol','','راؤول ألبيول']};
for(const k in PL)PL[k][1]||=PL[k][0];

/* Lineup positions: x and y in percent, goalkeeper at the bottom. Short name on the shirt: [Latin, Arabic] */
const FR98={title:['France, 1998 World Cup final','France, finale de la Coupe du monde 1998','فرنسا، نهائي كأس العالم 1998'],at:[['guivarch',50,11,'Guivarc’h','غيفارش'],['djorkaeff',30,27,'Djorkaeff','دجوركاييف'],['zidane',70,27,'Zidane','زيدان'],['petit',20,48,'Petit','بوتي'],['deschamps',50,51,'Deschamps','ديشان'],['karembeu',80,48,'Karembeu','كاريمبو'],['lizarazu',12,71,'Lizarazu','ليزارازو'],['desailly',37,75,'Desailly','دوسايي'],['leboeuf',63,75,'Leboeuf','لوبوف'],['thuram',88,71,'Thuram','تورام'],['barthez',50,89,'Barthez','بارتيز']]};
const ES10=[['',50,11,'Villa','فيا'],['',18,27,'Pedro','بيدرو'],['',50,31,'Xavi','تشافي'],['',82,27,'Iniesta','إنييستا'],['',34,51,'Busquets','بوسكيتس'],['',66,51,'Alonso','ألونسو'],['capdevila',12,72,'?','؟'],['',37,75,'Puyol','بويول'],['',63,75,'Piqué','بيكيه'],['',88,72,'Ramos','راموس'],['',50,89,'Casillas','كاسياس']];

const QS=[
{t:'mc',d:1,q:['Which country won the first World Cup, in 1930?','Quel pays a remporté la première Coupe du monde, en 1930 ?','أي منتخب فاز بأول كأس عالم عام 1930؟'],o:[['Uruguay','Uruguay','الأوروغواي'],['Argentina','Argentine','الأرجنتين'],['Brazil','Brésil','البرازيل'],['Italy','Italie','إيطاليا']]},
{t:'line',d:4,q:['Spain, 2010 World Cup final. Who is missing?','Espagne, finale de la Coupe du monde 2010. Qui manque ?','إسبانيا، نهائي كأس العالم 2010. من اللاعب الناقص؟'],o:['capdevila','arbeloa','marchena','albiol'].map(k=>PL[k])},
{t:'pic',d:2,q:['Who is it?','Qui est-ce ?','من هذا؟'],who:'lea',o:['lea','nour','zoe','ines'].map(k=>PEOPLE.find(p=>p.id===k).n)},
{t:'path',d:3,q:['Whose career is this?','À qui est ce parcours ?','مسيرة من هذه؟'],path:[['Monaco','Monaco','موناكو'],['Juventus','Juventus','يوفنتوس'],['Arsenal','Arsenal','أرسنال'],['Barcelona','Barcelone','برشلونة'],['New York Red Bulls','New York Red Bulls','نيويورك ريد بولز']],o:['henry','trezeguet','pires','anelka'].map(k=>PL[k])},
{t:'tf',d:2,q:['Brazil played at every men’s World Cup from 1930 to 2022.','Le Brésil a joué toutes les Coupes du monde masculines de 1930 à 2022.','شاركت البرازيل في كل نسخ كأس العالم للرجال من 1930 إلى 2022.'],o:[['True','Vrai','صح'],['False','Faux','خطأ']]},
{t:'hint',d:3,limit:20,q:['Who am I?','Qui suis-je ?','من أنا؟'],ans:'zidane',h:[['I won the Ballon d’Or in 1998','J’ai gagné le Ballon d’Or en 1998','فزت بالكرة الذهبية عام 1998'],['I was born in Marseille','Je suis né à Marseille','وُلدت في مرسيليا'],['I played for Juventus and Real Madrid','J’ai joué à la Juventus et au Real Madrid','لعبت ليوفنتوس وريال مدريد'],['I scored twice in the 1998 World Cup final','J’ai marqué deux buts en finale de la Coupe du monde 1998','سجلت هدفين في نهائي كأس العالم 1998']]},
{t:'club',d:2,q:['Which club is behind the crest?','Quel club se cache derrière l’écusson ?','أي نادٍ يختبئ خلف هذا الشعار؟'],h:[['Founded in 1892','Fondé en 1892','تأسس عام 1892'],['Plays in red','Joue en rouge','يلعب باللون الأحمر'],['Home ground: Anfield','Stade : Anfield','ملعبه: أنفيلد']],o:[['Liverpool','Liverpool','ليفربول'],['Everton','Everton','إيفرتون'],['Manchester United','Manchester United','مانشستر يونايتد'],['Arsenal','Arsenal','أرسنال']]}];
