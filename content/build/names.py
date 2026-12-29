# Clean display names. key (Wikidata English label) | English | French | Arabic | league
CLUBS = [l.split('|') for l in """FC Barcelona|Barcelona|Barcelone|برشلونة|liga
Real Madrid Club de Fútbol|Real Madrid|Real Madrid|ريال مدريد|liga
Atlético Madrid|Atlético Madrid|Atlético Madrid|أتلتيكو مدريد|liga
Valencia CF|Valencia|Valence|فالنسيا|liga
Sevilla FC|Sevilla|Séville|إشبيلية|liga
Villarreal CF|Villarreal|Villarreal|فياريال|liga
Real Zaragoza|Real Zaragoza|Real Saragosse|ريال سرقسطة|liga
RCD Espanyol de Barcelona|Espanyol|Espanyol|إسبانيول|liga
Málaga CF|Málaga|Malaga|مالقة|liga
Deportivo Alavés|Alavés|Alavés|ألافيس|liga
RC Celta de Vigo|Celta Vigo|Celta Vigo|سيلتا فيغو|liga
RCD Mallorca|Mallorca|Majorque|ريال مايوركا|liga
Deportivo de A Coruña|Deportivo La Coruña|La Corogne|ديبورتيفو لاكورونيا|liga
Real Valladolid|Valladolid|Valladolid|بلد الوليد|liga
Real Sociedad|Real Sociedad|Real Sociedad|ريال سوسيداد|liga
Real Betis Balompié|Real Betis|Betis Séville|ريال بيتيس|liga
Athletic Club|Athletic Bilbao|Athletic Bilbao|أتلتيك بيلباو|liga
Club Atlético Osasuna|Osasuna|Osasuna|أوساسونا|liga
Getafe CF|Getafe|Getafe|خيتافي|liga
Girona FC|Girona|Gérone|جيرونا|liga
Levante UD|Levante|Levante|ليفانتي|liga
Inter Milan|Inter|Inter|إنتر|cal
AC Milan|Milan|Milan|ميلان|cal
Juventus FC|Juventus|Juventus|يوفنتوس|cal
AS Roma|Roma|Rome|روما|cal
SS Lazio|Lazio|Lazio|لاتسيو|cal
SSC Napoli|Napoli|Naples|نابولي|cal
ACF Fiorentina|Fiorentina|Fiorentina|فيورنتينا|cal
Parma Calcio 1913|Parma|Parme|بارما|cal
U.C. Sampdoria|Sampdoria|Sampdoria|سامبدوريا|cal
Atalanta BC|Atalanta|Atalanta|أتالانتا|cal
Genoa CFC|Genoa|Genoa|جنوى|cal
Hellas Verona FC|Hellas Verona|Hellas Vérone|هيلاس فيرونا|cal
Udinese Calcio|Udinese|Udinese|أودينيزي|cal
Torino FC|Torino|Torino|تورينو|cal
Cagliari Calcio|Cagliari|Cagliari|كالياري|cal
Bologna F.C. 1909|Bologna|Bologne|بولونيا|cal
Brescia Calcio|Brescia|Brescia|بريشيا|cal
Palermo F.C.|Palermo|Palerme|باليرمو|cal
Chelsea F.C.|Chelsea|Chelsea|تشيلسي|epl
Manchester United F.C.|Manchester United|Manchester United|مانشستر يونايتد|epl
Manchester City F.C.|Manchester City|Manchester City|مانشستر سيتي|epl
Liverpool F.C.|Liverpool|Liverpool|ليفربول|epl
Arsenal F.C.|Arsenal|Arsenal|أرسنال|epl
Tottenham Hotspur F.C.|Tottenham|Tottenham|توتنهام|epl
West Ham United F.C.|West Ham|West Ham|وست هام|epl
Fulham F.C.|Fulham|Fulham|فولهام|epl
Newcastle United F.C.|Newcastle|Newcastle|نيوكاسل|epl
Everton F.C.|Everton|Everton|إيفرتون|epl
Aston Villa F.C.|Aston Villa|Aston Villa|أستون فيلا|epl
Middlesbrough F.C.|Middlesbrough|Middlesbrough|ميدلزبره|epl
Blackburn Rovers F.C.|Blackburn Rovers|Blackburn Rovers|بلاكبيرن روفرز|epl
Sunderland A.F.C.|Sunderland|Sunderland|سندرلاند|epl
Leeds United F.C.|Leeds United|Leeds United|ليدز يونايتد|epl
Leicester City F.C.|Leicester City|Leicester City|ليستر سيتي|epl
Portsmouth F.C.|Portsmouth|Portsmouth|بورتسموث|epl
Southampton F.C.|Southampton|Southampton|ساوثهامبتون|epl
Birmingham City F.C.|Birmingham City|Birmingham City|برمنغهام سيتي|epl
Crystal Palace F.C.|Crystal Palace|Crystal Palace|كريستال بالاس|epl
Bolton Wanderers F.C.|Bolton Wanderers|Bolton Wanderers|بولتون واندررز|epl
Wolverhampton Wanderers F.C.|Wolves|Wolverhampton|وولفرهامبتون|epl
Nottingham Forest F.C.|Nottingham Forest|Nottingham Forest|نوتنغهام فورست|epl
FC Bayern Munich|Bayern Munich|Bayern Munich|بايرن ميونخ|bun
Borussia Dortmund|Borussia Dortmund|Borussia Dortmund|بوروسيا دورتموند|bun
Bayer 04 Leverkusen|Bayer Leverkusen|Bayer Leverkusen|باير ليفركوزن|bun
VfB Stuttgart|Stuttgart|Stuttgart|شتوتغارت|bun
VfL Wolfsburg|Wolfsburg|Wolfsburg|فولفسبورغ|bun
Schalke 04|Schalke 04|Schalke 04|شالكه|bun
Hamburger SV|Hamburg|Hambourg|هامبورغ|bun
Borussia Mönchengladbach|Mönchengladbach|Mönchengladbach|مونشنغلادباخ|bun
SV Werder Bremen|Werder Bremen|Werder Brême|فيردر بريمن|bun
Hertha BSC|Hertha Berlin|Hertha Berlin|هيرتا برلين|bun
Eintracht Frankfurt|Eintracht Frankfurt|Eintracht Francfort|آينتراخت فرانكفورت|bun
RB Leipzig|RB Leipzig|RB Leipzig|لايبزيغ|bun
AS Monaco FC|Monaco|Monaco|موناكو|l1
Paris Saint-Germain FC|Paris Saint-Germain|Paris Saint-Germain|باريس سان جيرمان|l1
Olympique de Marseille|Marseille|Marseille|مارسيليا|l1
Olympique Lyonnais|Lyon|Lyon|ليون|l1
Stade Rennais F.C.|Rennes|Rennes|رين|l1
Lille OSC|Lille|Lille|ليل|l1
FC Girondins de Bordeaux|Bordeaux|Bordeaux|بوردو|l1
FC Metz|Metz|Metz|ميتز|l1
FC Nantes|Nantes|Nantes|نانت|l1
AS Saint-Étienne|Saint-Étienne|Saint-Étienne|سانت إتيان|l1
OGC Nice|Nice|Nice|نيس|l1
R.C. Lens|Lens|Lens|لانس|l1
Montpellier Hérault Sport Club|Montpellier|Montpellier|مونبلييه|l1
AFC Ajax|Ajax|Ajax|أياكس|eu
PSV Eindhoven|PSV Eindhoven|PSV Eindhoven|آيندهوفن|eu
Feyenoord Rotterdam|Feyenoord|Feyenoord|فاينورد|eu
S.L. Benfica|Benfica|Benfica|بنفيكا|eu
FC Porto|Porto|Porto|بورتو|eu
Sporting CP|Sporting CP|Sporting Portugal|سبورتينغ لشبونة|eu
Galatasaray S.K.|Galatasaray|Galatasaray|غلطة سراي|eu
Fenerbahçe Istanbul|Fenerbahçe|Fenerbahçe|فنربخشة|eu
Beşiktaş J.K.|Beşiktaş|Beşiktaş|بشكتاش|eu
Trabzonspor|Trabzonspor|Trabzonspor|طرابزون سبور|eu
Celtic F.C.|Celtic|Celtic|سلتيك|eu
Rangers F.C.|Rangers|Rangers|رينجرز|eu
Olympiacos F.C.|Olympiacos|Olympiakos|أولمبياكوس|eu
FC Zenit Saint Petersburg|Zenit|Zénith|زينيت|eu
FC Basel|Basel|Bâle|بازل|eu
GNK Dinamo Zagreb|Dinamo Zagreb|Dinamo Zagreb|دينامو زغرب|eu
R.S.C. Anderlecht|Anderlecht|Anderlecht|أندرلخت|eu
Al Ahly SC|Al Ahly|Al Ahly|الأهلي المصري|afr
Zamalek SC|Zamalek|Zamalek|الزمالك|afr
Raja Club Athletic|Raja|Raja|الرجاء|afr
Wydad Athletic Club|Wydad|Wydad|الوداد|afr
Ismaily SC|Ismaily|Ismaily|الإسماعيلي|afr
Al Sadd Sports Club|Al Sadd|Al Sadd|السد|afr
Al Hilal SFC|Al Hilal|Al Hilal|الهلال|afr
Al-Nassr|Al Nassr|Al Nassr|النصر|afr
Al Ittihad FC|Al Ittihad|Al Ittihad|الاتحاد|afr
Al Ahli FC|Al Ahli (Jeddah)|Al Ahli (Djeddah)|الأهلي السعودي|afr
Al-Duhail SC|Al Duhail|Al Duhail|الدحيل|afr
Al-Gharafa SC|Al Gharafa|Al Gharafa|الغرافة|afr
Al Ain FC|Al Ain|Al Ain|العين|afr
Boca Juniors|Boca Juniors|Boca Juniors|بوكا جونيورز|sam
Club Atlético River Plate|River Plate|River Plate|ريفر بليت|sam
Clube de Regatas do Flamengo|Flamengo|Flamengo|فلامنغو|sam
São Paulo FC|São Paulo|São Paulo|ساو باولو|sam
S.C. Corinthians Paulista|Corinthians|Corinthians|كورينثيانز|sam
Santos F.C.|Santos|Santos|سانتوس|sam
Fluminense F.C.|Fluminense|Fluminense|فلومينينسي|sam
CR Vasco da Gama|Vasco da Gama|Vasco da Gama|فاسكو دا غاما|sam
Sociedade Esportiva Palmeiras|Palmeiras|Palmeiras|بالميراس|sam
Grêmio FBPA|Grêmio|Grêmio|غريميو|sam
LA Galaxy|LA Galaxy|LA Galaxy|لوس أنجلوس غالاكسي|usa
Red Bull New York|New York Red Bulls|New York Red Bulls|نيويورك ريد بولز|usa
Inter Miami CF|Inter Miami|Inter Miami|إنتر ميامي|usa""".split('\n')]
# Country | English | French | Arabic | group for wrong answers
LAND = [l.split('|') for l in """Algeria|Algeria|Algérie|الجزائر|af
Morocco|Morocco|Maroc|المغرب|af
Tunisia|Tunisia|Tunisie|تونس|af
Egypt|Egypt|Égypte|مصر|af
Senegal|Senegal|Sénégal|السنغال|wa
Ivory Coast|Ivory Coast|Côte d’Ivoire|ساحل العاج|wa
Ghana|Ghana|Ghana|غانا|wa
Nigeria|Nigeria|Nigeria|نيجيريا|wa
Cameroon|Cameroon|Cameroun|الكاميرون|wa
Mali|Mali|Mali|مالي|wa
Gabon|Gabon|Gabon|الغابون|wa
Togo|Togo|Togo|توغو|wa
Liberia|Liberia|Libéria|ليبيريا|wa
South Africa|South Africa|Afrique du Sud|جنوب أفريقيا|wa
Saudi Arabia|Saudi Arabia|Arabie saoudite|السعودية|as
Qatar|Qatar|Qatar|قطر|as
Iraq|Iraq|Irak|العراق|as
Iran|Iran|Iran|إيران|as
Japan|Japan|Japon|اليابان|as
South Korea|South Korea|Corée du Sud|كوريا الجنوبية|as
Australia|Australia|Australie|أستراليا|as
Argentina|Argentina|Argentine|الأرجنتين|sa
Brazil|Brazil|Brésil|البرازيل|sa
Uruguay|Uruguay|Uruguay|الأوروغواي|sa
Chile|Chile|Chili|تشيلي|sa
Colombia|Colombia|Colombie|كولومبيا|sa
Paraguay|Paraguay|Paraguay|باراغواي|sa
Peru|Peru|Pérou|بيرو|sa
Ecuador|Ecuador|Équateur|الإكوادور|sa
Venezuela|Venezuela|Venezuela|فنزويلا|sa
Mexico|Mexico|Mexique|المكسيك|na
United States|United States|États-Unis|الولايات المتحدة|na
Canada|Canada|Canada|كندا|na
Costa Rica|Costa Rica|Costa Rica|كوستاريكا|na
Trinidad and Tobago|Trinidad and Tobago|Trinité-et-Tobago|ترينيداد وتوباغو|na
England|England|Angleterre|إنجلترا|uk
Scotland|Scotland|Écosse|اسكتلندا|uk
Wales|Wales|Pays de Galles|ويلز|uk
Northern Ireland|Northern Ireland|Irlande du Nord|أيرلندا الشمالية|uk
Republic of Ireland|Republic of Ireland|Irlande|جمهورية أيرلندا|uk
Denmark|Denmark|Danemark|الدنمارك|no
Sweden|Sweden|Suède|السويد|no
Norway|Norway|Norvège|النرويج|no
Finland|Finland|Finlande|فنلندا|no
Iceland|Iceland|Islande|آيسلندا|no
Austria|Austria|Autriche|النمسا|ce
Switzerland|Switzerland|Suisse|سويسرا|ce
Poland|Poland|Pologne|بولندا|ce
Slovakia|Slovakia|Slovaquie|سلوفاكيا|ce
Czech Republic|Czech Republic|République tchèque|التشيك|ce
Ukraine|Ukraine|Ukraine|أوكرانيا|ce
Croatia|Croatia|Croatie|كرواتيا|ba
Serbia|Serbia|Serbie|صربيا|ba
Slovenia|Slovenia|Slovénie|سلوفينيا|ba
Bosnia and Herzegovina|Bosnia and Herzegovina|Bosnie-Herzégovine|البوسنة والهرسك|ba
North Macedonia|North Macedonia|Macédoine du Nord|مقدونيا الشمالية|ba
Romania|Romania|Roumanie|رومانيا|ba
Bulgaria|Bulgaria|Bulgarie|بلغاريا|ba
Greece|Greece|Grèce|اليونان|ba
Turkey|Turkey|Turquie|تركيا|ba
Georgia|Georgia|Géorgie|جورجيا|ba
Armenia|Armenia|Arménie|أرمينيا|ba
France|France|France|فرنسا|we
Spain|Spain|Espagne|إسبانيا|we
Italy|Italy|Italie|إيطاليا|we
Germany|Germany|Allemagne|ألمانيا|we
Portugal|Portugal|Portugal|البرتغال|we
Netherlands|Netherlands|Pays-Bas|هولندا|we
Belgium|Belgium|Belgique|بلجيكا|we
West Germany|West Germany|Allemagne de l’Ouest|ألمانيا الغربية|we
Soviet Union|Soviet Union|Union soviétique|الاتحاد السوفيتي|ba
Czechoslovakia|Czechoslovakia|Tchécoslovaquie|تشيكوسلوفاكيا|ba
Zambia|Zambia|Zambie|زامبيا|wa
Ethiopia|Ethiopia|Éthiopie|إثيوبيا|wa
Sudan|Sudan|Soudan|السودان|af
Russia|Russia|Russie|روسيا|ba
Bolivia|Bolivia|Bolivie|بوليفيا|sa""".split('\n')]
