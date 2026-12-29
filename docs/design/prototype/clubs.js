/* Famous club line-ups for Lineup mode. Draft: every one needs a second check before release.
   Name format: the part after * is what the shirt shows ("Paolo *Maldini"). Latin | Arabic.
   Photo teams: x and y are the marker position in percent. Drawn teams: rows from attack to goalkeeper, left to right. */
const CLUBS=(()=>{
const team=(id,en,fr,ar,src,x)=>({id,title:[en,fr,ar],src,...x});
const ph=(img,ratio,s)=>({img,ratio,men:s.trim().split('\n').map(l=>{const [n,a,x,y]=l.split('|');return{n,a,x:+x,y:+y}})});
const xi=(c,s,txt)=>{const rows=txt.trim().split('\n').map(r=>r.split(',').map(p=>p.trim().split('|'))),men=[];rows.forEach((r,i)=>r.forEach(([n,a],j)=>{const w=r.length;men.push({n,a,x:w===1?50:w===2?30+40*j:w===3?18+32*j:12+25.3*j,y:10+i*(79/(rows.length-1))})}));return{c,s,men}};
const W='https://en.wikipedia.org/wiki/',CM='https://commons.wikimedia.org/wiki/File:';
return[
team('inter65','Inter, 1965–66','Inter, 1965-1966','إنتر، 1965–1966',CM+'1965–66_Inter_Milan.jpg',ph('img/c01.jpg',1.661,`
Giacinto *Facchetti|جاتشينتو *فاكيتي|16.4|30
*Jair* da Costa|*جايير* دا كوستا|28|34
Aristide *Guarneri|أريستيدي *غوارنيري|42.8|30
Gianfranco *Bedin|جانفرانكو *بيدين|59.4|34
Tarcisio *Burgnich|تارتشيزيو *بورنيتش|76|32
Armando *Picchi|أرماندو *بيكي|89.5|31
Giuliano *Sarti|جوليانو *سارتي|11.5|65
Sandro *Mazzola|ساندرو *ماتزولا|29|66
Joaquín *Peiró|خواكين *بيرو|42.5|61
Luis *Suárez|لويس *سواريز|58.6|69
Mario *Corso|ماريو *كورسو|78|63`)),
team('real64','Real Madrid, 1964','Real Madrid, 1964','ريال مدريد، 1964',CM+'Real_Madrid_(1964).jpg',ph('img/c02.jpg',1.393,`
José *Vicente|خوسيه *فيسنتي|10|36
*Isidro|*إيسيدرو|23.5|38
José *Santamaría|خوسيه *سانتاماريا|37|37
*Pachín|*باتشين|51.6|38
Lucien *Muller|لوسيان *مولر|66|36
Ignacio *Zoco|إغناسيو *زوكو|80.5|32
*Amancio|*أمانسيو|14|67
*Felo|*فيلو|31.5|65
Alfredo *Di Stéfano|ألفريدو *دي ستيفانو|46.5|64
Ferenc *Puskás|فيرينتس *بوشكاش|65|66
Francisco *Gento|فرانسيسكو *خينتو|84.5|65`)),
team('racing67','Racing Club, 1967','Racing Club, 1967','راسينغ كلوب، 1967',CM+'Racing_vs_celtic_montevideo_1967.jpg',ph('img/c03.jpg',1.508,`
Agustín *Cejas|أغوستين *سيخاس|14.6|33
Alfio *Basile|ألفيو *باسيلي|29|31
Roberto *Perfumo|روبرتو *بيرفومو|42|32
Oscar *Martín|أوسكار *مارتين|56|31
Nelson *Chabay|نيلسون *تشاباي|70|30
Juan Carlos *Rulli|خوان كارلوس *رولي|85|32
João *Cardoso|جواو *كاردوسو|25|63
Humberto *Maschio|أومبرتو *ماسكيو|40|62
Juan Carlos *Cárdenas|خوان كارلوس *كارديناس|57|61
Juan José *Rodríguez|خوان خوسيه *رودريغيز|74.5|62
Norberto *Raffo|نوربرتو *رافو|87.5|62`)),
team('milan89','Milan, 1989 European Cup final','Milan, finale de la Coupe d’Europe 1989','ميلان، نهائي كأس أوروبا 1989',W+'1989_European_Cup_final',xi('#d4202c','#20184f',`
Ruud *Gullit|رود *خوليت,Marco *van Basten|ماركو *فان باستن
Roberto *Donadoni|روبرتو *دونادوني,Frank *Rijkaard|فرانك *ريكارد,Carlo *Ancelotti|كارلو *أنشيلوتي,Angelo *Colombo|أنجيلو *كولومبو
Paolo *Maldini|باولو *مالديني,Franco *Baresi|فرانكو *باريزي,Alessandro *Costacurta|أليساندرو *كوستاكورتا,Mauro *Tassotti|ماورو *تاسوتي
Giovanni *Galli|جوفاني *غالي`)),
team('barca11','Barcelona, 2011 Champions League final','Barcelone, finale de la Ligue des champions 2011','برشلونة، نهائي دوري الأبطال 2011',W+'2011_UEFA_Champions_League_final',xi('#23408e','#d4202c',`
David *Villa|دافيد *فيا,Lionel *Messi|ليونيل *ميسي,*Pedro|*بيدرو
Andrés *Iniesta|أندريس *إنييستا,Sergio *Busquets|سيرجيو *بوسكيتس,*Xavi|*تشافي
Éric *Abidal|إريك *أبيدال,Gerard *Piqué|جيرارد *بيكيه,Javier *Mascherano|خافيير *ماسكيرانو,Dani *Alves|داني *ألفيش
Víctor *Valdés|فيكتور *فالديس`)),
team('united99','Manchester United, 1999 Champions League final','Manchester United, finale de la Ligue des champions 1999','مانشستر يونايتد، نهائي دوري الأبطال 1999',W+'1999_UEFA_Champions_League_final',xi('#d4202c','#fff',`
Dwight *Yorke|دوايت *يورك,Andy *Cole|آندي *كول
Jesper *Blomqvist|يسبر *بلومكفيست,Nicky *Butt|نيكي *بات,David *Beckham|ديفيد *بيكهام,Ryan *Giggs|رايان *غيغز
Denis *Irwin|دينيس *إروين,Ronny *Johnsen|روني *يونسن,Jaap *Stam|ياب *ستام,Gary *Neville|غاري *نيفيل
Peter *Schmeichel|بيتر *شمايكل`)),
team('liverpool05','Liverpool, 2005 Champions League final','Liverpool, finale de la Ligue des champions 2005','ليفربول، نهائي دوري الأبطال 2005',W+'2005_UEFA_Champions_League_final',xi('#d4202c','#fff',`
Milan *Baroš|ميلان *باروش
Harry *Kewell|هاري *كيويل
John Arne *Riise|يون آرنه *ريسه,Steven *Gerrard|ستيفن *جيرارد,Xabi *Alonso|تشابي *ألونسو,Luis *García|لويس *غارسيا
Djimi *Traoré|دجيمي *تراوري,Sami *Hyypiä|سامي *هيبيا,Jamie *Carragher|جيمي *كاراغر,Steve *Finnan|ستيف *فينان
Jerzy *Dudek|يرزي *دوديك`)),
team('inter10','Inter, 2010 Champions League final','Inter, finale de la Ligue des champions 2010','إنتر، نهائي دوري الأبطال 2010',W+'2010_UEFA_Champions_League_final',xi('#1f4fa3','#20184f',`
Diego *Milito|دييغو *ميليتو
Goran *Pandev|غوران *بانديف,Wesley *Sneijder|ويسلي *شنايدر,Samuel *Eto’o|صامويل *إيتو
Javier *Zanetti|خافيير *زانيتي,Esteban *Cambiasso|إستيبان *كامبياسو
Cristian *Chivu|كريستيان *كيفو,Walter *Samuel|والتر *صامويل,*Lúcio|*لوسيو,*Maicon|*مايكون
*Júlio César|*جوليو سيزار`)),
team('real02','Real Madrid, 2002 Champions League final','Real Madrid, finale de la Ligue des champions 2002','ريال مدريد، نهائي دوري الأبطال 2002',W+'2002_UEFA_Champions_League_final',xi('#fff','#20184f',`
*Raúl|*راؤول,Fernando *Morientes|فرناندو *موريينتس
Zinedine *Zidane|زين الدين *زيدان
Santiago *Solari|سانتياغو *سولاري,Claude *Makélélé|كلود *ماكيليلي,Luís *Figo|لويس *فيغو
*Roberto Carlos|*روبرتو كارلوس,Iván *Helguera|إيفان *هيلغيرا,Fernando *Hierro|فرناندو *هييرو,Míchel *Salgado|ميتشيل *سالغادو
*César* Sánchez|*سيزار* سانشيز`)),
team('ajax95','Ajax, 1995 Champions League final','Ajax, finale de la Ligue des champions 1995','أياكس، نهائي دوري الأبطال 1995',W+'1995_UEFA_Champions_League_final',xi('#fff','#d4202c',`
Marc *Overmars|مارك *أوفرمارس,*Ronald de Boer|*رونالد دي بور,Finidi *George|فينيدي *جورج
Jari *Litmanen|ياري *ليتمانين
Edgar *Davids|إدغار *دافيدز,Frank *Rijkaard|فرانك *ريكارد,Clarence *Seedorf|كلارنس *سيدورف
*Frank de Boer|*فرانك دي بور,Danny *Blind|داني *بليند,Michael *Reiziger|مايكل *رايزيغر
Edwin *van der Sar|إدوين *فان دير سار`)),
team('celtic67','Celtic, 1967 European Cup final','Celtic, finale de la Coupe d’Europe 1967','سلتيك، نهائي كأس أوروبا 1967',W+'1967_European_Cup_final',xi('#fff','#0f6a3a',`
Bobby *Lennox|بوبي *لينوكس,Willie *Wallace|ويلي *والاس,Stevie *Chalmers|ستيفي *تشالمرز,Jimmy *Johnstone|جيمي *جونستون
Bertie *Auld|بيرتي *أولد,Bobby *Murdoch|بوبي *مردوخ
Tommy *Gemmell|تومي *غيميل,John *Clark|جون *كلارك,Billy *McNeill|بيلي *ماكنيل,Jim *Craig|جيم *كريغ
Ronnie *Simpson|روني *سيمبسون`)),
team('juve96','Juventus, 1996 Champions League final','Juventus, finale de la Ligue des champions 1996','يوفنتوس، نهائي دوري الأبطال 1996',W+'1996_UEFA_Champions_League_final',xi('#fff','#20184f',`
Alessandro *Del Piero|أليساندرو *ديل بييرو,Gianluca *Vialli|جانلوكا *فيالي,Fabrizio *Ravanelli|فابريزيو *رافانيلي
Didier *Deschamps|ديدييه *ديشان,Paulo *Sousa|باولو *سوزا,Antonio *Conte|أنطونيو *كونتي
Gianluca *Pessotto|جانلوكا *بيسوتو,Pietro *Vierchowod|بييترو *فيركوود,Ciro *Ferrara|تشيرو *فيرارا,Moreno *Torricelli|مورينو *توريتشيلي
Angelo *Peruzzi|أنجيلو *بيروتزي`)),
team('chelsea12','Chelsea, 2012 Champions League final','Chelsea, finale de la Ligue des champions 2012','تشيلسي، نهائي دوري الأبطال 2012',W+'2012_UEFA_Champions_League_final',xi('#1f4fa3','#fff',`
Didier *Drogba|ديدييه *دروغبا
Ryan *Bertrand|رايان *برتراند,Juan *Mata|خوان *ماتا,Salomon *Kalou|سالومون *كالو
Frank *Lampard|فرانك *لامبارد,John Obi *Mikel|جون أوبي *ميكيل
Ashley *Cole|آشلي *كول,Gary *Cahill|غاري *كاهيل,David *Luiz|دافيد *لويز,José *Bosingwa|جوزيه *بوسينغوا
Petr *Čech|بيتر *تشيك`)),
team('porto04','Porto, 2004 Champions League final','Porto, finale de la Ligue des champions 2004','بورتو، نهائي دوري الأبطال 2004',W+'2004_UEFA_Champions_League_final',xi('#1f4fa3','#fff',`
*Derlei|*ديرلي,*Carlos Alberto|*كارلوس ألبرتو
*Deco|*ديكو
*Maniche|*مانيش,*Costinha|*كوستينيا,Pedro *Mendes|بيدرو *مينديش
Nuno *Valente|نونو *فالنتي,Ricardo *Carvalho|ريكاردو *كارفاليو,Jorge *Costa|جورجي *كوستا,Paulo *Ferreira|باولو *فيريرا
Vítor *Baía|فيتور *بايا`))
]})();
