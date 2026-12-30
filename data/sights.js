/* Open World: the sights of the world and the houses one can walk into, each with how much is read about it. For the search (js/find.js).
   Made by tests/tools/make-sights.mjs on 2026-12-30; do not change it by hand.
   SIGHTS.rows   one sight a line, the best known first: name | latitude | longitude | its kind (a number in kinds) | thousands of times that the articles about it were opened
                 within a year, in all languages | country | height to look at it from, where it is not the usual one of its group
                 Wikidata (names, places, kinds) and QRank (how often): both CC0 1.0
   SIGHTS.homes  one house a line, with rooms that somebody has mapped: name | latitude | longitude | how many rooms | what it is (a number in what) | thousands of times
                 © OpenStreetMap contributors, under the Open Database License 1.0 (https://www.openstreetmap.org/copyright); how often: QRank                              */
(window.OW = window.OW || {}).SIGHTS = { at: "2026-12-30", kinds: [["lighthouse","tower"],["cathedral","holy"],["mosque","holy"],["synagogue","holy"],["pagoda","holy"],["stupa","holy"],["Shinto shrine","holy"],["monastery","holy"],["church","holy"],["temple","holy"],["holy place","holy"],["triumphal arch","old"],["pyramid","old"],["mausoleum","old"],["Roman amphitheatre","old"],["fortress","castle"],["fort","castle"],["citadel","castle"],["castle","castle"],["palace","castle"],["château","castle"],["zoo","park"],["theme park","park"],["amusement park","park"],["botanical garden","park"],["film set","park"],["opera house","stage"],["concert hall","stage"],["theatre","stage"],["music venue","stage"],["stadium","stage"],["race track","stage"],["library","museum"],["museum","museum"],["observatory","museum"],["cultural centre","museum"],["aqueduct","bridge"],["bridge","bridge"],["dam","bridge"],["big wheel","tower"],["skyscraper","tower"],["tower","tower"],["city gate","old"],["fountain","old"],["statue","old"],["cemetery","old"],["cave","land"],["cave","land"],["waterfall","water"],["geyser","water"],["hot spring","water"],["volcano","mountain"],["glacier","mountain"],["canyon","land"],["fjord","water"],["beach","water"],["pier","water"],["natural arch","land"],["crater","land"],["remarkable tree","land"],["rock formation","land"],["rock formation","land"],["rock","land"],["cliff","land"],["cape","land"],["national park","land"],["mountain","mountain"],["mountain pass","mountain"],["lake","water"],["island","island"],["desert","land"],["square","street"],["stairs","street"],["market","street"],["junction","street"],["street","street"],["garden","park"],["park","park"],["railway station","station"],["spaceport","station"],["town hall","building"],["archaeological site","old"],["archaeological site","old"],["archaeological site","old"],["wall","old"],["wall","old"],["wall","old"],["tomb","old"],["monument","old"],["sculpture","old"],["parliament","building"],["villa","building"],["hotel","building"],["office building","building"],["government building","building"],["building","building"],["mine","land"],["valley","land"],["nature reserve","land"],["nature reserve","land"],["island group","island"],["island group","island"],["historic site","old"],["landmark","building"],["sight","old"],["sight","land"],["World Heritage Site","old"]], what: ["university","college","school","museum","gallery","sight","church","cathedral","castle","fort","hotel","hospital","library","station","shops","airport","public building","exhibition hall","greenhouse","bunker","stable","theatre","monastery","palace"], usual: {"tower":260,"holy":200,"old":200,"castle":260,"park":420,"stage":260,"museum":240,"bridge":340,"land":900,"water":900,"mountain":4200,"island":6000,"street":220,"station":260,"building":240}, rows: `Sagrada Família|41.4037|2.1743|8|5939|ES
Mount Everest|27.988|86.925|66|5139|CN NP
Troy|39.9575|26.2389|81|4621|TR
Eiffel Tower|48.8583|2.2945|41|4138|FR|430
Great Wall of China|40.4314|116.5644|84|3754|CN
MetLife Stadium|40.8136|-74.0744|30|3520|US
Statue of Liberty|40.6892|-74.0444|44|3476|US
Taj Mahal|27.175|78.0419|13|3430|IN
Colosseum|41.8903|12.4922|14|3129|IT
Burj Khalifa|25.1972|55.2742|40|3128|AE|1100
Estadio Azteca|19.3031|-99.1506|30|3124|MX
Babylon|32.5229|44.4241|81|3038|IQ
Caspian Sea|42|50.5|68|2897|AZ IR KZ RU TM|400000
Machu Picchu|-13.1633|-72.5456|81|2796|PE
Kaaba|21.4225|39.8262|10|2596|SA
Hagia Sophia|41.0083|28.98|2|2569|TR
Easter Island|-27.12|-109.35|69|2557|CL|10000
Pompeii|40.7506|14.4897|81|2501|IT
Crete|35.31|24.893|69|2389|GR|73000
K2|35.881|76.513|66|2345
Stonehenge|51.1789|-1.8261|81|2339|GB
Biggest ball of twine|45.0963|-94.4103|89|2339|US
Sparta|37.0737|22.4309|81|2310|GR
Mount Rushmore|43.879|-103.459|66|2299|US
Pantheon, Rome|41.8986|12.4769|8|2298|IT
Great Pyramid of Giza|29.9792|31.1342|12|2279|EG
Camino de Santiago|42.8806|-8.5439|88|2240|ES
Lake Baikal|53.303|108.005|68|2238|RU|140000
SoFi Stadium|33.9504|-118.338|30|2202|US
Notre-Dame de Paris|48.853|2.3498|1|2202|FR
Göbekli Tepe|37.2231|38.9225|81|2184|TR
Tristan da Cunha|-37.25|-12.5|100|2150||12000
Tenerife|28.269|-16.606|69|2129|ES|36000
Mount Fuji|35.361|138.727|51|2111|JP
Mount Kilimanjaro|-3.067|37.359|51|2009|TZ
Lake Ontario|43.729|-78.106|68|2003|CA US|110000
St. Peter's Basilica|41.9022|12.4534|8|1981|VA
Petra|30.3289|35.4403|81|1976|JO
Neuschwanstein Castle|47.5575|10.7494|18|1960|DE
Christ the Redeemer|-22.9519|-43.2105|44|1949|BR
Hokkaido|43.461|142.792|69|1913|JP|220000
Empire State Building|40.7483|-73.9856|40|1907|US|590
Palace of Versailles|48.8047|2.1203|19|1899|FR
Cologne Cathedral|50.9414|6.9583|1|1873|DE
White House|38.8978|-77.0367|19|1869|US
Aral Sea|45|60|68|1864|KZ UZ|210000
Terracotta Army|34.385|109.2731|13|1849|CN
Taipei 101|25.0336|121.5647|40|1838|TW|660
David|43.7767|11.2594|44|1822|IT
Mallorca|39.617|2.983|69|1816|ES|48000
The Pentagon|38.8708|-77.055|93|1786|US
Leaning Tower of Pisa|43.723|10.3966|41|1772|IT|130
Mount Vesuvius|40.823|14.429|51|1758|IT
One World Trade Center|40.713|-74.0135|40|1729|US|710
General Sherman Tree|36.5817|-118.7514|59|1717|US
Galápagos Islands|-0.667|-90.55|100|1650|EC|71000
Mont Blanc|45.833|6.865|52|1633|FR IT|3000
Ithaca|38.417|20.667|69|1629|GR|8700
Alhambra|37.1763|-3.5882|19|1612|ES
Borneo|-1|114|69|1594|BN ID MY|400000
Yellowstone National Park|44.6|-110.5|65|1589|US|76000
Sahara|23.08|12.612|70|1562|DZ EG MA ML MR NE SD TD TN|400000
Angkor Wat|13.4125|103.8667|9|1543|KH
Forbidden City|39.9158|116.3908|19|1522|CN
Camp Nou|41.3808|2.1228|30|1519|ES
Parthenon|37.9715|23.7266|9|1514|GR
Mount Etna|37.751|14.993|51|1485|IT
Louvre|48.8611|2.3358|33|1483|FR
Church of the Holy Sepulchre|31.7784|35.2298|1|1482
Dead Sea|31.521|35.484|68|1446||26000
Big Ben|51.5007|-0.1246|41|1444|GB|130
Jeddah Tower|21.734|39.0828|40|1437|SA
Arc de Triomphe|48.8738|2.295|11|1426|FR
Niagara Falls|43.08|-79.071|48|1400|CA US|340
AT&T Stadium|32.7477|-97.0929|30|1399|US
Kehlsteinhaus|47.6114|13.0419|92|1394|DE
Matterhorn|45.976|7.659|66|1384|CH IT
Tahiti|-17.667|-149.467|69|1381|FR|26000
Chichen Itza|20.6831|-88.5686|81|1374|MX
Wembley Stadium|51.5556|-0.2794|30|1341|GB
Mount St. Helens|46.2|-122.189|51|1336|US
Krakatoa|-6.102|105.423|69|1328|ID
Corfu|39.6|19.87|69|1323|GR|20000
Acropolis of Athens|37.9717|23.7261|17|1319|GR
Pietà|41.9022|12.4533|89|1308|VA
Mount Ararat|39.702|44.298|51|1306|TR
Golden Gate Bridge|37.8197|-122.4786|37|1300|US
Bernabéu|40.4531|-3.6883|30|1295|ES
Gillette Stadium|42.0909|-71.2643|30|1283|US
Mount Elbrus|43.353|42.438|66|1279
Shetland|60.357|-1.261|100|1248|GB|31000
Balearic Islands|39.5|3|100|1234|ES|57000
Buckingham Palace|51.501|-0.142|19|1207|GB
Socotra|12.51|53.92|69|1204|YE|49000
Sakhalin|50.5|143|69|1201|RU|220000
Sistine Chapel|41.903|12.4544|8|1197|VA
Ephesus|37.9406|27.3394|81|1181|TR
Mount Kailash|31.067|81.313|66|1181|CN
Three Gorges Dam|30.8239|111.0037|38|1176|CN
Mount Olympus|40.083|22.35|65|1170|GR|11000
Milan Cathedral|45.464|9.1906|1|1170|IT
Nürburgring|50.3356|6.9475|31|1170|DE
Nazca lines|-14.6975|-75.135|81|1160|PE
Ibiza|38.98|1.43|69|1156|ES|19000
Trevi Fountain|41.9009|12.4833|43|1155|IT
Hadrian's Wall|55.0242|-2.2925|81|1152|GB
Levi's Stadium|37.4034|-121.97|30|1145|US
Persepolis|29.935|52.89|81|1135|IR
Bali|-8.356|115.072|69|1125|ID|60000
Venus de Milo|48.8599|2.3373|44|1125|FR
Santorini|36.415|25.433|69|1124|GR|7100
New Guinea|-5|140|69|1123|ID PG|400000
Kremlin|55.7517|37.6178|15|1118|RU
Denali|63.069|-151.006|66|1117|US
Lake Garda|45.633|10.667|68|1113|IT|15000
Puskás Aréna|47.503|19.0979|30|1101|HU
Mercedes-Benz Stadium|33.7553|-84.4008|30|1100|US
Java|-7.312|109.418|69|1097|ID|290000
Catacombs of Paris|48.834|2.3325|33|1092|FR
Tower of London|51.5082|-0.0762|18|1080|GB
Western Wall|31.7769|35.2343|10|1072
Hard Rock Stadium|25.9581|-80.2389|30|1061|US
Teotihuacan|19.6925|-98.8439|81|1056|MX
Rock and Roll Hall of Fame|41.5086|-81.6956|33|1052|US
Lake Como|46|9.267|68|1049|IT|9600
Mycenae|37.7308|22.7561|81|1048|GR
Newfoundland|48.542|-56.125|69|1048|CA|260000
Al-Aqsa Mosque|31.7761|35.2358|2|1043
Westminster Abbey|51.4994|-0.1274|7|1041|GB
Hollywood Walk of Fame|34.1014|-118.345|88|1025|US
Brandenburg Gate|52.5163|13.3777|11|1018|DE
Grand Canyon|36.097|-112.095|53|1016|US|3000
Long Island|40.789|-73.233|69|1006|US|48000
Giza pyramid complex|29.9761|31.1328|45|1005|EG
Windsor Castle|51.4839|-0.6044|18|997|GB
Alcatraz Island|37.827|-122.423|69|997|US|320
Dome of the Rock|31.7781|35.2353|10|987
Maracanã Stadium|-22.9122|-43.2303|30|980|BR
Greenland|72|-40|69|976||400000
Crimean Bridge|45.3086|36.5061|37|954
Great Sphinx of Giza|29.9753|31.1377|44|954|EG
Lake Constance|47.65|9.317|68|945|AT CH DE|19000
Florence Cathedral|43.7731|11.2569|1|945|IT
Winged Victory of Samothrace|48.86|2.3367|44|939|FR
Martha's Vineyard|41.4|-70.617|69|934|US|12000
Central Park|40.7825|-73.9661|76|919|US|1500
Masjid al-Haram|21.4225|39.8261|2|919|SA
Panthéon|48.8462|2.3461|8|914|FR
Disneyland|33.809|-117.919|22|898|US
Petronas Towers|3.1578|101.7117|40|897|MY|590
Bora Bora|-16.498|-151.736|100|894|FR|4400
Saint Martin|18.06|-63.05|69|890|FR SX|7500
Aconcagua|-32.653|-70.012|66|888|AR
Uluru|-25.345|131.036|66|881|AU
Antioch|36.2|36.15|81|872|TR
Iguazu Falls|-25.6953|-54.4367|48|872|AR BR|340
Kyushu|33|131|69|870|JP|150000
Kennedy Center|38.8958|-77.0555|29|868|US
Nineveh|36.3667|43.15|81|868|IQ
Mausoleum at Halicarnassus|37.0379|27.4241|13|867|TR
Willis Tower|41.8786|-87.6358|40|861|US|570
Tokyo Skytree|35.7101|139.8107|41|860|JP|820
St Paul's Cathedral|51.5138|-0.0983|1|858|GB
Merdeka 118|3.1417|101.7007|40|858|MY|880
Lanzarote|29.035|-13.635|69|855|ES|22000
Walt Disney World|28.3722|-81.5494|22|854|US|8400
Lumen Field|47.5953|-122.3317|30|852|US
Madeira Island|32.75|-16.98|69|850|PT|22000
Gran Canaria|27.959|-15.592|69|849|ES|32000
Gobi Desert|42.5|103|70|848|CN MN|400000
Guernsey|49.456|-2.578|69|848|GB GG|6400
Cotswolds|51.8|-2.033|98|846|GB
Statue of Unity|21.838|73.7191|44|837|IN
Atacama Desert|-24.5|-69.25|70|837|CL|400000
Ur|30.9622|46.1044|81|836|IQ
Elba|42.78|10.275|69|834|IT|12000
El Capitan|37.734|-119.637|60|834|US
Reliant Stadium|29.6847|-95.4108|30|833|US
Channel Islands|49.43|-2.35|100|831|GB|11000
Sumatra|-0.299|101.271|69|830|ID|400000
Isle of Wight|50.7|-1.3|69|829|GB|16000
Hoover Dam|36.0158|-114.7378|38|828|US
Sydney Opera House|-33.8571|151.2149|26|825|AU
Brooklyn Bridge|40.7057|-73.9963|37|825|US
Allianz Arena|48.2188|11.6248|30|823|DE
Okinawa Island|26.483|127.95|69|823|JP|28000
Mount Sinai|28.538|33.975|66|822|EG
Great Barrier Reef|-16.4|145.8|69|817|AU|400000
Palace of Westminster|51.4994|-0.1242|19|816|GB
Sacré-Cœur, Paris|48.8867|2.343|8|815|FR
Lake Superior|47.529|-87.76|68|812|CA US|230000
Lake Titicaca|-15.825|-69.325|68|808|BO PE|74000
Hawaiian Islands|20.75|-156.15|100|804|US|100000
Blue Mosque, Istanbul|41.0054|28.9768|2|798|TR
Castel Sant'Angelo|41.903|12.4663|13|797|IT
Temple Mount|31.7778|35.2356|10|796
Topkapı Palace|41.013|28.984|19|795|TR
Fuerteventura|28.4|-14|69|792|ES|32000
Heligoland|54.182|7.885|100|789|DE|1600
Death Valley|36.457|-116.865|70|782|US|71000
Lenin's Mausoleum|55.7536|37.6197|13|779|RU
Lascaux|45.0538|1.171|46|778|FR|320
Teide|28.273|-16.644|51|778|ES
Maluku Islands|-2|128|100|775|ID|220000
Archbasilica of Saint John Lateran|41.8859|12.5062|1|773|IT
Jeju Island|33.38|126.55|69|769|KR|34000
Schönbrunn Palace|48.1848|16.3123|19|768|AT
Reichstag building|52.5186|13.3761|90|766|DE
Cape of Good Hope|-34.358|18.472|64|766|ZA
Omaha Beach|49.3689|-0.8686|55|759|FR|700
The Motherland Calls|48.7423|44.5371|44|757|RU
Manneken Pis|50.845|4.35|89|756|BE
Les Invalides|48.855|2.3125|95|754|FR
Madring|40.4636|-3.6178|31|750|ES
Mausoleum of Qin Shi Huang|34.3817|109.2539|13|744|CN
Himeji Castle|34.8394|134.6936|18|743|JP
Mount Athos|40.158|24.327|66|742|GR
Ascension Island|-7.95|-14.35|69|736||7500
Abu Simbel|22.3369|31.6256|9|735|EG
Yosemite National Park|37.742|-119.537|65|734|US|44000
Lake Tahoe|39.083|-120.033|68|734|US|18000
Père Lachaise Cemetery|48.8611|2.3942|45|734|FR
British Museum|51.5194|-0.1269|33|732|GB
Mauna Kea|19.821|-155.468|51|731|US
Tierra del Fuego|-54|-70|100|730|AR CL|220000
Champs-Élysées|48.8697|2.3079|75|727|FR
Narendra Modi Stadium|23.0917|72.5975|30|726|IN
Cyclades|37|25.167|100|726|GR|41000
Broad Peak|35.811|76.568|66|724
Orkney|59|-3|100|723|GB NO|25000
Zhongnanhai|39.9114|116.3806|19|722|CN
Stade de France|48.9244|2.36|30|720|FR
Ilha da Queimada Grande|-24.486|-46.675|69|720|BR|520
Chrysler Building|40.7514|-73.9757|40|720|US|410
Sea of Galilee|32.819|35.59|68|719||10000
Lake Victoria|-1|33|68|718|KE TZ UG|210000
Tottenham Hotspur Stadium|51.6044|-0.0664|30|710|GB
Lesbos|39.21|26.28|69|709|GR|32000
Yasukuni Shrine|35.694|139.7427|6|707|JP
Honshu|36|138|69|706|JP|380000
Victoria Falls|-17.9248|25.8581|48|706|ZM ZW|340
Tiananmen Square|39.9046|116.3914|71|704|CN
Balmoral Castle|57.0407|-3.2302|18|701|GB
Iwo Jima|24.78|141.32|69|700|JP|3900
Mount Rainier|46.852|-121.76|51|700|US
Uruk|31.3259|45.6374|81|700|IQ
BMO Field|43.6328|-79.4186|30|694|CA
Washington Monument|38.8895|-77.0352|88|694|US
Old Trafford|53.4631|-2.2914|30|692|GB
Tower Bridge|51.5056|-0.0753|37|692|GB
Knossos|35.298|25.1632|81|690|GR
Dollywood|35.7951|-83.5312|23|690|US
Prophet's Mosque|24.4683|39.6108|2|688|SA
Nanga Parbat|35.239|74.59|66|688
Saint Basil's Cathedral|55.7525|37.6231|1|688|RU
Santa Maria Maggiore|41.8975|12.4986|8|685|IT
Metropolitan Museum of Art|40.7794|-73.9633|33|680|US
Pearl Harbor|21.362|-157.954|68|680|US|3200
Arlington National Cemetery|38.8781|-77.0688|45|680|US
Novaya Zemlya|73.953|56.349|100|680|RU|240000
Emirates Stadium|51.555|-0.1083|30|679|GB
Capri|40.55|14.233|69|679|IT|2600
The Clock Towers|21.4189|39.8264|40|678|SA|790
Menorca|39.967|4.083|69|677|ES|21000
Barack Obama Presidential Center|41.7863|-87.5859|32|673|US
Kangchenjunga|27.703|88.147|66|672|IN NP
CN Tower|43.6428|-79.3871|41|671|CA|720
Roman Forum|41.8922|12.4852|71|668|IT
Fallingwater|39.9064|-79.4681|33|666|US
Øresund Bridge|55.5764|12.8216|37|664|DK SE
Sphere|36.1212|-115.1621|29|664|US
Mosque–Cathedral of Córdoba|37.8792|-4.7797|10|663|ES
Delphi|38.4822|22.5017|81|660|GR
Studio 54|40.7644|-73.9838|28|657|US
Sandringham House|52.8297|0.5139|19|656|GB
Verona Arena|45.4389|10.9944|14|653|IT
Venus of Willendorf|48.3167|15.3833|44|651|AT
Lake Maggiore|46.098|8.715|68|648|CH IT|12000
Derinkuyu underground city|38.3734|34.735|81|646|TR
Times Square|40.7575|-73.9858|71|645|US
Loch Ness|57.3|-4.45|68|643|GB|6000
Victor Emmanuel II Monument|41.8947|12.4831|88|640|IT
Amalfi Coast|40.633|14.6|106|639|IT
Mount Whitney|36.579|-118.292|66|636|US
Angel Falls|5.9701|-62.5362|48|632|VE|340
Nantucket|41.277|-70.091|69|632|US|8900
Hashima Island|32.628|129.738|69|631|JP|320
Lake Balaton|46.85|17.72|68|631|HU|19000
Etihad Stadium|53.4831|-2.2003|29|631|GB
Basilica of Saint-Denis|48.9356|2.3597|1|627|FR
Jagannath Temple, Puri|19.8047|85.8183|9|624|IN
Tokyo Tower|35.6586|139.7456|41|621|JP|520
Valley of the Kings|25.7402|32.6024|45|620|EG
Phú Quốc|10.229|103.957|69|620|VN|19000
Kinmen|24.44|118.33|100|616|TW|9900
Soldier Field|41.8625|-87.6167|30|615|US
Disneyland Paris|48.8687|2.7818|23|615|FR|3800
Meteora|39.7125|21.6267|60|614|GR
Bran Castle|45.515|25.3671|18|614|RO
Beaufort Castle, Lebanon|33.3247|35.5321|18|612
Estadio Monumental|-34.5453|-58.4497|29|610|AR
Cape Horn|-55.98|-67.289|64|609|CL
Hermitage Museum|59.9406|30.3136|33|608|RU
Kos|36.815|27.11|69|605|GR|14000
Berghain|52.5111|13.4431|29|605|DE
Estadio Akron|20.6817|-103.4628|30|604|MX
Moulin Rouge|48.8842|2.3322|29|603|FR
Ishtar Gate|32.5433|44.4222|42|595|IQ
Shikoku|33.75|133.5|69|594|JP|110000
Trump Tower|40.7625|-73.9742|40|593|US
Kerguelen Islands|-49.25|69.15|100|588|FR|400000
BC Place|49.2767|-123.1119|30|586|CA
Estadio BBVA|25.6702|-100.2437|30|586|MX
Musée d'Orsay|48.86|2.3265|33|584|FR
Estadio de La Cartuja|37.4172|-6.0046|30|583|ES
Golden Temple|31.62|74.8767|9|583|IN
Wall Street|40.7062|-74.0091|75|582|US
Mauritius Island|-20.3|57.583|69|582|MU|35000
Osaka Castle|34.6872|135.5258|18|580|JP
Blenheim Palace|51.8414|-1.3609|19|580|GB
Millau Viaduct|44.0803|3.0225|37|577|FR
2 World Trade Center|40.7122|-74.0111|40|577|US|490
Memphis, Egypt|29.8447|31.2509|81|577|EG
Nu Stadium|25.7806|-80.2056|30|577|US
Cephalonia|38.265|20.552|69|577|GR|22000
Highmark Stadium|42.773|-78.7922|30|576|US
Lake Geneva|46.45|6.55|68|575|CH FR|19000
Kailasa Temple, Ellora|20.0239|75.1792|9|572|IN
Arrowhead Stadium|39.0489|-94.4839|30|570|US
Lake Michigan|44.008|-86.756|68|570|US|190000
Laocoön and His Sons|41.8921|12.5003|89|569|VA
Borobudur|-7.6079|110.2038|5|569|ID
Park Güell|41.4136|2.1528|33|569|ES
Place de la Concorde|48.8656|2.3212|71|567|FR
Winter Palace|59.9403|30.3139|19|565|RU
The Shard|51.5044|-0.0867|40|562|GB|400
St. Stephen's Cathedral, Vienna|48.2084|16.3733|1|560|AT
Yellowstone Caldera|44.4|-110.7|51|558|US
Herculaneum|40.8061|14.3475|81|558|IT
Oʻahu|21.485|-157.965|69|556|US|31000
Prague astronomical clock|50.087|14.4207|41|556|CZ
Mohenjo-daro|27.3292|68.1389|81|556|PK
Gotland|57.5|18.55|69|556|SE|44000
Giant's Causeway|55.2408|-6.5117|60|552|GB
Shanghai Tower|31.2355|121.501|40|552|CN|820
Khatu Shyam Temple|27.3667|75.4|9|550|IN
Malbork Castle|54.0397|19.0278|18|548|PL
Anfield|53.4308|-2.9608|30|548|GB
Tomb of the Unknown Soldier|38.8764|-77.0722|87|546|US
Kennedy Space Center|28.5247|-80.6486|79|546|US
Sulawesi|-2|121|69|544|ID|330000
Basilica Cistern|41.0084|28.9779|19|542|TR
Lindisfarne|55.68|-1.802|69|541|GB|1600
Zugspitze|47.421|10.985|66|539|AT DE
Kauaʻi|22.07|-159.498|69|539|US|30000
Lake Peigneur|29.981|-91.983|68|538|US|1700
Isles of Scilly|49.92|-6.3|100|538|GB|3200
Stamford Bridge|51.4817|-0.1911|30|536|GB
Mojave Desert|35.008|-115.475|70|534|US|280000
Forest Lawn Memorial Park|34.1242|-118.2419|45|534|US
Mariana Islands|16.7|145.78|100|534|US|26000
Ulm Minster|48.3986|9.9925|8|534|DE
Circuit de Spa-Francorchamps|50.4372|5.9714|31|534|BE
Ecstasy of Saint Teresa|41.9047|12.4942|89|529|IT
Stadio Olimpico|41.9339|12.4547|30|528|IT
Château de Chambord|47.6161|1.5172|20|528|FR
Tokyo Imperial Palace|35.6825|139.7521|19|527|JP
London Bridge|51.5081|-0.0878|37|527|GB
Kremlin Wall Necropolis|55.7538|37.6193|45|527|RU
Grande Arche|48.8928|2.2358|11|526|FR
Palmyra|34.56|38.2672|81|525|SY
St Mark's Basilica|45.4344|12.3397|1|523|IT
Guggenheim Museum Bilbao|43.2688|-2.9341|33|523|ES
South Georgia|-54.317|-36.65|69|523|GB|49000
La Palma|28.66|-17.86|69|520|ES|21000
Cahokia|38.6539|-90.0644|77|520|US|3200
Hebrides|58|-7|100|519|GB|68000
National September 11 Memorial & Museum|40.7114|-74.0136|33|518|US
Richat Structure|21.124|-11.402|60|518
Stromboli|38.804|15.223|69|518|IT|2800
Burj Al Arab|25.1414|55.1853|92|517|AE
Cave of the Patriarchs|31.5247|35.1108|10|516
Circus Maximus|41.8859|12.4857|81|515|IT
London Eye|51.5033|-0.1197|39|513|GB|180
London Stadium|51.5386|-0.0164|30|513|GB
Aeolian Islands|38.497|14.936|100|512|IT|8600
Masada|31.3156|35.3539|15|512
Museo del Prado|40.4139|-3.6922|33|511|ES
Tomb of Tutankhamun|25.7404|32.6014|87|511|EG
Prague Castle|50.09|14.4|18|511|CZ
Gethsemane|31.7794|35.2394|76|510
Cape Cod|41.7|-70.033|64|510|US|24000
Tsushima Island|34.417|129.333|69|507|JP|21000
Salton Sea|33.338|-115.839|68|505|US|24000
Dolmabahçe Palace|41.0394|29.0017|19|505|TR
United States Triumphal Arch|38.8856|-77.06|11|505|US
Devils Tower|44.59|-104.715|66|505|US
Palace of the Parliament|44.4275|26.0875|19|504|RO
Palais Garnier|48.8719|2.3317|26|504|FR
Flatiron Building|40.7411|-73.9897|93|503|US
Kyiv Pechersk Lavra|50.4341|30.5583|7|502|UA
Qeshm Island|26.77|55.77|69|501|IR|30000
Minamitorishima|24.287|153.981|69|500|JP|970
Smithsonian Institution|38.8889|-77.026|33|498|US
Chang'an|34.3083|108.8583|81|498
Lake Tanganyika|-6.1|29.5|68|497|BI CD TZ ZM|150000
Ellis Island|40.699|-74.04|69|496|US|360
Hawaiʻi|19.59|-155.435|69|496|US|82000
Library of Congress|38.8886|-77.0047|32|495|US
Shaolin Monastery|34.5071|112.9357|7|494|CN
El Escorial|40.5892|-4.1478|7|492|ES
Mindanao|7.5|125|69|492|PH|250000
Marquesas Islands|-8.9|-139.6|100|492|FR|25000
Ise Shrine|34.455|136.7258|6|490|JP
Appian Way|41.841|12.533|106|489|IT
Bougainville Island|-6.244|155.384|69|489|PG|77000
Plenitude Arena|48.8957|2.2296|30|488|FR
Gordie Howe International Bridge|42.2875|-83.0978|37|487|CA US
Clarence House|51.504|-0.1385|19|486|GB
Antigua|17.085|-61.8|69|486|AG|13000
Niʻihau|21.9|-160.167|69|486|US|11000
Headquarters of the United Nations|40.7496|-73.9674|93|483|US
Andaman Islands|12.5|92.75|100|483|IN|64000
Ben Nevis|56.797|-5.004|66|482|GB
Saint Catherine's Monastery|28.5558|33.9756|7|481|EG
Monastic community of Mount Athos|40.2619|24.2442|7|481|GR
Ryukyu Islands|26.333|127.749|100|480|JP|55000
Annapurna|28.596|83.82|66|479|NP
Red Square|55.7542|37.62|71|479|RU
Strasbourg Cathedral|48.5819|7.7511|1|479|FR
Saint Thomas, U.S. Virgin Islands|18.353|-64.937|69|478|US|7200
Hạ Long Bay|20.9|107.2|106|477|VN
Charles Bridge|50.0864|14.4119|37|475|CZ
Uffizi|43.7683|11.2553|19|475|IT
7 World Trade Center|40.7133|-74.012|40|473|US|290
Mount Tambora|-8.245|117.993|51|472|ID
World Trade Center|40.7117|-74.0125|95|472|US
Trafalgar Square|51.5081|-0.1281|71|471|GB
Hohenzollern Castle|48.3236|8.9674|18|469|DE
Atomium|50.895|4.3414|103|469|BE
Seville Cathedral|37.3857|-5.9931|1|469|ES
Royal Albert Hall|51.501|-0.1775|27|469|GB
Tokyo Disneyland|35.6328|139.8806|22|468|JP|400000
Lampedusa|35.515|12.58|69|468|IT|3600
Hofburg|48.2064|16.3653|18|467|AT
Pergamon|39.1167|27.1833|81|467|TR
Pamukkale|37.9236|29.1223|50|467|TR|320
Lincoln Financial Field|39.9009|-75.1678|30|467|US
Chauvet Cave|44.3881|4.4161|46|466|FR|2900
Mykonos|37.446|25.329|69|466|GR|8200
Sigiriya|7.957|80.76|106|466|LK
Sainte-Chapelle|48.8554|2.345|8|465|FR
Reims Cathedral|49.2539|4.0342|1|464|FR
Rügen|54.45|13.4|69|463|DE|24000
Temple of Heaven|39.8822|116.4066|9|463|CN
Vajont Dam|46.2672|12.3292|38|463|IT
Marina Bay Sands|1.2825|103.86|92|462|SG
Rockefeller Center|40.7586|-73.9792|95|461|US
Fushimi Inari-taisha|34.9672|135.7734|6|460|JP
Taklamakan Desert|38.9|82.2|70|460|CN|400000
Çatalhöyük|37.6675|32.8283|81|460|TR
Dodecanese|36.45|27.3|100|458|GR|42000
Chimborazo|-1.469|-78.817|51|458|EC
Isle of Skye|57.35|-6.3|69|457|GB|33000
Hormuz Island|27.067|56.46|69|456|IR|5400
Chartres Cathedral|48.4478|1.4878|1|455|FR
Galata Tower|41.0256|28.9742|41|455|TR|130
Tokyo Dome|35.7056|139.7519|30|452|JP
Salar de Uyuni|-20.333|-67.7|68|452|BO|82000
Kensington Palace|51.5053|-0.1883|19|451|GB
Millennium Stadium|51.4781|-3.1825|30|450|GB
Süleymaniye Mosque|41.0161|28.9639|2|450|TR
Ko Samui|9.5|100|69|448|TH|12000
Stelvio Pass|46.53|10.454|67|447|IT
Royal Palace of Madrid|40.418|-3.7143|19|447|ES
Virgin Islands|18.2|-64.8|100|446|GB|20000
Karnak|25.7183|32.6583|9|445|EG
St. Vitus Cathedral|50.0908|14.4006|1|445|CZ
Ionian Islands|37.8|20.7|100|444|GR|38000
Kalahari Desert|-23|22|70|444|AO BW NA ZA|400000
Lake Ladoga|60.843|31.46|68|444|RU|110000
Prora|54.4396|13.5667|88|443|DE
Mount Saint-Michel|48.636|-1.511|69|443|FR|1600
Palatine Hill|41.8883|12.4869|81|441|IT
Daikin Park|29.7569|-95.3556|30|441|US
Hans Island|80.826|-66.458|69|440|CA|890
Beşiktaş Stadium|41.0392|28.9942|30|439|TR
Gateway Arch|38.6246|-90.185|77|439|US
Zanzibar Archipelago|-5.643|39.545|100|439|TZ|41000
Florida Keys|24.667|-81.583|100|438|US|15000
Hyperion|41.205|-124.0167|59|438|US
Bornholm|55.125|14.917|69|438|DK|19000
Hungarian Parliament Building|47.5069|19.0456|90|438|HU
Plaza Hotel|40.7645|-73.9744|92|437|US
Gyeongbokgung|37.5799|126.9768|19|436|KR
Action Park|41.1906|-74.5075|22|436|US
Westfalenstadion|51.4925|7.4517|30|436|DE
Baalbek|34.0154|36.2006|81|436|LB
Estadio Centenario|-34.8944|-56.1528|30|435|UY
Ischia|40.731|13.896|69|435|IT|5400
Olympia, Greece|37.6383|21.63|81|435|GR
Tokyo Station|35.6808|139.7669|78|435|JP
Karakorum|47.1975|102.8238|81|434|MN
Trajan's Column|41.8958|12.4842|81|433|IT
Potala Palace|29.6578|91.1169|19|433|CN
Kīlauea|19.421|-155.287|51|432|US
Élysée Palace|48.8703|2.3164|19|432|FR
Belém Tower|38.6914|-9.2158|16|431|PT
Eltz Castle|50.205|7.3367|18|431|DE
Santa Catalina Island|33.383|-118.418|69|430|US|11000
Red Fort|28.6558|77.2403|16|429|IN
Grand Central Terminal|40.7528|-73.9772|78|429|US
Mount Paektu|40.94|126.83|51|428|CN KP
Maui|20.77|-156.268|69|427|US|35000
Allegiant Stadium|36.0908|-115.183|30|426|US
Grossglockner|47.075|12.694|66|425|AT
Kinkaku-ji|35.0395|135.7285|9|424|JP
Sepang International Circuit|2.7606|101.7375|31|424|MY
Gehenna|31.7692|35.2281|45|423
Djerba|33.784|10.883|69|423|TN|18000
Alamut Castle|36.4447|50.5861|18|422|IR
Los Angeles Memorial Coliseum|34.0142|-118.2878|30|422|US
Château d'If|43.2799|5.3251|15|421|FR
Aswan High Dam|23.9714|32.8802|38|421|EG
Microsoft campus|47.6396|-122.1285|95|420|US
Lake Pontchartrain Causeway|30.1997|-90.1228|37|420|US
Stadio Giuseppe Sinigaglia|45.8139|9.0722|30|420|IT
Valley of the Fallen|40.6414|-4.1569|95|419|ES
Highclere Castle|51.3267|-1.3614|18|419|GB
Issyk-Kul|42.417|77.25|68|419|KG|63000
Padmanabhaswamy Temple|8.4828|76.9436|9|418|IN
La Bombonera|-34.6356|-58.3646|30|418|AR
Basilica of Saint Paul Outside the Walls|41.8586|12.4772|8|416|IT
Ctesiphon|33.0936|44.5806|81|416|IQ
Forest Lawn Memorial Park|34.145|-118.32|45|416|US
Cathedral of Christ the Saviour|55.7444|37.6056|1|415|RU
Silverstone Circuit|52.075|-1.0167|31|413|GB
Monza Circuit|45.6206|9.2894|31|413|IT
Museum of Modern Art|40.7614|-73.9776|33|413|US
The Rape of Proserpina|41.914|12.492|89|413|IT
The O2 Arena|51.5029|0.0032|30|413|GB
Suzuka Circuit|34.8417|136.5389|31|412|JP
Wrangel Island|71.233|-179.4|69|412|RU|70000
Byblos|34.1195|35.6468|81|411|LB
Wieliczka Salt Mine|49.9831|20.0557|96|411|PL|2500
Gozo|36.045|14.259|69|411|MT|6500
Guadalcanal|-9.59|160.235|69|410|SB|58000
Kiyomizu-dera|34.9948|135.785|9|409|JP
Susa|32.1894|48.2561|81|409|IR
Hollywood Sign|34.1341|-118.3217|103|409|US
Al-Aqsa|31.778|35.236|10|407
Lake Erie|42.25|-81|68|407|CA US|130000
Mauna Loa|19.483|-155.6|51|406|US
Monument Valley|36.983|-110.1|97|406|US
Belvedere, Vienna|48.1934|16.3805|19|405|AT
Pont du Gard|43.9473|4.5355|36|403|FR
Lakhta Center|59.987|30.1781|40|403|RU|600
Yankee Stadium|40.8296|-73.9264|30|403|US
Hassan II Stadium|33.6782|-7.2743|30|403|MA
Anak Krakatoa|-6.098|105.426|69|402|ID|1400
Madame Tussauds|51.5228|-0.1552|33|401|GB
Hiroshima Peace Memorial|34.3956|132.4536|88|400|JP
Vancouver Island|49.633|-125.7|69|400|CA|140000
Legislative Yuan|25.0442|121.5197|90|400|TW
Apostolic Palace|41.9036|12.4564|19|399|VA
Globe Theatre|51.5067|-0.0947|28|399|GB
Lānaʻi|20.825|-156.92|69|398|US|15000
Epcot|28.371|-81.55|22|398|US|890
Lake District|54.5|-3.167|106|396|GB
Alcázar of Seville|37.3844|-5.9912|17|396|ES
Caribbean Netherlands|12.183|-68.233|100|395|NL|14000
La Brea Tar Pits|34.0631|-118.3558|33|395|US
Classical Athens|37.9722|23.7222|81|395|GR
Europa-Park|48.2683|7.7208|22|395|DE|780
Fernsehturm Berlin|52.5208|13.4094|41|394|DE|480
Universal Studios Japan|34.6647|135.433|22|394|JP|590
Las Vegas Strip|36.12|-115.1725|75|394|US
Santiago de Compostela Cathedral|42.8806|-8.5444|1|394|ES
Zealand|55.57|11.89|69|393|DK|67000
Tortuga|20.04|-72.79|69|393|HT|11000
Shoes on the Danube Bank|47.5039|19.0448|88|393|HU
Villa Park|52.5092|-1.8847|30|392|GB
Pierce Brothers Westwood Village Memorial Park and Mortuary|34.0583|-118.4411|45|392|US
Sanssouci|52.4033|13.0386|19|392|DE
Ryugyong Hotel|39.0367|125.7308|92|392|KP
Mount Kosciuszko|-36.456|148.264|66|391|AU
Centre Pompidou|48.8606|2.3522|35|391|FR
Great Salt Lake|41.167|-112.583|68|390|US|53000
Solomon R. Guggenheim Museum|40.7831|-73.9589|33|390|US
Circuit de Monaco|43.7347|7.4206|31|390|MC
Rams Park|41.1034|28.991|30|389|TR
Selhurst Park|51.3983|-0.0856|30|389|GB
Venkateswara Temple, Tirumala|13.6831|79.3469|9|389|IN
Franz Josef Land|80.567|54.783|100|389|RU|100000
Negev|30.5|34.917|70|388|IL|91000
Capernaum|32.8811|35.575|81|388
Cave of Altamira|43.3769|-4.1197|46|388|ES|320
Sark|49.433|-2.361|69|387|GB|1900
Ajanta Caves|20.5534|75.7005|9|386|IN
Grand Egyptian Museum|29.9936|31.1197|33|386|EG
Juventus Stadium|45.1096|7.6412|30|386|IT
Canal du Midi|43.611|1.418|106|385|FR
Edinburgh Castle|55.9487|-3.2007|18|384|GB
Mont Ventoux|44.167|5.283|66|384|FR
Lorelei|50.139|7.729|66|384|DE
Spanish Steps|41.9061|12.4828|72|383|IT
Tarawa|1.433|173|69|383|KI|4500
Pyramid of Djoser|29.8711|31.2167|12|383|EG
Luzhniki Stadium|55.7158|37.5536|30|382|RU
Michigan Stadium|42.2658|-83.7486|30|382|US
Spratly Islands|10|114|100|381||3800
Lincoln Memorial|38.8893|-77.0501|88|381|US
Waldorf Astoria New York|40.7567|-73.9739|92|380|US
Tour Montparnasse|48.8421|2.322|40|380|FR|270
Walls of Constantinople|41.0181|28.9233|84|380|TR
Qutb Minar|28.5244|77.1852|41|378|IN|130
Euboea|38.5|24|69|377|GR|48000
Golestan Palace|35.6797|51.4203|19|376|IR
Wrigley Field|41.9481|-87.6556|30|376|US
Mount Damavand|35.955|52.109|51|376|IR
Lotte World Tower|37.5125|127.1025|40|376|KR|720
Prince Moulay Abdellah Stadium|33.9599|-6.8891|30|375|MA
Walhalla|49.0315|12.2241|88|374|DE
Umayyad Mosque|33.5114|36.3067|2|374|SY
Mount Hermon|33.4|35.85|66|374
Lhotse|27.962|86.933|66|374|CN NP
Caesars Superdome|29.9508|-90.0811|30|374|US
St James's Palace|51.5047|-0.1378|19|374|GB
Dodger Stadium|34.0736|-118.24|30|374|US
The Gherkin|51.5144|-0.0803|40|373|GB|230
Luzon|16|121|69|372|PH|270000
Monte Cassino|41.49|13.814|66|371|IT
Outer Hebrides|57.76|-7.02|100|370|GB|44000
Chatsworth House|53.2278|-1.61|33|368|GB
ABC islands|12.167|-69|100|368|NL|24000
Johan Cruyff Arena|52.3142|4.9419|30|368
Doge's Palace|45.4337|12.3404|19|367|IT
Palace of Fontainebleau|48.4022|2.7006|19|367|FR
Central Park Tower|40.7663|-73.9809|40|367|US|610
Île de Ré|46.2|-1.417|69|367|FR|7400
Somnath Temple|20.888|70.4014|9|366|IN
Imam Reza Shrine|36.288|59.6157|13|366|IR
L'Anse aux Meadows|51.5953|-55.5312|81|365|CA
Roosevelt Island|40.763|-73.949|69|365|US|620
Puncak Jaya|-4.083|137.183|66|365|ID
Canterbury Cathedral|51.2798|1.083|1|365|GB
St George's Chapel, Windsor Castle|51.4836|-0.6069|8|364|GB
Itsukushima Shrine|34.2958|132.3201|6|364|JP
Sedlec Ossuary|49.962|15.2883|8|364|CZ
Naxos|37.083|25.467|69|363|GR|17000
Yad Vashem|31.7744|35.1772|32|363
Capitoline Wolf|41.8933|12.4836|89|362|IT
Lake Toba|2.67|98.888|68|362|ID|27000
Patmos|37.325|26.542|69|362|GR|4700
Tōdai-ji|34.6892|135.8397|9|361|JP
Ziggurat of Ur|30.9625|46.1025|12|361|IQ
Lençóis Maranhenses National Park|-2.483|-43.133|65|361|BR|32000
Vredefort impact structure|-27|27.5|58|359|ZA|14000
Hampton Court Palace|51.4034|-0.3375|19|359|GB
Transfăgărășan|45.59|24.628|67|359|RO
Pella|40.76|22.5256|81|359|GR
Mount of Olives|31.778|35.246|66|358
Edo Castle|35.6883|139.7544|18|358|JP
Plaza de España, Seville|37.3771|-5.9869|71|357|ES
Le Puy du Fou|46.8933|-0.9319|22|357|FR|590
New York Penn Station|40.7506|-73.9939|78|357|US
Palace of Culture and Science|52.2317|21.0064|19|356|PL
Fort Boyard|45.9996|-1.2139|16|356|FR
Fenway Park|42.3464|-71.0975|30|355|US
Langkawi|6.35|99.8|100|355|MY|17000
Sazan|40.495|19.28|69|355|AL IT|1800
Six Flags Great America|42.3675|-87.9344|23|355|US|840
Meteor Crater|35.0281|-111.0233|58|354|US|840
Paestum|40.42|15.0056|81|354|IT
Estádio da Luz|38.7528|-9.1847|30|354|PT
Kainchi Dham|29.4225|79.5125|8|354|IN
Miletus|37.5302|27.2784|81|353|TR
Bolshoi Theatre|55.7603|37.6186|28|353|RU
Sonoran Desert|32.26|-112.926|70|353|MX US|400000
Itaipu Dam|-25.4078|-54.59|38|353|BR PY
Stari Most|43.3373|17.815|37|352|BA
Hollywood Forever Cemetery|34.0889|-118.3194|45|352|US
Cloud Gate|41.8827|-87.6233|89|351|US
Popocatépetl|19.023|-98.623|51|351|MX
Saint Croix|17.732|-64.748|69|350|US|12000
Imperial Crypt|48.2056|16.3697|87|349|AT
Jerónimos Monastery|38.6978|-9.2056|7|349|PT
Białowieża Forest|52.75|23.95|98|349|BY PL|33000
Thermopylae|38.7956|22.5367|81|348|GR
Eiger|46.578|8.005|66|348|CH
Baffin Island|68|-70|69|348|CA|400000
Crazy Horse Memorial|43.8368|-103.6244|88|347|US
Crater Lake|42.944|-122.107|68|347|US|5800
Space Needle|47.6204|-122.3491|41|347|US|240
Tropicana Field|27.7683|-82.6533|30|347|US
Tikal|17.2221|-89.6236|81|345|GT
Spitsbergen|78.75|16|69|345|NO|160000
Saint Kitts|17.32|-62.747|69|345|KN|11000
Ostankino Tower|55.8197|37.6117|41|345|RU|700
LoanDepot Park|25.7781|-80.2197|30|344|US
Aachen Cathedral|50.7747|6.0839|1|344|DE
Merv|37.6628|62.1925|81|344|TM
Delos|37.389|25.269|69|344|GR|1500
Milos|36.744|24.423|69|344|GR|9800
Saint Isaac's Cathedral|59.934|30.3059|1|344|RU
Konark Sun Temple|19.8874|86.0946|9|344|IN
Rogers Centre|43.6414|-79.3892|29|343|CA
Mount Pinatubo|15.13|120.35|51|343|PH
Arch of Titus|41.8907|12.4886|11|342|IT
Elgin Marbles|51.5192|-0.1283|89|341
Louvre Palace|48.861|2.3359|19|341|FR
Atatürk Olympic Stadium|41.0745|28.7657|30|341|TR
Alexandra Palace|51.5942|-0.1308|28|341|GB
Dune of Pilat|44.59|-1.212|98|341|FR|1600
Château de Chenonceau|47.325|1.0706|20|340|FR
Palazzo Vecchio|43.7694|11.2561|19|339|IT
Sutton Hoo|52.0897|1.3389|81|339|GB
Lake Ohrid|41.033|20.717|68|338|AL MK|15000
Fontana dei Quattro Fiumi|41.899|12.4731|43|338|IT
Outer Banks|35.567|-75.468|100|338|US
Barcelona Cathedral|41.3839|2.1764|1|337|ES
Shinjuku Station|35.6908|139.7003|78|337|JP
Melbourne Cricket Ground|-37.8199|144.9834|30|337|AU
Vondelkerk|52.3611|4.8736|8|337
Sanxingdui|30.9937|104.1998|81|337|CN
Sněžka|50.736|15.74|66|337|CZ PL
Malta|35.883|14.45|69|336|MT|13000
Hong Kong–Zhuhai–Macau Bridge|22.2824|113.775|37|335|CN
Seven Sisters|55.7031|37.5303|40|335|RU SU|310
Bosphorus Bridge|41.0456|29.034|37|335|TR
Angkor|13.4333|103.8333|81|334|KH
El Hierro|27.75|-18|69|334|ES|13000
La Scala|45.4673|9.1888|26|334|IT
Memorial to the Murdered Jews of Europe|52.5139|13.3789|88|334|DE
Lake Chad|13.098|14.534|68|333|CM NE NG TD|31000
Berlin Palace|52.5175|13.4028|19|333|DE
Temple of Literature, Hanoi|21.0286|105.8356|9|332|VN
Cliffs of Moher|52.9361|-9.4708|63|332|IE
Nalanda mahavihara|25.1368|85.4438|7|332|IN
Pantanal|-17.4|-57.5|106|332|BO BR PY
Santa Croce, Florence|43.7685|11.2627|8|332|IT
La Gomera|28.115|-17.225|69|331|ES|15000
Imola Circuit|44.3411|11.7133|31|331|IT
Sylt|54.9|8.333|69|331|DE|8000
Broadway|40.7701|-73.9821|75|330|US
Summer Palace|39.9975|116.2689|19|330|CN
Trinidad|10.461|-61.249|69|330|TT|55000
Tour Triangle|48.8317|2.2858|40|330|FR|230
Hearst Castle|35.6853|-121.1678|18|330|US
Googleplex|37.4221|-122.0844|95|330|US
Victoria and Albert Museum|51.4969|-0.1716|33|330|GB
Piazza Navona|41.8987|12.4732|71|330|IT
Tulum|20.2147|-87.4289|81|329|MX
Corinth|37.9058|22.8787|81|327|GR
Mackinac Island|45.861|-84.631|69|327|US|2500
Sardinia|40.05|9.083|69|327|IT|120000
Brihadisvara Temple|10.7831|79.1325|9|327|IN
Flores|-8.715|121.496|69|327|ID|93000
Kamakhya Temple|26.1664|91.7055|9|326|IN
Lake Biwa|35.255|136.08|68|326|JP|21000
Ikaria|37.583|26.167|69|326|GR|13000
Diocletian's Palace|43.5081|16.4383|19|325|HR
Rub' al Khali|20|50|70|325|AE OM SA YE|400000
Ram Mandir|26.7956|82.1943|9|325|IN
Great Zimbabwe|-20.27|30.933|81|325|ZW
Diomede Islands|65.767|-168.994|100|325|RU US|4900
São Miguel Island|37.8|-25.5|69|324|PT|22000
Palace of Zarzuela|40.4828|-3.8014|19|324|ES
Panathenaic Stadium|37.9683|23.7411|30|323|GR
Lake Vostok|-77.5|106|68|322||95000
Bletchley Park|51.9981|-0.7411|77|322|GB
Western Ghats|10.17|77.061|106|322|IN
Danjiang Bridge|25.1753|121.4178|37|322|TW
Novodevichy Cemetery|55.7247|37.5542|45|321|RU
Hampden Park|55.8259|-4.252|30|321|GB
Indianapolis Motor Speedway|39.7949|-86.2348|31|320|US
Usedom|53.933|14.083|69|320|DE PL|17000
Pavlov's House|48.7161|44.5314|88|320|RU
FNB Stadium|-26.2348|27.9824|30|320|ZA
Mount Erebus|-77.533|167.283|51|320
St Michael's Mount|50.117|-5.478|69|319|GB|390
Roatán|16.383|-86.418|69|318|HN|9100
Shuri Castle|26.217|127.7195|18|318|JP
Sensō-ji|35.7146|139.7966|9|317|JP
Veryovkina Cave|43.3961|40.3536|46|317||320
Mayon|13.257|123.685|51|316|PH
Ani|40.5075|43.5728|15|316|TR
Hydra|37.335|23.473|69|316|GR|5600
Lemnos|39.917|25.25|69|316|GR|17000
Montserrat|41.605|1.811|66|316|ES
Peñón de Vélez de la Gomera|35.1722|-4.2997|16|315|ES
Nationalarenan|59.3725|18|30|315|SE
Lombok|-8.631|116.317|69|315|ID|59000
Rijksmuseum|52.36|4.8853|33|314
Arch of Constantine|41.8898|12.4906|11|314|IT
Berlin Victory Column|52.5145|13.3501|88|314|DE
Pitcairn Island|-25.071|-130.104|69|314|GB|1700
Lake Texcoco|19.5|-98.99|68|313|MX|36000
Thasos|40.694|24.661|69|312|GR|16000
Ranganathaswamy Temple, Srirangam|10.8621|78.6901|9|312|IN
Coventry Building Society Arena|52.4481|-1.4956|30|312|GB
Golden Horn|41.029|28.961|68|312|TR|3200
Ponte Vecchio|43.768|11.2532|37|312|IT
Mount Roraima|5.142|-60.764|66|311|BR GY VE
Lumbini|27.481|83.276|106|311|NP
Montecristo|42.333|10.317|69|311|IT|2600
Şükrü Saracoğlu Stadium|40.9875|29.0367|30|310|TR
Death Valley National Park|36.45|-116.85|65|310|US|93000
Lusail Stadium|25.4209|51.4904|30|310|QA
Sublime Porte|41.0111|28.9781|89|310|TR
Smyrna|38.4186|27.1428|81|310
Nikumaroro|-4.68|-174.517|69|310|KI|1600
Cape Canaveral|28.456|-80.528|64|310|US
Ellora Caves|20.0264|75.1792|46|309|IN|320
Okinotori|20.422|136.09|69|309|JP|320
St James' Park|54.9756|-1.6217|30|308|GB
Sforza Castle|45.471|9.1797|18|308|IT
Bioko|3.5|8.7|69|308|GQ|35000
Elbphilharmonie|53.5414|9.9842|27|308|DE
Vatican Museums|41.9064|12.4544|33|307|VA
Table Mountain|-33.962|18.414|66|307|ZA
Brenner Pass|47.007|11.507|67|307|AT IT
Unguja|-6.134|39.316|69|306|TZ|32000
Floreana Island|-1.298|-90.434|51|306|EC
Joshua Tree National Park|33.748|-115.819|65|304|US|45000
Lake Bled|46.364|14.095|68|304|SI|960
Kiritimati|1.85|-157.4|69|303|KI|16000
Basilica of Saint Francis of Assisi|43.0748|12.6058|8|303|IT
Circuit de la Sarthe|47.9499|0.2075|31|303|FR
Hattusa|40.0197|34.6153|81|303|TR
Mount Washington|44.271|-71.303|66|303|US
Grand Canal|30.261|120.224|106|302|CN
Wat Arun|13.7437|100.4889|7|302|TH
Bamburgh Castle|55.6094|-1.711|18|302|GB
Red Bull Ring|47.2197|14.7647|31|300|AT
Tel Megiddo|32.5853|35.1844|81|300
St. Peter's Square|41.9022|12.4572|71|300|VA
Basilica of San Vitale|44.4206|12.1964|8|299|IT
111 West 57th Street|40.7649|-73.9775|40|299|US|570
Meenakshi Temple|9.9197|78.1194|9|299|IN
Stade Vélodrome|43.2692|5.3949|30|298|FR
Luxor Obelisks|48.8655|2.3211|88|298|FR
Hōryū-ji|34.6144|135.7342|9|298|JP
Nijō Castle|35.0142|135.7475|18|298|JP
Methuselah|37.3853|-118.177|59|297|US
Huajiang Canyon Bridge|25.7047|105.5881|37|297|CN
Old Summer Palace|40.012|116.3068|19|297|CN
Bibliothèque nationale de France|48.8336|2.3758|32|297|FR
Akihabara|35.6983|139.7731|75|297|JP
Kruger National Park|-24.011|31.485|65|296|ZA|110000
Sydney Harbour Bridge|-33.8522|151.2107|37|296|AU
Hyde Park, London|51.5086|-0.1636|77|295|GB|940
The Little Mermaid|55.6929|12.5993|89|295|DK
Moses|41.8938|12.4933|89|295|IT
Anglesey|53.294|-4.377|69|295|GB|22000
Piccadilly Circus|51.51|-0.1344|74|295|GB
Castel del Monte, Apulia|41.0848|16.2709|33|294|IT
Matsumoto Castle|36.2389|137.9692|18|294|JP
Woolworth Building|40.7124|-74.0082|40|293|US|310
432 Park Avenue|40.7617|-73.9719|40|293|US|550
Palazzo Pitti|43.7652|11.25|33|292|IT
Hassan II Mosque|33.6073|-7.6326|2|292|MA
Namib|-23|15|70|292|NA|230000
Krak des Chevaliers|34.7569|36.2947|17|292|SY
St. Patrick's Cathedral|40.7586|-73.9764|1|291|US
Rouen Cathedral|49.4402|1.095|1|291|FR
Baths of Caracalla|41.8803|12.4928|81|291|IT
Lincoln Cathedral|53.2344|-0.5361|1|291|GB
Cotton Bowl|32.7797|-96.7597|30|290|US
Mammoth Cave National Park|37.187|-86.101|65|290|US|12000
King Baudouin Stadium|50.8957|4.3341|30|290|BE
Church of the Nativity|31.7043|35.2076|8|290
Aegina|37.73|23.49|69|289|GR|7500
Basilica of Our Lady of Peace|6.8111|-5.2969|8|289|CI
Holyrood Palace|55.9527|-3.1723|19|289|GB
Rodrigues|-19.72|63.42|69|289|MU|8400
Meiji Shrine|35.6761|139.6992|6|289|JP
Althorp|52.2802|-1.0021|33|289|GB
El Castillo, Chichen Itza|20.6829|-88.5686|9|288|MX
Mount Shasta|41.409|-122.195|51|288|US
The Viper Room|34.0905|-118.3847|29|287|US
Domus Aurea|41.8914|12.4953|19|287|IT
Curonian Spit|55.2744|20.9708|55|286|LT RU|15000
Thar Desert|26.984|71.002|70|286|IN PK|360000
Mamayev Kurgan|48.7414|44.5353|88|285|RU
Eyjafjallajökull|63.633|-19.6|52|284|IS|3000
MHPArena|48.7922|9.2319|30|284|DE
Caesars Palace|36.1165|-115.174|29|284|US
Kashi Vishwanath Temple|25.3108|83.0106|9|284|IN
Alba Longa|41.7469|12.6503|81|283|IT
Oak Island|44.514|-64.294|69|282|CA|600
Ojos del Salado|-27.11|-68.541|66|282|AR CL
Yushan|23.47|120.957|66|282|TW
Apollo and Daphne|41.9139|12.4919|89|282|IT
National Baseball Hall of Fame and Museum|42.7|-74.9233|33|282|US
Ellesmere Island|79.833|-78|69|282|CA|350000
Basilica of Our Lady of Guadalupe|19.4844|-99.1172|8|281|MX
270 Park Avenue|40.7558|-73.9754|40|281|US|550
North Cape|71.172|25.784|64|281|NO
Khajuraho Group of Monuments|24.8522|79.9222|9|281|IN
1915 Çanakkale Bridge|40.3399|26.6367|37|281|TR
Palma Cathedral|39.5675|2.6481|1|280|ES
Lion-man of Hohlenstein-Stadel|48.5493|10.1729|89|280|DE
Chatham Islands|-44|-176.5|100|280|NZ|25000
Circuit de Barcelona-Catalunya|41.57|2.2611|31|280|ES
Saint Sophia Cathedral, Kyiv|50.4528|30.5144|1|279|UA
Magic Kingdom|28.4186|-81.5811|22|279|US|530
Anoeta Stadium|43.3014|-1.9736|30|279|ES
Olympiastadion|48.1731|11.5467|30|279|DE
Scrovegni Chapel|45.4118|11.8795|8|279|IT
Nicaea|40.429|29.7195|81|278|TR
Luxor Temple|25.7|32.6392|9|278|EG
Sicily|37.567|14.267|69|278|IT|130000
Fukuoka Art Museum|33.5838|130.3795|33|278|JP
Fernando de Noronha|-3.855|-32.425|100|278|BR|4100
Utøya|60.024|10.248|69|278|NO|320
Plitvice Lakes National Park|44.88|15.616|65|278|HR|14000
Quba Mosque|24.4392|39.6172|2|277|SA
Palm Jumeirah|25.117|55.134|69|277|AE|1900
Sabarimala Temple|9.4375|77.0805|9|277|IN
White Cliffs of Dover|51.1347|1.3571|63|277|GB
25 de Abril Bridge|38.6942|-9.1781|37|277|PT
Banff National Park|51.167|-115.55|65|276|CA|65000
Lake Maracaibo|9.816|-71.557|68|276|VE|92000
Al-Baqi Cemetery|24.4669|39.6164|45|276|SA
Iron Gates|44.671|22.53|97|276|RO RS
Danube Delta|45.2|29.5|106|276|RO UA
Chapultepec Castle|19.4206|-99.1817|18|276|MX
Verrazzano–Narrows Bridge|40.6064|-74.0456|37|276|US
33 Thomas Street|40.7165|-74.0059|40|276|US|220
Hang Sơn Đoòng|17.4569|106.2875|46|275|VN|320
Tartessos|37|-6.2|81|275|ES
Verdon Gorge|43.738|6.364|53|275|FR|3000
Buda Castle|47.4961|19.0397|18|275|HU
Izumo-taisha|35.4019|132.6854|6|275|JP
Lake Mead|36.25|-114.39|68|274|US|20000
Hong Kong Island|22.255|114.195|69|274|CN|7200
Quirinal Palace|41.9|12.4875|19|274|IT
Circuit of the Americas|30.1328|-97.6411|31|274|US
SpaceX Starbase|25.9875|-97.1858|77|274|US
Mausoleum of Ruhollah Khomeini|35.5492|51.3665|13|274|IR
Arena AufSchalke|51.5545|7.0676|30|274|DE
Hermannsdenkmal|51.9117|8.8394|41|273|DE|130
India Gate|28.6129|77.2293|11|273|IN
San Mamés Stadium|43.2642|-2.9494|30|273|ES
Hoàn Kiếm Lake|21.029|105.853|68|273|VN|320
Veiled Christ|40.8492|14.2549|44|273|IT
Lake Iseo|45.712|10.072|68|273|IT|6500
Craven Cottage|51.475|-0.2217|30|273|GB
Red Bull Arena|51.3458|12.3481|30|273|DE
Berlin Cathedral|52.5192|13.4011|1|272|DE
Lake Powell|36.936|-111.484|68|272|US|21000
Sequoia National Park|36.565|-118.773|65|272|US|32000
Lake Inba|35.8|140.25|68|272|JP|2500
Shangdu|42.358|116.1852|81|272|CN
Antonine Wall|55.967|-4.067|81|272|GB
Stone Mountain|33.806|-84.145|66|271|US
Kumsusan Palace of the Sun|39.0633|125.7891|88|271|KP
Nidaros Cathedral|63.4269|10.3969|1|271|NO
South Island|-43.6|170.4|69|271|NZ|310000
Durupınar site|39.4406|44.2348|60|271|TR
National Gallery|51.5089|-0.1283|33|271|GB
Osborne House|50.7505|-1.27|33|270|GB
Saqqara|29.85|31.2333|45|270|EG
Sable Island|43.931|-59.918|69|270|CA|4700
Grand Ethiopian Renaissance Dam|11.2142|35.0931|38|270|ET
Torres del Paine National Park|-50.983|-72.966|65|270|CL|39000
Ralph Wilson Stadium|42.7736|-78.7869|30|270|US
Inaccessible Island|-37.303|-12.674|51|269|GB
Pikes Peak|38.841|-105.044|66|269|US
Erechtheion|37.9721|23.7265|9|269|GR
Waldstadion|50.0686|8.6453|30|269|DE
Copacabana, Rio de Janeiro|-22.967|-43.1807|55|269|BR|700
Platonic Academy|37.9924|23.7081|81|269|GR
Aiguille du Midi|45.879|6.888|66|269|FR
Frauenkirche, Dresden|51.0519|13.7417|8|269|DE
Cape Canaveral Space Force Station|28.4889|-80.5778|79|269|US
Canton Tower|23.1092|113.3191|41|269|CN|780
Cheong Wa Dae|37.5867|126.9749|19|269|KR
The Bund|31.238|121.4861|75|268|CN
Goodison Park|53.4389|-2.9664|30|268|GB
Bridge of Sighs|45.4341|12.3409|37|268|IT
Great Slave Lake|61.667|-114|68|268|CA|130000
Royal Observatory, Greenwich|51.4778|-0.0014|33|268|GB
Gangkhar Puensum|28.047|90.455|66|268|BT
Hotel Chelsea|40.7444|-73.9969|92|267|US
Karpathos|35.583|27.133|69|267|GR|14000
Tiwanaku|-16.5547|-68.6733|81|266|BO
Santa Maria Novella|43.7743|11.2494|8|266|IT
Fifth Avenue|40.7741|-73.9659|75|266|US
Pyramid of Khafre|29.976|31.131|12|266|EG
Monument of the Discoveries|38.6937|-9.2057|88|266|PT
Sumela Monastery|40.69|39.6583|7|266|TR
Amrum|54.651|8.342|69|266|DE|3600
Pena Palace|38.7878|-9.3906|19|265|PT
Lake Huron|44.593|-82.756|68|265|CA US|200000
Fort Sumter|32.7525|-79.8744|16|264|US
House of the Virgin Mary|37.9115|27.334|7|264|TR
Racecourse Ground|53.0519|-3.0036|30|264|GB
Alderney|49.715|-2.197|69|263|GB|2200
Wewelsburg|51.6068|8.6514|16|263|DE
Mausoleum of Augustus|41.9061|12.4764|13|263|IT
Batu Caves|3.2374|101.6839|46|263|MY|320
Santa Maria de Montserrat Abbey|41.5932|1.8371|7|263|ES
Mestalla Stadium|39.4747|-0.3583|30|263|ES
Kedarnath Temple|30.7333|79.0667|9|262|IN
Loire Valley|47.216|0.062|97|262|FR
Akashi Kaikyo Bridge|34.6164|135.0203|37|262|JP
Macquarie Island|-54.63|158.86|69|261|AU|59000
Augustus of Prima Porta|41.9065|12.4543|44|261|VA
Sacsayhuamán|-13.5078|-71.9822|81|261|PE
Samarra|34.1959|43.8857|81|261|IQ
Arunachalesvara Temple|12.2316|79.0672|9|261|IN
Lake Nyos|6.438|10.299|68|260|CM|1000
El Peñón de Guatapé|6.219|-75.179|66|260|CO
Twickenham Stadium|51.4561|-0.3417|30|260|GB
Vaux-le-Vicomte|48.5658|2.7142|20|260|FR
Waldstadion an der Kaiserlinde|49.3186|7.1217|30|260|DE
Cerne Abbas Giant|50.8137|-2.4747|81|260|GB
Astrodome|29.685|-95.4078|30|260|US
Chairman Mao Memorial Hall|39.901|116.3916|13|260|CN
Azuchi Castle|35.156|136.1394|18|260|JP
Nymphenburg Palace|48.1581|11.5036|19|260|DE
Behistun inscription|34.3904|47.4359|88|259|IR
Taj Mahal Palace Hotel|18.9216|72.8332|92|259|IN
Zion National Park|37.203|-112.988|65|259|US|20000
Leshan Giant Buddha|29.5469|103.7692|44|259|CN
Komodo|-8.577|119.451|69|259|ID|16000
Glacier National Park|48.755|-113.8|65|259|US|51000
Kish Island|26.535|53.975|69|259|IR|7700
Brocken|51.799|10.616|66|259|DE
Bocca della Verità|41.8881|12.4817|89|259|IT
Universal Studios Hollywood|34.1359|-118.3539|22|259|US
Lambeau Field|44.5014|-88.0622|30|258|US
Ponza|40.9|12.967|69|258|IT|2200
American Museum of Natural History|40.7808|-73.9744|33|258|US
Kythira|36.258|22.997|69|258|GR|13000
St Kilda, Scotland|57.815|-8.588|98|258|GB|2300
Delphic Oracle|38.4822|22.5011|81|258|GR
Dolby Theatre|34.1028|-118.3403|27|258|US
State Farm Stadium|33.5275|-112.2625|30|258|US
Hôtel Ritz Paris|48.868|2.3289|92|258|FR
National Palace Museum|25.1022|121.5486|33|257|TW
Lake Balkhash|46.541|74.879|68|257|KZ|110000
Louvre Pyramid|48.861|2.3359|12|257|FR
Kapustin Yar|48.5655|46.2952|79|257|RU
Wawel Castle|50.0544|19.9366|18|256|PL
Kunashir|44.07|145.77|69|256||31000
Grand Bazaar, Istanbul|41.0106|28.9679|73|256|TR
Nan Madol|6.842|158.332|69|256|FM|2100
Syros|37.45|24.9|69|256|GR|8100
Sakurajima|31.581|130.658|51|256|JP
Okavango Delta|-19.4|22.9|106|256|BW
Paros|37.05|25.183|69|255|GR|11000
Pro Football Hall of Fame|40.8211|-81.3978|33|255|US
Peleș Castle|45.3597|25.5428|18|255|RO
Tokyo DisneySea|35.6267|139.8881|22|255|JP|560
Empower Field at Mile High|39.7439|-105.02|30|255|US
Bodhi tree|24.6959|84.9915|59|255|IN
Santa Maria delle Grazie, Milan|45.4658|9.1711|8|254|IT
Aviva Stadium|53.335|-6.2283|30|254|IE
Lop Nur|40.167|90.583|68|254|CN|39000
Anne Frank House|52.3751|4.884|33|254
Mole Antonelliana|45.069|7.6932|33|253|IT
Estadio Benito Villamarín|37.3564|-5.9816|30|253|ES
Newgrange|53.6947|-6.4756|81|253|IE
Kumamoto Castle|32.8061|130.706|18|253|JP
Cedar Point|41.48|-82.6825|23|253|US
Ho Chi Minh Mausoleum|21.0367|105.8347|13|253|VN
Penghu|23.567|119.578|100|252|TW|9000
George Washington Bridge|40.8517|-73.9525|37|252|US
Aqueduct of Segovia|40.9479|-4.1178|36|252|ES
Alnwick Castle|55.4158|-1.7061|18|252|GB
Toubkal|31.062|-7.916|66|252|MA
Prambanan|-7.752|110.4912|5|250|ID
Hawa Mahal|26.924|75.8267|19|250|IN
Bataclan|48.8631|2.3708|28|250|FR
Croke Park|53.3608|-6.2511|30|250|IE
Northwest Stadium|38.9078|-76.8644|30|250|US
Hampi|15.3345|76.4622|81|250|IN
Mahakaleshwar Jyotirlinga|23.1828|75.7683|9|249|IN
Nou Mestalla|39.4894|-0.3964|30|249|ES
Grand Palace|13.7501|100.492|19|249|TH
Kunsthistorisches Museum|48.2039|16.3616|33|248|AT
Heliopolis|30.1295|31.2889|9|248|EG
Yonaguni|24.455|122.987|69|247|JP|4300
Cozumel|20.417|-86.917|69|247|MX|19000
Infant Jesus of Prague|50.0856|14.4033|44|247|CZ
Mount Nemrut|37.981|38.741|66|247|TR
30 Rockefeller Plaza|40.759|-73.9794|40|247|US|340
Sardis|38.4883|28.0403|81|247|TR
Amiens Cathedral|49.8946|2.3021|1|247|FR
National Mall|38.8894|-77.0231|71|247|US
Hong Kong Disneyland|22.3133|114.0433|22|247|CN|470
Volcán de Fuego|14.475|-90.881|51|247|GT
U.S. Bank Stadium|44.9739|-93.2581|30|247|US
Lake Sevan|40.311|45.349|68|246|AM|29000
La Madeleine, Paris|48.87|2.3244|8|246|FR
Tivoli Gardens|55.6736|12.5683|23|246|DK
Tromelin Island|-15.892|54.525|69|246|FR|720
Palais-Royal|48.8633|2.3369|19|246|FR
TD Garden|42.3664|-71.0622|29|246|US
Molokaʻi|21.135|-157.01|69|246|US|21000
Nesebar|42.66|27.725|106|246|BG
Grand Canyon National Park|36.055|-112.122|65|246|US|56000
Krubera Cave|43.4097|40.3622|46|245||320
Athena Parthenos|37.9715|23.7269|44|245|GR
Ostia Antica|41.7542|12.2875|81|245|IT
Ngorongoro Conservation Area|-3.21|35.46|98|245|TZ|73000
Lake Chaubunagungamaug|42.042|-71.843|68|245|US|1900
Lake Van|38.633|42.817|68|245|TR|49000
Dancing House|50.0756|14.4142|93|245|CZ
Church of the Savior on Blood|59.94|30.3286|8|245|RU
Spinalonga|35.297|25.738|69|245|GR|320
Devils Hole|36.4254|-116.2914|46|244|US|320
Kastellorizo|36.145|29.585|69|244|GR|2400
Inuyama Castle|35.3883|136.9392|18|244|JP
Natural History Museum, London|51.4961|-0.1761|33|244|GB
Sanchi Stupa|23.4794|77.7397|95|244|IN
Nissan Stadium|35.51|139.6062|30|244|JP
Perito Moreno Glacier|-50.493|-73.128|52|244|AR CL|3000
Akershus Fortress|59.9066|10.7362|15|244|NO
Sheikh Zayed Grand Mosque|24.412|54.474|2|244|AE
Es Con Field Hokkaido|42.9918|141.5502|30|244|JP
Brest Fortress|52.0833|23.6528|15|244|BY
Danyang–Kunshan Grand Bridge|31.6378|120.2459|37|243|CN
Cotopaxi|-0.689|-78.429|51|243|EC
Preikestolen|58.9867|6.1875|63|243|NO
Zhangjiajie National Forest Park|29.327|110.416|65|243|CN|18000
Church of Saint Sava|44.7981|20.4686|1|243|RS
Stadio di Bergamo|45.7089|9.6808|30|243|IT
Mount Hood|45.374|-121.696|51|243|US
King Fahd Sports City Stadium|24.7882|46.8392|30|243|SA
The World|25.236|55.165|100|243|AE|5900
Chateau Marmont|34.0982|-118.3684|92|243|US
Boracay|11.975|121.922|69|243|PH|2600
Pico de Orizaba|19.03|-97.27|66|242|MX
Cho Oyu|28.094|86.661|66|242|CN NP
MKM Stadium|53.7461|-0.3678|30|242|GB
Arthur's Seat|55.944|-3.162|66|241|GB
Skorpios|38.692|20.743|69|241|GR|750
Quinta da Regaleira|38.7964|-9.396|19|241|PT
Maiden's Tower|41.0211|29.0042|41|241|TR
Hierapolis|37.9074|29.146|81|241|TR
Stadion Narodowy|52.2394|21.0456|30|240|PL
Raja Ampat Islands|-0.233|130.517|100|240|ID|160000
Jantar Mantar, New Delhi|28.6271|77.2165|34|240|IN
Ishigaki Island|24.403|124.194|69|240|JP|12000
Miramare Castle|45.7025|13.7123|18|240|IT
Washington National Cathedral|38.9306|-77.0706|1|240|US
Dom Luís I Bridge|41.1397|-8.6094|37|240|PT
St Pancras railway station|51.53|-0.1253|78|239|GB
Lotus Temple|28.5533|77.2586|9|239|IN
Akrotiri|36.3514|25.4036|81|239|GR
Universal Epic Universe|28.4422|-81.4492|22|239|US
Lord Howe Island|-31.55|159.083|69|239|AU|3100
Manaslu|28.55|84.56|66|239|NP
Abu Musa|25.875|55.03|69|239|AE IR|2800
Lake Lucerne|47.019|8.401|68|239|CH|8500
Siena Cathedral|43.3176|11.3287|1|239|IT
Nevis|17.15|-62.583|69|239|KN|7700
Rialto Bridge|45.438|12.3356|37|239|IT
Fitz Roy|-49.271|-73.043|66|238|AR CL
Belle Île|47.333|-3.187|69|238|FR|7500
Charging Bull|40.7056|-74.0134|89|238|US
Disney's Hollywood Studios|28.3575|-81.56|22|238|US|590
French West Indies|14.684|-61.028|100|238|FR
Mortuary temple of Hatshepsut|25.7381|32.6069|9|238|EG
Aspmyra Stadion|67.2775|14.3842|30|238|NO
Hallgrímskirkja|64.1419|-21.9269|8|238|IS
Accor Arena|48.8391|2.3795|27|237|FR
Agra Fort|27.1796|78.0213|16|237|IN
Mount Tai|36.267|117.1|66|237|CN
Main Cathedral of the Russian Armed Forces|55.5792|36.8219|1|237|RU
Catacombe dei Cappuccini|38.1117|13.3392|33|237|IT
Phi Phi Islands|7.733|98.767|100|237|TH|2800
RCDE Stadium|41.3479|2.0757|30|237|ES
Raymond James Stadium|27.9758|-82.5033|30|236|US
Khyber Pass|34.11|71.112|67|236|AF PK
Milad Tower|35.7446|51.3753|41|236|IR|570
Château Frontenac|46.8118|-71.2054|92|236|CA
Areopagus|37.9722|23.7236|60|236|GR
Attu Island|52.903|172.909|69|236|US|24000
Dhaulagiri|28.697|83.49|66|236|NP
Tiananmen|39.9074|116.3912|89|236|CN
Pergamon Museum|52.521|13.396|33|236|DE
Mount Pelée|14.813|-61.166|51|235|FR
Ara Pacis|41.9064|12.4756|81|235|IT
Frauenkirche, Munich|48.1386|11.5736|1|235|DE
Reeperbahn|53.5494|9.9623|75|235|DE
Estádio José Alvalade|38.7612|-9.1608|30|234|PT
Bosnian pyramid claims|43.9769|18.1761|12|234|BA
United Center|41.8806|-87.6742|30|234|US
Vasco da Gama Bridge|38.7622|-9.0433|37|234|PT
Tretyakov Gallery|55.7414|37.6209|33|233|RU
Interlagos Circuit|-23.7011|-46.6972|31|233|BR
St. Stephen's Basilica|47.5008|19.0539|1|233|HU
Great Pyramid of Cholula|19.0575|-98.3019|12|233|MX
Wartburg|50.9661|10.3064|18|233|DE
Black Hills|44|-104|10|233|US
Pashupatinath Temple|27.7105|85.3486|9|233|NP
Saaremaa|58.417|22.5|69|233|EE|41000
Tinian, Northern Mariana Islands|15|145.633|69|232|US|8000
Highgate Cemetery|51.567|-0.147|45|232|GB
Lake Malawi|-12.183|34.367|68|232|MW MZ TZ|140000
Ogasawara Islands|27|142.167|100|232|JP|7100
Piazza San Marco|45.434|12.338|71|232|IT
Margarita Island|10.987|-63.936|69|232|VE|26000
Koshien Stadium|34.7214|135.3617|30|232|JP
Chhatrapati Shivaji Terminus|18.9398|72.8355|78|232|IN
Azadi Tower|35.6997|51.3381|41|231|IR|130
Chittor Fort|24.8872|74.6469|16|231|IN
Fergana Valley|40.901|71.758|97|231|KG TJ UZ
Chersonesus|44.6116|33.4933|81|231
Grand-Place|50.8467|4.3525|71|231|BE
The Stanley Hotel|40.3829|-105.5192|92|231|US
Palais des Papes|43.9508|4.8075|19|231|FR
Sugarloaf Mountain|-22.9494|-43.1567|63|231|BR
Everglades National Park|25.313|-80.688|65|230|US|63000
Mother Ukraine|50.4265|30.5631|44|230|UA
Nicomedia|40.7625|29.9175|81|230|TR
Grand Teton National Park|43.833|-110.701|65|230|US|28000
Arecibo Observatory|18.3467|-66.7533|34|230|PR US
Pragser Wildsee|46.694|12.085|68|230|IT|450
Nagoya Castle|35.1856|136.8986|18|230|JP
Kwajalein Atoll|8.717|167.733|69|230|MH|3200
Hadrian's Villa|41.9419|12.7753|81|230|IT
Mount Unzen|32.761|130.299|51|229|JP
Troll Wall|62.4822|7.7286|63|229|NO
Daytona International Speedway|29.1856|-81.0694|31|229|US
Landmark 81|10.795|106.7219|40|229|VN|600
Lake Neusiedl|47.833|16.75|68|229|AT HU|14000
Königssee|47.55|12.975|68|229|DE|1800
Tate Modern|51.5078|-0.0994|33|229|GB
China Zun|39.9114|116.4603|40|229|CN|690
Rysy|49.179|20.088|66|228|PL SK
High Line|40.7483|-74.005|76|228|US
Lake Trasimeno|43.14|12.1|68|228|IT|9100
Citi Field|40.757|-73.8458|30|228|US
Beijing National Stadium|39.9915|116.3905|30|228|CN
Rhine Falls|47.6772|8.6158|48|228|CH|340
Azadi Stadium|35.7244|51.2755|30|228|IR
Varso|52.2286|20.9992|95|228|PL
Montjuïc|41.364|2.158|66|228|ES
Albert Park Circuit|-37.8497|144.9683|31|228|AU
Pasargadae|30.2|53.1794|81|228|IR
40 Wall Street|40.7069|-74.0097|40|228|US|370
Île de la Cité|48.855|2.348|69|228|FR|380
Tower of Hercules|43.3858|-8.4064|41|228|ES|130
Portiuncula|43.0582|12.5803|8|227|IT
Sal, Cape Verde|16.737|-22.936|69|227|CV|12000
Dejima|32.744|129.873|69|227|JP|320
Tabarca|38.165|-0.475|69|227|ES|440
Guiana Space Centre|5.2372|-52.7606|79|227|FR
Cave of the Crystals|27.8508|-105.4964|46|227|MX|320
Iron pillar of Delhi|28.5247|77.1851|81|227|IN
Oriental Pearl Tower|31.2417|121.4947|40|227|CN|610
Saints Peter and Paul Cathedral, Saint Petersburg|59.9503|30.3167|1|226|RU
Mustique|12.867|-61.183|69|226|VC|1900
Circuit Zandvoort|52.3883|4.543|31|226
Shishapangma|28.352|85.78|66|226|CN
York Minster|53.9619|-1.0819|1|226|GB
Fire Island|40.648|-73.147|69|226|US|8000
Psyche Revived by Cupid's Kiss|48.8598|2.3376|44|225|FR
Society Islands|-16.85|-151.4|100|225|FR|32000
Estádio Municipal de Braga|41.5624|-8.4308|30|225|PT
Madonna of Bruges|51.2047|3.2244|44|225|BE
Kaiser Wilhelm Memorial Church|52.5047|13.3353|8|225|DE
Humayun's tomb|28.5933|77.2506|87|225|IN
Mogao Caves|40.0372|94.8042|46|225|CN|320
Île d'Yeu|46.711|-2.35|69|225|FR|3900
Balaídos Stadium|42.2119|-8.7403|30|225|ES
Triglav|46.378|13.837|66|225|SI
Bimini|25.733|-79.25|100|224|BS|4300
Estádio do Dragão|41.1618|-8.5839|30|224|PT
Sanctuary of Our Lady of Lourdes|43.0976|-0.0565|8|224|FR
Central Valley|37.706|-120.991|97|224|US
Mysore Palace|12.3039|76.6544|19|224|IN
Ambassador Bridge|42.312|-83.0741|37|223|CA US
Trump International Hotel and Tower|41.8891|-87.6267|40|223|US|550
Amber Fort|26.9859|75.8507|16|223|IN
Halicarnassus|37.0352|27.4172|81|223|TR
Ocean Park Hong Kong|22.2459|114.1759|21|223|CN
Jiuzhaigou|33.2|103.9|65|222|CN|21000
Almudena Cathedral|40.4156|-3.7144|1|222|ES
Rate Field|41.83|-87.6339|30|222|US
Templo Mayor|19.435|-99.1314|9|222|MX
Fatih Mosque, Istanbul|41.0197|28.9497|2|222|TR
Anıtkabir|39.925|32.8369|13|222|TR
Harappa|30.6333|72.8667|81|222|PK
Forth Bridge|55.9984|-3.3876|37|222|GB
Universal Studios Singapore|1.255|103.8217|23|221|SG
London Bridge|34.4716|-114.3476|37|220|US
Goryōkaku|41.7969|140.7569|15|220|JP
Montparnasse Cemetery|48.8378|2.3283|45|220|FR
Princes' Islands|40.875|29.094|100|220|TR|3200
Rockall|57.5963|-13.6873|60|220|GB|320
Lake of the Ozarks|38.203|-92.624|68|220|US|3200
Amarna|27.6617|30.9056|81|220|EG
Krk|45.079|14.601|69|220|HR|16000
Château d'Amboise|47.4137|0.986|20|219|FR
Mount Aso|32.885|131.104|51|219|JP
Aoraki / Mount Cook|-43.595|170.142|66|219|NZ
Hegra|26.7917|37.9528|81|219|SA
Imam Ali Shrine|31.9961|44.3142|2|219|IQ
Taxila|33.7458|72.7875|81|219
Hockenheimring|49.3278|8.5658|31|219|DE
Peter and Paul Fortress|59.95|30.3167|15|219|RU
Bay of Kotor|42.45|18.67|68|219|ME|3200
Efteling|51.6503|5.0481|22|219||680
Stirling Castle|56.1239|-3.9478|18|219|GB
Vienna State Opera|48.2033|16.3692|26|219|AT
Bryce Canyon National Park|37.64|-112.17|65|219|US|9600
Heidelberg Castle|49.4106|8.7158|18|219|DE
Old Tjikko|61.6393|12.6763|59|218|SE
Makalu|27.889|87.089|66|218|CN NP
Ramanathaswamy Temple|9.2881|79.3173|9|218|IN
Lake Urmia|37.662|45.405|68|218|IR|58000
Lake Manasarovar|30.667|81.5|68|218|CN|16000
Jardin du Luxembourg|48.8469|2.3372|76|218|FR|380
Tobago|11.25|-60.667|69|218|TT|14000
Place Vendôme|48.8675|2.3294|71|218|FR
Flamingo Las Vegas|36.1161|-115.1706|29|218|US
Kyoto Imperial Palace|35.0253|135.7622|19|218|JP
Wadi Rum|29.576|35.42|97|217|JO|22000
Inter Miami CF Stadium|26.1931|-80.1611|30|217|US
Dufourspitze|45.937|7.867|66|217|CH
Bonin Islands|26.998|142.218|100|217|JP|7600
IJsselmeer|52.817|5.25|68|217||27000
Ecbatana|34.8065|48.5162|81|217|IR
Bjørnøya|74.44|19.047|69|217|NO|11000
Circuit Gilles Villeneuve|45.5006|-73.5225|31|217|CA
White House|55.7547|37.573|94|216|RU
Serengeti National Park|-2.4|34.6|65|216|TZ|97000
Dean Court|50.7353|-1.8383|30|216|GB
Oracle Park|37.7783|-122.3894|30|216|US
Al-Khazneh|30.3221|35.4515|81|216|JO
Karakum Desert|39|60|70|216|TM|400000
Borkum|53.588|6.67|69|216|DE|4500
Loretto Chapel|35.6856|-105.938|8|216|US
Egyptian Museum|30.0478|31.2333|33|216|EG
Speyer Cathedral|49.3172|8.4425|1|215|DE
Nikkō Tōshō-gū|36.7592|139.5986|6|215|JP
Universal Studios Florida|28.475|-81.47|22|215|US
American Express Stadium|50.8618|-0.0833|30|215|GB
Amami Ōshima|28.283|129.367|69|214|JP|21000
Great Belt Bridge|55.3333|10.9667|37|214|DK
Museum Island|52.521|13.396|106|214|DE
Qiddiya City|24.5702|46.2833|23|214|SA
Cabo da Roca|38.781|-9.501|64|214|PT
Parc Olympique Lyonnais|45.7652|4.9821|30|214|FR
Salisbury Cathedral|51.0647|-1.7975|1|214|GB
Brentford Community Stadium|51.4908|-0.2887|30|214|GB
Nissan Stadium|36.1664|-86.7714|30|214|US
Knott's Berry Farm|33.8442|-118.0003|23|213|US
Church of the Gesù|41.8958|12.4797|8|213|IT
Grand Kremlin Palace|55.75|37.6158|19|213|RU
Camulodunum|51.8899|0.9013|81|213|GB
Amalienborg|55.684|12.5933|19|213|DK
Bell Centre|45.4961|-73.5694|29|213|CA
The Mirage|36.1212|-115.1735|29|213|US
Villa Borghese gardens|41.9136|12.4851|76|213|IT|720
City of Arts and Sciences|39.4545|-0.3504|33|213|ES
Great Strahov Stadium|50.0803|14.3879|30|213|CZ
Corvin Castle|45.7491|22.8883|18|212|RO
Half Dome|37.746|-119.533|66|212|US
South Sandwich Islands|-57.75|-26.5|100|212|GB
Saint-Sulpice, Paris|48.851|2.3349|8|212|FR
Tianmen Mountain|29.053|110.483|66|212|CN
Mount Kinabalu|6.075|116.559|66|212
Mackinac Bridge|45.815|-84.7281|37|212|US
John Hancock Center|41.8989|-87.6231|40|212|US|450
Antelope Canyon|36.858|-111.372|53|212|US|3000
Parícutin|19.493|-102.251|51|212|MX
Flight 93 National Memorial|40.0561|-78.9072|88|212|US
Shibuya Station|35.6585|139.7013|78|212|JP
Stadio Artemio Franchi|43.7808|11.2823|30|212|IT
Volksparkstadion|53.5869|9.8986|30|211|DE
Savage Islands|30.146|-15.864|100|211|PT|1300
Salinas Valley|36.765|-121.792|97|211|US
Celtic Park|55.8497|-4.2056|30|211|GB
Cascata delle Marmore|42.5511|12.7152|48|211|IT|340
Samothrace|40.45|25.587|69|211|GR|11000
Place de la Bastille|48.8531|2.3691|71|211|FR
Gateway of India|18.9218|72.8347|11|211|IN
Kyocera Dome Osaka|34.6693|135.4761|30|211|JP
Krestovsky Stadium|59.973|30.2205|30|211|RU
KXTV/KOVR tower|38.2397|-121.5017|41|210|US
Porta Nigra|49.7597|6.6439|42|210|DE
Tuileries Garden|48.8639|2.3261|76|210|FR
Schloss Charlottenburg|52.5211|13.2958|20|210|DE
Galleria Borghese|41.9142|12.4921|33|210|IT
Eridu|30.826|45.9946|81|210|IQ
Cueva de las Manos|-47.15|-70.6667|46|210|AR|3900
Valle dei Templi|37.2897|13.59|81|209|IT
Shanghai Disneyland|31.144|121.657|22|209|CN|760
Mount Parnassus|38.533|22.617|66|209|GR
Saint Peter's tomb|41.9022|12.4533|81|209|VA
Gerlachovský štít|49.164|20.134|66|209|SK
Graciosa, Canary Islands|29.25|-13.5|69|209|ES|4100
Golconda|17.3833|78.4042|81|209|IN
Achilleion|39.5624|19.9043|19|209|GR
Cape Breton Island|46.187|-60.771|69|209|CA|81000
Pyramid of the Sun|19.6925|-98.8438|9|209|MX
Shanghai World Financial Center|31.2367|121.5028|40|209|CN|640
Firth of Forth|56.167|-2.75|54|209|GB|5000
Suomenlinna|60.1436|24.9844|15|209|FI
Assur|35.4567|43.2625|81|209|IQ
Giralda|37.3861|-5.9924|41|209|ES|140
Château de Chantilly|49.1939|2.4858|20|208|FR
Mount Nebo|31.768|35.726|66|208
National Cathedral of Romania|44.4259|26.0823|1|208|RO
Aurelian Walls|41.8733|12.499|81|208|IT
National Air and Space Museum|38.8883|-77.02|33|208|US
Iona|56.33|-6.41|69|208|GB|2400
Sado Island|38.068|138.398|69|208|JP|23000
Independence Hall|39.9489|-75.15|81|208|US
Kryptos|38.9523|-77.1458|43|208|US
Uffington White Horse|51.5777|-1.5668|81|207|GB
Mesha Stele|31.4989|35.7856|88|207
Tomb of Cyrus the Great|30.1939|53.1672|87|207|IR
Habsburg Castle|47.4625|8.1807|18|207|CH
Lake Natron|-2.417|36|68|207|TZ|20000
Volga–Don Canal|48.6665|43.7876|103|207|RU
King Saud University Stadium|24.7293|46.6237|30|207|SA
Wat Pho|13.7464|100.4936|7|207|TH
Volubilis|34.04|-5.5627|81|207|MA
The Den|51.4858|-0.0508|30|207|GB
Lion Monument|47.0584|8.3109|88|207|CH
Ancient Agora of Athens|37.975|23.7225|81|206|GR
Surtsey|63.304|-20.605|69|206|IS|950
Lut Desert|30.264|59.241|70|206|IR|120000
Sanctuary of Las Lajas|0.8055|-77.586|8|206|CO
Mount Logan|60.567|-140.405|66|206|CA
Luxembourg Palace|48.8483|2.3375|19|206|FR
Lake Starnberg|47.904|11.307|68|205|DE|6000
North Island|-39|176|69|205|NZ|270000
Copacabana|40.7672|-73.9954|29|205|US
Trimbakeshwar Temple|19.9322|73.5307|9|205|IN
Linderhof Palace|47.5716|10.9608|19|205|DE
Mystras|37.074|22.3673|81|205|GR
Major Oak|53.2046|-1.0725|59|205|GB
Sapporo Dome|43.0152|141.4098|29|205|JP
Huangshan|30.125|118.167|98|205|CN|18000
Afsluitdijk|53|5.1667|38|205
Alton Towers Resort|52.9906|-1.8925|22|205|GB
Bellagio|36.112|-115.1753|40|205|US
Skara Brae|59.0487|-3.3417|81|205|GB
Goldin Finance 117|39.0892|117.0808|40|205|CN
Kronborg|56.0386|12.6219|16|205|DK
Vera C. Rubin Observatory|-30.2446|-70.7494|34|205|CL
Palazzo della Civiltà Italiana|41.8367|12.4653|19|205|IT
Lake Pontchartrain|30.189|-90.101|68|205|US|34000
Reschensee|46.801|10.531|68|205|IT|2100
Sports Illustrated Stadium|40.7367|-74.1503|30|205|US
Yonaguni Monument|24.4358|123.0114|60|204|JP
MGM Grand Las Vegas|36.1025|-115.1692|29|204|US
Whitehall|51.5042|-0.1264|75|204|GB
Ios|36.717|25.317|69|204|GR|8300
Catherine Palace|59.716|30.3956|19|204|RU
Nahanni National Park Reserve|61.597|-125.852|65|204|CA|140000
Robben Island|-33.805|18.37|69|204|ZA|1800
Guédelon Castle|47.5833|3.1558|18|204|FR
Nubank Parque|-23.5276|-46.6784|30|204|BR
Notre-Dame de la Garde|43.2839|5.3712|8|203|FR
London King's Cross railway station|51.531|-0.1233|78|203|GB
Matthias Church|47.5019|19.0342|1|203|HU
Skiathos|39.169|23.457|69|203|GR|5700
Donbas Arena|48.0208|37.8097|30|203
Maman|45.4293|-75.6973|89|203|CA ES GB JP
Yakushima|30.359|130.529|69|203|JP|18000
Vandenberg Space Force Base|34.7379|-120.5374|79|203|US
K'gari|-25.24|153.15|69|203|AU|34000
Mesa Verde National Park|37.26|-108.494|65|203|US|12000
Manderley Castle|53.2627|-6.113|18|203|IE
Cathedral of St. John the Divine|40.8036|-73.9617|1|203|US
Belvoir Castle|52.8945|-0.7826|18|202|GB
Pyramid of Cestius|41.8764|12.4808|12|202|IT
Kairouan|35.683|10.1|106|202|TN
Isla Mujeres|21.224|-86.729|69|202|MX|1600
Napoleon's tomb|48.8552|2.3125|87|202|FR
Philippi|41.0121|24.2846|81|202|GR
Jackson Hole|43.517|-110.833|97|202|US
Adiyogi Shiva bust|10.9794|76.735|89|201|IN
Acadia National Park|44.35|-68.217|65|201|US|10000
Fuji Speedway|35.3717|138.9267|31|201|JP
Bronze Horseman|59.9364|30.3022|88|201|RU
Mount Arafat|21.3548|39.9839|10|201|SA
Jabal al-Nour|21.458|39.861|66|201|SA
Stade Louis II|43.7278|7.4156|30|201|MC
Cap-Vert|14.745|-17.52|64|201|SN
Barbican Estate|51.5192|-0.0946|40|200|GB
Palm Islands|25.117|55.132|100|200|AE|6200
Merneptah Stele|25.72|32.61|88|200
Ramón Sánchez-Pizjuán Stadium|37.3839|-5.9705|30|200|ES
Tuamotus|-18.75|-141.76|100|200|FR|23000
Great Smoky Mountains National Park|35.611|-83.425|65|200|US|37000
Moyenne Island|-4.617|55.5|69|200|SC|320
Fushimi Castle|34.9395|135.7769|18|200|JP
Jungfrau|46.537|7.963|66|200|CH
Valtellina|46.167|9.867|97|200|IT
Tabernas Desert|37|-2.45|70|200|ES|8600
Alexanderplatz|52.5217|13.4136|71|199|DE
Camping World Stadium|28.5392|-81.4028|30|199|US
Mount Kenya|-0.1|37.2|66|199|KE
Oriel College, Oxford|51.7516|-1.2537|95|199|GB
Caroline Islands|7.383|147.037|100|199|FM PW|27000
Estádio do Morumbi|-23.6001|-46.7202|30|198|BR
Arundel Castle|50.8561|-0.5536|18|198|GB
Selimiye Mosque, Edirne|41.6781|26.5594|2|198|TR
20 Fenchurch Street|51.5113|-0.0835|40|198|GB|210
Hillsborough Stadium|53.4114|-1.5006|30|198|GB
Abydos, Egypt|26.1852|31.9189|45|198|EG
Sunshine Skyway Bridge|27.625|-82.6586|37|198|US
Kew Gardens|51.4789|-0.2936|24|197|GB|1300
Hinglaj Mata Temple|25.5139|65.5153|9|197|PK
Vänern|58.917|13.5|68|197|SE|60000
Estadio GNP Seguros|19.4049|-99.0959|29|197|MX
Ernst-Happel-Stadion|48.2072|16.4208|30|197|AT
Ama Dablam|27.861|86.861|66|197|NP
Phantasialand|50.8|6.8794|23|196|DE
Palenque|17.4842|-92.0464|81|196|MX
Houska Castle|50.491|14.6242|18|196|CZ
Jesus Christ the King of the Universe|52.2367|15.5464|44|196|PL
The Kelpies|56.0191|-3.7553|44|196|GB
Scafell Pike|54.454|-3.212|66|196|GB
Ponte City|-26.1906|28.0571|40|196|ZA|220
Omkareshwar Temple|22.2456|76.1511|9|196|IN
Enryaku-ji|35.0706|135.8411|9|196|JP
Hachijō-jima|33.109|139.791|69|196|JP|6700
Roopkund|30.262|79.732|68|195|IN|320
Snowdon|53.069|-4.076|66|195|GB
Matsu Islands|26.15|119.933|100|195|TW|4400
Marina Bay Street Circuit|1.2914|103.8641|31|195|SG
Grand Guignol|48.8814|2.3331|28|195|FR
Royal Pavilion|50.8224|-0.1377|19|195|GB
Zwinger|51.0531|13.7339|19|195|DE
Perejil Island|35.914|-5.419|69|195|ES|320
Rockefeller Foundation|40.7508|-73.9833|35|195|US
Awaji Island|34.383|134.833|69|195|JP|19000
Acrisure Stadium|40.4467|-80.0158|30|194|US
Mount Kazbek|42.697|44.519|51|194
City Ground|52.94|-1.1328|30|194|GB
Chesapeake Bay Bridge|38.9917|-76.3722|37|194|US
Hoover Institution|37.4271|-122.166|32|194|US
The Museum of Innocence|41.0309|28.9798|33|194|TR
Vinicunca|-13.87|-71.303|66|194|PE
Charminar|17.3616|78.4747|2|194|IN
Prometheus|38.9975|-114.306|59|194|US
Sunomata Castle|35.3671|136.688|18|194|JP
Vallecas Stadium|40.3919|-3.659|30|194|ES
Stadio Luigi Ferraris|44.4164|8.9524|30|194|IT
Trinity Church|40.708|-74.0122|8|194|US
Virgin of Montserrat|41.5935|1.8383|44|194|ES
Disney's Animal Kingdom|28.358|-81.59|21|194|US
Tropical Islands Resort|52.0375|13.7486|22|194|DE
Lake Champlain|44.53|-73.33|68|193|CA US|28000
Lesser Sunda Islands|-10.164|123.59|100|193|ID TL|240000
Merlion|1.2868|103.8545|89|193|SG
Trinity Lavra of St. Sergius|56.3103|38.1307|7|193|RU
Victoria Peak|22.275|114.144|66|193|CN
Tatoi Palace|38.1627|23.7917|19|193|GR
Orkhon inscriptions|47.5606|102.8411|88|193|MN
Pont Neuf|48.8575|2.3417|37|193|FR
Pisa Cathedral|43.7233|10.3955|1|193|IT
Chuuk Lagoon|7.415|151.735|69|193|FM|7700
Cape Trafalgar|36.183|-6.033|64|193|ES
Bois de Boulogne|48.8647|2.2508|76|192|FR|2300
National Gallery of Art|38.8914|-77.02|33|192|US
Ibrox Stadium|55.8531|-4.3092|30|192|GB
Mainau|47.705|9.195|69|192|DE|540
Arches National Park|38.728|-109.54|65|192|US|15000
Chronicle of Georgia|41.7706|44.8104|88|192|GE
U.S. Bank Tower|34.051|-118.2544|40|192|US|400
Nishiyama Onsen Keiunkan|35.5543|138.306|92|192|JP
Luxor Las Vegas|36.0956|-115.1758|40|191|US
Dadu|39.9333|116.4|81|191
Capitoline Museums|41.8931|12.4828|33|191|IT
Byōdō-in|34.8894|135.8078|9|191|JP
Christ the King|38.6786|-9.1714|44|191|PT
Lake Lanier|34.24|-83.95|68|191|US|3200
Skellig Michael|51.771|-10.541|69|191|IE|370
Temple of Athena Nike|37.9715|23.7249|9|191|GR
Mulhacén|37.053|-3.311|66|191|ES
Sant'Ignazio, Rome|41.899|12.4797|8|191|IT
Pelješac Bridge|42.9328|17.5369|37|190|HR
Moʼorea|-17.535|-149.835|69|190|FR|9200
Gotthard Pass|46.559|8.562|67|190|CH
Villa Savoye|48.9244|2.0283|91|190|FR
Aegean Islands|38|25|100|190|GR TR
Hungaroring|47.5822|19.2511|31|190|HU
Belluna Dome|35.7685|139.4205|30|189|JP
Itsukushima|34.276|132.308|69|189|JP|4400
De Kuip|51.8939|4.5233|30|189
MetLife Building|40.7533|-73.9767|40|189|US|320
Mount Mitchell|35.765|-82.265|66|189|US
Mallikarjuna Temple, Srisailam|16.0741|78.8681|9|189|IN
Etchmiadzin Cathedral|40.1619|44.291|1|189|AM
Imam Husayn Shrine|32.6164|44.0325|2|189|IQ
Książ Castle|50.8422|16.2917|18|189|PL
EverBank Stadium|30.3239|-81.6375|30|189|US
Radio City Music Hall|40.7597|-73.9792|27|188|US
Waikīkī|21.2767|-157.8286|55|188|US|2400
Tsarskoye Selo|59.7233|30.4158|33|188|RU SU
Schwerin Castle|53.6242|11.4189|18|188|DE
Stockholm Palace|59.3267|18.0717|19|188|SE
Heroes' Square|47.5153|19.0781|71|188|HU
Mount Yōtei|42.827|140.806|51|188|JP
Széchenyi Chain Bridge|47.4989|19.0435|37|188|HU
Christiansborg Palace|55.6758|12.5789|19|188|DK
Florence Baptistery|43.7731|11.255|8|188|IT
Alcázar of Segovia|40.9525|-4.1325|17|188|ES
The Breakers|41.4697|-71.2986|33|188|US
Błędów Desert|50.34|19.513|70|188|PL|4500
Red Star Stadium|44.7833|20.4647|30|188|RS
One Vanderbilt|40.753|-73.9785|40|187|US|560
San Andrés|12.583|-81.7|69|187|CO|4100
Fontevraud Abbey|47.1814|0.0517|7|187|FR
Puerta del Sol|40.4169|-3.7036|71|187|ES
Bank of America Stadium|35.2258|-80.8528|30|187|US
King George VI Memorial Chapel|51.4836|-0.6069|8|187|GB
Symi|36.599|27.834|69|187|GR|6100
Chiemsee|47.89|12.47|68|187|DE|7200
Perim|12.66|43.421|69|187|YE|2900
Öland|56.733|16.667|69|187|SE|29000
Villa d'Este|41.9625|12.7961|33|187|IT
Galdhøpiggen|61.633|8.3|66|187|NO
Utah Beach|49.4158|-1.1747|55|187|FR|700
Sudbury Basin|46.6|-81.1833|58|186|CA
Chafarinas Islands|35.177|-2.43|100|186|ES|580
Basilica of Saint Nicholas, Bari|41.1303|16.8703|1|186|IT
Lucas Oil Stadium|39.7601|-86.1638|30|186|US
Merkur Spiel-Arena|51.2615|6.7331|30|186|DE
KVLY-TV mast|47.3422|-97.2892|41|186|US|790
Peterhof Palace|59.8863|29.9097|19|186|RU
Gare du Nord|48.8811|2.3553|78|186|FR
Loch Lomond|56.148|-4.652|68|186|GB|6700
Place des Vosges|48.8556|2.3656|71|186|FR
Parc Astérix|49.1353|2.5717|23|186|FR|470
Miniatur Wunderland|53.5438|9.9889|33|186|DE
British Library|51.5294|-0.1269|32|185|GB
Winchester Cathedral|51.0607|-1.3133|1|185|GB
Beqaa Valley|34.009|36.145|97|185|LB
Bilino Polje Stadium|44.2058|17.9071|30|185|BA
Hikone Castle|35.2764|136.2517|18|185|JP
King Fahd Causeway|26.1825|50.3358|37|185|BH SA
Piazza del Popolo|41.9107|12.4763|71|185|IT
Garni Temple|40.112|44.729|9|185|AM
Pula Arena|44.873|13.85|14|184|HR
Karahan Tepe|37.0916|39.3027|81|184|TR
Haida Gwaii|53|-132|100|184|CA|81000
Pool of Bethesda|31.781|35.236|68|184||3200
Mount Tabor|32.686|35.393|66|184
Basilica della Santa Casa|43.4409|13.6109|1|184|IT
Autódromo Hermanos Rodríguez|19.4042|-99.0887|31|184|MX
Mizuho PayPay Dome Fukuoka|33.5953|130.3622|30|184|JP
Angel of Independence|19.4269|-99.1675|88|184|MX
The Venetian Las Vegas|36.1211|-115.1702|40|184|US
Mount Hua|34.4833|110.0833|104|184|CN
22 Bishopsgate|51.5145|-0.0829|40|184|GB|360
Bagan|21.1725|94.86|81|184|MM
Temple of Olympian Zeus, Athens|37.9694|23.7331|9|184|GR
Perseus with the Head of Medusa|43.7692|11.2558|44|184|IT
Porto Venere|44.05|9.833|106|183|IT
BMO Stadium|34.013|-118.285|30|183|US
Basilica of Saint Anthony of Padua|45.4014|11.8805|8|183|IT
Aztec sun stone|19.4261|-99.1875|89|183|MX
Kitum Cave|1.0491|34.5802|46|183|KE|320
Terceira Island|38.733|-27.317|69|182|PT|16000
Laguna Seca|36.5847|-121.7528|31|182|US
Robinson Crusoe Island|-33.641|-78.841|69|182|CL|5500
Mauritshuis|52.0804|4.3143|33|182
Agia Sophia Stadium|38.0371|23.7415|30|182|GR
Hvar|43.141|16.728|69|182|HR|14000
The Chora|41.0311|28.9392|2|182|TR
Rani ki Vav|23.859|72.102|106|182|IN
Circuit Paul Ricard|43.2537|5.7924|31|182|FR
Mariinsky Theatre|59.9256|30.2961|26|182|RU
Jengish Chokusu|42.035|80.129|66|182|CN KG
Basilica of San Lorenzo, Florence|43.775|11.2539|8|182|IT
Toledo Cathedral|39.8571|-4.0239|1|182|ES
Castle Howard|54.1214|-0.9058|20|182|GB
Samoan Islands|-14|-171|100|181|AS US WS|44000
Oléron|45.925|-1.282|69|181|FR|11000
Gur-e-Amir|39.6483|66.9689|13|181|UZ
Korčula|42.95|16.9|69|181|HR|13000
Noirmoutier|46.992|-2.258|69|181|FR|5600
Huis Ten Bosch|33.0865|129.7869|23|181|JP
Lake Okeechobee|26.95|-80.8|68|181|US|35000
Charing Cross|51.5073|-0.1275|88|181|GB
Arena Corinthians|-23.5456|-46.474|30|181|BR
Spring Temple Buddha|33.7753|112.4511|44|180|CN
Plesetsk Cosmodrome|62.9167|40.5167|79|180|RU
Tangier Grand Stadium|35.7412|-5.8581|30|180|MA
Laurel Canyon, Los Angeles|34.117|-118.375|53|180|US|3000
Berlin Hauptbahnhof|52.5251|13.3694|78|180|DE
Ushiku Daibutsu|35.9825|140.2203|44|180|JP
Soviet War Memorial|52.4861|13.4717|45|180|DE
Channel Islands of California|33.998|-119.787|100|180|US|24000
Runit Island|11.545|162.353|69|180|MH|530
Munich Residenz|48.141|11.5787|19|180|DE
Pumapunku|-16.5614|-68.6794|81|180|BO
Lake Orta|45.81|8.396|68|179|IT|3400
Kazan Cathedral, Saint Petersburg|59.9342|30.3246|1|179|RU
Poenari Castle|45.3539|24.6352|18|179|RO
Elland Road|53.7778|-1.5722|30|179|GB
Bastei|50.9667|14.0667|60|179|DE
Takeda Castle|35.3005|134.829|18|179|JP
Solovetsky Islands|65.0244|35.7106|88|179|RU
Ross Ice Shelf|-81.5|-175|52|179||3000
Takanawa Gateway Station|35.6355|139.7407|78|179|JP
Melk Abbey|48.2284|15.3312|7|179|AT
Myra|36.2508|29.9936|81|179|TR
Dignity Health Sports Park|33.8644|-118.2611|30|179|US
Hedeby|54.4911|9.5653|81|178|DE
Institut du monde arabe|48.8489|2.357|32|178|FR
Mascarene Islands|-20.2|57.75|100|178|FR|54000
Beaver Stadium|40.8122|-77.8561|30|178|US
3 World Trade Center|40.7109|-74.0116|40|178|US|430
Amarnath Temple|34.2167|75.5167|9|178
Royal Castle, Warsaw|52.2478|21.0142|18|178|PL
Metropol Parasol|37.3933|-5.9919|88|178|ES
Sacra di San Michele|45.0978|7.3433|7|178|IT
Salt Lake Temple|40.7705|-111.892|9|178|US
Çamlıca Mosque|41.0343|29.0704|2|178|TR
Disney California Adventure|33.8078|-117.9192|22|177|US
Atsuta Shrine|35.1265|136.9087|6|177|JP
Mount Gerizim|32.199|35.273|66|177
Ford's Theatre|38.8966|-77.0257|28|177|US
Flannan Isles Lighthouse|58.2881|-7.5883|0|177|GB|130
Genting Highlands|3.424|101.793|66|177|MY
Villa Romana del Casale|37.3647|14.3346|81|177|IT
Cerro Torre|-49.291|-73.099|66|177|AR CL
Venetian Lagoon|45.413|12.297|68|177|IT|19000
Mount Bromo|-7.943|112.954|51|176|ID
Al-Rifa'i Mosque|30.0328|31.2567|2|176|EG
Karaiskakis Stadium|37.9462|23.6645|30|176|GR
Kebnekaise|67.905|18.528|66|176|SE
Plaza Mayor, Madrid|40.4155|-3.7074|71|176|ES
Great St Bernard Pass|45.869|7.17|67|176|CH IT
Isle of Mull|56.45|-6|69|176|GB|24000
Etihad Park|40.7581|-73.8433|30|176|US
Milano Centrale railway station|45.4857|9.204|78|176|IT
Santiago, Cape Verde|15.078|-23.625|69|176|CV|25000
Catacombs of Rome|41.8944|12.4983|8|176|IT
Six Flags Magic Mountain|34.4238|-118.597|23|176|US
Lenin Peak|39.344|72.878|66|176|KG SU TJ
Best Friends Forever|38.8898|-77.0154|89|176
Kōtoku-in|35.3169|139.5357|9|176|JP
Kodiak Island|57.467|-153.433|69|176|US|77000
Pont de l'Alma|48.8633|2.3017|37|176|FR
Chiang Kai-shek Memorial Hall|25.0344|121.5217|88|175|TW
Thousand Islands|44.333|-76|100|175|CA US
Red Rocks Amphitheatre|39.6653|-105.2058|28|175|US
Estadio Riazor|43.3687|-8.4174|30|175|ES
Tokyo Bay Aqua-Line|35.4631|139.8753|37|175|JP
Liverpool Cathedral|53.3975|-2.9731|1|175|GB
Cap Ferret|44.622|-1.25|64|175|FR
Buzludzha Monument|42.7358|25.3939|88|175|BG
Royal Palace, Oslo|59.9172|10.7275|19|175|NO
Griffith Observatory|34.1186|-118.3004|34|175|US
Gough Island|-40.32|-9.94|69|175|GB|7600
Herrenchiemsee|47.8604|12.4022|19|175|DE
Denali National Park and Preserve|63.2|-150.3|65|175|US|130000
Mount Kōya|34.218|135.583|66|175|JP
City of David|31.773|35.2348|81|175
Terezín|50.5111|14.1506|15|175|CZ
Fort Ross, California|38.5144|-123.2436|15|174|US
Mandalay Bay|36.0917|-115.1747|40|174|US
Art Institute of Chicago|41.8794|-87.6239|33|174|US
Qumran|31.742|35.46|65|174||6000
Arthur Ashe Stadium|40.7499|-73.847|30|174|US
Ko Pha-ngan|9.74|100.03|69|174|TH|8900
St. Peter's Baldachin|41.9022|12.4533|89|174|VA
Islay|55.767|-6.15|69|174|GB|20000
National Diet Building|35.6757|139.7448|90|174|JP
Majorelle Garden|31.6415|-8.0029|76|174|MA
Dormition Cathedral, Moscow|55.7509|37.6171|1|174|RU
Monreale Cathedral|38.0819|13.2921|1|174|IT
Comoro Islands|-12.2|44.25|100|174|KM|36000
Skopelos|39.117|23.7|69|174|GR|7800
Longyou Caves|29.0616|119.184|81|174|CN
Tokyo Disney Resort|35.6297|139.8828|23|174|JP
Babia Góra|49.573|19.531|66|174|PL SK
Barbican Centre|51.5202|-0.095|27|173|GB
Bethsaida|32.91|35.6305|81|173
Rarotonga|-21.233|-159.783|69|173|CK|6600
Mineirão|-19.8658|-43.9708|30|173|BR
Disney Adventure World|48.8672|2.7789|22|173|FR
Murano|45.458|12.354|69|173|IT|870
Mont-Saint-Michel Abbey|48.6361|-1.5114|7|173|FR
Kutubiyya Mosque|31.6241|-7.9935|2|173|MA
Mount Elbert|39.118|-106.445|66|173|US
Machapuchare|28.495|83.949|66|173|NP
Angel Stadium|33.8003|-117.8828|30|173|US
Bosco Verticale|45.4858|9.1903|95|173|IT
Golden Buddha|13.7381|100.5139|44|173|TH
Pont Alexandre III|48.8636|2.3136|37|173|FR
Piton de la Fournaise|-21.243|55.707|51|173|FR
Fiemme Valley|46.283|11.567|97|173|IT
Van Gogh Museum|52.3583|4.8811|33|172
Whisky a Go Go|34.0906|-118.3856|29|172|US
Lake Turkana|4.05|36.017|68|172|ET KE|64000
Bahrain International Circuit|26.0325|50.5106|31|172|BH
Olympic National Park|47.7|-123.75|65|172|US|49000
Miyako Island|24.779|125.319|69|172|JP|10000
Badlands National Park|43.75|-102.5|65|172|US|25000
Tremiti Islands|42.117|15.5|100|172|IT|1400
Towers of Bologna|44.4943|11.3465|95|171|IT
World Trade Center station|40.7118|-74.0105|78|171|US
Wat Phra Kaew|13.7514|100.4928|7|171|TH
Ventotene|40.793|13.424|69|171|IT|990
Equestrian statue of the Duke of Wellington, Glasgow|55.8601|-4.252|89|171|GB
New Forest|50.863|-1.618|65|171|GB|6000
Hengdian World Studios|29.1791|120.2981|104|170|CN|1500
Siachen Glacier|35.199|77.201|52|170||3000
Mexico City Metropolitan Cathedral|19.4342|-99.1331|1|170|MX
Royal Spanish Academy|40.415|-3.6909|33|170|ES
Ueno Station|35.7134|139.7767|78|170|JP
Selinunte|37.5836|12.8247|33|170|IT
Globe Life Field|32.7474|-97.0842|30|170|US
Lake Atitlán|14.7|-91.2|68|170|GT|9100
Gardens by the Bay|1.2833|103.8653|76|170|SG
Holy Cross Cemetery|33.9916|-118.3871|45|170|US
Raigad Fort|18.2354|73.4455|16|170|IN
Ping An Finance Centre|22.5367|114.0503|40|170|CN|780
Angel of the North|54.9141|-1.5894|89|170|GB
Khan Tengri|42.211|80.175|66|170|CN KG KZ
Föhr|54.717|8.5|69|170|DE|7300
Palermo Cathedral|38.1144|13.3561|1|170|IT
Library of Ashurbanipal|36.3594|43.1528|32|170|IQ
Seikilos epitaph|37.8599|27.8351|88|170|DK
Spiš Castle|49.0006|20.7683|18|170|SK
Lincoln Tomb|39.8232|-89.6557|87|169|US
Liberty Island|40.69|-74.045|69|169|US|320
Villa Tugendhat|49.2072|16.6158|91|169|CZ
São Vicente, Cape Verde|16.85|-24.967|69|169|CV|12000
Grand Cayman|19.33|-81.24|69|169|GB KY|11000
Naqsh-e Rostam|29.9889|52.8747|45|169|IR
Burano|45.486|12.418|69|169|IT|370
Torre Glòries|41.4035|2.1895|40|169|ES|190
Shanghai International Circuit|31.3389|121.2197|31|169|CN
Gaztelugatxe|43.447|-2.785|8|169|ES
Pointe du Hoc|49.3979|-0.9894|63|169|FR
New Providence|25.03|-77.405|69|169|BS|12000
Westminster Cathedral|51.4958|-0.1395|1|169|GB
Île Amsterdam|-37.826|77.555|51|168|FR
Apollo Belvedere|41.9064|12.4544|44|168|VA
Larak Island|26.853|56.356|69|168|IR|5600
Baalbek Stones|33.9984|36.1988|60|168|LB
Place de la République|48.8673|2.3641|71|168|FR
Epidaurus|37.6333|23.1601|81|168|GR
Rila Monastery|42.1344|23.3396|7|168|BG
Crozet Islands|-46.38|51.67|100|168|FR|400000
Château de Vincennes|48.8428|2.4358|18|168|FR
Ōmiya Station|35.9064|139.6239|78|168|JP
Venus Callipyge|40.8534|14.2505|89|168
Pyramid of Menkaure|29.9725|31.1283|12|168|EG
West Lake|30.238|120.141|68|168|CN|2000
Hollywood Bowl|34.1128|-118.3389|27|168|US
Tsar Cannon|55.7515|37.6179|88|168|RU
Lake Onega|61.691|35.656|68|168|RU|79000
Externsteine|51.8689|8.9175|81|168|DE
Aogashima|32.458|139.759|69|168|JP|2000
Savoy Hotel|51.5099|-0.1202|92|168|GB
Aran Islands|53.117|-9.7|100|168|IE|5700
Eden Project|50.3619|-4.7447|24|168|GB
Coachella Valley|33.72|-116.2|97|168|US
Cape Agulhas|-34.833|20.003|64|167|ZA
Barabar Caves|25.005|85.063|46|167|IN|320
Leeward Islands|17.083|-61.8|100|167|AG
South Shetland Islands|-62|-58|100|167||49000
Basilica of Our Lady of Aparecida|-22.8504|-45.2338|1|167|BR
Jurassic Coast|50.706|-2.99|106|167|GB
Lotte World|37.5112|127.0981|22|167|KR|610
Super-Kamiokande|36.4167|137.3|34|167|JP
Icelandic Phallological Museum|64.1485|-21.9358|33|167|IS
Izu Islands|34.333|139.667|100|167|JP|14000
Ortygia|37.061|15.294|69|167|IT|2500
J. Paul Getty Museum|34.0775|-118.475|33|167|US
Piazza della Signoria|43.7697|11.2556|71|167|IT
Ebla|35.7981|36.7986|81|166|SY
Watkins Glen International|42.3369|-76.9272|31|166|US
Fort Ticonderoga|43.8417|-73.3875|16|166|US
Vessel|40.7538|-74.0022|89|166|US
Gorée|14.667|-17.398|69|166|SN|340
Santa Maria in Trastevere|41.8894|12.4697|8|166|IT
Old Faithful|44.4605|-110.8281|49|166|US|320
Venus of Hohle Fels|48.3792|9.7539|44|166|DE
Golden Bridge|15.9949|107.9963|37|166|VN
Snapdragon Stadium|32.7844|-117.1228|30|166|US
Lombard Street|37.8019|-122.4189|75|166|US
Boa Vista, Cape Verde|16.103|-22.804|69|166|CV|20000
Roman Baths|51.381|-2.3595|33|165|GB
Red Pyramid|29.8083|31.2058|12|165|EG
Torres Strait Islands|-9.88|142.591|100|165|AU PG|19000
Wawel Cathedral|50.0546|19.9354|1|165|PL
Nelson's Column|51.5078|-0.1279|88|165|GB
Tortola|18.417|-64.583|69|165|GB
Hohenschwangau Castle|47.5556|10.736|18|165|DE
Yu Garden|31.2292|121.4875|76|165|CN
Megalithic Temples of Malta|36.0492|14.2694|81|165|MT
Vietnam Veterans Memorial|38.8911|-77.0478|88|165|US
Mount Yamantau|54.255|58.102|66|165|RU
Isola Bella|45.895|8.527|69|165|IT|360
São Jorge Castle|38.7139|-9.1333|18|165|PT
Nicobar Islands|7.867|93.5|100|165|IN|34000
Porquerolles|43|6.217|69|165|FR|2800
Lake Kivu|-1.853|29.135|68|164|CD RW|42000
Hever Castle|51.1869|0.1139|18|164|GB
Saint John, U.S. Virgin Islands|18.34|-64.75|69|164|US|5700
Ismoil Somoni Peak|38.943|72.015|66|164|TJ
Jama Masjid, Delhi|28.6508|77.2331|2|164|IN
Coors Field|39.7561|-104.9942|30|164|US
Vaishno Devi Temple|33.03|74.9481|9|164
Estadio de la Cerámica|39.9442|-0.1036|30|164|ES
Morskie Oko|49.197|20.071|68|164|PL|470
Temple of Debod|40.4241|-3.7178|9|164|EG ES
Vyšehrad|50.0644|14.4176|15|164|CZ
Sognefjord|61.1|5.167|54|164|NO|90000
Aneto|42.631|0.657|66|164|ES
Mount Merapi|-7.541|110.446|51|164|ID
Lincoln Center|40.7725|-73.9839|35|164|US
Wat Rong Khun|19.8242|99.7633|7|163|TH
Borromean Islands|45.904|8.53|100|163|IT|360
Bonneville Salt Flats|40.8|-113.8|68|163|US|3200
Vostochny Cosmodrome|51.8846|128.3348|79|163|RU
Cathedral-Basilica of Our Lady of the Pillar|41.6569|-0.8783|1|163|ES
Flushing Meadows–Corona Park|40.7437|-73.8448|76|163|US|1800
Yokohama Station|35.4658|139.6228|78|163|JP
Lake Annecy|45.85|6.167|68|163|FR|4200
Postojna Cave|45.7828|14.2037|46|163|SI|320
Potsdamer Platz|52.5089|13.3763|71|163|DE
Changdeokgung|37.5794|126.9917|19|163|KR
Musikverein|48.2005|16.3727|27|163|AT
Hiroshima Castle|34.4027|132.459|18|163|JP
Isle of Arran|55.578|-5.237|69|163|GB|17000
San Petronio, Bologna|44.4934|11.3433|8|163|IT
New Britain|-5.75|150.6|69|163|PG|150000
Sveti Stefan|42.256|18.891|69|162|ME
Dwarkadhish Temple|22.2379|68.9676|9|162|IN
Stade Bollaert-Delelis|50.4329|2.8149|30|162|FR
Ħal Saflieni Hypogeum|35.8696|14.5069|81|162|MT
Chesapeake Bay Bridge–Tunnel|37.0306|-76.0861|37|162|US
Tarpeian Rock|41.8915|12.4824|60|162|IT
Ohio Stadium|40.0017|-83.0197|30|162|US
Jebel Irhoud|31.855|-8.8725|81|162|MA
The Sphere|40.7105|-74.0139|89|162|US
Kingdom Centre|24.7114|46.6744|40|162|SA|390
Lucas Museum of Narrative Art|34.0153|-118.2908|33|162|US
The Cloisters|40.8649|-73.9317|33|161|US
Severnaya Zemlya|79.75|98.25|100|161|RU|150000
Tus, Iran|36.4861|59.5176|81|161|IR
Orava Castle|49.2617|19.3581|18|161|SK
Saint Alexander Nevsky Cathedral, Sofia|42.6958|23.333|1|161|BG
Warwick Castle|52.2796|-1.5856|18|161|GB
Bent Pyramid|29.7903|31.2092|12|161|EG
Rosslyn Chapel|55.8554|-3.1599|8|161|GB
Turning Torso|55.6133|12.9764|40|161|SE|250
Tacoma Narrows Bridge|47.2681|-122.5506|37|161|US
Tynecastle Park|55.9391|-3.2324|30|161|GB
Karlskirche|48.1983|16.3719|8|161|AT
Thwaites Glacier|-75.5|-106.75|52|161||3000
Independence Palace|10.777|106.6954|19|161|VN
Shinagawa Station|35.6286|139.7392|78|161|JP
Exhibition of Achievements of National Economy|55.8297|37.6322|77|161|RU
Champ de Mars|48.8561|2.298|76|161|FR|390
Shechem|32.2136|35.2819|81|161
Val d'Orcia|43.067|11.55|97|161|IT
Philae temple complex|24.0258|32.8842|9|161|EG
Australia Zoo|-26.8366|152.9595|21|161|AU|510
Colossi of Memnon|25.7206|32.6106|44|160|EG
Kati Thanda–Lake Eyre|-28.667|137.167|68|160|AU|77000
Durdle Door|50.6211|-2.2767|57|160|GB
Nimrud|36.0981|43.3289|81|160|IQ
Brands Hatch|51.3567|0.2625|31|160|GB
Kyōto Station|34.9856|135.7586|78|160|JP
Monte Albán|17.0439|-96.7678|81|160|MX
Ostrog Monastery|42.675|19.0292|7|160|ME
Big Bend National Park|29.25|-103.25|65|159|US|44000
Meroë|16.9351|33.7507|81|159|SD
Antikythera|35.864|23.305|69|159|GR|3600
Burgos Cathedral|42.3408|-3.7045|1|159|ES
Hohenwerfen Castle|47.4829|13.1885|18|159|AT
Kröller-Müller Museum|52.0958|5.8169|33|159
Divya Desam|10.8625|78.6897|9|159|IN NP
Putorana Plateau|69|93|106|159|RU
Yasnaya Polyana|54.0751|37.5264|33|159|RU
Normandy American Cemetery and Memorial|49.36|-0.8575|45|159|FR
Kita-Senju Station|35.7494|139.8051|78|159|JP
Vantelin Dome Nagoya|35.186|136.9473|30|159|JP
Þingvellir|64.258|-21.125|65|159|IS|12000
Achen Lake|47.433|11.717|68|159|AT|2100
Transamerica Pyramid|37.7951|-122.4027|40|159|US|340
Baidyanath Temple|24.4925|86.7|9|158|IN
Khumbu Icefall|27.996|86.873|52|158|NP|3000
Ball's Pyramid|-31.754|159.252|51|158|AU
Shikotan|43.8|146.75|69|158||13000
Manitoulin Island|45.791|-82.253|69|158|CA|42000
Fansipan|22.303|103.775|66|158|VN
Church of the Intercession on the Nerl|56.1963|40.5614|8|158|RU
Ailsa Craig|55.252|-5.116|69|158|GB|800
El Mirador|17.7551|-89.9204|81|158|GT
AVUS|52.4806|13.2514|31|158|DE
Greenland ice sheet|76.7|-41.2|52|158|GL|3000
Lake Skadar|42.181|19.309|68|158|AL ME|18000
Istana Nurul Iman|4.872|114.9208|19|158|BN
Amphitheatre of El Jem|35.2964|10.7069|14|158|TN
Giants of Mont'e Prama|39.9658|8.4483|81|158|IT
La Rambla, Barcelona|41.3814|2.1731|75|158|ES
Carnac stones|47.5933|-3.0797|81|158|FR
New Jersey Pine Barrens|39.75|-74.75|98|157|US|1700
Stadio San Nicola|41.0847|16.8401|30|157|IT
Lanxess Arena|50.9384|6.9829|29|157|DE
Shwedagon Pagoda|16.7983|96.1494|5|157|MM
Shakespeare's Globe|51.5081|-0.0972|28|157|GB
Great Seto Bridge|34.3983|133.81|37|157|JP
Jungfraujoch|46.548|7.983|67|157|CH
Murrayfield Stadium|55.9422|-3.2409|30|157|GB
Puente Nuevo|36.7406|-5.1659|37|157|ES
Palau de la Música Catalana|41.3877|2.1753|27|157|ES
Chogha Zanbil|32.0083|48.5208|81|157|IR
Royal National Theatre|51.5071|-0.1141|27|156|GB
Tomb of the Virgin Mary|31.7801|35.2394|8|156
Mỹ Sơn Sanctuary|15.7632|108.1244|9|156|VN
Great Bear Lake|66|-121|68|156|CA|140000
Casa Loma|43.6781|-79.4093|33|156|CA
Santorini caldera|36.404|25.396|66|156|GR
Durham Cathedral|54.7735|-1.5762|1|156|GB
Grand Prismatic Spring|44.525|-110.8381|50|156|US|320
Engadin|46.55|9.896|97|156|CH
Jin Mao Tower|31.2372|121.5014|40|156|CN|550
Church of Our Lady Mary of Zion|14.1303|38.7194|8|156|ET
Registan|39.6547|66.9756|71|156|UZ
America Football Club|-22.9165|-43.2173|88|155|BR
Aitutaki|-18.85|-159.79|69|155|CK|3400
Gasherbrum I|35.724|76.696|66|155
Palau Güell|41.3788|2.1744|19|155|ES
Paro Taktsang|27.4917|89.3633|7|155|BT
Prince Edward Islands|-46.88|37.75|100|155|ZA|15000
Zócalo|19.4328|-99.1333|71|155|MX
Auschwitz-Birkenau State Museum|50.0358|19.1783|33|155|PL
Juno Beach|49.3358|-0.4525|55|155|FR|700
Bodleian Library|51.754|-1.2551|32|155|GB
Thyssen-Bornemisza Museum|40.416|-3.6949|33|155|ES
Ark Encounter|38.6222|-84.5923|22|155|US
Equestrian statue of Marcus Aurelius|41.8927|12.4822|44|155|IT
Eibsee|47.458|10.973|68|155|DE|1000
Algarve International Circuit|37.2294|-8.6305|31|155|PT
Gilbert Islands|0.582|173.509|100|155|KI|13000
St Mark's Campanile|45.434|12.339|41|155|IT|130
Santa Maria della Salute|45.4306|12.3347|8|155|IT
Bellevue Palace, Germany|52.5175|13.3533|19|155|DE
Shin-Ōsaka Station|34.7336|135.5|78|155|JP
Kukke Subramanya Temple|12.66|75.61|9|154|IN
Pushkin Museum|55.747|37.606|33|154|RU
Tsar Bell|55.7508|37.6183|88|154|RU
Lakewood Church|29.73|-95.4344|8|154|US
Unter den Linden|52.5166|13.381|75|154|DE
Deception Island|-62.95|-60.633|69|154||9400
Rungholt|54.4667|8.7167|81|154|DE
Theatre of Pompey|41.8953|12.4736|28|154|IT
Chihuahuan Desert|30.541|-103.837|70|154|MX US|400000
Carrauntoohil|51.999|-9.743|66|153|IE
Château Gaillard|49.2381|1.4028|18|153|FR
Victoria Island|71.451|-113.754|69|153|CA|370000
Odaiba|35.63|139.775|69|153|JP|2000
Edersee|51.179|9.001|68|153|DE|3200
Château of Blois|47.5855|1.331|20|153|FR
Funen|55.35|10.356|69|153|DK|44000
Mount Rinjani|-8.417|116.467|51|153|ID
Steinhuder Meer|52.467|9.333|68|153|DE|4300
Nördlinger Ries|48.8667|10.5833|58|153|DE
Arabian Desert|18.267|42.368|70|153|AE IQ JO OM SA YE|400000
North and South Brother Islands|40.798|-73.898|98|153|US
Kaffeklubben Island|83.662|-30.61|69|153|GL
Temple of Apollo|38.4823|22.5013|9|153|GR
Glamis Castle|56.6203|-3.0024|18|153|GB
Taal Volcano|14.01|120.998|51|153|PH
Sassi di Matera|40.6667|16.6083|81|153|IT
Santa Maria degli Angeli e dei Martiri|41.9031|12.4969|8|153|IT
Estadio Jalisco|20.705|-103.3281|30|153|MX
Avebury|51.4286|-1.8542|81|153|GB
Sporades|39.117|23.717|100|152|GR|13000
Gruinard Island|57.89|-5.47|69|152|GB|1100
London Paddington station|51.5167|-0.1772|78|152|GB
Vulcano|38.404|14.966|51|152|IT
Ipanema|-22.9838|-43.2045|55|152|BR|700
Savile Row|51.5113|-0.1409|75|152|GB
Fortuna Arena|50.0675|14.4715|30|152|CZ
Mari, Syria|34.5494|40.89|81|152|SY
Henderson Island|-24.375|-128.325|69|152|GB|4900
Estádio Nacional|38.7088|-9.2608|30|152|PT
Wachau|48.364|15.434|97|152|AT|11000
Enewetak Atoll|11.5|162.333|69|152|MH|1900
Seagram Building|40.7584|-73.9721|40|152|US|200
Little Diomede Island|65.755|-168.924|69|152|US|2200
San Pietro in Vincoli|41.8939|12.4931|8|152|IT
Nanda Devi|30.374|79.971|66|152|IN
Suwayda|32.7|36.5667|81|151|SY
Yas Marina Circuit|24.4702|54.6061|31|151|AE
Geirangerfjord|62.094|7.081|54|151|NO|5000
Lake Bolsena|42.6|11.933|68|151|IT|8500
The Dome at America's Center|38.6328|-90.1886|30|151|US
Metz Cathedral|49.1203|6.1756|1|151|FR
Louvre Abu Dhabi|24.533|54.4|33|151|AE
Grand Coulee Dam|47.9561|-118.9818|38|151|US
T-Mobile Park|47.5914|-122.3325|30|151|US
Badrinath Temple|30.7447|79.4912|9|151|IN
Millennium Bridge, London|51.5102|-0.0984|37|151|GB
Svetitskhoveli Cathedral|41.8423|44.721|1|151|GE
Adam's Peak|6.809|80.5|66|151|LK
Laacher See|50.413|7.27|68|151|DE|1500
The Greenbrier|37.7854|-80.3083|92|151|US
Mount Judi|37.378|42.454|66|151|TR
Gifu Castle|35.4339|136.7822|18|151|JP
Promenade des Anglais|43.6911|7.2475|75|151|FR
Arctic Archipelago|75|-90|100|151|CA|400000
Santa Maria sopra Minerva|41.8981|12.4783|8|150|IT
Spire of Dublin|53.3497|-6.2603|88|150|IE
Trosky Castle|50.5162|15.2308|18|150|CZ
Ullevaal Stadion|59.949|10.7343|30|150|NO
Abbey of Monte Cassino|41.49|13.814|7|150|IT
Madinat al-Zahra|37.8861|-4.8678|81|150|ES
Corcovado|-22.953|-43.212|66|150|BR
Chalcedon|40.9834|29.0258|81|150|TR
Chimelong Ocean Kingdom|22.1001|113.53|21|150|CN
The Strat|36.1475|-115.156|40|150|US
Kyffhäuser Monument|51.4131|11.1097|88|150|DE
Huntington Bank Field|41.5061|-81.6994|30|150|US
Imperial City of Huế|16.4694|107.5778|19|150|VN
Wörthersee|46.625|14.15|68|150|AT|3500
Cradle of Humankind|-25.967|27.662|106|150|ZA
Lake Lugano|46|9|68|150|CH IT|5600
Tintagel Castle|50.6683|-4.7608|18|150|GB
Alcazaba of Málaga|36.7212|-4.4157|15|150|ES
La Fenice|45.4337|12.3339|26|150|IT
Taq Kasra|33.0937|44.5807|19|149|IQ
Cerrado|-14.006|-47.685|106|149|BR
Howrah Bridge|22.5853|88.3469|37|149|IN
Parken Stadium|55.7025|12.5722|30|149|DK
Casa Vicens|41.4035|2.1506|33|149|ES
Venice Lido|45.3833|12.35|55|149|IT|1600
Hilandar|40.3399|24.1209|7|149|GR
Palacio de Bellas Artes|19.4353|-99.1414|26|149|MX
Struve Geodetic Arc|52.2894|25.6494|95|149|BY EE FI LT LV MD NO RU SE UA
Keukenhof|52.2689|4.5472|76|149||450
Prince's Palace of Monaco|43.7314|7.4203|19|149|MC
Frick Collection|40.7711|-73.9672|33|149|US
Richmond Palace|51.4604|-0.3102|19|149|GB
Sunda Islands|-2|110|100|149|ID|400000
Kōfuku-ji|34.6832|135.8313|9|149|JP
Auckland Islands|-50.7|166.1|100|149|NZ|20000
Chase Field|33.4453|-112.0669|30|149|US
Miami International Autodrome|25.9581|-80.2389|31|148|US
Basilica of the Assumption of the Blessed Virgin Mary, Kraków|50.0617|19.9392|8|148|PL
Nataraja Temple, Chidambaram|11.3994|79.6933|9|148|IN
Presidio of San Francisco|37.7981|-122.4658|76|148|US|2000
Chichijima|27.067|142.208|69|148|JP|3900
Drottningholm Palace|59.3217|17.8864|19|148|SE
Elephanta Caves|18.9633|72.9314|46|148|IN|320
Shiloh|32.0557|35.2895|81|148
Folies Bergère|48.8742|2.345|28|148|FR
Arc de Triomphe du Carrousel|48.8617|2.3328|11|148|FR
Daisen Kofun|34.5639|135.4873|13|148|JP
Basilica of Sant'Ambrogio|45.4625|9.1758|8|148|IT
Villa Windsor|48.8742|2.2523|91|148|FR
Königstein Fortress|50.9191|14.0581|15|148|DE
Siargao|9.867|126.05|69|148|PH|16000
Oeschinen Lake|46.498|7.727|68|148|CH|840
Vienna Central Cemetery|48.1507|16.4381|45|148|AT
Nevado del Ruiz|4.895|-75.323|51|148|CO
Col du Tourmalet|42.907|0.148|67|148|FR
Aletsch Glacier|46.442|8.077|52|147|CH|3000
Ancient Theatre of Epidaurus|37.5961|23.0792|28|147|GR
Cappella Palatina|38.1108|13.3536|8|147|IT
The Big Buddha|22.2541|113.9051|44|147|CN
Château de Saint-Germain-en-Laye|48.8981|2.0964|20|147|FR
Zenkō-ji|36.6617|138.1878|9|147|JP
Isla Grande de Tierra del Fuego|-54.222|-67.679|69|147|AR CL|180000
Asam Church, Munich|48.1352|11.5695|8|147|DE
Great Man-Made River|25.4556|21.6008|36|147|LY
Musée de l'Orangerie|48.8638|2.3225|33|147|FR
Milford Sound|-44.617|167.867|54|147|NZ|5000
Lake Nicaragua|11.574|-85.356|68|147|NI|73000
Highbury Stadium|53.9165|-3.0247|30|147|GB
Cathedral of Our Lady|51.2203|4.4002|1|147|BE
St. Lawrence Island|63.503|-170.447|69|146|US|57000
San Juan Islands|48.532|-123.029|100|146|US|17000
Skyros|38.873|24.525|69|146|GR|12000
Şehzade Mosque|41.0138|28.9572|2|146|TR
Izu Ōshima|34.739|139.399|69|146|JP|7600
Château du Haut-Koenigsbourg|48.2494|7.3442|18|146|FR
Caral|-10.8936|-77.5203|81|146|PE
Isla de la Juventud|21.75|-82.85|69|146|CU|39000
Universal Islands of Adventure|28.4717|-81.4714|22|146|US
Zaanse Schans|52.4739|4.8164|33|146
Lohagad|18.7099|73.4764|16|146|IN
Brač|43.311|16.666|69|146|HR|16000
White Sands National Park|32.78|-106.172|65|146|US|19000
Hatfield House|51.7606|-0.2092|33|146|GB
Royal Academy of Arts|51.5092|-0.1394|33|146|GB
Mugello Circuit|43.9975|11.3719|31|146|IT
Chigi Palace|41.9012|12.4798|19|146|IT
The Valley|51.4875|0.0356|30|145|GB
Parliament House, New Delhi|28.6172|77.21|90|145|IN
Georgia Aquarium|33.7634|-84.3951|21|145|US
Tokyo National Museum|35.7189|139.7764|33|145|JP
Estadio Mario Alberto Kempes|-31.369|-64.2462|30|145|AR
Ruins of Saint Paul's|22.1975|113.5409|8|145|CN
Ghrishneshwar Temple|20.0248|75.1699|9|145|IN
Sun Yat-sen Mausoleum|32.0644|118.8483|13|145|CN
Yap|9.533|138.117|100|145|FM|14000
Shanhai Pass|40.0092|119.7536|18|145|CN
National Palace|19.4325|-99.1314|19|145|MX
Aegadian Islands|37.967|12.2|100|145|IT|4900
Clifton Suspension Bridge|51.455|-2.6278|37|145|GB
Plain of Jars|19.4311|103.1525|81|144|LA
Paxos|39.2|20.167|69|144|GR|4000
Academy of Fine Arts Vienna|48.2013|16.3651|33|144|AT
Stadio Renato Dall'Ara|44.4922|11.3098|30|144|IT
Vindobona|48.2108|16.3703|81|144|AT
Manhattan Bridge|40.7072|-73.9908|37|144|US
Hart Island|40.855|-73.77|69|144|US|580
Obelisk of Theodosius|41.0061|28.9754|88|144|TR
Karlštejn|49.9395|14.1879|18|144|CZ
Alamodome|29.4169|-98.4789|30|144|US
Anuradhapura|8.335|80.4108|10|144|LK
Pilatus|46.974|8.241|66|144|CH
Ebbets Field|40.665|-73.9581|30|144|US
Vozrozhdeniye Island|45.15|59.317|69|144|KZ UZ|19000
Disneyland Park|48.8726|2.7767|22|144|FR
Dry Tortugas National Park|24.629|-82.873|65|144|US|13000
Baku City Circuit|40.3725|49.8533|31|144|AZ
Stade Mohammed V|33.5829|-7.6468|30|144|MA
Estadio Metropolitano Roberto Meléndez|10.9269|-74.8007|30|144|CO
Cardiff City Stadium|51.4728|-3.2031|30|144|GB
Würzburg Residence|49.7928|9.9389|19|144|DE
Mehrgarh|29.2125|67.6708|81|144|PK
Château de Pierrefonds|49.3469|2.9803|18|144|FR
Shani Shingnapur|19.4|74.8167|9|144|IN
Emmaus|31.8393|34.9895|81|144
Dujiangyan|31.0093|103.6044|104|144|CN
Sis|37.4444|35.8103|81|144
St Patrick's Cathedral, Dublin|53.3394|-6.2714|1|143|IE
Kubinka Tank Museum|55.5651|36.7155|33|143|RU
Movile Cave|43.8267|28.5572|46|143|RO|320
Worker and Kolkhoz Woman|55.8282|37.6467|44|143|RU
Magdala|32.8392|35.5075|81|143
Europa-Park Stadion|48.0215|7.83|30|143|DE
Vatican Library|41.9047|12.4544|32|143|VA
Temple of the Tooth|7.2936|80.6414|9|143|LK
Lake Nasser|22.5|31.86|68|143|EG SD|58000
McMurdo Dry Valleys|-77.5|162|97|143
Blair House|38.8989|-77.0386|92|143|US
Copán|14.838|-89.1424|81|143|HN
Palace of Castel Gandolfo|41.7471|12.6503|19|143|IT
Downing Street|51.5033|-0.1275|75|143|GB
Watson Brake|32.3689|-92.1447|81|143|US
Baiae|40.8167|14.0697|81|143|IT
Cloaca Maxima|41.8889|12.4803|81|143|IT
Tassili n'Ajjer|25.6667|9|81|143|DZ
Alexander Palace|59.7211|30.3928|19|143|RU
Royal Palace of Amsterdam|52.3732|4.8914|19|142
Pataliputra|25.611|85.144|81|142|IN
Huis ten Bosch|52.0931|4.3439|19|142
Mount Ontake|35.893|137.481|51|142|JP
Montmartre Cemetery|48.8878|2.3303|45|142|FR
San Salvador Island|24.035|-74.498|69|142|BS|10000
Attersee|47.866|13.545|68|142|AT|5400
Notre-Dame Basilica|45.5044|-73.5561|8|142|CA
Millennium of Russia|58.5212|31.2752|88|142|RU
Blue Grotto|40.561|14.2054|33|142|IT
International Commerce Centre|22.3034|114.1602|40|142|CN|630
Huascarán|-9.117|-77.6|66|142|PE
Borgund Stave Church|61.0472|7.8122|8|142|NO
Kaziranga National Park|26.667|93.35|65|142||17000
Devon Island|75|-87|69|142|CA|190000
Truist Park|33.8912|-84.4683|30|141|US
Hunga Tonga–Hunga Haʻapai|-20.545|-175.393|51|141|TO
West Pier|50.8208|-0.1511|56|141|GB
Sa'dabad Complex|35.8172|51.4236|33|141|IR
RheinEnergieStadion|50.9336|6.875|30|141|DE
Stadio Friuli|46.0816|13.2001|30|141|IT
Pont Saint-Bénézet|43.9533|4.8054|37|141|FR
Whakaari / White Island|-37.52|177.183|69|141|NZ|1400
Hallasan|33.35|126.517|51|141|KR
Salesforce Tower|37.7899|-122.397|40|141|US|420
Johan Cruyff Stadium|41.3742|2.0505|30|141|ES
Klyuchevskaya Sopka|56.067|160.633|51|141|RU
Temple of Hephaestus|37.9756|23.7214|9|141|GR
Tō-ji|34.9806|135.7478|9|141|JP
Anna Maria Island|27.513|-82.719|55|141|US|700
Block Island|41.167|-71.583|69|141|US|4000
Jasna Góra Monastery|50.8125|19.0972|7|141|PL
30 Hudson Yards|40.754|-74.0007|40|141|US|510
Ford Field|42.34|-83.0456|30|141|US
Lake Agassiz|51|-98|68|141|CA US|400000
Naqsh-e Jahan Square|32.6582|51.6773|71|141|IR
Collège de France|48.8492|2.3456|32|141|FR
Longmen Grottoes|34.5556|112.4697|46|141|CN|2600
Jim Corbett National Park|29.533|78.933|65|141|IN|29000
Kalambo structure|-8.5964|31.2403|81|141|ZM
Mount Emei|29.52|103.332|66|140|CN
Isabella Stewart Gardner Museum|42.3382|-71.0991|33|140|US
National Stadium, Singapore|1.3044|103.8743|30|140|SG
San Carlo alle Quattro Fontane|41.9018|12.4907|8|140|IT
Guanahani|24.05|-74.5|69|140
Chessington World of Adventures|51.3486|-0.3167|21|140|GB
Molineux Stadium|52.5903|-2.1303|30|140|GB
Reichenbach Falls|46.7136|8.1831|48|140|CH|340
Nusa Penida|-8.733|115.533|69|140|ID|11000
Mount Ida|35.226|24.771|66|140|GR
Adelaide Street Circuit|-34.9305|138.6206|31|140|AU
Sirmium|44.9661|19.6106|81|140|RS
Orvieto Cathedral|42.717|12.1133|1|140|IT
Estádio Nacional Mané Garrincha|-15.7835|-47.8992|30|140|BR
Italica|37.4412|-6.0445|81|140|ES
Mono Lake|38.017|-119.009|68|140|US|11000
Petco Park|32.7073|-117.1569|30|139|US
Harewood House|53.8969|-1.5273|21|139|GB|2000
Palazzo dei Normanni|38.1113|13.3534|18|139|IT
Sanctuary of Fátima|39.6324|-8.6715|8|139|PT
Sanctuary of Monte Sant'Angelo|41.7077|15.9548|8|139|IT
Westgate Las Vegas|36.1361|-115.1514|29|139|US
Murud-Janjira|18.2998|72.9642|16|139|IN
Salt Lake Stadium|22.5689|88.4092|30|139|IN
4 World Trade Center|40.7104|-74.0119|40|139|US|390
Maison carrée|43.8382|4.3561|81|139|FR
Meiji Jingu Stadium|35.6746|139.7171|30|139|JP
Ulleungdo|37.501|130.856|69|139|KR|6800
Column of Marcus Aurelius|41.9008|12.48|88|139|IT
Wadi-us-Salaam|32.005|44.315|45|139|IQ
Basilica of Maxentius|41.8919|12.4883|8|139|IT
Jal Mahal|26.9533|75.8461|19|139|IN
Grant's Tomb|40.8134|-73.963|88|139|US
Cathedral of the Archangel|55.7503|37.6178|1|139|RU
Teton Dam|43.9097|-111.5392|38|139|US
Livadia Palace|44.4678|34.1436|19|139
Kangaroo Island|-35.8|137.3|69|139|AU|53000
Swaminarayan Akshardham|28.6125|77.2773|9|139|IN
Laki|64.067|-18.23|51|139|IS
Commander Islands|55|166.4|100|139|RU|34000
Vestmannaeyjar|63.388|-20.342|100|139|IS|3200
Vasa Museum|59.3281|18.0914|33|139|SE
St. George's Cathedral, Istanbul|41.0291|28.9518|1|138|TR
Fujiwara-kyō|34.5022|135.8072|81|138|JP
Kyle Field|30.6099|-96.3405|30|138|US
Roanoke Island|35.883|-75.655|69|138|US|5500
Val Camonica|46.008|10.348|97|138|IT|29000
Sunset Boulevard|34.0807|-118.431|75|138|US
Tibidabo|41.422|2.119|66|138|ES
Kurobe Dam|36.5664|137.6621|38|138|JP
Cave of Hira|21.4576|39.8594|46|138|SA|320
Taiping Island|10.375|114.367|69|138||540
St Giles' Cathedral|55.9494|-3.1908|1|138|GB
Elephantine|24.09|32.89|69|138|EG
Parque del Buen Retiro|40.415|-3.6839|35|138|ES
Walt Disney Concert Hall|34.0553|-118.25|27|138|US
Beauvais Cathedral|49.4325|2.0814|1|138|FR
Villa del Balbianello|45.9651|9.2025|33|138|IT
Helsinki Cathedral|60.1704|24.9521|1|138|FI
Lonja de la Seda|39.474|-0.378|106|138|ES
Walchensee|47.594|11.346|68|137|DE|320
Centennial Hall|51.107|17.077|106|137|PL
Dendera temple complex|26.1417|32.6703|9|137|EG
Şenol Güneş Sports Complex|40.9987|39.6463|30|137|TR
Temple of Jupiter Optimus Maximus|41.8922|12.4817|9|137|IT
Neyland Stadium|35.955|-83.925|30|137|US
Saimaa|61.25|28.25|68|137|FI|53000
Arc de Triomf|41.3911|2.1806|11|137|ES
Eilean Donan|57.274|-5.516|69|137|GB
Okinoshima|34.244|130.106|69|137|JP|23000
Glenfinnan Viaduct|56.8763|-5.4317|37|137|GB
Royal Opera House|51.5131|-0.1228|26|137|GB
Brunelleschi's dome|43.7727|11.2558|33|137|IT
Oriole Park at Camden Yards|39.2839|-76.6217|30|137|US
Bukit Jalil National Stadium|3.0547|101.6912|30|137|MY
Dovrefjell|62.1|9.417|66|136|NO
Frisian Islands|53.95|8.5|100|136|DE DK|26000
Gelora Bung Karno Stadium|-6.2186|106.8025|30|136|ID
Hoverla|48.16|24.5|66|136|UA
Tanegashima|30.574|130.981|69|136|JP|17000
Hotel Adlon|52.516|13.3799|92|136|DE
Confederation Bridge|46.1997|-63.7657|37|136|CA
Thebes|38.3192|23.3174|81|136|GR
Palais Bourbon|48.8621|2.3187|19|136|FR
Imperial Citadel of Thăng Long|21.0325|105.8397|17|136|VN
Vaduz Castle|47.1394|9.5244|18|136|LI
Odawara Castle|35.2508|139.1536|18|136|JP
Intrepid Museum|40.7646|-73.9996|33|136|US
Temple of Edfu|24.9778|32.8733|9|136|EG
Palace of Moncloa|40.4436|-3.7369|19|136|ES
Sanctuary of Truth|12.9728|100.8889|77|136|TH
Talladega Superspeedway|33.5661|-86.07|31|135|US
M&T Bank Stadium|39.2781|-76.6228|30|135|US
Saint-Germain-des-Prés|48.8539|2.3344|7|135|FR
Cumberland Gap|36.604|-83.674|67|135|US
National Diet Library|35.6783|139.7442|32|135|JP
Hotel Ukraina, Moscow|55.7516|37.5642|92|135|RU
Woodlawn Cemetery|40.8892|-73.8733|45|135|US
Toughsheet Community Stadium|53.5806|-2.5356|30|135|GB
Gotō Islands|32.9|129.05|100|135|JP|21000
Corvo Island|39.697|-31.105|69|135|PT|3300
Mehrangarh|26.2981|73.0189|16|135|IN
Carlsbad Caverns National Park|32.175|-104.444|65|135|US|11000
Morgan Library & Museum|40.7488|-73.9816|33|135|US
Troyekurovskoye Cemetery|55.7002|37.4089|45|135|RU
Kalymnos|36.996|26.995|69|135|GR|8400
Palatine Chapel, Aachen|50.7747|6.0844|8|135|DE
Pairi Daiza|50.5847|3.8872|21|135|BE|690
San Luigi dei Francesi|41.8996|12.4747|8|135|IT
Gommateshwara statue|12.8539|76.4847|44|135|IN
Arena of Nîmes|43.8349|4.3596|14|135|FR
Palais ideal|45.2563|5.0285|19|135|FR
Dvin|40.0044|44.5783|81|135|AM
St John's Co-Cathedral|35.8978|14.5128|1|135|MT
Amorgos|36.84|25.887|69|134|GR|9000
Mahabodhi Temple|24.696|84.9914|9|134|IN
Canada's Wonderland|43.8425|-79.5419|23|134|CA|910
Horses of Saint Mark|45.4345|12.3394|89|134|IT
Palazzo Medici Riccardi|43.7753|11.256|19|134|IT
Scattered Islands in the Indian Ocean|-22.344|40.367|100|134|FR|5000
Exuma|23.717|-76.083|100|134|BS|13000
Sun Moon Lake|23.867|120.917|68|134|TW|2300
Cocos Island|5.528|-87.061|69|134|CR|3900
Phocaea|38.6704|26.7532|81|134|TR
Motegi Circuit|36.5336|140.2275|22|134|JP
Lakshmi Vilas Palace, Vadodara|22.2939|73.1914|19|134|IN
Kasuga-taisha|34.6813|135.8483|6|134|JP
Ely Cathedral|52.3986|0.2639|1|134|GB
Jeanneke Pis|50.8486|4.3542|89|134|BE
Futuroscope|46.6692|0.3689|22|134|FR
Château de Malmaison|48.8708|2.1668|20|134|FR
Maiden Tower|40.3662|49.8372|41|134|AZ|130
Tsurugaoka Hachimangū|35.3261|139.5564|6|134|JP
Mount Takahe|-76.3|-112.1|66|134
Big Diomede Island|65.781|-169.057|69|134|RU|4300
Mausoleum of Galla Placidia|44.421|12.1971|13|134|IT
Fujian tulou|24.6587|116.975|104|134|CN|2400
Goli Otok|44.839|14.819|69|134|HR|1700
Pohnpei|6.9|158.225|69|134|FM|15000
Kumbhalgarh|25.1492|73.5811|15|134|IN
King Power Stadium|52.6203|-1.1422|30|134|GB
Semeru|-8.1|112.917|51|133|ID
Parthenon|36.1496|-86.8135|33|133|US
Jemaa el-Fnaa|31.626|-7.9891|71|133|MA
Caernarfon Castle|53.1393|-4.2769|18|133|GB
Sierras de Cazorla, Segura y Las Villas Natural Park|38.083|-2.75|98|133|ES|37000
Villa La Rotonda|45.5315|11.5603|33|133|IT
Seven Mile Bridge|24.6819|-81.2239|37|133|US
Neandertal|51.227|6.951|97|133|DE
Las Médulas|42.4587|-6.759|81|133|ES
Waddesdon Manor|51.8424|-0.9373|33|133|GB
Federation Tower|55.7495|37.5372|41|133|RU|490
Sumba|-9.728|120.001|69|133|ID|83000
Redwood National and State Parks|41.374|-123.998|98|133|US|19000
Metropolitan Area Outer Underground Discharge Channel|35.9975|139.8117|36|133|JP
New York Public Library|40.7128|-74.006|32|133|US
El Ojo|-34.252|-58.83|68|133|AR|320
Albertina|48.2047|16.3683|33|133|AT
Governors Island|40.689|-74.019|69|133|US|670
Hill of Tara|53.5775|-6.6119|81|133|IE
Obelisco de Buenos Aires|-34.6038|-58.3816|88|133|AR
Tonle Sap|12.883|104.067|68|133|KH|42000
St. Nicholas Church, Hamburg|53.5475|9.9906|8|133|DE
Burghley House|52.6425|-0.4531|33|133|GB
Hambach surface mine|50.9108|6.5028|96|133|DE|7400
Ajinomoto Stadium|35.6643|139.5271|30|133|JP
Prater|48.2161|16.3956|77|133|AT|2000
San Clemente, Rome|41.8893|12.4976|8|133|IT
Notre-Dame du Haut|47.7045|6.6206|8|133|FR
Île Saint-Paul|-38.73|77.522|51|133|FR
Bibliotheca Alexandrina|31.2089|29.9092|32|132|EG
Chenab Rail Bridge|33.1508|74.8825|37|132
Elephant Island|-61.14|-55.12|69|132||19000
Darrell K Royal–Texas Memorial Stadium|30.2837|-97.7326|30|132|US
Kish|32.5403|44.6047|81|132|IQ
Margherita Hut|45.9272|7.8769|92|132|IT
Wenceslas Square|50.0823|14.4261|71|132|CZ
Čachtice Castle|48.7247|17.7608|18|132|SK
Lateran Palace|41.8867|12.5053|19|132|IT
Shōdoshima|34.514|134.286|69|132|JP|9900
Hampstead Heath|51.5611|-0.1611|77|132|GB|1400
Mount Herzl|31.7741|35.1806|45|132
Basilica of Notre-Dame de Fourvière|45.7623|4.8226|8|132|FR
Faisal Mosque|33.7297|73.0372|2|132
Bratislava Castle|48.1422|17.1|18|132|SK
Garabit viaduct|44.9754|3.1772|37|132|FR
Vis|43.033|16.15|69|132|HR|7600
Apollo Theater|40.8099|-73.9501|29|132|US
Saint Michael's Castle|59.9404|30.3376|18|132|RU
Hagia Irene|41.0097|28.9811|8|132|TR
Kahoʻolawe|20.55|-156.6|69|132|US|8600
Dohány Street Synagogue|47.4959|19.0607|3|131|HU
Santa Maria del Mar, Barcelona|41.3836|2.1819|8|131|ES
Viking Stadion|58.9146|5.7304|30|131|NO
Philadelphia Museum of Art|39.9658|-75.1814|33|131|US
Palace of Laeken|50.8864|4.3597|19|131|BE
Academy Museum of Motion Pictures|34.0633|-118.3608|33|131|US
The Ritz Hotel, London|51.5072|-0.1414|92|131|GB
Tokyo Metropolitan Government Building|35.6895|139.6917|95|131|JP
Hillside Memorial Park Cemetery|33.9806|-118.39|45|131|US
Navagio Beach|37.8596|20.6249|55|131|GR|700
Basilica of Sant'Apollinare Nuovo|44.4167|12.2046|8|131|IT
Gardaland|45.4572|10.7108|23|131|IT
Fire Temple of Yazd|31.8811|54.3733|9|131|IR
Brion tomb|45.7513|11.9133|45|131|IT
Disneyland Abu Dhabi|24.51|54.5961|22|131|AE
Frida Kahlo Museum|19.3551|-99.1625|33|131|MX
Piazza di Spagna|41.9059|12.4821|71|131|IT
Okinawa Islands|26.333|127.749|100|131|JP|30000
Gardens of Bomarzo|42.4916|12.2476|76|131|IT|260
Cathedral of St. Michael and St. Gudula|50.8478|4.3603|1|131|BE
Garuda Wisnu Kencana statue|-8.8141|115.1666|44|131|ID
Guadalupe Island|29.045|-118.278|69|131|MX|12000
Lantau Island|22.271|113.953|69|131|CN|9700
Valley of Mexico|19.667|-98.867|97|131|MX
Ferncliff Cemetery|41.0275|-73.8325|45|131|US
Barbuda|17.64|-61.81|69|131|AG|10000
Scala dei Turchi|37.29|13.473|64|131|IT|440
Tomb of Karl Marx|51.5662|-0.1439|87|131|GB
Grand Mosque of Paris|48.8419|2.355|2|131|FR
Ko Tao|10.09|99.838|69|131|TH|3700
Kings Island|39.3413|-84.2725|23|130|US|970
Isle of Portland|50.55|-2.44|69|130|GB|2700
Mount Panorama Circuit|-33.4475|149.556|31|130|AU
Bhimbetka rock shelters|22.9386|77.6144|46|130|IN|8100
Hayes Lane|51.3901|0.0211|30|130|GB
White Tower of Thessaloniki|40.6264|22.9483|33|130|GR
Votivkirche, Vienna|48.2154|16.3591|8|130|AT
Mapei Stadium – Città del Tricolore|44.7147|10.6497|30|130|IT
Stockholm Archipelago|59.383|18.733|100|130|SE|18000
Ōkunoshima|34.309|132.993|69|130|JP|670
Lion Capital of Ashoka|25.3811|83.0214|89|130|IN
Allianz Riviera|43.7051|7.1926|30|130|FR
Lac du Bourget|45.733|5.867|68|130|FR|5300
Philadelphia City Hall|39.9522|-75.1639|40|130|US|220
Pegasus Bridge|49.2424|-0.2742|37|130|FR
Semperoper|51.0544|13.7353|26|130|DE
Giant Wild Goose Pagoda|34.2198|108.9593|4|130|CN
Peacock Theater|34.0444|-118.2675|28|130|US
Estadio Único Diego Armando Maradona|-34.9138|-57.989|29|130|AR
Manicouagan Reservoir|51.127|-68.747|68|130|CA|35000
Perth Stadium|-31.9511|115.8891|30|130|AU
Tinos|37.533|25.167|69|130|GR|11000
Istanbul Park|40.9528|29.4069|31|130|TR
Rottnest Island|-32.005|115.515|69|130|AU|3500
Niederwald monument|49.981|7.8998|88|130|DE
Basilica of the Holy Blood|51.2083|3.2269|8|130|BE
Walker's Point Estate|43.3433|-70.4591|95|130|US
Hainan Island|19.25|109.667|69|130|CN|150000
Suwa-taisha|36.0753|138.0914|6|130|JP
Fustat|30.005|31.2375|81|130|EG
Chillon Castle|46.4142|6.9275|18|130|CH
Six Flags Great Adventure|40.1375|-74.44|21|129|US
Ġgantija|36.0473|14.2691|9|129|MT
Sentosa|1.248|103.83|69|129|SG|1800
Olympia|48.8703|2.3283|27|129|FR
Colonne Vendôme|48.8675|2.3294|88|129|FR
Predjama Castle|45.8152|14.1276|18|129|SI
Island of the Dolls|19.272|-99.089|69|129|MX
The Twelve Apostles|-38.641|143.049|100|129|AU
Musala|42.179|23.585|66|129|BG
Plough Lane|51.4314|-0.1867|30|129|GB
Muktinath|28.8167|83.8708|9|129|NP
California's Great America|37.3959|-121.972|23|129|US
Bismarck Archipelago|-5|150.1|100|129|PG|180000
Hohensalzburg Fortress|47.795|13.0473|15|129|AT
Gunung Padang|-6.9939|107.0561|81|129|ID
Alte Pinakothek|48.1483|11.57|33|129|DE
Palazzo Farnese|41.8947|12.4708|19|129|IT
Gili Islands|-8.35|116.06|100|129|ID|3100
Pingyao|37.1989|112.1767|104|129|CN|1200
Mount Baker|48.777|-121.813|51|129|US
Victoria Memorial, Kolkata|22.5449|88.3425|88|129|IN
Huis Doorn|52.0314|5.3386|20|129
Russian Museum|59.9386|30.3322|33|129|RU
Vatican obelisk|41.9022|12.4563|88|129|VA
Very Large Telescope|-24.6275|-70.4042|34|129|CL
Vasari Corridor|43.769|11.2564|33|128|IT
Petit Palais|48.866|2.3146|33|128|FR
Piazzale Loreto|45.4862|9.2168|71|128|IT
Mannerheim Line|60.5|29.4167|88|128|FI RU
Max-Morlock-Stadion|49.4262|11.1256|30|128|DE
Yıldız Palace|41.0494|29.0111|19|128|TR
Oldest McDonald's restaurant|33.9471|-118.118|33|128|US
Kunstkamera|59.9417|30.3044|33|128|RU
Nishinoshima|27.247|140.874|69|128|JP|1400
Andros, Greece|37.833|24.933|69|128|GR|16000
Oki Islands|36.155|133.153|100|128|JP|15000
Lake Zurich|47.248|8.678|68|128|CH|7500
Englischer Garten|48.1528|11.5919|77|128|DE|1500
Jacob's Well|32.2094|35.2854|81|128
Daitoku-ji|35.0439|135.7461|9|128|JP
Bryant–Denny Stadium|33.2078|-87.5506|30|128|US
Yokohama Stadium|35.4434|139.6401|30|128|JP
Kowloon Walled City Park|22.3319|114.19|76|128|CN|260
Cotton Club|40.8185|-73.9374|29|128|US
Trump National Doral Miami|25.8194|-80.3428|92|128|US
Niedersachsenstadion|52.36|9.7311|30|128|DE
Casbah of Algiers|36.7833|3.0603|17|128|DZ
Tsūtenkaku|34.6522|135.5061|41|127|JP|140
The Battery|40.7036|-74.0161|76|127|US|260
Vagankovo Cemetery|55.7681|37.5483|45|127|RU
Shitennō-ji|34.6539|135.5164|9|127|JP
South Kuril Islands|44.1|146.7|100|127
Imbros|40.163|25.829|69|127|TR|13000
Tate Britain|51.4911|-0.1275|33|127|GB
Alexander Column|59.9392|30.3158|60|127|RU
Rota, Northern Mariana Islands|14.15|145.2|69|127|US|7400
Vajdahunyad Castle|47.5153|19.0819|18|127|HU
Rhein-Neckar-Arena|49.239|8.8883|30|127|DE
Tropicana Las Vegas|36.0997|-115.1719|29|127|US
Naples Cathedral|40.8526|14.2595|1|127|IT
Possenhofen Castle|47.9587|11.3134|18|127|DE
Church of All Saints, Yekaterinburg|56.8444|60.6091|8|127|RU
BayArena|51.0383|7.0022|30|127|DE
Trier Cathedral|49.7561|6.6431|1|127|DE
Che Guevara Mausoleum|22.4026|-79.9794|13|127|CU
Karlatornet|57.7098|11.9393|40|127|SE|320
National Archaeological Museum, Naples|40.8536|14.2506|33|127|IT
Ordensburg Vogelsang|50.5844|6.4481|33|126|DE
Lac de Serre-Ponçon|44.517|6.35|68|126|FR|4200
Glienicke Bridge|52.4133|13.0903|37|126|DE
Largo di Torre Argentina|41.8953|12.4769|71|126|IT
Rakuten Mobile Saikyo Park Miyagi|38.2562|140.9025|30|126|JP
Preah Vihear|14.3906|104.6803|81|126|KH
Mosul Dam|36.6308|42.8242|38|126|IQ
Batalha Monastery|39.6592|-8.8261|7|126|PT
Leyte|10.8|124.9|69|126|PH|69000
Akeldama|31.7684|35.2329|88|126
Tomb of the Unknown Soldier|48.8738|2.2951|87|126|FR
Temple of Zeus, Olympia|37.6379|21.63|9|126|GR
Ijen|-8.058|114.242|51|126|ID
Aloha Stadium|21.3728|-157.93|30|126|US
Nevsky Prospect|59.9367|30.315|75|126|RU
Shenandoah Valley|38.5|-78.85|97|126|US
Cheddar Gorge|51.282|-2.765|97|126|GB
Dakshineswar Kali Temple|22.655|88.3578|9|126|IN
Estádio Olímpico Nilton Santos|-22.8932|-43.2923|30|126|BR
Piazza dei Miracoli|43.7234|10.3948|71|126|IT
Uxmal|20.3594|-89.7714|81|126|MX
Maqam Ibrahim|21.4226|39.8263|10|125|SA
Pi-Ramesses|30.7994|31.8342|81|125|EG
African Renaissance Monument|14.7222|-17.495|88|125|SN
Cumae|40.8486|14.0536|81|125|IT
Isle of Man TT Mountain Course|54.1678|-4.4778|31|125|GB
Ryōan-ji|35.0344|135.7183|9|125|JP
Veresk Bridge|35.9032|52.9907|37|125|IR
Mir mine|62.5258|113.9842|96|125|RU
Estadi Ciutat de València|39.4947|-0.3642|30|125|ES
Madison Avenue|40.7775|-73.9614|75|125|US
Emerald Buddha|13.7513|100.4926|44|125|TH
Marajó|-0.979|-49.582|69|125|BR|160000
Batagaika crater|67.58|134.7714|60|125|RU
Deutsches Museum|48.13|11.5833|33|125|DE
Dormition Cathedral, Kyiv Pechersk Lavra|50.4353|30.5575|1|125|UA
Bingham Canyon Mine|40.5222|-112.1494|96|125|US
Shigir Idol|57.3809|60.1407|89|125|RU
Ginkaku-ji|35.0267|135.7983|9|125|JP
Petrified Forest National Park|35.088|-109.806|65|125|US|20000
West Wing|38.8974|-77.0374|93|125|US
Citigroup Center|40.7586|-73.9703|40|125|US|360
Puy de Dôme|45.772|2.962|51|125|FR
Seleucia|33.1|44.52|81|125|IQ
Theatre of Dionysus|37.9704|23.7278|28|125|GR
Circuit de Nevers Magny-Cours|46.864|3.1623|31|125|FR
Rondanini Pietà|45.4697|9.1789|89|125|IT
Paraty|-23.219|-44.715|106|125|BR
Patara|36.2606|29.3134|81|125|TR
Land's End|50.068|-5.715|64|124|GB
Bhakra Dam|31.4108|76.4333|38|124|IN
Mahé|-4.68|55.48|69|124|SC|10000
Jatayu Earth's Center Nature Park|8.8659|76.8673|77|124|IN
Louis Vuitton Foundation|48.8767|2.2633|33|124
Castel Nuovo|40.8384|14.2538|18|124|IT
Portman Road|52.055|1.1453|30|124|GB
Enoshima|35.299|139.481|69|124|JP|490
London Palladium|51.5146|-0.1405|28|124|GB
Rio–Antirrio Bridge|38.3214|21.7728|37|124|GR
Hassan Tower|34.0241|-6.8227|41|124|MA
Red Bull Arena|47.8162|12.9982|30|124|AT
Farnese Hercules|40.8534|14.2505|44|124|IT
Bharat Mandapam|28.6168|77.2434|71|124|IN
Piazza Venezia|41.8964|12.4825|71|124|IT
Estadio Osvaldo Domínguez Dibb|-25.2914|-57.6086|30|124|PY
Pico Island|38.483|-28.367|69|124|PT|17000
Sozopol|42.4187|27.6943|81|124|BG
Trolltunga|60.133|6.754|60|124|NO
Moritzburg Castle|51.1676|13.6796|18|124|DE
Moscow Art Theatre School|55.7597|37.6125|88|124|RU
Willamette Valley|44.9|-123.1|97|124|US
Villa of the Mysteries|40.7537|14.4774|81|124|IT
Steven F. Udvar-Hazy Center|38.9114|-77.4441|33|124|US
Konye-Urgench|42.3261|59.1531|81|124|TM
Arkaim|52.6493|59.5715|81|124|RU
De Haar Castle|52.1214|4.9863|18|124
St Andrew's|52.4757|-1.8682|30|124|GB
Taksim Square|41.0369|28.9858|71|124|TR
Pont de Normandie|49.4322|0.2739|37|123|FR
Linosa|35.859|12.863|69|123|IT|1900
Bhimashankar Temple|19.0719|73.5358|9|123|IN
Lough Neagh|54.618|-6.395|68|123|GB|16000
Hirakud Dam|21.5308|83.8717|38|123|IN
Sleeping Hermaphroditus|48.8603|2.3376|44|123|FR
Vieques, Puerto Rico|18.125|-65.432|69|123|PR US|9300
Flores Island|39.467|-31.217|69|123|PT|9600
International Finance Centre|22.285|114.1592|95|123|CN
Gravensteen|51.0572|3.7206|18|123|BE
Yasaka Shrine|35.0036|135.7785|6|123|JP
Geghard|40.1405|44.8186|7|123|AM
Nuremberg Castle|49.4579|11.0759|18|123|DE
Great Mosque of Djenné|13.9053|-4.5556|2|123|ML
Halligen|54.567|8.65|100|123|DE DK
Kapellbrücke|47.0516|8.3075|37|123|CH
Tower of David|31.7761|35.2278|17|123
Wudang Mountains|32.4008|111.0039|104|123|CN|16000
Energylandia|50|19.409|23|123|PL
Medog Hydropower Station|29.3022|95.0025|38|123
Märket|60.301|19.132|69|123|FI SE|320
Stadium 974|25.2887|51.5665|30|123|QA
Varna Necropolis|43.2131|27.8644|81|123|BG
Watling Street|51.2758|1.0808|81|123|GB
Mount Agung|-8.342|115.508|51|123|ID
Citizens Bank Park|39.9058|-75.1667|30|123|US
Field Museum of Natural History|41.8663|-87.617|33|123|US
Imperial War Museum|51.4958|-0.1086|33|123|GB
Lake Vico|42.317|12.175|68|123|IT|2900
Mount Rainier National Park|46.85|-121.75|65|123|US|25000
Komodo National Park|-8.652|119.577|65|123|ID|37000
Santa Maria del Popolo|41.9114|12.4765|8|123|IT
The New York Times Building|40.7561|-73.99|40|123|US|410
Atacama Giant|-19.9489|-69.6331|81|122|CL
Namsan Seoul Tower|37.5512|126.9883|41|122|KR|310
Phong Nha–Kẻ Bàng National Park|17.533|106.15|65|122|LA VN|38000
Watts Towers|33.9387|-118.241|41|122|US
Jet d'Eau|46.2074|6.1559|43|122|CH
San Diego Zoo|32.7361|-117.1514|21|122|US|510
Monte Viso|44.667|7.092|66|122|IT
Citadel of Qaitbay|31.213|29.8852|17|122|EG
Leros|37.147|26.842|69|122|GR|5900
Jade Dragon Snow Mountain|27.098|100.175|66|122|CN
Galleria dell'Accademia|43.7769|11.2589|33|122|IT
Trakai Island Castle|54.6525|24.9331|18|122|LT
Cenacle|31.7718|35.2292|8|122
Berlin Zoo|52.5083|13.3375|21|122|DE|470
Segesta|37.9414|12.8325|33|121|IT
Sifnos|36.967|24.717|69|121|GR|6800
Les Espaces d'Abraxas|48.8403|2.5431|95|121|FR
Sant'Agnese in Agone|41.8988|12.4726|8|121|IT
Pelion|39.433|23.05|66|121|GR
Estadio El Campín|4.6459|-74.0775|30|121|CO
Jacob's Well|30.0344|-98.1264|46|121|US|320
Basilica of the National Shrine of the Immaculate Conception|38.9333|-77.0006|8|121|US
Skull Tower|43.3122|21.9239|41|121|RS
Whidbey Island|48.136|-122.582|69|121|US|17000
Guruvayur Temple|10.5944|76.0392|9|121|IN
Necker Island|18.527|-64.36|69|121|GB|440
Library of Celsus|37.9391|27.3407|32|121|TR
Bauhaus Dessau|51.8392|12.2267|33|121|DE
Mount Sinai Memorial Park|34.15|-118.315|45|121|US
Marienburg Castle|52.1723|9.7665|18|121|DE
Renaissance Center|42.3289|-83.0397|40|121|US
Rosenborg Castle|55.6857|12.5775|18|121|DK
St. Mary's Church, Gdańsk|54.3498|18.6535|8|121|PL
Ferencváros Stadion|47.4753|19.0961|30|121|HU
Old Man of the Lake|42.95|-122.1|59|121|US
Henryk Reyman Municipal Stadium|50.0636|19.9119|30|121|PL
Main Square, Kraków|50.0617|19.9372|71|121|PL
Djamaa el Djazaïr|36.735|3.1402|2|121|DZ
Lake Tuz|38.833|33.333|68|121|TR|37000
Cape Town Stadium|-33.9035|18.4112|30|120|ZA
Roskilde Cathedral|55.6427|12.0803|1|120|DK
Badshahi Mosque|31.5881|74.3094|2|120|PK
Rainbow Bridge|35.6364|139.7636|37|120|JP
Technik Museum Sinsheim|49.2386|8.8972|33|120|DE
Banda Islands|-4.583|129.917|100|120|ID|5400
Ronald Reagan Presidential Library|34.2595|-118.8197|32|120|US
Maksimir Stadium|45.8189|16.0181|30|120|HR
East Frisian Islands|53.733|7.417|100|120|DE|9300
Chair of Saint Peter|41.9022|12.4533|89|120|VA
Stadio Flaminio|41.9269|12.4722|30|120|IT
Vaitheeswaran Koil|11.195|79.7142|9|120|IN
L.O.V.E.|45.4648|9.1833|88|120|IT
Neuf-Brisach|48.0181|7.5283|16|120|FR
Progressive Field|41.4958|-81.6853|30|120|US
Behesht-e Zahra|35.5363|51.3702|45|120|IR
Eihei-ji|36.0566|136.3569|9|120|JP
Hiram Bithorn Stadium|18.4167|-66.0731|30|120|PR
Hiroshima Peace Memorial Park|34.3927|132.4524|76|120|JP|280
Holy Trinity Cathedral of Tbilisi|41.6975|44.8167|1|120|GE
Qinghai Lake|37|100|68|120|CN|53000
George Washington Birthplace National Monument|38.1861|-76.9306|88|120|US
Gasherbrum II|35.758|76.653|66|120
Estadio La Rosaleda|36.7341|-4.4264|30|120|ES
Hwaseong Fortress|37.2807|127.0102|15|120|KR
The Venetian Macao|22.1486|113.5606|40|120|CN|200
Nippur|32.1261|45.2308|81|120|IQ
Treasury of Atreus|37.7268|22.7536|81|120|GR
Santiniketan|23.678|87.685|106|120|IN
Palais de Chaillot|48.8623|2.2881|19|119|FR
David|41.914|12.492|89|119|IT
Potemkin Stairs|46.4885|30.742|72|119|UA
Silesian Stadium|50.2883|18.9731|30|119|PL
Saint Joseph's Oratory|45.4917|-73.6167|8|119|CA
Fair Isle|59.53|-1.63|69|119|GB|2200
Lyceum|37.974|23.7433|81|119|GR
Line Islands|1.7|-157.2|100|119|KI US|18000
Citadelle Laferrière|19.5736|-72.2439|16|119|HT
Spiti|32.247|78.052|97|119|IN
Stade de la Meinau|48.5594|7.7574|30|119|FR
Bendlerblock|52.5069|13.3614|95|119|DE
Girnar|21.517|70.532|66|119|IN
Syrian desert|32|40|70|119|IQ JO SA SY|400000
Puerta de Alcalá|40.42|-3.6887|11|119|ES
Col du Galibier|45.067|6.4|67|119|FR
Stewart Island|-47|167.9|69|119|NZ|33000
Burkhan Khaldun|48.783|109.167|66|119|MN
Málaga Cathedral|36.72|-4.4201|1|119|ES
Ullevi|57.7058|11.9872|30|119|SE
Ringstrasse|48.2046|16.3627|75|119|AT
Temple Church|51.5132|-0.1104|8|119|GB
Christ Cathedral|33.7874|-117.8989|1|119|US
Jezreel Valley|32.596|35.242|97|119
Anjouan|-12.215|44.425|69|119|KM|16000
Arlington House, The Robert E. Lee Memorial|38.8812|-77.0726|88|119|US
Curia Julia|41.8929|12.4854|81|119|IT
Rock of Cashel|52.52|-7.89|18|119|IE
Las Vegas Strip Circuit|36.11|-115.1618|31|119|US
Ammersee|48|11.117|68|119|DE|5500
Vatnajökull|64.4|-16.8|52|118|IS|3000
Hatra|35.5881|42.7183|81|118|IQ
Dubai Creek Tower|25.1976|55.3552|41|118|AE
Sayano-Shushenskaya Dam|52.8253|91.3701|38|118|RU
Stadio Pier Luigi Penzo|45.4278|12.3637|30|118|IT
Helicopter hieroglyphs|26.1847|31.919|89|118|EG
Swedish Gustaf's Church|55.6922|12.59|8|118|DK
Hunza Valley|36.317|74.65|97|118
Saint Vincent|13.25|-61.2|69|118|VC|15000
Regent's Park|51.5322|-0.1567|77|118|GB|1000
Árbol del Tule|17.0465|-96.6361|59|118|MX
Hangu Pass|34.63|110.92|67|118|CN
Laodicea on the Lycus|37.8358|29.1075|81|118|TR
Lusail International Circuit|25.49|51.4542|31|118|QA
Torre del Oro|37.3825|-5.9963|41|118|ES|130
Lukoil Arena|55.8178|37.4403|29|118|RU
Fotheringhay Castle|52.5242|-0.4357|18|118|GB
Fort Douaumont|49.2167|5.4389|16|118|FR
Shahr-e Sukhteh|30.5953|61.3319|81|118|IR
National Museum of Anthropology|19.4261|-99.1861|33|118|MX
Frankenstein Castle|49.7933|8.6683|18|118|DE
Raffles Hotel|1.2949|103.8545|92|118|SG
Yaeyama Islands|24.333|124|100|118|JP|19000
Donner Pass|39.316|-120.321|67|118|US
Inter.co Stadium|28.5411|-81.389|30|117|US
Königsberg Cathedral|54.7064|20.5117|1|117|RU
Iriomote Island|24.34|123.81|69|117|JP|14000
Diamond Head, Hawaii|21.26|-157.812|66|117|US
Ueno Park|35.7122|139.7711|76|117|JP|590
Palazzo Barberini|41.9033|12.4899|19|117|IT
Goldeneye|18.4108|-76.9436|92|117|JM
Saptashrungi|20.3903|73.9086|9|117|IN
Rice–Eccles Stadium|40.76|-111.8489|30|117|US
Mälaren|59.5|17.2|68|117|SE|26000
Olduvai Gorge|-2.9833|35.35|81|117|TZ
Çırağan Palace|41.0434|29.0154|19|117|TR
Philips Stadion|51.4417|5.4674|30|117
Burj Azizi|25.2241|55.2826|40|117|AE|940
Fearless Girl|40.7067|-74.0109|44|117|US
Czartoryski Museum|50.0646|19.94|33|117|PL
Gavdos|34.833|24.083|69|117|GR|4200
Royal Burial Ground, Frogmore|51.474|-0.5986|45|117|GB
3Arena|59.2914|18.0853|30|117|SE
Inner Hebrides|56.5|-6|100|117|GB|52000
Lewis and Harris|58.25|-6.667|69|117|GB|37000
Schiermonnikoog|53.49|6.225|69|117||11000
Metropolitan Life Insurance Company Tower|40.7411|-73.9875|40|117|US|280
Anticosti Island|49.5|-63|69|117|CA|71000
Urquhart Castle|57.324|-4.442|18|117|GB
Leeward Antilles|12.186|-68.989|100|117|VE|36000
Northeast Greenland National Park|77|-31|65|117|GL|400000
Kalighat Temple|22.5203|88.3421|9|117|IN
Kashima Shrine|35.9688|140.6315|6|117|JP
Santa Maria in Ara Coeli|41.8939|12.4833|8|117|IT
Olkhon Island|53.15|107.4|69|116|RU|22000
Busch Stadium|38.6225|-90.1931|30|116|US
Praça do Comércio|38.7075|-9.1364|71|116|PT
Aoshima, Ehime|33.736|132.487|69|116|JP|560
Fort Drum|14.305|120.63|69|116|PH
Park Avenue|40.7786|-73.9584|75|116|US
United States Holocaust Memorial Museum|38.8867|-77.0325|33|116|US
Castel dell'Ovo|40.8283|14.2477|18|116|IT
Yavuz Sultan Selim Bridge|41.2031|29.1117|37|116|TR
Saint-Eustache, Paris|48.8633|2.345|8|116|FR
Kotelnicheskaya Embankment Building|55.7471|37.6429|103|116|RU
Gran Paradiso|45.533|7.267|66|116|IT
Le génie du mal|50.6403|5.5717|44|116|BE
Buddh International Circuit|28.3506|77.535|31|116|IN
Khao Phing Kan|8.274|98.501|69|116|TH
Mawangdui|28.2086|113.0217|45|116|CN
Lake Itasca|47.218|-95.207|68|116|US|1700
Cosquer Cave|43.2028|5.4492|46|116|FR|320
Sidi Bou Said|36.87|10.341|106|116|TN
Lake Bonneville|40.5|-112.25|68|116|US|180000
Cappella Sansevero|40.8492|14.2549|8|116|IT
GUM|55.7547|37.6215|103|116|RU
Old Town Square|50.0875|14.4214|71|116|CZ
Katahdin|45.904|-68.921|66|116|US
Lisbon Cathedral|38.7099|-9.133|1|116|PT
Circus Circus Las Vegas|36.1369|-115.1656|92|116|US
Kensington Runestone|45.8902|-95.3781|88|116|US
Green-Wood Cemetery|40.6524|-73.9902|45|116|US
San Joaquin Valley|36.629|-120.185|97|116|US
Villa Medici|41.9083|12.4825|35|116|IT
İstiklal Avenue|41.0342|28.9789|75|116|TR
Dholavira|23.8861|70.2167|81|116|IN
Dura-Europos|34.747|40.73|81|116|SY
Mon Repos, Corfu|39.6064|19.9261|33|116|GR
BT Tower|51.5215|-0.1389|41|116|GB|250
Rømø|55.133|8.517|69|115|DK|9100
Vatopedi|40.3142|24.2111|7|115|GR
Sanjūsangen-dō|34.9879|135.7717|9|115|JP
Tiryns|37.5967|22.7998|81|115|GR
Gir National Park|21.136|70.797|65|115|IN|13000
Stadion An der Alten Försterei|52.4572|13.5681|30|115|DE
Alonnisos|39.211|23.909|69|115|GR|6400
Kirisuto no Haka|40.4539|141.1486|81|115|JP
Uppsala Cathedral|59.8581|17.6333|1|115|SE
Alboran Island|35.939|-3.035|69|115|ES|320
Magdeburg Cathedral|52.1247|11.6344|1|115|DE
Zollverein Coal Mine Industrial Complex|51.4865|7.0441|88|115|DE
Pinacoteca di Brera|45.472|9.1878|33|115|IT
Cape Arkona|54.676|13.438|64|115|DE
Hel Peninsula|54.6417|18.7814|55|115|PL|700
Abeno Harukas|34.6459|135.5143|40|115|JP|390
Stade Yves-du-Manoir|48.9314|2.2496|30|115|FR
Cres|44.96|14.408|69|115|HR|16000
Pag|44.486|14.954|69|115|HR|14000
Jantar Mantar, Jaipur|26.9247|75.825|34|115|IN
Taos Pueblo|36.439|-105.542|106|115|US
Fontainebleau Las Vegas|36.1375|-115.1589|40|115|US|290
Elmina Castle|5.0827|-1.3482|18|115|GH
660 Fifth Avenue|40.7602|-73.9762|40|115|US|190
Kanda Shrine|35.7019|139.7678|6|115|JP
Wynn Las Vegas|36.1275|-115.1678|40|115|US
Château de Saint-Cloud|48.8375|2.2164|19|115|FR
Al-Azhar Mosque|30.0457|31.2627|2|115|EG
Campo de' Fiori|41.8957|12.472|71|114|IT
Mount Asama|36.4|138.517|51|114|JP
List of names on the Eiffel Tower|48.8582|2.2945|41|114|FR
Blackpool Tower|53.8158|-3.0553|29|114|GB
Tbilisi Sioni Cathedral|41.6913|44.8075|1|114|GE
Deutsches Eck|50.3642|7.6056|44|114|DE
Aizuwakamatsu Castle|37.4878|139.9297|18|114|JP
Cheonggyecheon|37.569|126.9777|77|114|KR
Brijuni|44.917|13.767|100|114|HR
Beylerbeyi Palace|41.0426|29.0399|19|114|TR
Mount Royal|45.506|-73.589|66|114|CA
Lake Winnipeg|52.117|-97.25|68|114|CA|120000
Iron Gate|36.2087|36.1828|38|114|TR
Dover Castle|51.1283|1.3235|18|114|GB
Three Gorges|31.043|109.561|53|114|CN|3000
Isle of Sheppey|51.391|0.831|69|114|GB|7700
Chapel Royal of St Peter ad Vincula|51.5086|-0.0769|8|114|GB
Great Mosque of Kairouan|35.6814|10.1039|2|114|TN
Moruroa|-21.833|-138.917|69|114|FR|3100
Lake Suwa|36.048|138.084|68|114|JP|2900
Amami Islands|27.833|129|100|114|JP|26000
Tiger Stadium|30.4119|-91.1856|30|114|US
Mount Uhud|24.51|39.614|66|114|SA
Sad Hill Cemetery|41.9905|-3.4085|45|114|ES
Furka Pass|46.573|8.417|67|114|CH
Shirui National Park|24.231|94.231|65|114|IN|6000
Fort Ében-Émael|50.7972|5.6808|16|114|BE
Donington Park|52.8292|-1.375|31|113|GB
Gran Canaria Stadium|28.1|-15.4567|30|113|ES
Stone spheres of Costa Rica|8.9114|-83.4775|81|113|CR
Jasper National Park|52.8|-117.9|65|113|CA|83000
Akal Takht|31.6206|74.8753|9|113|IN
Glen Canyon Dam|36.9375|-111.4844|38|113|US
Choctaw Stadium|32.7514|-97.0828|30|113|US
Cíes Islands|42.233|-8.9|65|113|ES|1700
Tanis|30.9769|31.88|81|113|EG
Grasberg mine|-4.0528|137.1158|96|113|ID
Ming tombs|40.2533|116.2175|45|113|CN
Pico da Neblina|0.805|-66.005|66|113|BR VE
Lake Kariba|-16.9|28|68|113|ZM ZW|59000
National Archaeological Museum, Athens|37.9892|23.7322|33|113|GR
Tenedos|39.817|26.05|69|113|TR|4900
Khaosan Road|13.7589|100.4972|75|113|TH
Nesvizh Castle|53.2229|26.6917|18|113|BY
Chapultepec|19.4131|-99.1978|76|113|MX
Uotsuri Island|25.745|123.474|69|113
Lion Gate|37.7308|22.7564|42|113|GR
Vättern|58.4|14.6|68|113|SE|35000
Neues Museum|52.5202|13.3976|33|113|DE
Vézelay Abbey|47.4664|3.7483|7|113|FR
Basilica of Superga|45.0806|7.7674|8|113|IT
Albi Cathedral|43.9285|2.1426|1|113|FR
Ellis Park Stadium|-26.1975|28.0608|30|113|ZA
Bank of China Tower|22.2792|114.1614|40|113|CN|480
Yinxu|36.1225|114.3186|81|112|CN
Mount Nyiragongo|-1.517|29.25|51|112|CD
Porto Flavia|39.3362|8.4079|33|112|IT
Maidan Nezalezhnosti|50.4502|30.5239|71|112|UA
Cape St. Vincent|37.025|-8.994|64|112|PT
Comerica Park|42.3392|-83.0486|30|112|US
Charlotte Motor Speedway|35.3525|-80.6825|31|112|US
Marienplatz|48.1372|11.5753|71|112|DE
Texas Stadium|32.8398|-96.9109|30|112|US
Swallow's Nest|44.4306|34.1285|18|112
Freiburg Minster|47.9956|7.8522|1|112|DE
Saitama Stadium 2002|35.9031|139.7175|30|112|JP
Kurfürstendamm|52.5008|13.3128|75|112|DE
Amerant Bank Arena|26.1583|-80.3256|30|112|US
Lake Wolfgang|47.753|13.397|68|112|AT|2900
Lichtenstein Castle|48.4066|9.2583|18|112|DE
Hiiumaa|58.884|22.644|69|112|EE|25000
Serifos|37.15|24.5|69|112|GR|6900
Kalpasar Project|21.4558|72.4158|38|112|IN
Papal Basilica of Saint Mary of the Angels in Assisi|43.0583|12.5806|8|112|IT
Six Flags Over Texas|32.7551|-97.0702|23|112|US
Valencia Cathedral|39.4756|-0.3751|1|112|ES
SS Nomadic|54.6064|-5.9112|33|112|GB
Madura|-7.043|113.298|69|112|ID|160000
Spetses|37.258|23.14|69|112|GR|4200
Aljafería|41.6565|-0.8971|18|112|ES
Pyramid of the Moon|19.6996|-98.844|12|112|MX
State Historical Museum|55.755|37.6181|33|112|RU
Altes Museum|52.5194|13.3989|33|112|DE
Calakmul|18.105|-89.8106|81|112|MX
Marché des Enfants-Rouges|48.8628|2.362|73|111|FR
The Iron Bridge|52.6274|-2.4854|37|111|GB
Mir Castle Complex|53.4513|26.4729|18|111|BY
Greater and Lesser Tunbs|26.242|55.146|100|111|IR|2800
Denisova Cave|51.3976|84.6762|46|111|RU|320
Müritz|53.417|12.683|68|111|DE|8500
National Center for Biotechnology Information|38.9958|-77.0989|32|111|US
Queensboro Bridge|40.7569|-73.9547|37|111|US
Muir Woods National Monument|37.8919|-122.571|88|111|US
Presidential Complex|39.9308|32.7989|95|111|TR
Terme di Saturnia|42.6581|11.5162|50|111|IT|320
Mahalakshmi Temple, Kolhapur|16.7|74.2333|9|111|IN
Akasaka Palace|35.68|139.7286|19|111|JP
Mount Hiei|35.067|135.838|66|111|JP
Comino|36.013|14.336|69|111|MT|1500
Hill 203|38.8286|121.193|81|111|CN
Zhenbao Island|46.486|133.844|69|111|CN|690
New Mosque, Istanbul|41.0169|28.9721|2|111|TR
Getty Villa|34.045|-118.565|33|111|US
Soufrière Hills|16.717|-62.183|51|111|GB
Toumba Stadium|40.6138|22.9724|30|111|GR
Rumelihisarı|41.0847|29.0561|18|111|TR
Lake Peipus|58.677|27.492|68|111|EE RU|48000
Swaminarayan Akshardham|40.2542|-74.5778|9|111|US
Pianosa|42.583|10.083|69|111|IT|2600
Sarmizegetusa Regia|45.6228|23.3103|9|111|RO
Pelagian Islands|35.523|12.605|100|111|IT|4000
Temple of Caesar|41.892|12.4861|9|111|IT
Ehrenbreitstein Fortress|50.365|7.6153|15|111|DE
Hisarlik|39.9572|26.2389|81|111|TR
Rachel's Tomb|31.7219|35.2031|10|110
London Wall|51.5175|-0.0969|84|110|GB
Tarot Garden|42.4259|11.4664|76|110|IT
Rab|44.769|14.774|69|110|HR|7700
Trajan's Bridge|44.6238|22.667|37|110|RO RS
Circuito de Jerez|36.7083|-6.0342|31|110|ES
Puster Valley|46.74|12.37|97|110|AT IT
Toyota Stadium|33.1545|-96.8352|30|110|US
Boudha Stupa|27.7214|85.3619|5|110|NP
Shenandoah National Park|38.533|-78.35|65|110|US|23000
Aramco Stadium|26.365|50.181|30|110|SA
Medinet Habu|25.7195|32.6012|81|110|EG
Rock-Hewn Churches, Lalibela|12.029|39.04|106|110|ET
Jetavana|27.5072|82.0439|7|110|IN
Tulare Lake|36.067|-119.751|68|110|US|34000
Grande Chartreuse|45.3633|5.7936|7|110|FR
Basilica of Saint-Sernin, Toulouse|43.6085|1.4421|8|110|FR
Campo Verano|41.9015|12.5203|45|110|IT
Burgtheater|48.2103|16.3614|28|110|AT
Bogong High Plains|-36.933|147.3|67|110|AU
Moika Palace|59.9295|30.2987|19|110|RU
Tristan Da Cunha Island|-37.115|-12.285|51|110|GB
House on the Embankment|55.7443|37.6126|103|110|RU
Yungang Grottoes|40.1097|113.1222|46|110|CN|2300
Lake Bracciano|42.121|12.232|68|110|IT|6000
Monumento a la Revolución|19.4362|-99.1546|11|109|MX
Nyhavn|55.6799|12.5904|75|109|DK
St Mary's Stadium|50.9058|-1.3911|30|109|GB
Beaux-Arts de Paris|48.8568|2.3333|33|109|FR
Yoyogi National Stadium|35.6675|139.7003|29|109|JP
Estadio Ciudad de los Deportes|19.3834|-99.1782|30|109|MX
Trajan's Forum|41.8954|12.4859|71|109|IT
Frankfurt Cathedral|50.1106|8.685|1|109|DE
Malacañang Palace|14.5939|120.9945|19|109|PH
Leicester Square|51.5103|-0.1303|71|109|GB
Yonge Street|43.6703|-79.3868|75|109|CA
Apple Infinite Loop campus|37.3318|-122.031|95|109|US
Vehicle Assembly Building|28.5863|-80.6513|40|109|US|210
Hekla|63.992|-19.666|51|109|IS
Orchid Island|22.05|121.533|69|109|TW|5600
Mausoleum of Khoja Ahmed Yasawi|43.2976|68.271|13|109|KZ
Kea|37.612|24.34|69|109|GR|9200
Mausoleum of Theodoric|44.425|12.2092|13|109|IT
Santa Claus Village|66.5435|25.8465|22|109|FI
Crazy Horse|48.8658|2.3017|28|109|FR
Russian Institute of Theatre Arts|55.7544|37.6032|103|109|RU
Ketron Island, Washington|47.157|-122.635|69|109|US|750
Jamkaran Mosque|34.5839|50.9147|2|109|IR
Palace of Justice, Nuremberg|49.4548|11.0465|19|109|DE
Presidential Palace|39.9311|32.7989|19|109|TR
Palazzo Venezia|41.8962|12.4815|19|109|IT
Underground City, Montreal|45.503|-73.572|37|109|CA
Heian Shrine|35.0167|135.7822|6|109|JP
Hanging Temple|39.6596|113.7084|9|109|CN
Amanohashidate|35.57|135.192|69|109|JP
Teatro Massimo|38.1203|13.3572|26|109|IT
King Salman International Stadium|24.86|46.696|30|109|SA
National Monument|-6.1754|106.8271|88|109|ID
Racławice Panorama|51.1101|17.0446|33|109|PL
Karl-Marx-Allee|52.5177|13.4352|75|109|DE
Hollywood Boulevard|34.1014|-118.3267|75|108|US
Shanidar Cave|36.8006|44.2433|46|108|IQ|320
Windermere|54.358|-2.936|68|108|GB|3100
Lennon Wall|50.0862|14.4069|84|108|CZ
Sendai Daikannon|38.3005|140.8237|9|108|JP
Deir el-Bahari|25.7375|32.6075|45|108|EG
One Canada Square|51.505|-0.02|71|108|GB
Poros|37.517|23.467|69|108|GR|3800
Allstate Arena|42.0053|-87.8878|29|108|US
Arena Lviv|49.7753|24.0278|30|108|UA
Eleuthera|25.135|-76.144|69|108|BS|18000
Six Flags America|38.9062|-76.7726|23|108|US
Saint Bavo's Cathedral, Ghent|51.053|3.7271|1|108|BE
Hammersmith Apollo|51.4907|-0.2245|28|108|GB
Osowiec Fortress|53.4686|22.6439|15|108|PL
Kaiserstuhl|48.083|7.667|51|108|DE
Palazzo Montecitorio|41.9011|12.4787|19|108|IT
Château Lafite Rothschild|45.225|-0.7731|20|108|FR
Bhangarh Fort|27.0958|76.2875|16|108|IN
Loftus Versfeld Stadium|-25.7532|28.223|30|108|ZA
Santa Maria Gloriosa dei Frari|45.4369|12.3265|8|108|IT
Sacred Valley|-13.333|-72.083|97|108|PE
Baths of Diocletian|41.9028|12.4983|81|108|IT
Whitney Museum of American Art|40.7396|-74.0089|33|108|US
Odeon of Herodes Atticus|37.9708|23.7245|27|108|GR
Church of Our Lady before Týn|50.0877|14.4227|8|107|CZ
Thorpe Park|51.4047|-0.5131|23|107|GB
Castle of Mey|58.647|-3.2245|18|107|GB
Dusit Palace|13.774|100.5125|19|107|TH
Grenadines|12.667|-61.25|100|107|GD VC|7400
Misano World Circuit|43.9614|12.686|31|107|IT
Hardwick Hall|53.1688|-1.3087|33|107|GB
Piazza del Campo|43.3184|11.3315|71|107|IT
Mariinskyi Palace|50.4483|30.5375|19|107|UA
Habomai Islands|43.483|146.017|100|107
Plum Island|41.181|-72.193|69|107|US|1500
Pig Beach|24.184|-76.456|69|107|BS|760
Langtang Lirung|28.256|85.519|66|107|NP
Fingal's Cave|56.4314|-6.3414|46|107|GB|320
Sybaris|39.7166|16.4937|81|107|IT
Basilica of Bom Jesus|15.5009|73.9116|8|107|IN
Signal de Botrange|50.502|6.093|66|107|BE
Kōriyama Castle|34.6519|135.7789|18|107|JP
Four Corners Monument|36.999|-109.0452|88|107|US
Trango Towers|35.7572|76.2014|63|107
Mount Thor|66.533|-65.317|66|107|CA
Museum of Fine Arts, Boston|42.3394|-71.0942|33|107|US
Lingaraja Temple|20.2383|85.8336|9|107|IN
Jekyll Island|31.07|-81.42|69|107|US
Yoido Full Gospel Church|37.531|126.9233|8|107|KR
Sunset Strip|34.0907|-118.386|75|107|US
Saronic Islands|37.8|23.5|100|107|GR|14000
Venetian Ghetto|45.445|12.326|69|107|IT
Lang Park|-27.4647|153.0094|30|107|AU
Zozo Marine Stadium|35.6452|140.0309|30|107|JP
Banaba|-0.859|169.537|69|107|KI|2000
Vilcabamba, Peru|-12.9028|-73.2058|81|107|PE
St. Nicholas Greek Orthodox Church|40.7103|-74.0139|8|107|US
Jan Breydel Stadium|51.1933|3.1813|30|107|BE
Khor Virap|39.8783|44.5761|7|107|AM
Juche Tower|39.0176|125.7636|41|107|KP|220
Santa Maria della Vittoria, Rome|41.9047|12.4943|8|107|IT
Honnō-ji|35.0103|135.7683|9|107|JP
Arch of Peace|45.4757|9.1724|11|107|IT
PNC Park|40.4469|-80.0058|30|107|US
Bronx Zoo|40.8503|-73.8783|21|107|US|830
Anshan|30.0117|52.4078|81|106|IR
Matsue Castle|35.475|133.0506|18|106|JP
Alcázar of Toledo|39.8581|-4.0206|32|106|ES
Château d'Yquem|44.5436|-0.3287|20|106|FR
Stabiae|40.7031|14.4989|81|106|IT
Abbey Road, London|51.5331|-0.1785|75|106|GB
Carnaby Street|51.5133|-0.1389|75|106|GB
Windward Islands|13.25|-61.2|100|106|BB FR GD LC TT VC|45000
Phillip Island|-38.491|145.241|69|106|AU|8000
Dunnottar Castle|56.9457|-2.1968|18|106|GB
Theatre of Marcellus|41.8919|12.4795|28|106|IT
Hội An Ancient Town|15.877|108.329|106|106|VN
Lake Kasumigaura|36.04|140.394|68|106|JP|10000
Vittoriale degli Italiani|45.624|10.565|33|106|IT
Poverty Point|32.6367|-91.4114|81|106|US
Llullaillaco|-24.72|-68.537|51|106|AR CL
Sanctuary of Bom Jesus do Monte|41.5546|-8.3775|8|106|PT
Humber Bridge|53.7069|-0.45|37|106|GB
Iztaccihuatl|19.178|-98.642|51|106|MX
Bibi Ka Maqbara|19.9014|75.3208|13|106|IN
The Old Vic|51.502|-0.1093|28|106|GB
Santo Antão, Cape Verde|17.07|-25.171|69|106|CV|22000
Mount Gongga|29.596|101.879|66|106|CN
Lake Taupō|-38.817|175.917|68|106|NZ|20000
Samaria|32.2761|35.195|81|106
Chilika Lake|19.717|85.317|68|106|IN|27000
2121 Avenue of the Stars|34.0553|-118.4128|40|106|US
Judaean Desert|31.7|35.3|70|106||40000
Pnyx|37.9717|23.7194|81|106|GR
King William Island|69.167|-97.417|69|106|CA|92000
Bohemian Paradise|50.52|15.171|98|106|CZ|11000
Inca road system|-18.25|-69.592|106|106|AR BO CL CO EC PE
Château de Montségur|42.8756|1.8325|18|106|FR
Aula Palatina|49.7533|6.6433|8|105|DE
Gateway Arch National Park|38.625|-90.185|65|105|US|490
Kollur Mookambika Temple|13.8638|74.8146|9|105|IN
Tmutarakan|45.2191|36.7141|81|105
Mount Tsurugi|36.623|137.617|66|105|JP
Isle of Bute|55.836|-5.056|69|105|GB|8800
Cathedral of Saint Sophia, Novgorod|58.5222|31.2767|1|105|RU
Stadion Poljud|43.5194|16.4317|30|105|HR
Kinderdijk|51.8833|4.6333|38|105
Blue Lagoon|63.8792|-22.4455|50|105|IS|320
Frederiksborg Castle|55.935|12.3008|18|105|DK
Aphrodisias|37.7083|28.7236|81|105|TR
Lower Rio Grande Valley|26.22|-98.12|97|105|MX US
Circuito del Jarama|40.6171|-3.5856|31|105|ES
Shkhara|42.999|43.112|66|105
Douaumont Ossuary|49.208|5.424|106|105|FR
Marble Arch|51.5131|-0.1589|11|105|GB
Bramall Lane|53.3703|-1.4708|30|105|GB
Fatima Masumeh Shrine|34.6417|50.879|13|105|IR
Lehigh Valley|40.7|-75.5|97|105|US
Daulatabad Fort|19.9445|75.2172|16|105|IN
Tsaritsyno Palace|55.6168|37.6828|19|105|RU
Olympic Stadium|55.781|37.6264|30|105|RU
Terschelling|53.401|5.331|69|105||21000
Nishi Hongan-ji|34.992|135.7516|9|105|JP
Abbey of Saint Gall|47.4231|9.3772|7|105|CH
Medici Chapels|43.7752|11.2531|8|105|IT
Musée de Cluny|48.8506|2.3433|33|105|FR
Hirosaki Castle|40.608|140.4638|18|105|JP
León Cathedral|42.5994|-5.5667|1|105|ES
Autódromo Internacional Ayrton Senna|-16.7184|-49.1942|31|105|BR
Fatih Sultan Mehmet Bridge|41.0911|29.0614|37|105|TR
Fort Zeelandia|23.0017|120.1609|16|105|TW
Banksy statue|51.507|-0.1323|44|105|GB
Frederik's Church|55.685|12.5894|8|105|DK
Ortler|46.509|10.545|66|105|IT
Niagara Escarpment|43.833|-80|66|105|CA
Clos Lucé|47.4102|0.992|20|104|FR
Old Town, Warsaw|52.25|21.012|106|104|PL
Alexander Nevsky Lavra|59.9211|30.3885|7|104|RU
Just Room Enough Island|44.343|-75.925|69|104|US
Wolin|53.917|14.5|69|104|PL|13000
Santa Croce in Gerusalemme|41.8878|12.5164|8|104|IT
Bad Dürrenberg burial|51.2936|12.0632|81|104|DE
Sringeri Sharada Peetham|13.4165|75.2519|7|104|IN
Palácio da Alvorada|-15.7928|-47.8222|19|104|BR
Estadio Cuauhtémoc|19.0781|-98.1644|30|104|MX
University College, Oxford|51.7525|-1.252|95|104|GB
Dalí Theatre and Museum|42.2681|2.9594|33|104|ES
Sanrio Puroland|35.6244|139.4292|22|104|JP|260
Window of the World|22.5375|113.97|77|104|CN
Royal Palace of Brussels|50.8417|4.3622|19|104|BE
Rocky Mountain National Park|40.35|-105.683|65|104|US|26000
Chennakeshava Temple, Belur|13.1629|75.8606|9|104|IN
St. Michael's Church, Hamburg|53.5483|9.9789|8|104|DE
Iki Island|33.783|129.717|69|104|JP|9300
Mount Lycabettus|37.983|23.747|66|104|GR
Beachy Head|50.737|0.247|64|104|GB
Kauffman Stadium|39.0514|-94.4806|30|104|US
Büyükada|40.858|29.12|69|104|TR|1900
Gwanghwamun|37.576|126.977|89|104|KR
Spasskaya Tower|55.7525|37.6214|41|104|RU|130
Coventry Cathedral|52.4083|-1.5072|1|104|GB
Grand Ballon|47.901|7.098|66|104|FR
Tiergarten|52.5167|13.3667|77|104|DE|1200
National Stadium|22.7028|120.295|30|104|TW
Karersee|46.409|11.575|68|104|IT|320
Sumiyoshi-taisha|34.6125|135.4929|6|104|JP
London Zoo|51.5356|-0.1558|21|103|GB|310
Golden Gate Park|37.7697|-122.4769|76|103|US|1600
Belukha Mountain|49.807|86.59|66|103|RU
Mount Aragats|40.523|44.195|66|103|AM
Stadion Letná|50.0997|14.4161|30|103|CZ
Ramoji Film City|17.2523|78.6802|22|103|IN
Mount Ruapehu|-39.282|175.569|51|103|NZ
Nosy Be|-13.315|48.267|69|103|MG|14000
Gorky Park|55.7314|37.6046|23|103|RU|880
Kew Palace|51.4838|-0.2951|19|103|GB
Yellow Crane Tower|30.5469|114.2969|41|103|CN
Pool of Siloam|31.76|35.247|68|103||3200
Kuala Lumpur Tower|3.1528|101.7037|41|103|MY|550
Pontcysyllte Aqueduct|52.9702|-3.0878|36|103|GB
Wallace Collection|51.5175|-0.153|33|103|GB
Wulingyuan|29.346|110.467|98|103|CN|13000
Glendalough|53.0103|-6.3275|7|103|IE
Temple of Kom Ombo|24.4519|32.9281|9|103|EG
Castillo San Felipe del Morro|18.4711|-66.1244|15|103|US
Teatro Colón|-34.6011|-58.3831|26|103|AR
Torre Velasca|45.4599|9.1907|40|103|IT|140
Equestrian statue of Genghis Khan|47.8081|107.5298|44|103|MN
Horseshoe Las Vegas|36.1136|-115.1728|92|103|US
Coricancha|-13.5201|-71.9757|9|103|PE
Fort St. George|13.0797|80.2869|16|103|IN
Santa Sabina|41.8843|12.4799|8|103|IT
Drachenfels|50.665|7.21|66|103|DE
Usui Pass|36.345|138.651|67|103|JP
Anholt|56.712|11.56|69|103|DK|3700
Marine Corps War Memorial|38.8904|-77.0697|88|103|US
Hoher Dachstein|47.475|13.606|66|103|AT
Tempietto del Bramante|41.8888|12.4664|8|103|IT
Dublin Castle|53.3431|-6.2674|18|102|IE
Stadio Marcantonio Bentegodi|45.4354|10.9686|30|102|IT
Wells Cathedral|51.2104|-2.6437|1|102|GB
Astypalaia|36.55|26.35|69|102|GR|7900
Mar Menor|37.75|-0.783|68|102|ES|14000
Haleakalā|20.718|-156.25|51|102|US
Kashmir Valley|34.05|74.8|97|102||100000
Lake Assal|11.65|42.417|68|102|DJ|5900
Canigó|42.519|2.457|66|102|FR
Borussia-Park|51.1746|6.3855|30|102|DE
Commerzbank Tower|50.1112|8.6744|40|102|DE|390
Princely Abbey of Corvey|51.7786|9.4091|7|102|DE
Oxford Street|51.5153|-0.1419|75|102|GB
Łazienki Park|52.2128|21.0328|77|102|PL|700
Gran Torre Costanera|-33.4169|-70.6067|40|102|CL|390
İmralı|40.538|28.535|69|102|TR|2900
Het Loo Palace|52.2342|5.9458|19|102
Bristol Motor Speedway|36.5156|-82.2569|31|102|US
Hearst Tower|40.7666|-73.9836|40|102|US|240
San Lorenzo fuori le mura|41.9025|12.5205|8|102|IT
Kazan Kremlin|55.7974|49.1072|15|102|RU
Zōjō-ji|35.6575|139.7484|9|102|JP
Serapeum of Saqqara|29.8747|31.2124|9|102|EG
Modena Cathedral|44.6464|10.9253|1|102|IT
Regensburg Cathedral|49.0195|12.0983|1|102|DE
Srikalahasteeswara temple|13.7494|79.6983|9|102|IN
Fucine Lake|42.008|13.48|68|102|IT|10000
Sunpu Castle|34.9792|138.3833|18|102|JP
Nisyros|36.586|27.16|69|102|GR|5100
Estadio Martínez Valero|38.2669|-0.6633|30|102|ES
Centennial Atatürk Stadium|40.21|29.009|30|102|TR
Aspendos|36.9389|31.1722|81|102|TR
Dodona|39.5464|20.7878|81|102|GR
Koševo City Stadium|43.8739|18.4086|30|102|BA
Sword Beach|49.3064|-0.3211|55|102|FR|700
Roppongi Hills|35.66|139.73|95|102|JP
Ashmolean Museum|51.7556|-1.2606|33|102|GB
Wallace Monument|56.1388|-3.918|88|102|GB
Stade Chaban-Delmas|44.8292|-0.5981|30|102|FR
Vizcaya Bridge|43.3231|-3.0169|37|101|ES
Shakespeare and Company|48.8525|2.3469|35|101|FR
Riverside Stadium|54.5783|-1.2169|30|101|GB
Great Mosque of Samarra|34.2062|43.8798|2|101|IQ
Great Gatchina Palace|59.5639|30.108|19|101|RU
Thagaste|36.2667|7.9333|81|101|DZ FR
Mount Kumgang|38.657|128.105|66|101|KP
Stadio Renzo Barbera|38.1528|13.3423|30|101|IT
Oreshek Fortress|59.9538|31.0389|15|101|RU
Fuji-Q Highland|35.4875|138.7802|23|101|JP
Santa Maria Island|36.973|-25.095|69|101|PT|7900
Estadio Monumental "U"|-12.0557|-76.936|30|101|PE
Audi Field|38.8685|-77.0129|30|101|US
Helsinki Olympic Stadium|60.1869|24.9261|30|101|FI
Mount Akagi|36.561|139.194|51|101|JP
Göltzsch Viaduct|50.6225|12.2458|37|101|DE
Kyalami|-25.998|28.0689|31|101|ZA
Porto de Galinhas|-8.5042|-35.0011|55|101|BR|700
Rudkhan Castle|37.0644|49.2397|18|101|IR
Valentin submarine pens|53.217|8.5063|33|101|DE
St. Jakob-Park|47.5414|7.62|30|101|CH
Villa Farnese|42.3286|12.237|19|101|IT
Pataudi Palace|28.322|76.783|19|101|IN
Vatican Grottoes|41.9022|12.4533|13|101|VA
Estádio Urbano Caldeira|-23.9511|-46.3389|30|101|BR
Statue of the Bear and the Strawberry Tree|40.417|-3.7025|44|101|ES
Cairo International Stadium|30.0691|31.3123|30|101|EG
Cabrera, Balearic Islands|39.142|2.946|69|101|ES|3200
Jeddah Corniche Circuit|21.6319|39.1044|31|101|SA
Treasure Island, San Francisco|37.824|-122.371|69|101|US|1200
Moszna Castle|50.4414|17.7694|18|101|PL
Stadium MK|52.0094|-0.7333|30|101|GB
Nuptse|27.966|86.89|66|101|NP
House of Terror|47.5068|19.0651|33|101|HU
Kuwohi|35.563|-83.499|66|101|US
MacArthur Park|34.0586|-118.2775|77|101|US
Butrint|39.7571|20.0166|81|101|AL
Brancacci Chapel|43.7678|11.2437|8|101|IT
Salina Turda|46.5877|23.7874|96|101|RO
Val Gardena|46.56|11.705|97|101|IT
Bergpark Wilhelmshöhe|51.3167|9.4|33|101|DE
Österreichische Galerie Belvedere|48.1914|16.3808|33|101|AT
Jordan Valley|32.317|35.57|97|100
The Beverly Hills Hotel|34.0819|-118.4135|92|100|US
Clermont-Ferrand Cathedral|45.7787|3.0858|1|100|FR
Marseille Cathedral|43.2998|5.3649|1|100|FR
Nara Park|34.6855|135.8434|76|100|JP|2100
Musée du Quai Branly – Jacques Chirac|48.8608|2.2975|33|100|FR
Tori-shima|30.48|140.306|69|100|JP|1700
Apollonia|40.7167|19.4667|81|100|AL
Uludağ|40.071|29.222|66|100|TR
Trans-Karakoram Tract|36.109|76.647|97|100
John Hancock Tower|42.3493|-71.0748|40|100|US|310
Glen Coe|56.668|-4.987|97|100|GB
Alishan Forest Railway|23.5101|120.8042|33|100|TW
National Museum of Natural History|38.8913|-77.0259|33|100|US
Kikaijima|28.332|129.983|69|100|JP
Ganghwa Island|37.71|126.44|69|100|KR|14000
Lake of the Woods|49.09|-95.239|68|100|CA US|53000
Cefalù Cathedral|38.0398|14.0234|1|100|IT
Sebring International Raceway|27.4547|-81.3483|31|100|US
Vatican Necropolis|41.9023|12.4533|45|100|VA
New Town Hall|48.1378|11.5758|80|100|DE
Moscow Chekhov Art Theatre|55.7602|37.613|28|100|RU
Kiska|51.964|177.46|69|100|US|13000
David's Tomb|31.7716|35.229|13|100
Mount Batur|-8.242|115.375|51|100|ID
Conwy Castle|53.2801|-3.8256|18|100|GB
Golden Gate|31.7789|35.2369|42|100
Takht-e Soleymān|36.6047|47.2342|18|100|IR
River Kwai bridge|14.0409|99.5036|37|100|TH
Nemesio Diez Stadium|19.2873|-99.6668|30|100|MX
Cape Finisterre|42.883|-9.272|64|100|ES
Grand Hotel|25.0787|121.5264|92|100|TW
Royal Palace of Naples|40.8361|14.2493|19|100|IT
Gordion|39.6501|31.9786|81|100|TR
Eastern Qing tombs|40.1933|117.6511|13|100|CN
Temppeliaukio Church|60.173|24.9252|8|100|FI
Solovetsky Monastery|65.0244|35.7106|7|100|RU
Moscow Canal|55.8719|37.4546|103|100|RU
Tappan Zee Bridge|41.07|-73.8911|37|100|US
Utica, Tunisia|37.055|10.0611|81|99|TN
Sachsenring|50.7906|12.6878|31|99|DE
Los Angeles County Museum of Art|34.0633|-118.3592|33|99|US
City Island, Bronx|40.847|-73.786|69|99|US|810
The Unknown Warrior|51.4994|-0.1276|87|99|GB
Farallon Islands|37.739|-123.067|100|99|US
Katmai National Park and Preserve|58.5|-155|65|99|US|100000
Wilshire Grand Center|34.0499|-118.2599|40|99|US|130
Imperial Hotel, Tokyo|35.6725|139.7579|92|99|JP
Kerak Castle|31.1806|35.7014|18|99|JO
Theatre Royal, Drury Lane|51.5131|-0.1203|28|99|GB
Panathinaikos F.C. New Stadium|37.9829|23.6947|30|99|GR
Brookwood Cemetery|51.2967|-0.6333|45|99|GB
Bethel Church|40.6098|-122.3584|8|99|US
Marrakesh Stadium|31.7067|-7.9806|30|99|MA
São Januário|-22.8909|-43.2283|30|99|BR
Isle Royale|48|-88.917|69|99|US|19000
Carmelite Monastery of Buda|47.4983|19.0378|7|99|HU
Tour Saint-Jacques|48.8578|2.3488|41|99|FR|130
Secession Building|48.2004|16.3659|33|99|AT
220 Central Park South|40.7671|-73.9802|40|99|US|380
Hotel del Coronado|32.681|-117.1784|92|99|US
Garden Tomb|31.784|35.2301|45|99
Kotohira-gū|34.1843|133.8096|6|99|JP
Kanlaon|10.412|123.132|51|99|PH
Cliveden|51.5583|-0.6883|33|99|GB
Leoforos Alexandras Stadium|37.9872|23.7542|30|99|GR
Weserstadion|53.0664|8.8375|30|99|DE
Percé Rock|48.5239|-64.1994|57|99|CA
Pangong Tso|33.705|78.75|68|99||21000
Lake Prespa|40.9|21.05|68|99|AL GR MK|13000
Sydney Football Stadium|-33.8892|151.2253|30|99|AU
Villa of the Papyri|40.8067|14.3456|81|99|IT
Karni Mata Temple|27.7906|73.3408|9|99|IN
Royal Mile|55.9506|-3.1856|75|99|GB
Salina, Sicily|38.565|14.839|69|99|IT|4100
Norman's Cay|24.617|-76.817|69|99|BS|1400
Museo Egizio|45.0683|7.6844|33|99|IT
Sydney SuperDome|-33.8444|151.0619|30|99|AU
Baker Street|51.52|-0.1566|75|99|GB
New Palace, Potsdam|52.4013|13.016|19|99|DE
Orcas Island|48.654|-122.938|69|99|US|9700
Inveraray Castle|56.2375|-5.0736|18|98|GB
Mina, Saudi Arabia|21.4133|39.8933|10|98|SA
Moldoveanu Peak|45.599|24.736|66|98|RO
Invalids' Cemetery|52.5319|13.3711|45|98|DE
Kamakshi Amman Temple|12.8407|79.7032|9|98|IN
Gerasimov Institute of Cinematography|55.8351|37.6373|103|98|RU
Aldabra|-9.416|46.416|69|98|SC|15000
Bayreuth Festspielhaus|49.96|11.5797|26|98|DE
Hersheypark|40.2881|-76.6569|23|98|US
Hoxne Hoard|52.3425|1.1875|89|98|GB
Capela dos Ossos|38.5689|-7.9083|8|98|PT
SubTropolis|39.1612|-94.4762|77|98|US|1800
Top Gear test track|51.1164|-0.5415|31|98|GB
Unisphere|40.7464|-73.845|43|98|US
Palazzo del Te|45.1476|10.7866|19|98|IT
Gocheok Sky Dome|37.4983|126.8667|30|98|KR
Mandalika International Street Circuit|-8.8954|116.3042|31|98|ID
ʻIolani Palace|21.3066|-157.859|19|98|US
Pivdennyi Bridge|50.3954|30.5905|37|98|UA
Ranthambore National Park|26.017|76.503|65|98|IN|16000
KRDK-TV mast|47.2792|-97.3408|41|98|US|820
Samaria Gorge|35.271|23.961|53|98|GR|3000
Simplon Pass|46.25|8.032|67|98|CH
Cerro Rico|-19.619|-65.75|66|98|BO
Fort Jefferson|24.6278|-82.8731|16|98|US
Wieskirche|47.6806|10.9004|8|98|DE
Neuwerk|53.921|8.498|69|98|DE|1400
Cîteaux Abbey|47.1281|5.0933|7|98|FR
Basilica of Our Lady of Licheń|52.3233|18.358|8|98|PL
Windsor Park|54.5825|-5.955|30|98|GB
Oslo Cathedral|59.9123|10.747|1|98|NO
Statue of Our Lady of Mercy|52.8966|19.1179|44|98|PL
Mainz Cathedral|49.9989|8.2739|1|98|DE
Schloss Drachenburg|50.6687|7.2063|20|98|DE
Merchandise Mart|41.8886|-87.6355|40|98|US
Tungabhadra Dam|15.2612|76.3379|38|98|IN
Lake Volta|7.401|0.195|68|98|GH|74000
Museum of Science and Industry|41.7906|-87.5828|33|98|US
Ahmad bin Ali Stadium|25.3305|51.3413|30|98|QA
Fritz-Walter-Stadion|49.4344|7.7758|30|98|DE
Acropolis Museum|37.9684|23.7285|33|98|GR
Pankritio Stadium|35.3367|25.1061|30|98|GR
Tomb of Pope Julius II|41.8939|12.4934|87|98|IT
Masherbrum|35.642|76.311|66|98
Senate of the Republic|19.4324|-99.1576|90|98|MX
New Administrative Capital Stadium|29.8917|31.6723|30|98|EG
Sukhumvit Road|13.7428|100.5504|75|98|TH
Notre-Dame Cathedral Basilica of Saigon|10.7797|106.6992|1|98|VN
Muhammad Ali Mosque|30.0286|31.2597|2|98|EG
Musée Marmottan Monet|48.8593|2.2674|33|98|FR
Solomon Islands|-8|159|100|98|PG SB|160000
St. Thomas Cathedral Basilica, Chennai|13.0336|80.2778|1|97|IN
SeaWorld Orlando|28.4108|-81.4625|21|97|US
Optina Monastery|54.0533|35.8319|7|97|RU
Wrocław Stadium|51.1411|16.9436|30|97|PL
Hațeg Island|45.608|22.95|69|97|RO
Hameau de la Reine|48.8186|2.1128|77|97|FR
Ortaköy Mosque|41.0473|29.0268|2|97|TR
Sumbawa|-8.817|117.951|69|97|ID|96000
St. Joseph's Cathedral, Hanoi|21.0286|105.849|1|97|VN
Labyrinth of Egypt|29.2725|30.899|81|97|EG
Valley Parade|53.8042|-1.759|30|97|GB
Mount Pico|38.469|-28.399|51|97|PT
The Burren|53.0977|-9.284|60|97|IE|15000
Jefferson Memorial|38.8814|-77.0367|88|97|US
National Museum of Korea|37.5239|126.9803|33|97|KR
Khalifa International Stadium|25.2636|51.4481|30|97|QA
Gemäldegalerie Alte Meister|51.0534|13.7347|33|97|DE
Shukhov Tower|55.7172|37.6114|41|97|RU|210
Biserica Neagră|45.641|25.588|1|97|RO
Gogland|60.067|27|69|97|RU|3700
Fort McHenry|39.2633|-76.58|16|97|US
Shiprock|36.688|-108.836|66|97|US
Ślęża|50.865|16.709|66|97|PL
St. Martin's Cathedral, Utrecht|52.0909|5.1222|1|97
Nicopolis|39.008|20.7361|81|97|GR
San Gabriel Valley|34.102|-118.103|97|97|US
Ōmiwa Shrine|34.5291|135.8531|6|97|JP
Piazza del Campidoglio|41.8933|12.4829|71|97|IT
Velia|40.1594|15.1544|81|97|IT
Lake Tazawa|39.725|140.661|68|97|JP|4100
Statue of Hachikō|35.6591|139.7006|44|97|JP
Temple of Poseidon, Sounion|37.6502|24.0246|9|97|GR
Marib Dam|15.396|45.2437|38|97|YE
Mohammed VI Tower|34.019|-6.8051|40|97|MA|330
Grand Lisboa|22.1906|113.5431|40|97|CN|340
La Recoleta Cemetery|-34.5881|-58.3931|45|97|AR
Historic Villages of Shirakawa-gō and Gokayama|36.257|136.906|106|97|JP
GelreDome|51.9625|5.8931|30|97
Ny Carlsberg Glyptotek|55.6725|12.5719|33|97|DK
Croagh Patrick|53.76|-9.658|66|97|IE
Seoul World Cup Stadium|37.5682|126.8972|30|97|KR
Shell Grotto, Margate|51.3878|1.3896|46|96|GB|320
Trans-Iranian Railway|35.658|51.398|106|96|IR
Ducie Island|-24.681|-124.785|69|96|PN|670
Gwanggaeto Stele|41.1449|126.2142|88|96|CN
Stagira|40.5908|23.7942|81|96|GR
The Tank Museum|50.6952|-2.2436|33|96|GB
Yokohama Landmark Tower|35.4547|139.6317|40|96|JP|380
Aon Center|41.8853|-87.6214|40|96|US|450
Unipol Domus|39.1997|9.1374|30|96|IT
Minamidaitōjima|25.846|131.242|69|96|JP|4400
Gloucester Cathedral|51.8673|-2.2465|1|96|GB
Temple of Vesta|41.8917|12.4862|9|96|IT
Statue of Freedom|38.8898|-77.0091|44|96|US
Alfredo Di Stéfano Stadium|40.4767|-3.6142|30|96|ES
Mageshima|30.742|130.855|69|96|JP|2300
National Museum of Natural History, France|48.8422|2.3561|33|96|FR
Xiao Mausoleum|32.0603|118.8346|13|96|CN
Empúries|42.1347|3.1206|81|96|ES
Sri Lanka|7.5|80.75|69|96|LK|210000
Humboldt Forum|52.5175|13.4028|33|96|DE
Bamberg Cathedral|49.8907|10.8825|1|96|DE
Red Town Hall|52.5186|13.4083|80|96|DE
El Capricho|43.3837|-4.2927|33|96|ES
City of the Dead|30.0467|31.2764|45|96|EG
Raj Ghat and associated memorials|28.6406|77.2494|88|96|IN
Puy de Sancy|45.528|2.814|51|96|FR
Binnenhof|52.0796|4.3134|75|96
Bibi-Khanym Mosque|39.6606|66.9797|2|96|UZ
Arenal Volcano|10.463|-84.703|66|96|CR
Pamban Bridge|9.2825|79.1999|37|96|IN
Kyzylkum Desert|42.441|63.461|70|96|KZ TM UZ|400000
Sakishima Islands|25|124|100|95|JP|23000
Giewont|49.251|19.934|66|95|PL
Vistula Spit|54.4|19.5|55|95|RU|700
Sierra Nevada de Santa Marta|10.867|-73.72|52|95|CO|3000
Migingo Island|-0.883|33.938|69|95|KE UG|320
Mount Wutai|39.081|113.567|66|95|CN
Banke Bihari Temple|27.5798|77.6905|9|95|IN
Poznań Stadium|52.3972|16.8581|30|95|PL
Papahānaumokuākea Marine National Monument|25.5|-170.5|98|95|US|400000
Phaistos|35.0513|24.8109|81|95|GR
Mount Apo|6.987|125.271|51|95|PH
Trindade and Martim Vaz|-20.517|-29.083|100|95|BR|2600
Ada Kaleh|44.717|22.45|69|95|RO|720
Kariba Dam|-16.5217|28.7614|38|95|ZM ZW
Lucayan Archipelago|23.74|-75.37|100|95|BS GB TC|96000
Petřín Lookout Tower|50.0835|14.395|41|95|CZ|130
Glastonbury Abbey|51.1461|-2.7153|7|95|GB
Rodeo Drive|34.0692|-118.403|75|95|US
Île de Sein|48.033|-4.85|69|95|FR|620
Monuriki|-17.609|177.034|69|95|FJ|510
Lake Khövsgöl|51.1|100.5|68|95|MN|42000
Golden Lane|50.092|14.4042|75|95|CZ
Favignana|37.925|12.329|69|95|IT|3600
Swakoppoort Dam|-22.212|16.527|38|95|NA
Slane Castle|53.7094|-6.5613|18|95|IE
As Catedrais beach|43.5539|-7.1572|55|95|ES|700
Black Rock Desert|40.883|-119.064|70|95|US|41000
Charioteer of Delphi|38.4803|22.4998|44|95|GR
Istakhr|29.9817|52.9094|81|95|IR
Colonial Williamsburg|37.2714|-76.7003|33|95|US
Usa Jingū|33.526|131.3746|6|95|JP
Shaniwar Wada|18.5192|73.8553|17|95|IN
Marsili|39.284|14.399|51|95|IT
Sigmaringen Castle|48.0878|9.2169|18|95|DE
Serpent Mound|39.025|-83.43|66|95|US
Mount Taranaki|-39.296|174.065|51|94|NZ
Basilica of Sant'Apollinare in Classe|44.3801|12.2324|8|94|IT
Dambulla cave temple|7.8566|80.6483|9|94|LK
Pattadakal|15.9513|75.8146|81|94|IN
Santa Cruz del Islote|9.786|-75.859|69|94|CO|320
Chiloé Island|-42.677|-73.993|69|94|CL|73000
Cadillac Ranch|35.1872|-101.9871|89|94|US
Dormition Cathedral, Vladimir|56.1271|40.4092|1|94|RU
Marco Polo Bridge|39.849|116.2129|37|94|CN
Darjeeling Himalayan Railway|27.045|88.2672|33|94|IN
HSBC Building|22.2803|114.1595|40|94|CN|230
Villa Ephrussi de Rothschild|43.6967|7.3285|19|94|FR
Greater Sunda Islands|0|110|100|94|BN ID MY|400000
Semmering Railway|47.643|15.831|106|94|AT
All Saints' Church, Wittenberg|51.8664|12.6378|8|94|DE
Black Nazarene|14.5989|120.9836|89|94
White City, Tel Aviv|32.078|34.774|106|94|IL
Mount Osore|41.279|141.12|51|94|JP
Kakadu National Park|-13.005|132.52|65|94|AU|110000
Estadi Mallorca Son Moix|39.59|2.63|30|94|ES
Estadio Coliseum|40.3256|-3.7147|30|94|ES
Estádio Algarve|37.0883|-7.9747|30|94|PT
Bosra|32.5167|36.4833|81|94|SY
Corregidor|14.386|120.573|69|94|PH|1900
Al Yamamah Palace|24.6647|46.64|19|94|SA
King George Island|-62.033|-58.35|69|94||27000
St. Barbara's Church, Kutná Hora|49.9449|15.2636|8|94|CZ
Geysir|64.3138|-20.2995|49|94|IS|320
Pic du Midi de Bigorre|42.937|0.141|66|94|FR
San Miniato al Monte|43.7594|11.265|8|94|IT
Pisa Baptistery|43.7233|10.3942|8|94|IT
Mount Mazama|42.917|-122.084|66|93|US
North Frisian Islands|54.661|8.443|100|93|DE DK
Saint Peter and Saint Paul Archipelago|0.917|-29.346|100|93|BR|320
Fantoft Stave Church|60.3392|5.3533|8|93|NO
Citadel of Aleppo|36.1992|37.1625|17|93|SY
Lake Molveno|46.126|10.961|68|93|IT|1500
CCTV Headquarters|39.9138|116.458|40|93|CN|300
Negros|10|123|69|93|PH|91000
Palace of the Grand Master of the Knights of Rhodes|36.4457|28.2241|19|93|GR
Prince Abdullah Al-Faisal Sports City Stadium|21.4466|39.2517|30|93|SA
Palacio de Cibeles|40.4186|-3.6917|19|93|ES
Al-Askari Shrine|34.1989|43.8736|2|93|IQ
Great Salt Desert|34.738|54.827|70|93|IR|190000
Ewood Park|53.7286|-2.4892|30|93|GB
Palace Museum|39.9156|116.3908|33|93|CN
Sørvágsvatn|62.05|-7.233|68|93|FO|1500
Massabielle Grotto|43.0975|-0.0585|46|93|FR|320
Danevirke|54.4775|9.4867|81|93|DE
Skogskyrkogården|59.2756|18.0994|45|93|SE
Nationals Park|38.8725|-77.0078|30|93|US
Mount Takao|35.625|139.244|66|93|JP
Scott Monument|55.9524|-3.1933|88|93|GB
Hagios Demetrios|40.6388|22.9479|8|93|GR
Geodis Park|36.131|-86.7677|30|93|US
Veii|42.0239|12.4014|81|93|IT
Ilha Grande|-23.133|-44.167|69|93|BR|11000
Vasil Levski National Stadium|42.6876|23.3354|30|93|BG
Wawel|50.0542|19.9353|95|93|PL
Ashton Gate|51.44|-2.6203|30|93|GB
Gullfoss|64.3261|-20.1211|48|93|IS|340
Lérins Islands|43.517|7.045|100|93|FR|1300
Grand Mosque of Bursa|40.1839|29.0619|2|93|TR
Jangneung|37.1974|128.4531|87|93|KR
Lion of Belfort|47.6367|6.8647|88|92|FR
Krasnodar Stadium|45.0442|39.0294|30|92
Lake Tana|12|37.25|68|92|ET|48000
Zytglogge|46.9481|7.4478|41|92|CH|130
Great Basin Desert|39.006|-114.22|70|92|US|400000
Gambier Islands|-23.14|-134.94|100|92|FR|4500
Králický Sněžník|50.208|16.847|66|92|CZ PL
Cecilienhof|52.4192|13.0708|19|92|DE
Royal Palace of Turin|45.0728|7.6863|19|92|IT
Turf Moor|53.7891|-2.2302|30|92|GB
Tokara Islands|29.37|129.743|100|92|JP|8100
Odesa catacombs|46.5467|30.6306|60|92|UA|320
Royal Palace of La Granja de San Ildefonso|40.8975|-4.0046|19|92|ES
Tower of the Sun|34.8096|135.532|41|92|JP|130
Oslo Opera House|59.9069|10.7536|26|92|NO
Mount Cameroon|4.217|9.172|51|92|CM
Six Flags New Orleans|30.0511|-89.9344|23|92|US
Lake George|43.622|-73.547|68|92|US|8500
John F. Kennedy Presidential Library and Museum|42.3164|-71.0342|33|92|US
Autódromo Oscar y Juan Gálvez|-34.6943|-58.4593|31|92|AR
Alang Ship Breaking Yard|21.41|72.1975|55|92|IN|700
Fort Breendonk|51.0564|4.3414|16|92|BE
Tigranocerta|38.1422|41.0014|81|92|TR
Corfe Castle|50.6399|-2.0589|18|92|GB
National Museum|50.079|14.4308|33|92|CZ
Sea organ|44.1172|15.22|89|92|HR
Werwolf|49.3083|28.4933|88|92|UA
Target Field|44.9817|-93.2783|30|92|US
Rock sculpture of Decebalus|44.6406|22.2914|88|92|RO
Granada Cathedral|37.176|-3.599|1|92|ES
Mehmed Paša Sokolović Bridge|43.7825|19.2879|37|92|BA
Cathedral of Learning|40.4442|-79.9531|1|92|US
Cow Palace|37.7067|-122.4186|27|92|US
Großer Brombachsee|49.131|10.935|68|92|DE|3200
Bridge of No Return|37.9561|126.6706|37|92|KP KR
Istanbul Archaeology Museums|41.0117|28.9814|33|92|TR
Severn Bridge|51.6099|-2.6403|37|92|GB
Mount Tanigawa|36.837|138.93|66|92|JP
San Blas Islands|9.496|-78.649|69|92|PA
Certosa di Pavia|45.257|9.1483|7|91|IT
Carowinds|35.1043|-80.9397|23|91|US
Ear of Dionysius|37.0762|15.2762|46|91|IT|320
Fårö|57.933|19.15|69|91|SE|8500
Tula Arms Plant|54.1981|37.6218|103|91|RU
Zuccabar|36.2658|2.2972|81|91
Arima Onsen|34.7981|135.2475|50|91|JP|320
Campos de Sport de El Sardinero|43.4764|-3.7933|30|91|ES
Oscarsborg Fortress|59.6736|10.6067|15|91|NO
Yakushi-ji|34.6684|135.7843|6|91|JP
Cirque de Gavarnie|42.695|-0.009|97|91|FR
Babaoshan Revolutionary Cemetery|39.9077|116.236|45|91|CN
Tehri Dam|30.3778|78.4806|38|91|IN
Marina Beach|13.0542|80.2837|55|91|IN|700
Hercules monument|51.3164|9.3928|88|91|DE
Doune Castle|56.1852|-4.0503|18|91|GB
Palms Casino Resort|36.1144|-115.195|40|91|US
Raiffeisen Arena|48.2937|14.2766|30|91|AT
Kiyosu Castle|35.217|136.844|18|91|JP
Ambon Island|-3.615|128.166|69|91|ID|23000
Viti Levu|-17.8|178|69|91|FJ|82000
Feldberg|47.874|8.004|66|91|DE
Madonna di San Luca, Bologna|44.4791|11.2979|8|91|IT
Galata Bridge|41.02|28.9731|37|91|TR
St. Michael's Golden-Domed Monastery|50.4556|30.5228|7|91|SU UA
Col de l'Iseran|45.417|7.031|67|91|FR
Millerntor-Stadion|53.5544|9.9678|30|91|DE
Tomb of Esther and Mordechai|34.798|48.5129|13|91|IR
Great Spa Towns of Europe|50.492|5.867|106|91|AT BE CZ DE FR GB IT
Cincinnati Zoo and Botanical Garden|39.145|-84.5075|21|91|US|440
Nagaoka-kyō|34.9432|135.7032|81|91
Shell Energy Stadium|29.7522|-95.3524|30|90|US
Moraine Lake|51.322|-116.186|68|90|CA|570
Visoki Dečani|42.5469|20.2664|7|90
Stadion Wankdorf|46.9628|7.465|30|90|CH
Palácio do Planalto|-15.799|-47.8608|19|90|BR
Syvash|46.083|34.333|68|90||40000
Stadio Via del mare|40.3653|18.2089|30|90|IT
Boboli Gardens|43.7618|11.2466|76|90|IT|920
Teatro di San Carlo|40.8374|14.2497|26|90|IT
Porto Cathedral|41.1428|-8.6112|1|90|PT
Vienna City Hall|48.2108|16.3574|80|90|AT
Gol Gumbaz|16.83|75.7358|13|90|IN
Yanggakdo International Hotel|38.9989|125.7512|92|90|KP
Pembroke Castle|51.6769|-4.9206|18|90|GB
Jaya Sri Maha Bodhi|8.3447|80.3967|59|90|LK
Colossae|37.7906|29.2592|81|90|TR
Chatham Island|-43.91|-176.49|69|90|NZ|24000
Kamikōchi|36.247|137.633|97|90|JP
Ernst Thälmann Island|22.029|-81.392|69|90|CU|2200
St. Thomas Church, Leipzig|51.3393|12.3726|8|90|DE
Museu Nacional d'Art de Catalunya|41.3683|2.1533|33|90|ES
Letzigrund|47.3828|8.5038|30|90|CH
Wakayama Castle|34.2276|135.172|18|90|JP
Great Sand Dunes National Park and Preserve|37.733|-105.512|65|90|US|15000
Mount Erciyes|38.532|35.45|51|90|TR
Vardzia|41.3808|43.2838|7|90|GE
Libyan Desert|24|25|70|90|EG LY SD|400000
Gamla Uppsala|59.8944|17.6389|81|90|SE
Swayambhunath|27.715|85.29|9|90|NP
Kanazawa Castle|36.5643|136.6592|18|90|JP
Bargello|43.7704|11.258|33|90|IT
Guggenheim Abu Dhabi|24.5395|54.399|33|90|AE
Chandra Taal|32.475|77.617|68|90||560
Lausitzring|51.5317|13.9289|31|90|DE
Osaka Aquarium Kaiyukan|34.6545|135.4289|21|90|JP
Jallianwala Bagh|31.6205|74.8806|88|90|IN
Kül Tigin inscription|47.2019|102.8419|88|90|MN
Belgrade Fortress|44.8236|20.4503|15|90|RS
Udupi Sri Krishna Matha|13.3322|74.7461|9|90|IN
Lake Misurina|46.582|12.254|68|90|IT|320
Spodek|50.2661|19.0253|103|90|PL
Acatenango|14.501|-90.876|51|90|GT
Providence Park|45.5214|-122.6917|30|90|US
Great American Ball Park|39.0972|-84.5069|30|90|US
Subramaniya Swamy Temple, Thiruparankundram|9.8798|78.0711|9|90|IN
Mount Suribachi|24.749|141.288|51|90|JP
Kenroku-en|36.5619|136.6625|76|90|JP|270
Lake St. Clair|42.45|-82.676|68|90|CA US|27000
Dresden Cathedral|51.0535|13.7373|1|90|DE
Tongatapu|-21.211|-175.153|69|90|TO|13000
Tavolara Island|40.906|9.713|69|90|IT|2000
Studenica Monastery|43.4867|20.5316|7|90|RS
Gallerie dell'Accademia|45.4311|12.3281|33|89|IT
Katla|63.633|-19.05|51|89|IS
South Park|38.968|-106.045|97|89|US
Jannat al-Mu'alla|21.437|39.8292|45|89|SA
Zillertal|47.333|11.867|97|89|AT
Halti|69.313|21.286|66|89|FI NO
Kapaleeshwarar Temple|13.0339|80.2697|9|89|IN
Barra|56.983|-7.467|69|89|GB|6100
Severny Island|75.45|60.2|69|89|RU|170000
Vigeland Sculpture Park|59.9277|10.6989|77|89|NO
Six Flags Over Georgia|33.7679|-84.5507|22|89|US
Casa de Pilatos|37.3903|-5.987|19|89|ES
Immaculate Conception Cathedral, Nagasaki|32.7762|129.8684|1|89|JP
Cimitero Monumentale di Milano|45.4858|9.1791|45|89|IT
Manpupuner rock formations|62.2579|59.298|60|89|RU
Margaret Island|47.528|19.047|69|89|HU|790
Bajo Nuevo Bank|15.883|-78.633|69|89|CO JM NI US|320
Heaven Lake|42.006|128.057|68|89|CN KP|2500
Crater Lake National Park|42.912|-122.148|65|89|US|22000
Ross Island|-77.5|168|69|89||40000
Estádio Beira-Rio|-30.0656|-51.2361|30|89|BR
Bodiam Castle|51.0023|0.5435|18|89|GB
Mansudae Grand Monument|39.0321|125.7531|88|89|KP
Banqiao Dam|32.9828|113.6233|38|89|CN
Glen Affric|57.264|-4.986|97|89|GB
Panjshir Valley|35.267|69.467|97|89|AF
Angkor Thom|13.4433|103.8597|81|89|KH
Lovćen|42.4|18.833|66|89|ME
Palamidi|37.5619|22.8042|15|89|GR
Raʻiātea|-16.82|-151.44|69|89|FR|11000
George H. W. Bush Presidential Library and Museum|30.5966|-96.3534|33|89|US
Arwad|34.856|35.858|69|89|SY|360
Príncipe|1.617|7.4|69|89|ST|9300
Valencia Street Circuit|39.4577|-0.3316|31|89|ES
Banff Springs Hotel|51.1642|-115.5617|92|89|CA
Bayon|13.4413|103.8587|9|89|KH
Graham Island|37.164|12.719|51|89|IT
Titisee|47.893|8.146|68|89|DE|910
Kashima Soccer Stadium|35.9917|140.6405|30|89|JP
Church of Our Lady, Bruges|51.2046|3.2245|8|89|BE
Maria Laach Abbey|50.4023|7.2521|7|89|DE
Masjid al-Qiblatayn|24.4841|39.5789|2|89|SA
Amelia Island|30.608|-81.46|69|89|US|5500
Library of Trinity College Dublin|53.3438|-6.2546|32|89|IE
Gunnbjørn Fjeld|68.919|-29.899|66|89|GL
Lahore Fort|31.5903|74.3097|16|88|PK
Mount Tate|36.576|137.62|66|88|JP
Ryman Auditorium|36.2068|-86.6921|28|88|US
Belweder|52.2131|21.0274|19|88|PL
Fort Santo Domingo|25.175|121.433|16|88|TW
Ko Lipe|6.49|99.3|69|88|TH
United Nations Office at Geneva|46.2267|6.1406|32|88|CH
Stadio Benito Stirpe|41.6343|13.3219|30|88|IT
Church of Colònia Güell|41.3638|2.0278|8|88|ES
Ghibli Park|35.1728|137.0897|22|88|JP|260
Cathedral of Syracuse|37.0596|15.2932|1|88|IT
Bahia Palace|31.6216|-7.9822|19|88|MA
Yarlung Tsangpo Grand Canyon|29.77|94.99|53|88|CN|77000
Triyuginarayan Temple|30.6524|78.9824|9|88|IN
Adak Island|51.784|-176.64|69|88|US|21000
Constant Vanden Stock Stadium|50.8342|4.2983|30|88|BE
Grundtvig's Church|55.7166|12.5336|8|88|DK
Nosy Boraha|-16.9|49.9|69|88|MG|11000
Khotyn Fortress|48.5219|26.4983|15|88|UA
Kul Sharif Mosque|55.7983|49.1052|2|88|RU
Lake Michigan–Huron|45.814|-84.754|68|88|CA US|270000
Castillo de San Marcos|29.8978|-81.3114|16|88|US
Mponeng Gold Mine|-26.436|27.4306|96|88|ZA
Reschen Pass|46.834|10.51|67|88|IT
Freedom Monument|56.9516|24.1132|88|88|LV
Royal Palace of El Pardo|40.5213|-3.7751|19|88|ES
Monte Amiata|42.888|11.624|66|88|IT
Chausey|48.887|-1.823|100|88|FR|660
Palawan|9.5|118.5|69|88|PH|88000
ZooParc de Beauval|47.2476|1.3504|21|88|FR
Lake Hillier|-34.096|123.203|68|88|AU|320
Mangazeya|66.6894|82.2533|81|88|RU
Generalife|37.1769|-3.5853|19|88|ES
Mount Robson|53.111|-119.157|66|88|CA
Ishak Pasha Palace|39.5206|44.1289|19|88|TR
Grand Teton|43.741|-110.802|66|88|US
South Col|27.975|86.932|67|88|CN NP
St. Mary's Church, Lübeck|53.8677|10.685|8|88|DE
Doñana National Park|37.02|-6.44|65|88|ES|19000
Golden Gate, Kyiv|50.4483|30.5131|33|88|UA
Shah Mosque|32.6548|51.6778|2|88|IR
Ohlsdorf Cemetery|53.6247|10.0617|45|88|DE
Minaret of Jam|34.3964|64.5159|41|88|AF|130
Rudolf-Harbig-Stadion|51.0403|13.7478|30|88|DE
Cardiff Castle|51.4823|-3.1811|18|88|GB
Mont Sainte-Odile|48.437|7.404|66|88|FR
Achill Island|53.959|-10.039|69|88|IE|9700
Kylemore Abbey|53.5617|-9.8893|7|88|IE
Tahrir Square|30.0444|31.2358|71|87|EG
Aysén Region|-45.57|-72.0661|81|87|CL
Cheraman Juma Mosque|10.2129|76.2021|2|87|IN
Longshan Temple|25.0372|121.4999|9|87|TW
Schönbrunn Zoo|48.1822|16.3025|21|87|AT|330
Whitsunday Islands|-20.298|148.925|100|87|AU|13000
Okayama Castle|34.6653|133.9361|18|87|JP
Revillagigedo Islands|18.821|-112.764|100|87|MX|300000
Citadella|47.4869|19.0464|17|87|HU
Sarv-e Abarkuh|31.1226|53.2797|59|87|IR|320
Maria Pia Bridge|41.1398|-8.597|37|87|PT
Tarapith|24.11|87.8|10|87|IN
Hanish Islands|13.75|42.75|51|87|YE
Gold Beach|49.3434|-0.5674|55|87|FR|700
Lonar Lake|19.975|76.5075|58|87|IN
Imperia|47.6608|9.1811|44|87|DE
Deliblatska Peščara|44.965|21.014|98|87|RS|15000
Tauride Palace|59.9478|30.3758|19|87|RU
Road America|43.7975|-87.9939|31|87|US
Alley of Angels|48.0198|37.8135|88|87
Nagahama Castle|35.3775|136.2611|18|87|JP
Bibracte|46.9244|4.035|81|87|FR
Baiterek|51.1283|71.4306|41|87|KZ|140
Knock Shrine|53.7921|-8.9177|8|87|IE
Estadio Monumental David Arellano|-33.5066|-70.6059|30|87|CL
Torre Latinoamericana|19.4339|-99.1406|40|87|MX|240
Gdańsk Stadium|54.39|18.6403|30|87|PL
Siege of Sevastopol|44.5955|33.5233|33|87
El Sadar Stadium|42.7967|-1.6369|30|87|ES
Lake Der-Chantecoq|48.583|4.759|68|87|FR|5500
Arles Amphitheatre|43.6777|4.6309|14|87|FR
Dam Square|52.3731|4.8928|71|87
Folegandros|36.617|24.9|69|87|GR|4500
Okayama International Circuit|34.915|134.2211|31|87|JP
Palace of Aachen|50.7756|6.0839|19|87|DE
Lake of Sainte-Croix|43.764|6.184|68|87|FR|3800
Cretto di Burri|37.7881|12.9713|89|87|IT
Arg-e Bam|29.1169|58.3685|17|87|IR
Sverd i fjell|58.9414|5.6713|88|87|NO
Krka National Park|43.802|15.973|65|87|HR|8400
Nafud desert|28.3|41|70|87|SA|220000
Tulja Bhavani Temple|18.0114|76.1256|9|87|IN
Tràng An Scenic Landscape Complex|20.2567|105.8964|88|87|VN
Monte Grappa|45.873|11.799|66|87|IT
Prada Marfa|30.5865|-104.4988|89|87|US
Giuseppe Dal Ben Ski Jumping Arena|46.3299|11.6057|30|87|IT
Ginzan Onsen|38.5697|140.5311|50|87|JP|320
Tatev Monastery|39.3794|46.25|7|87|AM
Eberbach Abbey|50.0431|8.0463|7|87|DE
Walden Pond|42.438|-71.342|68|87|US|400
Tokunoshima|27.82|128.932|69|86|JP|13000
Chan Chan|-8.1106|-79.075|81|86|PE
Obelisk of Axum|14.1322|38.7197|88|86|ET
Kapilavastu|27.5765|83.055|81|86|IN
Reichenau Island|47.693|9.063|69|86|DE|1700
Los Roques Archipelago|11.833|-66.75|100|86|VE|5100
Toyota Stadium|35.0844|137.1708|30|86|JP
Marie-Galante|15.933|-61.267|69|86|FR|10000
Adrar Stadium|30.4272|-9.5404|30|86|MA
Istiqlal Mosque, Jakarta|-6.1697|106.8308|2|86|ID
Hawaiʻi Volcanoes National Park|19.401|-155.124|65|86|CA|30000
Virupaksha Temple, Hampi|15.3352|76.4587|9|86|IN
Offa's Dyke|52.344|-3.049|81|86|GB
Ven|55.906|12.695|69|86|SE|2200
Lake Bohinj|46.283|13.859|68|86|SI|1400
Lassen Peak|40.488|-121.505|51|86|US
Ayutthaya Historical Park|14.3516|100.5575|77|86|TH|1400
Convent of Christ|39.6036|-8.4193|7|86|PT
Mount Haku|36.1|136.5|51|86|JP
Pride Park Stadium|52.915|-1.4472|30|86|GB
Papa Stronsay|59.15|-2.583|69|86|GB|690
Canvey Island|51.525|0.573|69|86|GB|3400
Sun Temple, Modhera|23.5838|72.1327|9|86|IN
Tonale Pass|46.258|10.581|67|86|IT
Stanley Park|49.3|-123.14|76|86|CA|1600
Tanah Lot|-8.6211|115.0867|9|86|ID
Rothko Chapel|29.7375|-95.3961|8|86|US
Kusatsu Onsen|36.6228|138.5966|50|86|JP|320
Traunsee|47.867|13.8|68|86|AT|3900
Levant Island|43.05|6.467|69|86|FR|2400
Sky Tower|-36.8485|174.7623|41|86|NZ|430
Khortytsia|47.82|35.1|69|86||3900
Martyrs Stadium|-4.3304|15.31|30|86|CD
Horseshoe Falls|43.0773|-79.0756|48|86|CA US|340
Notre Dame Stadium|41.6983|-86.2339|30|86|US
Overtoun Bridge|55.9527|-4.5253|37|86|GB
Lake Tōya|42.583|140.85|68|86|JP|6700
Valaam Island|61.367|30.933|69|86|RU|14000
Okinawa Churaumi Aquarium|26.6944|127.8779|21|86|JP
Mountain America Stadium|33.4264|-111.9325|30|86|US
Multnomah Falls|45.5759|-122.1154|48|86|US|340
Al-Hira|31.98|44.39|81|86|IQ
Tsitsernakaberd|40.1858|44.4881|33|86|AM
Mount Sunflower|39.022|-102.037|66|86|US
Turin Cathedral|45.0733|7.6854|1|86|IT
Penang Island|5.37|100.26|69|86|MY|14000
Klein Curaçao|11.991|-68.643|69|85|CW|1000
Tuscan Archipelago|42.509|10.517|100|85|IT|14000
Kythnos|37.383|24.417|69|85|GR|8000
Paycor Stadium|39.0954|-84.516|30|85|US
Intempo|38.538|-0.1546|40|85|ES|240
Tetiʻaroa|-17|-149.55|69|85|FR|2000
Yosemite Valley|37.722|-119.646|97|85|US
Mawson Peak|-53.104|73.518|51|85|AU
Hong Kong Observation Wheel|22.2853|114.1617|39|85|CN
Visingsö|58.05|14.333|69|85|SE|4000
Nageshwar Jyotirlinga|22.3359|69.0869|9|85|IN
Leeds Castle|51.2489|0.63|18|85|GB
Arena Fonte Nova|-12.9788|-38.5043|30|85|BR
San Nicolas Island|33.249|-119.5|69|85|US|6100
Taupō Volcano|-38.806|175.901|51|85|NZ
Al Oud cemetery|24.6231|46.7278|45|85|SA
La Grande Soufrière|16.044|-61.663|51|85|FR
Valaam Monastery|61.3887|30.9442|7|85|RU
Mount Haruna|36.477|138.878|51|85|JP
Inca Trail to Machu Picchu|-13.2581|-72.2633|81|85|PE
Corno Grande|42.469|13.566|66|85|IT
Kaieteur Falls|5.1781|-59.4823|48|85|GY|340
Edifício Copan|-23.5466|-46.6444|40|85|BR|150
Södermalm|59.314|18.071|69|85|SE|1900
Serranilla Bank|15.833|-79.833|69|85|CO NI US
Perhentian Islands|5.917|102.733|100|85|MY|3100
Ancient theatre of Taormina|37.8525|15.2921|28|85|IT
Schokland|52.639|5.772|69|85||2900
Mer de Glace|45.916|6.937|52|85|FR|3000
Faneuil Hall|42.36|-71.0563|73|85|US
Madara Rider|43.2774|27.1189|60|85|BG|1800
Manasija|44.1009|21.4696|7|85|RS
São Tomé|0.22|6.61|69|85|ST|23000
Heide Park|53.0253|9.879|23|85|DE|610
Pukapuka|-10.883|-165.85|69|85|CK|1800
Stadium de Toulouse|43.5833|1.4341|30|85|FR
Foxwoods Resort Casino|41.4739|-71.9581|92|85|US
Lake Albano|41.747|12.669|68|85|IT|2000
Vinschgau|46.615|10.705|97|85|IT
Cape Coast Castle|5.1036|-1.2412|18|85|GH
Matsuyama Castle|33.8455|132.7657|18|85|JP
Lake Havasu|34.483|-114.383|68|85|US|7100
Jatiya Sangsad Bhaban|23.7622|90.3786|90|85|BD
Estadio Universitario|25.7228|-100.3121|30|84|MX
Imia|37.051|27.151|100|84|GR|320
Schlei|54.59|9.83|54|84|DE|5900
Tottori Castle|35.5074|134.24|18|84|JP
Quebec Bridge|46.7456|-71.2881|37|84|CA
Los Angeles Aqueduct|34.5417|-118.5108|36|84|US
Cathedral of Brasília|-15.7983|-47.8756|1|84|BR
Rio–Niterói Bridge|-22.8711|-43.1567|37|84|BR
Sincil Bank|53.2183|-0.5408|30|84|GB
Kings Dominion|37.84|-77.445|23|84|US
Alicudi|38.542|14.352|69|84|IT|1800
Cerro Gordo Mines|36.5378|-117.795|96|84|US
Mount Korab|41.79|20.547|66|84|AL MK
Chartwell|51.2441|0.0824|33|84|GB
Nanzen-ji|35.0111|135.7942|9|84|JP
Amphipolis|40.8236|23.8466|81|84|GR
Satish Dhawan Space Centre|13.7172|80.2222|79|84|IN
Aralkum Desert|45|60.5|70|84|KZ UZ|160000
Isle Royale National Park|47.996|-88.909|65|84|US|38000
Piz Bernina|46.382|9.908|66|84|CH
Island of Montreal|45.5|-73.646|69|84|CA|18000
Ludwigsburg Palace|48.8994|9.1961|19|84|DE
Ziggo Dome|52.3133|4.9369|27|84
Teatro Olimpico|45.55|11.5492|28|84|IT
Canaima National Park|5.319|-61.795|65|84|VE|140000
Sounion|37.649|24.03|64|84|GR
Nathu La|27.387|88.831|67|84|CN
Gwalior Fort|26.2303|78.1689|16|84|IN
New Siberian Islands|75|142|100|84|RU|140000
Lovelock Cave|39.9626|-118.558|46|84|US|320
Stade de la Beaujoire|47.2561|-1.5247|30|84|FR
Xi'an Stele|34.16|108.56|88|84|CN
Fassa Valley|46.448|11.697|97|84|IT
Hatteras Island|35.408|-75.487|69|84|US|7400
National Civil Rights Museum|35.1345|-90.0576|33|84|US
Minato Mirai 21|35.458|139.632|75|84|JP
Capitol Reef National Park|38.2|-111.167|65|84|US|25000
Bourges Cathedral|47.0822|2.3992|1|84|FR
Liberty Statue|47.4864|19.0481|44|84|HU
Sepphoris|32.753|35.279|65|83||3200
Lassen Volcanic National Park|40.498|-121.427|65|83|US|17000
Ulugh Beg Observatory|39.6747|67.0056|34|83|UZ
Pyramid Lake|40.033|-119.567|68|83|US|18000
Palazzo Dario|45.4308|12.3322|19|83|IT
Andros, The Bahamas|24.45|-77.9|100|83|BS|47000
Dunrobin Castle|57.9817|-3.9455|18|83|GB
Palace of Mafra|38.9369|-9.3264|19|83|PT
Alexander Stadium|52.5303|-1.9056|30|83|GB
Deera Square|24.6309|46.7118|71|83|SA
Iconsiam|13.7267|100.5104|95|83|TH
Chengde Mountain Resort|40.9875|117.9375|76|83|CN
El Cilindro|-34.6675|-58.3686|30|83|AR
Peterborough Cathedral|52.5725|-0.2394|1|83|GB
Bulguksa|35.79|129.3322|9|83|KR
Maaloula|33.8442|36.5467|81|83|SY
René-Levasseur Island|51.44|-68.737|69|83|CA|36000
Sanctuary of Our Lady of the Crown|45.6496|10.8562|8|83|IT
Talanta Stadium|-1.3061|36.7503|30|83|KE
Mewa Arena|49.9842|8.2242|30|83|DE
Dara|37.1833|40.9333|81|83|TR
Circuito do Estoril|38.7508|-9.3942|31|83|PT
Chott el Djerid|33.7|8.433|68|83|TN|59000
Great Bitter Lake|30.323|32.383|68|83|EG|13000
Arena da Amazônia|-3.0831|-60.0281|30|83|BR
Halmahera|0.698|127.841|69|83|ID|110000
Humble Administrator's Garden|31.3258|120.6244|76|83|CN|260
Angel Island|37.86|-122.43|69|83|US|1400
Biskupin|52.7884|17.7447|81|83|PL
Jiuquan Satellite Launch Center|40.9675|100.2786|79|83|CN
Rohtang Pass|32.371|77.246|67|83|IN
Golden spike|41.618|-112.5516|88|83|US
Claro Arena|-33.3959|-70.5007|30|83|CL
Munich Waldfriedhof|48.1028|11.4936|45|83|DE
Acrocorinth|37.8914|22.8709|17|83|GR
Holsten Gate|53.8662|10.6797|42|83|DE
Lake Kawaguchi|35.515|138.757|68|83|JP|2000
Kings Canyon National Park|36.789|-118.673|65|83|US|35000
Lund Cathedral|55.7042|13.1936|1|83|SE
Emperor William Monument|52.2454|8.9053|88|83|DE
Paris Las Vegas|36.1122|-115.1707|92|83|US
Melbourne Rectangular Stadium|-37.8253|144.9839|30|83|AU
Lake Neuchâtel|46.9|6.85|68|83|CH|12000
Alhucemas Islands|35.215|-3.896|100|83|ES
Geiseltalsee|51.308|11.885|68|83|DE|3400
Wat Chaiwatthanaram|14.3431|100.5419|7|83|TH
Baldwin Street|-45.8494|170.5347|75|82|NZ
Grand Mosalla of Tehran|35.7349|51.4254|2|82|IR
Bayeux Cathedral|49.2756|-0.7033|1|82|FR
The Shambles|53.9594|-1.0801|75|82|GB
Fort de Brégançon|43.0928|6.3221|16|82|FR
Taliesin West|33.6064|-111.8453|35|82|US
Rajadamnern Stadium|13.7611|100.5089|30|82|TH
Lake Salda|37.551|29.683|68|82|TR|5300
Peace Hotel|31.2412|121.4846|92|82|CN
Basilica of Sant'Andrea, Mantua|45.159|10.7945|1|82|IT
Anne Hathaway's Cottage|52.1906|-1.7315|33|82|GB
Oshi Castle|36.1371|139.453|18|82|JP
Dongting Lake|29.317|112.95|68|82|CN|53000
Assos|39.4906|26.3367|81|82|TR
Tenryū-ji|35.016|135.6738|9|82|JP
Lingyin Temple|30.2428|120.0967|9|82|CN
Djurgården|59.325|18.117|69|82|SE|1300
Hiroshima Peace Memorial Museum|34.3915|132.4531|33|82|JP
Fogo, Cape Verde|14.95|-24.35|69|82|CV|17000
Lake Salagou|43.659|3.368|68|82|FR|2100
Kegon Falls|36.7379|139.502|48|82|JP|340
Fukui Castle|36.0655|136.2209|18|82|JP
Legoland Billund Resort|55.7356|9.1261|22|82|DK
Paulista Avenue|-23.5614|-46.6564|75|82|BR
Royal Ontario Museum|43.6676|-79.3947|33|82|CA
Guaíra Falls|-24.073|-54.284|48|82|BR PY|340
Osman Gazi Bridge|40.755|29.5156|37|82|TR
Pemba Island|-5.217|39.733|69|82|TZ|24000
Veluwe|52.147|5.878|98|82||24000
Boris Paichadze Dinamo Arena|41.723|44.7897|30|82|GE
The Architectural Work of Le Corbusier|46.468|6.829|106|82|AR BE CH DE FR IN JP
Timberline Lodge|45.3312|-121.7113|92|82|US
Varaha Lakshmi Narasimha temple, Simhachalam|17.7664|83.2505|9|82|IN
Estádio Dr. Magalhães Pessoa|39.7486|-8.8131|30|82|PT
Stoclet Palace|50.8351|4.4162|19|82|BE
Herxheim|49.1453|8.1906|81|82|DE
Dartmoor Zoological Park|50.407|-3.997|21|82|GB|290
Grandhotel Pupp|50.2194|12.8789|27|82|CZ
Mangareva|-23.099|-134.967|69|82|FR|3100
Commonwealth Stadium|53.5597|-113.4761|30|82|CA
Cathedral of Our Lady Immaculate|43.7302|7.4227|1|82|MC
Jodrell Bank Observatory|53.2362|-2.3071|34|82|GB
Assateague Island|38.0918|-75.2038|55|82|US|6400
Pontine Islands|40.917|12.95|100|82|IT|2700
Tarbela Dam|34.0897|72.6983|38|82
Yas Island|24.5|54.6|69|82|AE|4000
Mount Putuo|30.01|122.385|69|82|CN|2800
Danakil Desert|14.242|40.3|70|82|DJ ER ET|300000
Kholat Syakhl|61.755|59.422|66|82|RU
Jakarta International Stadium|-6.1244|106.8603|30|82|ID
Whitby Abbey|54.488|-0.6075|7|82|GB
Perga|36.9604|30.8537|81|82|TR
Phoenix Islands|-3.667|-172.333|100|82|KI|4200
Daitō Islands|25.215|131.215|100|82|JP|5300
Ashford Castle|53.5348|-9.2844|18|82|IE
Monterey Bay Aquarium|36.6183|-121.9015|21|82|US
Alcántara Bridge|39.7225|-6.8925|37|82|ES
Talyllyn Railway|52.5837|-4.0888|33|82|GB
Mount Lu|29.573|115.973|66|81|CN
Polish Army Stadium|52.2205|21.0406|30|81|PL
Royal Palace of Cambodia|11.5637|104.9311|19|81|KH
Cape Hatteras|35.222|-75.53|64|81|US
Atanasio Girardot Stadium|6.2568|-75.5902|30|81|CO
Sacred Heart Cathedral|23.1173|113.2548|1|81|CN
Arena Kombëtare|41.3183|19.8241|30|81|AL
Rigi|47.057|8.486|66|81|CH
Menai Suspension Bridge|53.2201|-4.1631|37|81|GB
Volkswagen Arena|52.4319|10.8039|30|81|DE
Paseo de la Reforma|19.4344|-99.1519|75|81|MX
Sons of the American Revolution|38.2578|-85.7636|32|81|US
Hernando Siles Stadium|-16.4994|-68.1228|30|81|BO
Abuna Yemata Guh|13.9153|39.3431|8|81|ET
Lothal|22.5214|72.2494|81|81|IN
Estadio Nacional|-12.0671|-77.0337|30|81|PE
Timmelsjoch|46.905|11.097|67|81|AT IT
Amalfi Cathedral|40.6344|14.6031|1|81|IT
Uspenski Cathedral|60.1683|24.96|1|81|FI
Escadaria Selarón|-22.9154|-43.1794|75|81|BR
Panarea|38.633|15.067|69|81|IT|1500
York Castle|53.9558|-1.08|18|81|GB
Jiroft culture|28.8|57.7667|81|81|IR
Château de Clermont|47.3253|-1.3339|20|81|FR
Saputo Stadium|45.5631|-73.5525|30|81|CA
Cannae|41.2964|16.1517|81|81|IT
Lepenski Vir|44.5611|22.0242|81|81|RS
Holkham Hall|52.95|0.8031|33|81|GB
Château Mouton Rothschild|45.2153|-0.7686|20|81|FR
Mount Ibuki|35.418|136.406|66|81|JP
Castelão|-3.8073|-38.5225|30|81|BR
Citadel of Erbil|36.191|44.009|17|81|IQ
Vilnius Cathedral|54.6859|25.2879|1|81|LT
Cordouan Lighthouse|45.5863|-1.1733|0|81|FR|130
Isla Holbox|21.531|-87.286|69|81|MX
Lake Ashi|35.212|139.004|68|81|JP|2100
Alcobaça Monastery|39.5486|-8.9786|7|81|PT
Cebu|10.35|123.683|69|81|PH|53000
Sultan Abdul Samad Building|3.1486|101.6944|94|81|MY
Mazar-e-Quaid|24.8753|67.0408|13|81|PK
Yokohama Dreamland|35.383|139.495|23|81|JP
St. Paul's Church, Frankfurt|50.1111|8.6808|8|81|DE
Goldenes Dachl|47.2686|11.3933|33|81|AT
Jog Falls|14.23|74.8128|48|81|IN|340
Tegernsee|47.728|11.732|68|81|DE|2400
JMA Wireless Dome|43.0361|-76.1364|30|81|US
Pfaueninsel|52.434|13.131|69|81|DE|650
Befreiungshalle|48.9186|11.8603|88|81|DE
Manbij|36.5333|37.95|81|81|SY
House of Flowers|44.7867|20.4517|13|81|RS
Hateruma|24.059|123.782|69|81|JP|2900
Ko Kut|11.65|102.567|69|81|TH|8500
Glücksburg Castle|54.8317|9.5436|18|81|DE
Glyptothek|48.1466|11.5658|33|81|DE
War Remnants Museum|10.7795|106.692|33|81|VN
Moulay El Hassan Stadium|33.9757|-6.8242|30|81|MA
Tempio Malatestiano|44.06|12.5703|1|81|IT
Loro Parque|28.4083|-16.5642|21|81|ES|290
Vang Stave Church|50.7774|15.7241|8|80|PL
Arch of Triumph|39.0446|125.7531|11|80|KP
The Henry Ford|42.3036|-83.2341|33|80|US
Ko Samet|12.568|101.455|69|80|TH|1800
Säntis|47.249|9.343|66|80|CH
Victory Arch|33.3052|44.3865|11|80|IQ
Białowieża National Park|52.767|23.867|65|80|PL|8200
Jura, Scotland|56.083|-5.75|69|80|GB|15000
Angels Landing|37.269|-112.948|66|80|US
Augustusburg and Falkenlust Palaces, Brühl|50.828|6.908|106|80|DE
Doi Inthanon|18.592|98.487|66|80|TH
Xunantunich|17.0902|-89.1422|81|80|BZ
Timanfaya National Park|29.011|-13.78|65|80|ES|5800
Nusa Lembongan|-8.679|115.45|69|80|ID|2400
Busch Gardens Williamsburg|37.2336|-76.6458|21|80|US
Pelusium|31.05|32.6|81|80|EG
Polonnaruwa|7.933|81|106|80|LK
Christ Church Cathedral, Dublin|53.3431|-6.2714|1|80|IE
Augsburg Arena|48.3233|10.8859|30|80|DE
Burghausen Castle|48.1561|12.8289|18|80|DE
Adirondack Park|44|-74.3333|77|80|US
Fadil Vokrri Stadium|42.663|21.1569|30|80
Bubiyan Island|29.783|48.183|69|80|KW|24000
Lake Ilmen|58.267|31.283|68|80|RU|25000
Tunnel of Eupalinos|37.6945|26.9305|81|80|GR
Völklingen Ironworks|49.249|6.844|106|80|DE
Vijayanagara|15.325|76.465|81|80|IN
Kashihara Shrine|34.488|135.7876|6|80|JP
Peña de Bernal|20.75|-99.946|66|80|MX
Misti|-16.296|-71.411|51|80|PE
Malpelo Island|4.003|-81.609|69|80|CO|470
Herm|49.472|-2.449|69|80|GB|1100
Cologne Opera|50.9381|6.9517|26|80|DE
Phillip Island Grand Prix Circuit|-38.5031|145.236|31|80|AU
Bering Island|55|166.25|69|80|RU|33000
Mount Usu|42.543|140.839|51|80|JP
Tiger Leaping Gorge|27.23|100.14|53|80|CN|3000
Canyonlands National Park|38.167|-109.76|65|80|US|30000
Nahuel Huapi Lake|-41.09|-71.336|68|80|AR|19000
Coit Tower|37.8025|-122.4058|41|80|US|130
MotorLand Aragón|41.0797|-0.1872|31|80|ES
TT Circuit Assen|52.9616|6.5233|31|80
General Archive of the Indies|37.385|-5.993|106|80|ES
Oranienbaum, Russia|59.914|29.752|98|80|RU
Cumbre Vieja|28.567|-17.833|51|80|ES
Hranice Abyss|49.532|17.7508|46|80|CZ|320
Băile Herculane|44.8772|22.4175|81|79|RO
Riems|54.183|13.364|69|79|DE
Salamis, Cyprus|35.1751|33.9036|81|79
Kültepe|38.85|35.6333|81|79|TR
Terich Mir|36.246|71.844|66|79|PK
Lake Winnipesaukee|43.599|-71.323|68|79|US|11000
Mount Olympus|34.937|32.864|66|79|CY
Saona Island|18.156|-68.699|69|79|DO|8400
Novarupta|58.267|-155.157|51|79|US
Ben Hill Griffin Stadium|29.65|-82.3486|30|79|US
Playa del Inglés|27.75|-15.5806|55|79|ES|700
São Paulo Museum of Art|-23.5611|-46.6558|33|79|BR
Old Sarum|51.0933|-1.8047|18|79|GB
Vasilyevsky Island|59.939|30.256|69|79|RU|2600
Siddhivinayak Temple, Mumbai|19.0169|72.8304|9|79|IN
Filicudi|38.567|14.567|69|79|IT|2500
Kizhi Pogost|62.0677|35.2234|103|79|RU
Little Stirrup Cay|25.817|-77.933|69|79|BS|570
Sardar Sarovar Dam|21.8303|73.7472|38|79|IN
Izborsk|57.7094|27.8605|88|79|RU
Lake Louise|51.412|-116.228|68|79|CA|720
Laboe Naval Memorial|54.4122|10.2306|88|79|DE
Arashiyama|35.01|135.666|66|79|JP
Ai-Khanoum|37.1664|69.4108|81|79|AF
Taihu|31.167|120.15|68|79|CN|38000
Kasprowy Wierch|49.232|19.982|66|79|PL SK
New Jerusalem Monastery|55.9217|36.8453|7|79|RU
Bijagós Islands|11.25|-16.083|100|79|GW|41000
Ko Phi Phi Le|7.683|98.766|69|79|TH|2100
Arena do Grêmio|-29.9734|-51.1944|30|79|BR
R. Premadasa Stadium|6.9397|79.872|30|79|LK
Royal Liver Building|53.4058|-2.9958|93|79|GB
Rundāle Palace|56.4133|24.0248|19|79|LV
Kallanai Dam|10.831|78.8189|38|79|IN
Kindlifresserbrunnen|46.9485|7.4475|43|79|CH
South Orkney Islands|-60.6|-45.5|100|79||20000
Gardens of Versailles|48.8081|2.1083|76|79|FR
Christ of the Abyss|44.3133|9.1753|44|79|IT
Fortingall Yew|56.598|-4.0507|59|79|GB
85 Sky Tower|22.6117|120.3|40|79|TW|420
Kure Atoll|28.417|-178.333|69|79|US|750
Amazon Theatre|-3.1303|-60.0233|26|79|BR
Roazhon Park|48.1074|-1.7128|30|79|FR
Oxyrhynchus|28.5361|30.6556|81|79|EG
Fontainebleau Miami Beach|25.8178|-80.1227|92|79|US
Hosios Loukas|38.3951|22.7463|7|79|GR
Soo Locks|46.5033|-84.35|38|79|US
Esztergom Basilica|47.7989|18.7364|1|79|HU
Meadow Lane|52.9425|-1.1372|30|79|GB
Planica|46.477|13.722|97|79|SI
Head-Smashed-In Buffalo Jump|49.7494|-113.625|46|79|CA|4800
Singer House|59.9358|30.3256|93|79|RU
Shumshu|50.75|156.35|69|79|RU|16000
Meru Peak|30.868|79.032|66|79|IN
Auto Club Speedway|34.0886|-117.5|31|79|US
Gergeti Trinity Church|42.6624|44.6205|8|79|GE
Lake Berryessa|38.571|-122.235|68|78|US|7100
Atlanta Motor Speedway|33.3835|-84.3179|31|78|US
Dazaifu Tenmangū|33.5214|130.535|6|78|JP
Lake Retba|14.839|-17.234|68|78|SN|1400
Basilica of the Annunciation|32.7021|35.2977|8|78
Salt Spring Island|48.814|-123.497|69|78|CA|11000
FIFA headquarters|47.3814|8.5744|95|78|CH
Estadio Marcelo Bielsa|-32.9561|-60.6614|30|78|AR
Great Mosque of Xi'an|34.2634|108.9367|2|78|CN
Northwestern Hawaiian Islands|25|-168|100|78|US|3000
Saint Sophia Church, Sofia|42.6965|23.3315|8|78|BG
Santa Bàrbara Castle|38.349|-0.478|18|78|ES
Grand Turk Island|21.472|-71.139|69|78|GB|3400
Estadio Gran Parque Central|-34.8845|-56.159|30|78|UY
Walzin Castle|50.2195|4.9233|18|78|BE
Stadio Ennio Tardini|44.7949|10.3384|30|78|IT
Bet365 Stadium|52.9883|-2.1756|30|78|GB
Uplistsikhe|41.9667|44.2075|81|78|GE
Heracleion|31.3042|30.1006|81|78|EG
Home of Franklin D. Roosevelt National Historic Site|41.7672|-73.9356|33|78|US
Beinecke Rare Book and Manuscript Library|41.3116|-72.9272|32|78|US
Dahshur|29.8|31.2333|45|78|EG
Mount Desert Island|44.343|-68.307|69|78|US|13000
Epang Palace|34.2633|108.8089|19|78|CN
Lake Shinji|35.45|132.967|68|78|JP|7100
Sonoma Raceway|38.1608|-122.455|31|78|US
Taq-e Bostan|34.3875|47.1321|81|78|IR
Nias|1.068|97.601|69|78|ID|57000
Toronto Eaton Centre|43.6539|-79.3803|40|78|CA
Chehel Sotoun|32.6574|51.6718|19|78|IR
Easter Road|55.9617|-3.1656|30|78|GB
LDLC Arena|45.7691|4.9805|29|78|FR
Noordeinde Palace|52.0809|4.3061|19|78
Cihu Mausoleum|24.8422|121.2993|13|78|TW
Ramesseum|25.7278|32.6106|9|78|EG
Antipodes Islands|-49.671|178.766|100|78|NZ|3800
Fortifications of Vauban|50.282|2.759|106|78|FR
Brick Community Stadium|53.5478|-2.6539|30|78|GB
Culebra, Puerto Rico|18.317|-65.29|69|78|US
Estadio Gigante de Arroyito|-32.914|-60.6746|30|78|AR
Country Music Hall of Fame and Museum|36.1583|-86.7761|33|78|US
Taroko National Park|24.167|121.333|65|78|TW|24000
Nuku Hiva|-8.867|-140.1|69|78|FR|15000
Crucible Theatre|53.3811|-1.4667|28|78|GB
Rathlin Island|55.295|-6.197|69|78|GB|3000
Tomb of Akbar|27.2206|77.9506|13|78|IN
Tofiq Bahramov Republican Stadium|40.3973|49.8524|30|78|AZ
Al-Kazimiyya Mosque|33.38|44.338|2|78|IQ
Caprera|41.2|9.467|69|78|IT|3200
Socotra Archipelago|12.5|53.4|98|78|YE|110000
Peggy Guggenheim Collection|45.4308|12.3315|33|78|IT
Kathmandu Valley|27.704|85.309|97|78|NP|1000
Piazza del Duomo, Milan|45.4642|9.19|71|78|IT
Lago di Ledro|45.877|10.751|68|78|IT|1200
Mỹ Đình National Stadium|21.0206|105.7638|30|77|VN
Chiricahua National Park|32.006|-109.357|65|77|US|6000
Maqam Echahid|36.7458|3.0697|88|77|DZ
Shrine of the Virgin of the Rosary of Pompei|40.75|14.5006|1|77|IT
Brno Circuit|49.2047|16.4506|31|77|CZ
Bến Thành Market|10.7725|106.698|73|77|VN
Church of Santa Maria dell'Ammiraglio|38.1148|13.3629|8|77|IT
Kimolos|36.8|24.55|69|77|GR|4800
Kensico Cemetery|41.0779|-73.7865|45|77|US
Place Stanislas|48.6936|6.1833|71|77|FR
Garzweiler surface mine|51.0639|6.5019|96|77|DE
Arena da Baixada|-25.4483|-49.2769|30|77|BR
Fernsehturm Stuttgart|48.7557|9.1902|41|77|DE|280
Coloane|22.126|113.567|69|77|CN|2200
Philae Island|24.022|32.884|69|77|EG
The Broads|52.667|1.5|65|77|GB|14000
Puerto Princesa Subterranean River National Park|10.167|118.917|65|77|PH|12000
Popeye Village|35.9608|14.3413|77|77|MT
Anatahan|16.358|145.666|69|77|US|4700
Mount Catherine|28.511|33.955|66|77|EG
Everland|37.2952|127.2045|21|77|KR
Lake Idro|45.775|10.511|68|77|IT|2700
Kilwa Kisiwani|-8.982|39.517|69|77|TZ
Lake Man|26.197|127.684|68|77|JP|3200
Burning Mountain|-31.864|150.906|66|77|AU
Clairvaux Abbey|48.1472|4.7889|7|77|FR
Mindoro|12.93|121.09|69|77|PH|82000
Al Bayt Stadium|25.6522|51.4878|30|77|QA
Giglio Island|42.35|10.9|69|77|IT|3700
Singapore Botanic Gardens|1.3151|103.8162|24|77|SG|940
Îles des Saintes|15.85|-61.6|100|77|FR|2900
Tiran Island|27.952|34.566|69|77|EG SA|7200
Poyang Lake|29.067|116.383|68|77|CN|57000
Powązki Cemetery|52.2519|20.9728|45|77|PL
Roman Theatre of Orange|44.1358|4.8089|28|77|FR
Brighton Palace Pier|50.8183|-0.1366|23|77|GB
Katori Shrine|35.8862|140.5285|6|77|JP
Historic Crew Stadium|40.0094|-82.9911|30|77|US
Olympiapark|48.17|11.5517|77|77|DE|740
Chavín de Huántar|-9.5928|-77.1785|81|77|PE
Lipno Reservoir|48.7|14.067|68|77|CZ|5600
Stadion Balgarska Armia|42.6843|23.3398|30|77|BG
Subramaniya Swamy Temple, Tiruchendur|8.4958|78.1292|9|77|IN
Lyon Cathedral|45.7608|4.8272|1|77|FR
Boukephala and Nikaia|32.9311|73.7308|81|77
Rock Drawings in Valcamonica|46.024|10.35|106|77|IT
Poblet Abbey|41.3808|1.0825|7|77|ES
Linlithgow Palace|55.9785|-3.601|19|77|GB
Sydney Cricket Ground|-33.8917|151.2247|30|77|AU
Mount Daisen|35.371|133.546|51|77|JP
Castaway Cay|26.083|-77.533|69|77|BS|1600
Mamanuca Islands|-17.667|177.083|100|77|FJ
Eddystone Lighthouse|50.18|-4.265|0|77|GB|130
Großer Arber|49.112|13.136|66|77|DE
Pen y Fan|51.884|-3.437|66|76|GB
Shankill Road|54.6042|-5.9515|75|76|GB
Gorgona|43.433|9.9|69|76|IT|1200
Mljet|42.745|17.535|69|76|HR|7900
Movie Park Germany|51.62|6.9725|23|76|DE
Motu Nui|-27.201|-109.453|69|76|CL|320
North Aral Sea|46.5|60.7|68|76|KZ|46000
Theodore Roosevelt National Park|46.967|-103.45|65|76|US|14000
ScottsMiracle-Gro Field|39.9685|-83.0171|30|76|US
Constantine Palace|59.8539|30.0584|19|76|RU
Kata Tjuta|-25.3|130.759|66|76|AU
Chamundeshwari Temple|12.2725|76.6707|9|76|IN
Mount Smart Stadium|-36.9183|174.8125|30|76|NZ
Giau Pass|46.484|12.052|67|76|IT
Ol Doinyo Lengai|-2.762|35.913|66|76|TZ
Waiheke Island|-36.8|175.1|69|76|NZ|7700
Amarube Viaduct|35.6497|134.5601|37|76|JP
Dur-Sharrukin|36.5095|43.2293|81|76|IQ
St. Panteleimon Monastery|40.2389|24.1999|7|76|GR
Menin Gate|50.8521|2.8911|42|76|BE
Urnes Stave Church|61.2981|7.3225|8|76|NO
Trollstigen|62.457|7.673|67|76|NO
Virunga National Park|-0.5|29.5|65|76|CD|72000
Chuquicamata|-22.2906|-68.9019|96|76|CL
Fort William, West Bengal|22.5578|88.3381|16|76|IN
Bobolice Castle|50.6133|19.4931|18|76|PL
Île-d'Aix|46.015|-1.175|69|76|FR|870
Sagalassos|37.6781|30.5194|81|76|TR
Trump International Hotel Las Vegas|36.1291|-115.1727|92|76|US
Jameh Mosque of Isfahan|32.6697|51.6853|2|76|IR
Mors|56.79|8.745|69|76|DK|15000
Gath|31.6997|34.8469|81|76|IL
New Ireland|-3.33|152|69|76|PG|69000
Fort Polk|31.0726|-93.0806|16|76|US
Erfurt Cathedral|50.9759|11.0234|1|76|DE
Dendera light|26.1416|32.6701|89|76
Bloomfield Stadium|32.0517|34.7615|30|76|IL
Saint Sophia Cathedral, Harbin|45.7682|126.6213|1|76|CN
Sanford Stadium|33.9497|-83.3733|30|76|US
Catacombs of Kom El Shoqafa|31.1869|29.9047|45|76|EG
Huntington Library|34.1292|-118.1125|32|76|US
Ain Dubai|25.0801|55.1241|39|76|AE|330
Madejski Stadium|51.4222|-0.9828|30|76|GB
Salzburg Cathedral|47.7978|13.0469|1|76|AT
Princess Auto Stadium|49.8078|-97.1431|30|76|CA
Isla de los Estados|-54.783|-64.25|69|76|AR|18000
Monastery of Saint Thaddeus|39.0922|44.5444|7|76|IR
Samar|12.05|125.117|69|76|PH|93000
Macau Fisherman's Wharf|22.1915|113.5566|22|76|CN
Strasbourg astronomical clock|48.5819|7.7514|88|76|FR
Centro Financiero Confinanzas|10.5053|-66.8989|40|76|VE|220
Gottorf Castle|54.5117|9.5414|18|76|DE
Bimini Road|25.765|-79.28|60|76|BS
Hanoi Train Street|21.0295|105.8431|75|75|VN
Church of the Holy Trinity, Stratford-upon-Avon|52.1864|-1.7074|8|75|GB
Wadi al Hitan|29.271|30.044|106|75|EG
Kimbolton Castle|52.2956|-0.3872|18|75|GB
Dukono|1.699|127.878|51|75|ID
Oura Church|32.7342|129.8703|1|75|JP
Prem Mandir, Vrindavan|27.5725|77.6725|9|75|IN
Berkeley Castle|51.6886|-2.4569|18|75|GB
Grande Comore|-11.583|43.333|69|75|KM|26000
Ak Bars Arena|55.821|49.161|30|75|RU
Unfinished obelisk|24.0769|32.8954|88|75|EG
PayPal Park|37.3514|-121.925|30|75|US
Valley of the Queens|25.7275|32.5931|45|75|EG
Temple of Bel|34.547|38.274|9|75|SY
Wat Phra That Doi Suthep|18.8052|98.9216|7|75|TH
The Exchange 106|3.1419|101.7188|40|75|MY|590
Splügen Pass|46.506|9.33|67|75|CH
Genoa Cathedral|44.4077|8.9314|1|75|IT
Pico Cristóbal Colón|10.838|-73.687|66|75|CO
Callanish Stones|58.1976|-6.7451|81|75|GB
Ærø|54.883|10.333|69|75|DK|7500
Bryggen|60.3975|5.3233|73|75|NO
Norisring|49.4314|11.125|31|75|DE
Sarajevo Tunnel|43.8197|18.3372|33|75|BA
Great Mosque of Kufa|32.0286|44.4008|2|75|IQ
Balboa Park|32.7314|-117.1453|77|75|US|1800
Fratton Park|50.7964|-1.0639|30|75|GB
Mukden Palace|41.7958|123.45|19|75|CN
Espiritu Santo|-15.417|166.9|69|75|VU|50000
Kadesh|34.5576|36.52|81|75|SY
Arena Zabrze|50.2963|18.7686|30|75|PL
Gelati Monastery|42.2947|42.7681|7|75
Pico do Fogo|14.949|-24.34|51|75|CV
Narita-san|35.7861|140.3183|9|75|JP
San Bernardino alle Ossa|45.4625|9.1956|8|75|IT
Plataea|38.2156|23.2669|81|75|GR
City Palace, Jaipur|26.9255|75.8236|19|75|IN
Rhône Glacier|46.605|8.386|52|75|CH|3000
Faial Island|38.577|-28.703|69|75|PT|11000
City Palace, Udaipur|24.576|73.683|19|75|IN
Vizcaya Museum and Gardens|25.7436|-80.2103|24|75|US|330
Bunker Hill Monument|42.3764|-71.0608|88|75|US
Brú na Bóinne|53.6928|-6.4493|81|75|IE
Gripsholm Castle|59.2561|17.2192|18|75|SE
Pico do Areeiro|32.736|-16.929|66|75|PT
Hoysaleswara Temple|13.2132|75.995|9|75|IN
Siesta Key, Florida|27.2762|-82.5643|55|75|US|2400
Rebun Island|45.369|141.015|69|75|JP|7200
Kongōbu-ji|34.2141|135.5841|9|75|JP
People's Palace|33.5175|36.2517|19|75|SY
Hindenburgdamm|54.8836|8.5244|38|75|DE
Lake Chapala|20.333|-103|68|75|MX|27000
Museum of Pop Culture|47.6215|-122.3486|33|75|US
Sportsland Sugo|38.1406|140.7764|31|75|JP
Gurdwara Bangla Sahib|28.6267|77.2089|9|75|IN
Husky Stadium|47.6503|-122.3017|30|75|US
Paradise Island|25.083|-77.333|69|74|BS|1300
Busch Gardens Tampa Bay|28.0375|-82.4225|21|74|US
Ekambareswarar Temple|12.8475|79.7|9|74|IN
Royal Palace of Rabat|34.003|-6.8341|19|74|MA
Ta Prohm|13.435|103.8892|81|74|KH
Rishiri Island|45.192|141.222|69|74|JP|11000
Linnahall|59.4467|24.7528|27|74|EE
Daniel Island|32.859|-79.912|69|74|US
Møn|55|12.333|69|74|DK|12000
Hierakonpolis|25.0972|32.7794|81|74|EG
Kosrae|5.313|162.974|69|74|FM|8400
Pipa Beach|-6.2276|-35.0476|55|74|BR|700
Hohenzollern Bridge|50.9414|6.9656|37|74|DE
Olive tree of Vouves|35.4867|23.7869|59|74|GR
Nagarjuna Sagar Dam|16.5767|79.3122|38|74|IN
Sintra National Palace|38.7978|-9.3908|19|74|PT
Hazur Sahib|19.1528|77.319|9|74|IN
Vlieland|53.258|4.956|69|74||14000
Pico Duarte|19.033|-71.005|66|74|DO
Vorontsov Palace|44.4198|34.0555|19|74
Parc de la Ciutadella|41.3881|2.1875|76|74|ES
The Peninsula Hong Kong|22.2953|114.1715|92|74|CN
Abaco Islands|26.467|-77.083|100|74|BS|27000
Château de Cheverny|47.5003|1.4581|20|74|FR
Vindolanda|54.9916|-2.3595|81|74|GB
Val di Sole|46.3|10.8|97|74|IT
Aquincum|47.5641|19.0495|81|74|HU
Dallol|14.242|40.3|66|74|ET
Etosha National Park|-18.785|16.264|65|74|NA|120000
Mausoleum of Genghis Khan|39.3712|109.7794|13|74|CN
Cinquantenaire|50.8406|4.3928|76|74|BE|470
Château de Chinon|47.1681|0.2361|18|74|FR
Worms Cathedral|49.6303|8.3597|1|74|DE
Sky Tower|51.0944|17.0194|40|74|PL|280
Jawaharlal Nehru Stadium, Delhi|28.5829|77.2344|30|74|IN
Maho Beach|18.0392|-63.1203|55|74|SX|700
Ganryū-jima|33.933|130.93|69|74|JP
Shima Spain Village|34.3618|136.8443|22|74|JP
Odani Castle|35.4592|136.2769|18|74|JP
Dendera zodiac|26.1417|32.6703|89|74
O-Bahn Busway|-34.907|138.6127|75|74|AU
Glasgow Cathedral|55.8631|-4.2346|1|74|GB
Black Virgin Mountain|11.367|106.167|66|74|VN
Arctic desert|81|55|70|74|NO RU|40000
Circuit Zolder|50.9889|5.2556|31|74|BE
Grandes Jorasses|45.868|6.989|66|74|FR IT
Forggensee|47.615|10.74|68|74|DE|3100
Matsushiro Underground Imperial Headquarters|36.5458|138.2039|81|74
Om Banna|25.8913|73.1987|9|74|IN
Theodore Roosevelt Presidential Library|46.9168|-103.5486|32|74|US
Ještěd|50.732|14.985|66|74|CZ
Lorsch Abbey|49.6537|8.5686|7|74|DE
Beaver Island|45.667|-85.533|69|74|US|9600
Noshaq|36.432|71.828|66|74|AF PK
Czocha Castle|51.0306|15.3036|18|74|PL
Cathedral of Saint Domnius|43.5081|16.4403|1|74|HR
Indiana Dunes National Park|41.648|-87.108|65|74|US|6400
Thespiae|38.3036|23.1583|81|74|GR
Fort Provintia|22.9975|120.2028|16|73|TW
Cap de Formentor|39.962|3.214|64|73|ES
Blackpool Pleasure Beach|53.7903|-3.0556|23|73|GB
Warner Bros. Movie World|-27.9075|153.3125|23|73|AU
Muskau Park|51.5476|14.7232|76|73|DE PL|2800
Lolland|54.769|11.424|69|73|DK|28000
Galle Fort|6.0275|80.2171|16|73|LK
German Tank Museum|52.9869|10.1106|33|73|DE
Jambukeswarar Temple, Thiruvanaikaval|10.8533|78.7056|9|73|IN
Big Hole|-28.7389|24.7589|96|73|ZA|330
The Hawthorns|52.5092|-1.9639|30|73|GB
Fort Gordon|33.4133|-82.1353|16|73|US
Olympic Stadium|52.3434|4.8542|30|73
Sudeley Castle|51.9472|-1.9561|18|73|GB
Berkeley Pit|46.017|-112.51|68|73|US|3200
Cape Bojador|26.127|-14.499|64|73
Augusta Treverorum|49.7597|6.644|81|73
Walcheren|51.521|3.582|69|73||12000
Arch of Galerius and Rotunda|40.6322|22.9517|11|73|GR
Ciudad Perdida|11.038|-73.9252|81|73|CO
Nagoya Castle|33.5303|129.8693|18|73|JP
Lake Washington|47.63|-122.26|68|73|US|7500
Piton des Neiges|-21.099|55.479|51|73|FR
Bolshoy Ussuriysky Island|48.358|134.851|69|73|CN RU|15000
Raby Castle|54.5909|-1.8017|18|73|GB
Notre-Dame d'Afrique|36.8011|3.0425|8|73|DZ
Our Lady of the Rocks|42.487|18.689|69|73|ME|320
Yoronjima|27.044|128.417|69|73|JP|3600
Szczecin Lagoon|53.804|14.14|68|73|DE PL|24000
Rideau Hall|45.4438|-75.6856|19|73|CA
Oklo|-1.3944|13.1608|96|73|GA
Kasbah of the Udayas|34.031|-6.836|106|73|MA
Titlis|46.772|8.438|66|73|CH
Jing'an Temple|31.225|121.4408|9|73|CN
Gorakhnath Math|26.7739|83.3578|7|73|IN
Coba|20.4898|-87.7251|81|73|MX
Golubac Fortress|44.6612|21.6785|15|73|RS
Rajgad|18.246|73.6822|15|73|IN
Harry S. Truman Presidential Library and Museum|39.1033|-94.4208|33|73|US
Ferrari World|24.4837|54.607|22|73|AE|400000
Liuqiu Island|22.339|120.37|69|73|TW|2100
Canadian National Vimy Memorial|50.3794|2.7736|88|73|FR
San Agustin Church|14.5889|120.9754|8|73|PH
Ekana Cricket Stadium|26.8112|81.0168|30|73|IN
Biscayne Bay|25.566|-80.216|68|73|US|27000
Brasenose College, Oxford|51.7532|-1.2547|95|73|GB
Lena Pillars|61.107|127.362|106|73|RU
Zagreb Cathedral|45.8144|15.9797|1|72|HR
Stadio Erasmo Iacovone|40.4528|17.27|30|72|IT
Ruwanwelisaya|8.35|80.3964|5|72|LK
Sulu Archipelago|6|121|100|72|PH|51000
Mount Kita|35.674|138.239|66|72|JP
Great Buddha of Thailand|14.5932|100.3778|44|72|TH
Mount Adams|46.202|-121.491|51|72|US
Spanish Virgin Islands|18.227|-65.338|100|72|US|16000
Hermopolis|27.7744|30.8011|81|72|EG
Xiaozhai Tiankeng|30.75|109.47|98|72|CN
Peneda-Gerês National Park|41.85|-8.25|65|72|PT|21000
Huanglong Scenic and Historic Interest Area|32.741|103.831|98|72|CN|20000
Djinguereber Mosque|16.7714|-3.01|2|72|ML
Home Deluxe Arena|51.7314|8.7108|30|72|DE
Villa Hügel|51.4069|7.0083|33|72|DE
Majuli|26.95|94.167|69|72||16000
Kraków Old Town|50.062|19.937|106|72|PL
Cape Dezhnyov|66.079|-169.652|64|72|RU
Ale's Stones|55.3827|14.0544|45|72|SE
Ötztal|47.137|10.927|97|72|AT
Lastovo|42.75|16.867|69|72|HR|5500
Messel Pit|49.917|8.757|106|72|DE
Lake Hamana|34.741|137.57|68|72|JP|6400
Château de Chaumont|47.4792|1.1819|20|72|FR
Bintan Island|1.083|104.491|69|72|ID|27000
Frioul Archipelago|43.275|5.307|100|72|FR|1100
Plopsaland Deutschland|49.3197|8.2947|23|72|DE
Liseberg|57.6956|11.99|23|72|SE
Los Glaciares National Park|-50.331|-73.234|65|72|AR|68000
Miyake-jima|34.067|139.517|69|72|JP
SS Rotterdam|51.8978|4.4734|92|72
Estadio Jorge Luis Hirschi|-34.912|-57.9389|30|72|AR
Edion Peace Wing Hiroshima|34.4017|132.4538|30|72|JP
Messeturm|50.1122|8.6528|40|72|DE|330
Smalls Lighthouse|51.7212|-5.6699|0|72|GB|130
Samuel Beckett Bridge|53.3469|-6.2411|37|72|IE
Thitu Island|11.052|114.283|69|72
Church of Saint Peter|36.2094|36.1781|8|72|TR
Spirit Lake|46.273|-122.135|68|72|US|3200
Phoenix Raceway|33.3747|-112.311|31|72|US
Flinders Island|-40|148.117|69|72|AU|30000
Blarney Castle|51.9289|-8.5708|18|72|IE
Liverpool Metropolitan Cathedral|53.4047|-2.9689|1|72|GB
Tioman Island|2.817|104.183|69|72|MY|9300
Rothschild Island|-69.6|-72.55|69|72
Fort William Henry|43.4203|-73.7111|16|72|US
Manufacture nationale de Sèvres|48.8286|2.2225|33|72|FR
Fagus Factory|51.984|9.813|106|72|DE
Mid America Adventure|38.5128|-90.675|23|72|US
Arabah|30.417|35.151|70|72|IL JO|40000
Sri Lakshmi Narayani Golden Temple|12.8733|79.0884|9|72|IN
Kenilworth Castle|52.347|-1.5911|18|72|GB
Mount Marcy|44.113|-73.924|66|72|US
Mundeshwari Temple|24.9834|83.5647|9|72|IN
Lake Alakol|46.12|81.728|68|72|KZ|41000
Bardo National Museum|36.8094|10.1344|33|71|TN
Urup|45.9|149.983|69|71|RU|30000
Nanjing Road|31.2347|121.4744|75|71|CN
Dhandayuthapani Swamy Temple|10.4388|77.5203|9|71|IN
The Great Banyan|22.5611|88.2867|59|71|IN
Shah-i-Zinda|39.6626|66.9879|45|71|UZ
Al Janoub Stadium|25.1598|51.5741|30|71|QA
Ring of Brodgar|59.0015|-3.2297|81|71|GB
Estadio Carlos Tartiere|43.3608|-5.8702|30|71|ES
Jvari Monastery|41.8384|44.7333|7|71|GE
Hermes and the Infant Dionysus|37.6438|21.6298|44|71|GR
Aquidneck Island|41.556|-71.265|69|71|US|7900
Su Nuraxi|39.7029|8.9999|81|71|IT
Sinhagad|18.3657|73.7553|16|71|IN
Cathedral of Santo Domingo|18.473|-69.8839|1|71|DO
Iwami Ginzan Silver Mine|35.1072|132.4375|81|71|JP
Tomb of Ferdowsi|36.4861|59.5175|13|71|IR
Arctic Cathedral|69.6481|18.9874|1|71|NO
Mullaperiyar Dam|9.5286|77.1442|38|71|IN
Gezer|31.859|34.919|65|71||6000
Swansea.com Stadium|51.6422|-3.9351|30|71|GB
Kaliningrad Stadium|54.6981|20.5339|30|71|RU
Hagia Sophia, Thessaloniki|40.6328|22.9471|1|71|GR
Tanais|47.2706|39.3414|81|71
Sundarbans National Park|21.75|88.75|65|71|IN|29000
Toše Proeski Arena|42.0057|21.4256|30|71
Royal Palace of Gödöllő|47.5961|19.3478|19|71|HU
Richard Nixon Presidential Library and Museum|33.8892|-117.8194|33|71|US
Path|43.65|-79.38|37|71|CA
Redipuglia War Memorial|45.8517|13.4897|88|71|IT
Hetch Hetchy|37.947|-119.787|68|71|US|3200
Elafonisos|36.487|22.962|69|71|GR|3600
TK Elevator Test Tower|48.1792|8.6248|41|71|DE|320
Pirelli Tower|45.4848|9.2012|40|71|IT|140
Gewandhaus|51.3378|12.3806|27|71|DE
Wenchang Space Launch Site|19.6145|110.9511|79|71|CN
Abbey of Saint-Étienne, Caen|49.1817|-0.3728|7|71|FR
Varadharaja Perumal Temple, Kanchipuram|12.8194|79.7247|9|71|IN
Puracé|2.314|-76.394|51|71|CO
Joom|56.977|24.166|73|71|LV
Quattro Canti|38.1157|13.3615|71|71|IT
Padirac Cave|44.858|1.7501|46|71|FR|320
Gatun Lake|9.2|-79.9|68|71|PA|17000
Lake Hévíz|46.7872|17.1931|50|71|HU|320
Ekron|31.7789|34.8511|81|71|IL
Gateway Motorsports Park|38.6508|-90.1354|31|71|US
Nisa, Turkmenistan|37.9511|58.2124|81|71|TM
Thursday Island|-10.579|142.22|69|71|AU|1500
Mount Narodnaya|65.033|60.117|66|71|RU
Providencia Island, Colombia|13.349|-81.375|100|71|CO|3300
Elafonisi|35.269|23.532|69|71|GR|980
Uluṟu-Kata Tjuṯa National Park|-25.322|130.986|65|71|AU|29000
Kotlin Island|60.013|29.734|69|71|RU|3100
Chitwan National Park|27.5|84.333|65|71|NP|25000
Dura-Europos church|34.7457|40.7278|8|70|SY
Skull Chapel|50.4515|16.2419|8|70|PL
Wuyi Mountains|27.7167|117.6833|104|70|CN|42000
Nursultan Mosque|51.0725|71.4095|2|70|KZ
Chiloé Archipelago|-42.6|-73.95|100|70|CL|77000
Parliament Hill|45.4247|-75.6994|90|70|CA
Hkakabo Razi|28.333|97.467|66|70
Temple of Jupiter|34.0067|36.2033|9|70|LB
Jiayu Pass|39.801|98.216|67|70|CN
Ancient Capitals of Asuka and Fujiwara|34.47|135.824|106|70|JP
White Horse Temple|34.7239|112.5997|9|70|CN
Mafia Island|-7.85|39.783|69|70|TZ|17000
Kerma culture|19.6008|30.4097|81|70|SD
Guadalupe Peak|31.891|-104.861|66|70|US
Sodom|31.2|35.5|81|70|IL
Lake Inawashiro|37.475|140.094|68|70|JP|8100
Iona Abbey|56.335|-6.3914|7|70|GB
Wendelstein|47.703|12.012|66|70|DE
Ateshgah of Baku|40.4156|50.0086|33|70|AZ
Okidaitōjima|24.467|131.183|69|70|JP|860
Zhangjiajie Glass Bridge|29.3987|110.6982|37|70|CN
Pochaiv Lavra|50.0055|25.5077|7|70|UA
Panamá Viejo|9.0068|-79.4851|81|70|PA
Monastery of Yuste|40.1142|-5.7389|7|70|ES
Stećak|43.655|18.2369|88|70|BA HR ME RS
Pyramid of Tirana|41.323|19.8216|12|70|AL
Universal Studios Beijing|39.8563|116.6789|22|70|CN
Gaochang|42.8528|89.5292|81|70|CN
Capo Vaticano|38.617|15.833|64|70|IT
Silbury Hill|51.4156|-1.8575|88|70|GB
Jordan Rift Valley|32.317|35.57|97|70
Genoa-Saint George Bridge|44.4258|8.8889|37|70|IT
Gračanica Monastery|42.5983|21.1933|7|70
Guangzhou CTF Finance Centre|23.1203|113.3206|40|70|CN|690
Marmara Island|40.623|27.63|69|70|TR|8700
Mount Kerinci|-1.697|101.264|51|70|ID
Belfry of Bruges|51.208|3.2253|33|70|BE
Mount San Antonio|34.289|-117.647|66|70|US
Austral Islands|-23.88|-147.67|100|70|FR|9900
Banias|33.2472|35.6933|81|70
Johnson Wax Headquarters|42.7136|-87.7908|40|70|US
Old Goa|15.4425|73.8831|81|70|IN
Ambras Castle|47.2567|11.4347|18|70|AT
Po Nagar|12.2653|109.1956|9|70|VN
Pontefract Castle|53.6955|-1.3039|18|70|GB
Sacro Monte di Varese|45.8546|8.7946|10|70|IT
General Rafael Urdaneta Bridge|10.5743|-71.576|37|70|VE
Peleliu Island|7.017|134.25|69|70|PW|2900
Royal Cache|25.7368|32.605|81|70|EG
Vlkolínec|49.04|19.278|106|70|SK
Raffles City Chongqing|29.5682|106.5837|40|70|CN|460
Deepdale|53.7722|-2.6881|30|70|GB
Tashirojima|38.3|141.417|69|70|JP|1400
Shah Abdol-Azim Shrine|35.5856|51.4353|13|70|IR
Cap Fréhel|48.683|-2.318|64|70|FR|320
State Flag Square|40.3444|49.845|71|70|AZ
Möhne Reservoir|51.483|8.067|68|70|DE|2600
Marettimo|37.967|12.067|69|70|IT|2800
Dharmasthala Temple|12.9601|75.3784|9|70|IN
Gingee Fort|12.2508|79.3958|16|70|IN
Pico Bolívar|8.541|-71.046|66|70|VE
Bengaluru Palace|12.9985|77.5921|19|70|IN
Fort Vaux|49.1999|5.47|16|70|FR
La Garita Caldera|37.756|-106.934|51|70|US
Foula|60.133|-2.067|69|70|GB|2800
Asuka-dera|34.4787|135.8202|9|70|JP
Tarasp Castle|46.7789|10.2617|18|70|CH
Bridge of the Americas|8.9431|-79.565|37|70|PA
Estadio Defensores del Chaco|-25.2921|-57.6574|30|70|PY
Mahabaleshwar Temple, Gokarna|14.5436|74.3166|9|70|IN
Caddo Lake|32.71|-94.01|68|70|US|8100
Mount Hasan|38.127|34.165|51|69|TR
Shagan|49.936|79.009|68|69|KZ|320
Bodrum Castle|37.0317|27.4294|18|69|TR
Alpamayo|-8.879|-77.653|66|69|PE
Bordeaux Cathedral|44.8376|-0.5778|1|69|FR
Itter Castle|47.4705|12.1399|18|69|AT
Hachirōgata|39.917|140.017|68|69|JP|5500
Askania-Nova|46.452|33.881|98|69||15000
Dunluce Castle|55.2114|-6.5792|18|69|GB
Cuyahoga Valley National Park|41.242|-81.55|65|69|US|9200
Śniardwy|53.75|21.717|68|69|PL|8500
Castillo de Colomares|36.5906|-4.5725|18|69|ES
AFAS Dome|51.2311|4.4411|27|69|BE
Lošinj|44.587|14.408|69|69|HR|6900
Radcliffe Camera|51.7534|-1.2539|32|69|GB
Chowmahalla Palace|17.3577|78.4717|19|69|IN
Govind Dev Ji Temple|26.9289|75.824|9|69|IN
Sleepy Hollow Cemetery|41.0969|-73.8603|45|69|US
Bath Abbey|51.3814|-2.3589|7|69|GB
Château d'Angers|47.47|-0.56|20|69|FR
Lomnický štít|49.2|20.213|66|69|SK
Monks Mound|38.6607|-90.062|88|69|US
Shore Temple|12.6164|80.1986|9|69|IN
Ladybower Reservoir|53.383|-1.717|68|69|GB|1200
Serra da Capivara National Park|-8.667|-42.55|65|69|BR|29000
Sannai-Maruyama Site|40.8117|140.6956|81|69|JP
Glass Beach|39.4536|-123.8131|55|69|US|700
Naumburg Cathedral|51.1547|11.8039|1|69|DE
Plains of Abraham|46.7997|-71.2208|76|69|CA
Gyanvapi Mosque|25.3113|83.0104|2|69|IN
Hussain Sagar|17.422|78.474|68|69|IN|1700
Kerala backwaters|9.863|76.359|68|69|IN|3200
Kalibangan|29.4739|74.1297|81|69|IN
Russky Bridge|43.0636|131.9081|37|69|RU
BD Bacatá|4.6049|-74.0701|95|69|CO
Circuit Ricardo Tormo|39.4858|-0.6281|31|69|ES
Johor–Singapore Causeway|1.4528|103.7692|37|69|MY SG
Mount Tsukuba|36.226|140.105|66|69|JP
Dettifoss|65.8143|-16.3846|48|69|IS|340
Yumen Pass|40.3522|93.8638|81|69|CN
Snæfellsjökull|64.807|-23.776|51|69|IS
Central Stadium|56.8324|60.5736|30|69|RU
Jaisalmer Fort|26.9127|70.9126|16|69|IN
St. Louis Cathedral|29.9579|-90.0635|1|69|US
Mezhyhirya Residence|50.6148|30.474|33|69|UA
Pannonhalma Archabbey|47.5528|17.7611|1|69|HU
Kaymakli underground city|38.46|34.7523|81|69|TR
Mount Hotakadake|36.289|137.648|66|69|JP
Amphitheatre of Pompeii|40.7513|14.495|14|69|IT
Qianling Mausoleum|34.5692|108.2147|13|69|CN
Perth Rectangular Stadium|-31.9458|115.8699|30|69|AU
Monte Perdido|42.674|0.033|66|69|ES
Hluboká Castle|49.0508|14.4419|18|69|CZ
Matsushima|38.356|141.076|100|69|JP
Estádio do Bessa|41.1622|-8.6428|30|69|PT
Fez Stadium|34.0028|-4.9689|30|69|MA
Edo-Tokyo Museum|35.6964|139.7961|33|69|JP
Hadrian's Gate|36.8853|30.7083|11|69|TR
Liebenauer Stadium|47.0461|15.4544|30|68|AT
Mount Othrys|39.017|22.71|66|68|GR
Delicate Arch|38.7436|-109.4994|57|68|US
Sirius Autodrom|43.4083|39.9656|31|68
Arena MRV|-19.9306|-44.0161|30|68|BR
Paranal Observatory|-24.6272|-70.4042|34|68|CL
Marble House|41.462|-71.3056|33|68|US
Kokura Castle|33.8844|130.8743|18|68|JP
Pechanga Arena|32.7553|-117.2122|28|68|US
Kamianets-Podilskyi Castle|48.6733|26.5625|18|68|UA
St. Lambert's Church, Münster|51.9629|7.6286|8|68|DE
Cragside|55.3136|-1.8856|33|68|GB
Barnes Foundation|39.9606|-75.1728|33|68|US
Abbey Church of Sainte-Foy|44.5993|2.3979|8|68|FR
Pratas Islands|20.702|116.728|100|68|TW|1100
Mahalingeswarar Temple, Thiruvidaimarudur|10.9944|79.4503|9|68|IN
Paramushir|50.383|155.683|69|68|RU|40000
Meidum|29.3724|31.172|81|68|EG
Sviatohirsk Lavra|49.0283|37.5681|7|68
Camp Hero State Park|41.0667|-71.8678|77|68|US
Benin Moat|6.3286|5.6189|81|68|NG
Blasket Islands|52.089|-10.547|100|68|IE
Salas y Gómez Island|-26.472|-105.363|69|68|CL|320
Ahwahnee Hotel|37.7457|-119.5742|92|68|US
Parliament House, Canberra|-35.3081|149.1244|33|68|AU
Monte Cinto|42.38|8.946|66|68|FR
Equestrian statue of Gattamelata|45.4016|11.88|89|68|IT
Tāne Mahuta|-35.6011|173.5272|59|68|NZ
Thinis|26.3333|31.9|81|68|EG
Singapore Indoor Stadium|1.3006|103.8744|30|68|SG
Khao Sok National Park|8.937|98.53|65|68|TH|22000
Tula|20.0635|-99.3411|81|68|MX
Kizhi Island|62.083|35.217|69|68|RU|1800
Great Nicobar Island|7|93.833|69|68|IN|24000
Estadio Monumental Isidro Romero Carbo|-2.1859|-79.9249|30|68|EC
McMahon Stadium|51.0703|-114.1214|30|68|CA
Pico Ruivo|32.759|-16.942|66|68|PT
Romanian Athenaeum|44.4413|26.0973|27|68|RO
Cerro de la Silla|25.628|-100.239|66|68|MX
Royal Chapel of Granada|37.176|-3.599|8|68|ES
Buriram International Circuit|14.9628|103.085|31|68|TH
Monte Verde|-41.5047|-73.2044|81|68|CL
San Damiano, Assisi|43.0617|12.6181|8|68|IT
San Bernardino Pass|46.497|9.171|67|68|CH
Diego Ramírez Islands|-56.483|-68.733|100|68|CL|880
Col de la Bonette|44.327|6.807|67|68|FR
Mojave Air and Space Port|35.0594|-118.152|79|68|US
Tomb of Daniel|32.1903|48.2442|13|68|IR
Tree of 40 Fruit|43.0381|-76.1339|59|68|US
Didyma|37.385|27.2564|81|68|TR
Basel Minster|47.5564|7.5925|1|68|CH
Nikola Tesla Museum|44.8051|20.4707|33|68|RS
Camposanto Monumentale|43.724|10.3949|33|68|IT
Happy Valley Shenzhen|22.5416|113.9739|23|68|CN
George W. Bush Presidential Center|32.8414|-96.7776|32|68|US
Bagrati Cathedral|42.2773|42.7043|1|68
Cidade Velha|14.917|-23.604|106|68|CV
Stadio Brianteo|45.5828|9.3081|30|68|IT
Spiral Jetty|41.4378|-112.6689|88|68|US
Nanjing Yangtze River Bridge|32.1153|118.7389|37|68|CN
Arcul de Triumf|44.4673|26.0784|11|68|RO
Walensee|47.117|9.2|68|68|CH|3900
Bishop Rock|49.873|-6.446|69|68|GB|320
Pagoda of Fogong Temple|39.5653|113.1819|9|68|CN
Vesterålen|68.696|15.413|100|68|NO
Mount Augustus|-24.325|116.842|66|68|AU
Cliff Palace|37.1667|-108.4728|19|68|US
Artstetten Castle|48.2425|15.2025|18|68|AT
Socorro Island|18.784|-110.975|51|68|MX
Campbell Island, New Zealand|-52.534|169.167|69|68|NZ|8500
Technik Museum Speyer|49.3125|8.4464|33|68|DE
Caerphilly Castle|51.5761|-3.2203|18|67|GB
Baháʼí House of Worship|42.0744|-87.6843|9|67|US
Black Pyramid|29.7917|31.2236|12|67|EG
Ciudad Mitad del Mundo|-0.0022|-78.4558|77|67|EC
Great Victoria Desert|-28.5|127.75|70|67|AU|400000
Lipari Island|38.467|14.95|69|67|IT|4900
Kermadec Islands|-29.277|-177.923|100|67|NZ|4600
Ballon d'Alsace|47.822|6.845|66|67|FR
Guna Caves|10.2105|77.4614|46|67||320
Skógafoss|63.5297|-19.5139|48|67|IS|340
Öland bridge|56.675|16.4167|37|67|SE
Srirangam|10.87|78.68|69|67|IN
Arabat Spit|45.7|35|55|67||700
The Wave|36.9961|-112.006|60|67|US
Makhtesh Ramon|30.579|34.818|97|67|IL
Peñón de Alhucemas|35.2135|-3.8895|16|67|ES
Palomar Observatory|33.3564|-116.865|34|67|US
Asinara|41.067|8.267|69|67|IT|5700
Hogenakkal Falls|12.1192|77.774|48|67|IN|340
Škocjan Caves|45.665|13.9947|46|67|SI|1600
Sun Bowl|31.773|-106.508|30|67|US
Alodia|17.65|33.9833|81|67|SD
Stone Forest|24.818|103.325|98|67|CN
Nevado de Toluca|19.109|-99.756|51|67|MX
Lake Towada|40.467|140.867|68|67|JP|6300
Dorestad|51.975|5.34|81|67
Dazu Rock Carvings|29.7133|105.7069|81|67|CN
Thyatira|38.8985|27.8492|81|67|TR
Dougga|36.4233|9.2203|81|67|TN
Pembroke College, Oxford|51.75|-1.2578|95|67|GB
Lake Zaysan|48|84|68|67|KZ|35000
Beaumaris Castle|53.2649|-4.0896|18|67|GB
Museum of the Future|25.2191|55.2821|33|67|AE
Musée d'art moderne|45.4695|4.3739|33|67|FR
Gaddafi Stadium|31.5133|74.3333|30|67|PK
Yedikule Fortress|40.9931|28.9233|15|67|TR
Lake Guatavita|4.977|-73.776|68|67|CO|3200
Cunda Island|39.361|26.643|69|67|TR|3800
Dal Lake|34.12|74.87|68|67||3600
Adi Kailash|30.275|80.65|66|67|IN
La Jument|48.4222|-5.1339|0|67|FR|130
Moses Mabhida Stadium|-29.829|31.0303|30|67|ZA
Kōchi Castle|33.5611|133.5314|18|67|JP
Lomekwi|3.9108|35.8503|81|67|KE
Lyme Park|53.3381|-2.0548|77|67|GB|2100
Alqueva Dam|38.1975|-7.4964|38|67|PT
Pinnacles National Park|36.487|-121.167|65|67|US|8300
Nizhny Novgorod Kremlin|56.3287|44.0029|15|67|RU
Europa Island|-22.368|40.363|69|67|FR MG|4200
Basilica of Sainte-Thérèse, Lisieux|49.1396|0.2366|8|67|FR
St Martin's Cathedral, Bratislava|48.1419|17.1047|1|67|SK
Canyon de Chelly National Monument|36.1553|-109.509|88|67|US
Çankaya Mansion|39.8892|32.8644|19|67|TR
Sultan Qaboos Grand Mosque|23.5839|58.3892|2|67|OM
Citadelle of Quebec|46.8074|-71.2071|17|67|CA
Black Canyon of the Gunnison National Park|38.58|-107.728|65|67|US|8900
Inishmore|53.124|-9.727|69|67|IE|4500
Weno|7.44|151.869|69|67|FM|3500
Taghazout|30.5448|-9.7092|81|67|MA
Tanna|-19.5|169.333|69|67|VU|19000
Ramree Island|19.067|93.833|69|67|MM|29000
El Tajín|20.4481|-97.3782|81|67|MX
Crater of Diamonds State Park|34.0331|-93.6703|77|67|US
Ħaġar Qim|35.8278|14.4422|81|67|MT
Mount Mihara|34.724|139.395|51|67|JP
Shivneri Fort|19.1966|73.859|16|67|IN
Lake Albert|1.683|30.917|68|67|CD UG|58000
Mount Tokachi|43.418|142.686|51|67|JP
Lake Peipsi|58.638|27.503|68|67|EE RU|41000
Rybinsk Reservoir|58.367|38.433|68|66|RU|54000
Pratapgad|17.9362|73.5776|15|66|IN
Olavinlinna|61.8637|28.9012|18|66|FI
Tomb of Dante|44.4162|12.2009|13|66|IT
Palais Royale, Mumbai|18.9992|72.8203|40|66|IN|420
Krishna Janmasthan Temple Complex|27.5047|77.6698|9|66|IN
Sanctuary of Saint Pio of Pietrelcina|41.7071|15.703|8|66|IT
Pulse|28.5194|-81.3769|29|66|US
Lake Nemi|41.712|12.703|68|66|IT|1000
Balaton Park Circuit|47.0081|18.1989|31|66|HU
New Yalu River Bridge|40.0356|124.3694|37|66|CN KP
Great Lavra|40.1709|24.3827|7|66|GR
Læsø|57.26|11|69|66|DK|8500
Petrovaradin Fortress|45.2525|19.8625|15|66|RS
Fanjingshan|27.9203|108.6903|104|66|CN
Fujisan Hongū Sengen Taisha|35.2274|138.6102|6|66|JP
Pocono Raceway|41.0554|-75.5115|31|66|US
Badami cave temples|15.9183|75.685|9|66|IN
Synevyr|48.617|23.684|68|66|UA|430
Kennedy Island|-8.113|156.906|69|66|SB|320
Trobriand Islands|-8.638|150.852|100|66|PG|17000
Somapura Mahavihara|25.0311|88.9769|7|66|BD
Stadion Rujevica|45.3474|14.4008|30|66|HR
Similan Islands|8.652|97.641|100|66|TH|9500
Lia Fáil|53.5786|-6.6121|60|66|IE
Matenadaran|40.1921|44.5211|32|66|AM
Livingstone Falls|-4.8333|14.5|48|66|CG|340
W. M. Keck Observatory|19.8263|-155.4744|34|66|US
Hôtel des Mille Collines|-1.9468|30.0619|92|66|RW
Mount Qingcheng|31.002|103.605|66|66|CN
Tobishima, Yamagata|39.194|139.549|69|66|JP|1300
Subaru Park|39.8322|-75.3789|30|66|US
St. Lorenz, Nuremberg|49.451|11.0787|8|66|DE
Bregenzer Festspiele|47.5049|9.7378|28|66|AT
Antelope Valley|34.751|-118.252|70|66|US|40000
Beamish Museum|54.8819|-1.6583|33|66|GB
Cyzicus|40.3878|27.8706|81|66|TR
Fern Pass|47.362|10.831|67|66|AT
Antiparos|37|25.05|69|66|GR|4700
Panay|11.15|122.483|69|66|PH|88000
Shrine of the Báb|32.8144|34.9872|9|66
Samsø|55.867|10.617|69|66|DK|8500
Bequia|13.015|-61.23|69|66|VC|3400
Sens Cathedral|48.198|3.284|1|66|FR
Erasmusbrug|51.9086|4.4865|37|66
Pointe du Raz|48.04|-4.741|64|66|FR
Hollókő|47.996|19.592|106|66|HU
Pyramids of Güímar|28.3208|-16.4136|77|66|ES
Hobbiton Movie Set|-37.8575|175.6797|25|66|NZ
Étang de Thau|43.41|3.624|68|66|FR|6900
Fairy Meadows|35.387|74.578|98|66
Munakata Taisha|33.8308|130.5142|6|66|JP
Rök runestone|58.295|14.775|88|66|SE
Gardiners Island|41.098|-72.103|69|66|US|2900
Rzhev Memorial to the Soviet Soldier|56.2186|34.2628|88|66|RU
Santa Maria Maggiore, Assisi|43.0697|12.6145|8|66|IT
Shōwa-shinzan|42.542|140.864|51|66|JP
New River Gorge Bridge|38.0689|-81.0825|37|66|US
Wasserkuppe|50.498|9.936|66|66|DE
Jesuit missions among the Guaraní|-27.255|-55.532|106|66|AR BR
Hammerschmidt Villa|50.7227|7.1175|91|66|DE
Ka'ba-ye Zartosht|29.9884|52.874|41|66|IR
GSP Stadium|35.1145|33.3629|30|66
Merry Cemetery|47.9714|23.6956|45|66|RO
Termessos|36.9825|30.4642|81|66|TR
Lake Wakatipu|-45.085|168.561|68|66|NZ|14000
Yoshinogari site|33.325|130.384|81|66|JP
Thiên Mụ Temple|16.4536|107.5448|9|66|VN
Mirabell Palace|47.8055|13.042|19|66|AT
Dagadusheth Halwai Ganapati Temple|18.5164|73.8558|9|66|IN
Elliðaey|63.465|-20.175|69|66|IS|540
Archaeological site of Atapuerca|42.3501|-3.5195|81|66|ES
Gernikako Arbola|43.3147|-2.6797|59|66|ES
Khao Yai National Park|14.35|101.44|65|65|TH|37000
Huntington Bank Stadium|44.9764|-93.2244|30|65|US
Casement Park|54.5733|-5.984|30|65|GB
America First Field|40.5829|-111.893|30|65|US
Tell Qaramel|36.378|37.275|81|65|SY
Salsette Island|19.2|72.9|69|65|IN|20000
Lobos Island|28.752|-13.821|69|65|ES|1700
Church of Saint George, Lalibela|12.0316|39.0411|8|65|ET
Crespi d'Adda|45.597|9.536|106|65|IT
Estadio Campeón del Siglo|-34.7968|-56.0671|30|65|UY
Devín Castle|48.1739|16.9781|18|65|SK
Korea International Circuit|34.7333|126.4167|31|65|KR
Burg Castle|51.1376|7.1528|18|65|DE
Koufonisia|36.94|25.61|100|65|GR|4100
Grímsey|66.546|-18.005|69|65|IS|1800
Monserrate|4.606|-74.056|66|65|CO
Jordan–Hare Stadium|32.6022|-85.4892|30|65|US
Glénan Islands|47.717|-4|100|65|FR
Ōtsuka Museum of Art|34.2324|134.638|33|65|JP
Shravasti|27.5171|82.0506|81|65|IN
Reims-Gueux|49.2542|3.9308|31|65|FR
Pripyat amusement park|51.4081|30.0571|23|65|UA
Villa Diodati|46.2203|6.1833|91|65|CH
Łysa Góra|50.86|21.047|66|65|PL
Diyarbakır Stadium|37.942|40.12|30|65|TR
Monastery of Saint Mary of Guadalupe|39.4528|-5.3275|7|65|ES
Okanagan Lake|49.921|-119.5|68|65|CA|15000
Gate of All Nations|29.9361|52.889|89|65|IR
Laon Cathedral|49.5643|3.625|1|65|FR
Darlington Raceway|34.2956|-79.906|31|65|US
South Sentinel Island|10.978|92.222|69|65|IN|1000
Providenciales|21.777|-72.262|69|65|GB|7900
Großer Feldberg|50.232|8.457|66|65|DE
Amboseli National Park|-2.65|37.25|65|65|KE|16000
Red Lake|46.789|25.787|68|65|RO|320
Windward Antilles|15.242|-61.677|100|65|FR GB US
Lake Khanka|45.017|132.417|68|65|CN RU|52000
Popigai impact structure|71.65|111.1833|58|65|RU
Monte Titano|43.928|12.452|66|65|SM
Ye|36.2748|114.4002|81|65|CN
St. Matthew Island|60.424|-172.72|69|65|US|15000
Victoria Stadium, Gibraltar|36.1494|-5.3503|30|65|GB
Carnia|46.394|12.774|97|65|IT
Mendenhall Glacier|58.496|-134.532|52|65|US|3000
Basilica of Saint John the Theologian|37.9525|27.3678|8|65|TR
Voroneț Monastery|47.517|25.8642|7|65|RO
Suyab|42.8|75.2667|81|65|KG
Glorioso Islands|-11.55|47.333|100|65|FR MG|1800
Machaerus|31.5675|35.6242|81|65
Leifeng Pagoda|30.2339|120.145|4|65|CN
Mausoleum of Imam Ali|36.7089|67.1108|13|65|AF
Château Margaux|45.0444|-0.6687|20|65|FR
Großvenediger|47.109|12.346|66|65|AT
L'Oceanogràfic|39.4529|-0.348|21|65|ES
Inglewood Park Cemetery|33.9675|-118.339|45|65|US
Darius and Girėnas Stadium|54.8972|23.9369|30|65|LT
Ramappa Temple|18.2594|79.9425|9|65|IN
Reichsburg Cochem|50.1422|7.1669|18|65|DE
Lubang Island|13.767|120.2|69|65|PH|13000
Thamrin Nine|-6.1991|106.8226|40|65|ID|500
Masyaf Castle|35.0662|36.3433|18|65|SY
Groom Lake|37.268|-115.8|68|65|US|3200
First World Hotel & Plaza|3.4254|101.7942|92|65|MY
Diolkos|37.9491|22.9624|81|65|GR
ʻAta|-22.333|-176.2|69|65|TO|1200
Jokhang|29.6531|91.1322|9|65|CN
Solidarnost Samara Arena|53.2775|50.2377|30|65|RU
Wrangell–St. Elias National Park and Preserve|61.435|-142.954|65|65|US|150000
Mount Saint Elias|60.292|-140.931|66|65|CA US
Ali-Sadr Cave|35.3016|48.3039|46|65|IR|320
Avengers Campus|33.8121|-117.919|23|65|US
Episcopal Palace, Astorga|42.4578|-6.056|19|65|ES
Rapa Iti|-27.6|-144.333|69|64|FR|5100
Imperial War Museum Duxford|52.0931|0.1294|33|64|GB
Hoh Rainforest|47.861|-123.925|98|64|US
Tomioka Hachiman Shrine|35.6718|139.7996|6|64|JP
Lake Brienz|46.717|7.95|68|64|CH|4400
Prehistoric pile dwellings around the Alps|47.675|9.121|106|64|AT CH DE FR IT SI
Tintern Abbey|51.6971|-2.6772|7|64|GB
Kasos|35.398|26.925|69|64|GR|6700
Saguaro National Park|32.202|-110.611|65|64|US|15000
Russky Island|43|131.833|69|64|RU|7900
Okazaki Castle|34.9564|137.1589|18|64|JP
Basilica di Santa Chiara|43.0689|12.6169|7|64|IT
Sossusvlei|-24.74|15.288|97|64|NA
Shivanasamudra Falls|12.294|77.168|48|64|IN|340
Guangzhou Opera House|23.1175|113.3172|26|64|CN
Presidential Palace|32.0453|118.7922|19|64|CN
Northern Isles|59.833|-2|100|64|GB
Kaali crater|58.3728|22.6694|58|64|EE
Atatürk Dam|37.4817|38.3175|38|64|TR
Sky Tower 41|38.1383|140.282|40|64|JP
Dick's Sporting Goods Park|39.8056|-104.8919|30|64|US
San Basilio de Palenque|10.103|-75.199|106|64|CO
Salt Cathedral of Zipaquirá|5.0188|-74.0093|8|64|CO
Mount Ōmuro|34.904|139.094|51|64|JP
Donner Lake|39.323|-120.264|68|64|US|1500
Point Barrow|71.392|-156.361|64|64|US
Auditorio de Tenerife|28.4561|-16.2513|26|64|ES
Harihar fort|19.905|73.472|16|64|IN
Hải Vân Pass|16.188|108.131|67|64|VN
Ichijōdani Asakura Family Historic Ruins|35.9995|136.296|18|64|JP
Bamberg Horseman|49.8909|10.8828|89|64|DE
Batan Islands|20.583|121.9|100|64|PH
Annobón Island|-1.435|5.631|69|64|GQ|3300
Mumbai Trans Harbour Link|18.9918|72.9576|37|64|IN
Ludlow Castle|52.3672|-2.723|18|64|GB
Tel Hazor|33.018|35.569|65|64||1100
Praděd|50.083|17.231|66|64|CZ
Algonquin Provincial Park|45.8|-78.7|77|64|CA|70000
Kiruna mine|67.8503|20.1928|96|64|SE
Athirappilly Falls|10.2847|76.5686|48|64|IN|340
Museum of Fine Arts|47.5159|19.0768|33|64|HU
Halki|36.23|27.571|69|64|GR|4200
MSV-Arena|51.409|6.7786|30|64|DE
Mondsee|47.819|13.383|68|64|AT|3000
Kuma–Manych Depression|46|43|97|64|RU
Nizhny Novgorod Stadium|56.3375|43.9633|30|64|RU
Senja|69.333|17.5|69|64|NO|32000
Fichtelberg|50.429|12.954|66|64|DE
Noravank|39.6849|45.2329|7|64|AM
Antipaxos|39.149|20.231|69|64|GR|1800
Alyosha Monument, Plovdiv|42.1436|24.7375|88|64|BG
Splendid China Folk Village|22.535|113.9836|77|64|CN
Tamu Massif|33|158|51|64
Le Morne Brabant|-20.461|57.314|66|64|MU
Puig Major|39.807|2.793|66|64|ES
Hautecombe Abbey|45.7528|5.8397|7|64|FR
Chinchorro mummies|-18.481|-70.321|106|64|CL
Nazaré Canyon|39.51|-9.92|53|64|PT|3000
Venus of Tan-Tan|28.4411|-11.1039|89|64
Girga|26.3383|31.8917|81|64|EG
Dwight D. Eisenhower Presidential Library, Museum and Boyhood Home|38.9122|-97.2108|32|64|US
Palace of Nestor|37.0272|21.695|19|64|GR
New River Gorge National Park and Preserve|37.961|-81.082|65|64|US|14000
Valley of Flowers National Park|30.73|79.618|65|64|IN|680
El Molinón|43.5361|-5.6372|30|64|ES
Fort-la-Latte|48.6683|-2.2844|18|64|FR
Anafi|36.367|25.783|69|64|GR|5000
Miyagi Stadium|38.3354|140.9504|30|64|JP
Monastery of Saint Naum|40.9139|20.7405|7|64|MK
Sayram Lake|44.598|81.165|68|64|CN|17000
Estadio Único Madre de Ciudades|-27.7658|-64.2696|30|64|AR
Amchitka Island|51.542|178.983|69|64|US|14000
AFAS Stadion|52.6125|4.7417|30|64
Fort Monroe|37.0036|-76.3075|16|64|US
Caves of Hercules|35.7603|-5.9392|46|64|MA|320
Phanagoria|45.189|36.825|81|63
Lake Inari|68.96|27.602|68|63|FI|26000
Mjøsa|60.667|11|68|63|NO|15000
Lake Monoun|5.58|10.587|68|63|CM|3200
La Ronde|45.5225|-73.535|23|63|CA
Saint Martin's Island|20.627|92.323|69|63|BD|2300
Lake Moeris|29.472|30.614|68|63|EG|20000
Wildparkstadion|49.02|8.4131|30|63|DE
Tōjinbō|36.2378|136.1253|63|63|JP
Kunta Kinteh Island|13.318|-16.361|69|63|GM|320
Belo Monte Dam|-3.1278|-51.7758|38|63|BR
Kronstadt Naval Cathedral|59.9917|29.7778|1|63|RU
Schloss Rosenau, Coburg|50.2981|11.0225|20|63|DE
Mendizorrotza Stadium|42.8371|-2.688|30|63|ES
Weisshorn|46.102|7.716|66|63|CH
Vix Grave|47.9025|4.5434|45|63|FR
North Cascades National Park|48.483|-120.911|65|63|US|36000
Köhlbrand Bridge|53.5218|9.9385|37|63|DE
Canadian Tire Motorsport Park|44.05|-78.6778|31|63|CA
Stadion Miejski|53.1056|23.1489|30|63|PL
St. Brandon|-16.633|59.633|69|63|MU|910
Pskov-Caves Monastery|57.8099|27.6152|7|63|RU
Marine Drive, Mumbai|18.944|72.823|75|63|IN
Farakka Barrage|24.8044|87.9331|38|63|IN
Patong|7.8966|98.2954|55|63|TH|3200
Aga Khan Palace|18.5524|73.9015|19|63|IN
Royal Mausoleum of Mauretania|36.5747|2.5533|13|63|DZ
Isabela Island|-0.761|-91.023|69|63|EC|55000
Pityusic Islands|38.7|1.45|100|63|ES|20000
Harlech Castle|52.86|-4.1092|18|63|GB
Fountain of Neptune, Bologna|44.4942|11.3427|43|63|IT
Martín García Island|-34.182|-58.25|69|63|AR|1100
National Capitol of Cuba|23.1353|-82.3594|90|63|CU
De Grolsch Veste|52.2367|6.8375|30|63
Sabalan|38.267|47.837|66|63|IR
Rock Island Arsenal|41.5169|-90.5419|81|63|US
Huaynaputina|-16.616|-70.85|51|63|PE
Chengdu Research Base of Giant Panda Breeding|30.7386|104.1419|21|63|CN|1400
Sijilmasa|31.28|-4.28|81|63|MA
Miike coal mine|33.014|130.456|96|63|JP
Namtso|30.721|90.468|68|63|CN|35000
Harishchandragad|19.3882|73.7759|16|63|IN
Montreal Biodome|45.5597|-73.5497|21|63|CA
Hochosterwitz Castle|46.7559|14.4524|18|63|AT
Cape Matapan|36.385|22.483|64|63|GR
Castelvecchio|45.4396|10.9881|18|63|IT
Bartek|50.9876|20.65|59|63|PL
Gate of Dawn|54.6744|25.2894|42|63|LT
Cap Gris-Nez|50.871|1.584|64|63|FR
Bremen Roland|53.0759|8.8073|44|63|DE
Gleno Dam|46.0164|10.075|38|63|IT
Maunakea Observatories|19.8222|-155.4749|34|63|US
Es Vedrà|38.867|1.199|69|63|ES
Hoa Lư Ancient Capital|20.2553|105.9542|81|63|VN
Lac de Vassivière|45.793|1.886|68|63|FR|3200
Painted Desert|35.5|-110.084|70|63|US|110000
Phra Pathommachedi|13.8197|100.0603|5|63|TH
Flathead Lake|47.902|-114.104|68|63|US|18000
Bara Imambara|26.8691|80.9129|13|63|IN
Lake Kournas|35.331|24.276|68|63|GR|320
Villarrica|-39.42|-71.939|51|63|CL
St. Pierre Cathedral|46.2011|6.1486|1|63|CH
Patriot Park|55.57|36.82|77|63|RU
Crystal Bridges Museum of American Art|36.3819|-94.2027|33|63|US
Helvellyn|54.527|-3.016|66|63|GB
Canouan|12.717|-61.333|69|63|VC|7000
Tanegashima Space Center|30.4|130.97|79|63|JP
Aoba Castle|38.2525|140.8562|18|62|JP
King Island|-39.873|143.986|69|62|AU|27000
Shenzhen–Zhongshan Link|22.5667|113.7549|37|62|CN
Al Naslaa|27.2294|38.5716|60|62|SA
Memorial Stadium|40.821|-96.7055|30|62|US
Imperial Valley|33.1|-115.5|97|62|US
St. Nicholas Church, Demre|36.2447|29.9856|8|62|TR
Huayna Picchu|-13.158|-72.547|66|62|PE
Tiwi Islands|-11.6|130.817|100|62|AU|73000
Kunstmuseum Basel|47.554|7.5942|33|62|CH
Almaty Central Stadium|43.2383|76.9244|30|62|KZ
Hanuman temple, Salangpur|22.1564|71.7719|9|62|IN
Ueda Castle|36.4041|138.244|18|62|JP
Bojnice Castle|48.78|18.5777|18|62|SK
Helike|38.222|22.1318|81|62|GR
Huaca Pucllana|-12.1111|-77.0339|81|62|PE
Krzyżtopór|50.7139|21.3106|18|62|PL
Campobello Island|44.89|-66.931|69|62|CA|5000
Hamamatsu Castle|34.7118|137.725|18|62|JP
Mausoleum of Saladin|33.5121|36.3059|13|62|SY
Manila Cathedral|14.5915|120.9736|1|62|PH
Gavia Pass|46.344|10.488|67|62|IT
Temple of Concordia, Agrigento|37.2897|13.5922|9|62|IT
Southern Patagonian Ice Field|-49.494|-73.271|52|62|AR CL|3000
Atlantis, The Palm|25.1304|55.1171|92|62|AE
Cave of Swimmers|23.5947|25.2335|46|62|EG|320
Great Basin National Park|39.006|-114.22|65|62|US|14000
Hitachi Seaside Park|36.4006|140.5914|76|62|JP
Thridrangaviti Lighthouse|63.4888|-20.5132|0|62|IS|130
Sea Islands|32.179|-80.743|100|62|US
Kim Il Sung Stadium|39.0437|125.7577|30|62|KP
Gorges du Tarn|44.216|3.217|53|62|FR|3000
Festungsfront Oder-Warthe-Bogen|52.3667|15.5|15|62|PL
Špilberk Castle|49.1944|16.5989|18|62|CZ
Yanmen Pass|39.194|112.87|67|62|CN
Disney's River Country|28.4113|-81.5647|22|62|US
Jōmon Sugi|30.3608|130.5319|59|62|JP
Brahma Temple, Pushkar|26.4873|74.5489|9|62|IN
Autopolis|33.0369|130.973|31|62|JP
Congaree National Park|33.783|-80.783|65|62|US|8200
Lake Shikotsu|42.75|141.333|68|62|JP|7100
Fort Pontchartrain du Détroit|42.3289|-83.0458|16|62|US
Col Agnel|44.684|6.979|67|62|FR IT
Pantelleria Island|36.783|12|51|62|IT
Seokguram|35.795|129.3492|9|62|KR
Grande Dixence Dam|46.0806|7.4039|38|62|CH
Stade Maurice Dufrasne|50.6099|5.5433|30|62|BE
Korea–Russia Friendship Bridge|42.4153|130.6411|37|62|KP RU
Wat Chedi Luang|18.7869|98.9864|7|62|TH
Lake Norman|35.483|-80.933|68|62|US|3200
Darial Gorge|42.745|44.623|53|62|RU|3000
Lake Poopó|-18.782|-67.025|68|62|BO|29000
Voortrekker Monument|-25.7764|28.1758|88|62|ZA
Mike O'Callaghan–Pat Tillman Memorial Bridge|36.0125|-114.7414|37|62|US
St. Mary's Church, Stralsund|54.3102|13.0878|8|62|DE
Vadakkunnathan Temple|10.5245|76.2145|9|62|IN
Kintai Bridge|34.1676|132.1784|37|62|JP
Jökulsárlón|64.07|-16.212|68|62|IS|3400
Norbulingka|29.6523|91.0953|19|62|CN
Jolo|5.983|121.133|69|62|PH|24000
Spindletop|30.0197|-94.0772|88|61|US
Ossola|46.083|8.333|97|61|IT
Voidokilia beach|36.9639|21.6628|55|61|GR|700
Krishna Raja Sagara|12.453|76.506|68|61|IN|3200
Goodwood House|50.8709|-0.7414|33|61|GB
Valley of the Tomb|-15.9592|-5.6982|88|61|GB
Skagen Painters|57.725|10.5983|35|61|DK
Palanok Castle|48.4315|22.6878|18|61|UA
Fortress of Louisbourg|45.8925|-59.985|15|61|CA
Vaishali|25.9866|85.1256|81|61|IN
Rakhigarhi|29.17|76.07|81|61|IN
Vyborg Castle|60.7158|28.7289|18|61|RU
Ōyamazumi Shrine|34.2479|133.0057|6|61|JP
Kongur Tagh|38.594|75.313|66|61|CN
Hartmannswillerkopf|47.861|7.161|66|61|FR
Tilos|36.433|27.367|69|61|GR|6300
Palm Jebel Ali|25.007|54.988|69|61|AE|2300
Estadio Garcilaso|-13.525|-71.966|30|61|PE
Asahiyama Zoo|43.7681|142.4798|21|61|JP
Cave of the Seven Sleepers|31.8987|35.9738|46|61|JO|320
Diveyevo Convent|55.0405|43.2466|7|61|RU
Dudhsagar Falls|15.3128|74.3142|48|61|IN|340
Ténéré|22.717|16.5|70|61|NE|400000
Australian War Memorial|-35.2805|149.1491|88|61|AU
Szczeliniec Wielki|50.484|16.341|66|61|PL
Madagascar|-19.333|47.067|69|61|MG|400000
Sungir|56.1758|40.5092|81|61|RU
Baidicheng|31.0435|109.5705|9|61|CN
Abbey library of Saint Gall|47.4228|9.3764|32|61|CH
Gundeshapur|32.2833|48.5167|81|61|IR
Beerenberg|71.08|-8.156|51|61|NO
Forth Road Bridge|56.0017|-3.4041|37|61|GB
Seven Sisters Waterfall|62.107|7.0942|48|61|NO|340
Fiorano Circuit|44.5342|10.8573|31|61|IT
Tugela Falls|-28.7522|28.8941|48|61|ZA|340
Saint Pierre Island|46.783|-56.2|69|61|FR|4000
Old Quebec|46.809|-71.211|106|61|CA
Kōraku-en|34.6677|133.9351|76|61|JP|300
Tomb of the Diver|40.4|15|87|61|IT
Holy Trinity Cathedral, Addis Ababa|9.0308|38.7666|1|61|ET
Kalsubai|19.583|73.7|66|61|IN
Dzungarian Gate|45.35|82.417|67|61|CN
Gardens of Babur|34.503|69.16|77|61|AF
Sandarmokh|62.888|34.6796|45|61|RU SU
Mach Loop|52.683|-3.783|97|61|GB
Baptistery of Neon|44.4156|12.1974|8|61|IT
Garden of the Gods|38.878|-104.871|98|61|US
Europa Bridge|47.2022|11.4019|37|61|AT
Bass Rock|56.08|-2.64|66|61|GB
San Clemente Island|32.9|-118.501|69|61|US|9700
Mileševa Monastery|43.39|19.6614|7|61|RS
Gates of the Arctic National Park and Preserve|67.783|-153.3|65|61|US|150000
Staffa|56.436|-6.34|69|61|GB|460
Bitchū Matsuyama Castle|34.8091|133.6223|18|61|JP
Marugame Castle|34.2862|133.8002|18|61|JP
Veit Stoss altarpiece in Kraków|50.0617|19.9394|89|61|PL
Bái Đính Pagoda|20.2769|105.8628|9|61|VN
Mingorrubio Cemetery|40.5366|-3.7865|45|61|ES
Basilica of the Fourteen Holy Helpers|50.1157|11.0541|8|61|DE
Lake Pend Oreille|48.167|-116.333|68|61|US|16000
Playa Blanca|28.8638|-13.8285|55|61|ES|700
Iolcus|39.363|22.934|81|61|GR
Makatea|-15.838|-148.267|69|61|FR|3900
Aegae|40.478|22.3228|81|61|GR
Mount Diablo|37.882|-121.914|66|61|US
Alexandria Eschate|40.2861|69.6172|81|61|TJ
Seoraksan|38.119|128.466|66|61|KR
Muziris|10.15|76.2|81|61|IN
Changbai Mountains|41.733|128.067|104|61|CN KP
Royal Cemetery at Ur|30.962|46.1047|45|61|IQ
Little Bighorn Battlefield National Monument|45.5703|-107.427|88|61|US
Kinnaur Kailash|31.453|78.401|66|60|IN
Blockhaus d'Éperlecques|50.8286|2.1836|33|60|FR
Pfalzgrafenstein Castle|50.0831|7.7658|18|60|DE
Bubastis|30.5728|31.51|81|60|EG
West Frisian Islands|53.374|5.486|100|60||16000
Rendsburg High Bridge|54.2935|9.6826|37|60|DE
Chillingham Castle|55.5258|-1.9041|18|60|GB
Dome F|-77.5|37.5|52|60||3000
Actium|38.953|20.768|64|60|GR
Santuario della Verna|43.7073|11.9308|7|60|IT
Mummelsee|48.598|8.201|68|60|DE|320
Magnetic Island|-19.133|146.833|69|60|AU|5800
Wat Mahathat|14.3569|100.5675|7|60|TH
Channeled Scablands|47.562|-119.54|70|60|US|40000
Hańcza|54.264|22.812|68|60|PL|1400
Akdamar Island|38.342|43.036|69|60|TR|670
Basilica Palladiana|45.5469|11.5464|19|60|IT
Geojedo|34.858|128.618|69|60|KR|16000
Itchan Kala|41.378|60.359|106|60|UZ
Humphreys Peak|35.346|-111.678|66|60|US
Liqian|38.1952|101.8698|81|60|CN
Kanaka Durga Temple|16.5154|80.6059|9|60|IN
Legion Field|33.5114|-86.8428|30|60|US
Lake Solina|49.374|22.452|68|60|PL|3800
Lake Caldonazzo|46.019|11.242|68|60|IT|1900
Kajmakčalan|40.93|21.786|66|60|GR MK
Étang de Berre|43.446|5.114|68|60|FR|10000
Dunvegan Castle|57.4485|-6.59|18|60|GB
Blue Church|48.1434|17.1168|8|60|SK
Euphrasian Basilica|45.2286|13.5936|1|60|HR
Wrocław Cathedral|51.1142|17.0466|1|60|PL
Statue of Belief|24.9203|73.8172|44|60|IN
Hayling Island|50.783|-0.967|69|60|GB|4400
Chicagoland Speedway|41.4748|-88.0571|31|60|US
Numata Castle|36.6487|139.039|18|60|JP
Anamudi|10.167|77.067|66|60|IN
Stari Grad, Croatia|43.1909|16.5942|81|60|HR
Little St Bernard Pass|45.68|6.884|67|60|FR IT
Basilique Notre-Dame-de-la-Salette|44.8589|5.9786|8|60|FR
Sankoré Madrasah|16.7758|-3.0056|2|60|ML
Frauenchiemsee|47.873|12.426|69|60|DE|320
Hahajima|26.65|142.167|69|60|JP|3600
Rùm|57|-6.35|69|60|GB|8200
Sirri Island|25.913|54.525|69|60|IR|3300
Abbey of San Galgano|43.1494|11.1551|7|60|IT
Asahi-dake|43.664|142.855|51|60|JP
Wieringen|52.9|4.97|69|60||12000
Great Glen|57.3|-4.45|97|60|GB
Patomskiy crater|59.285|116.589|51|60|RU
Tomb of Eve|21.4919|39.19|81|60|SA
Girona Cathedral|41.9875|2.8264|1|60|ES
Museum Boijmans Van Beuningen|51.9142|4.4733|33|60
Alexander Nevsky Cathedral, Tallinn|59.4358|24.7394|1|60|EE
Brecqhou|49.433|-2.383|69|60|GB|470
M'zab|32.4872|3.6814|81|60|DZ
Vincent Thomas Bridge|33.7494|-118.2717|37|60|US
Chennakeshava Temple, Somanathapura|12.2757|76.8816|9|60|IN
Führermuseum|48.2901|14.292|33|60
Gauḍa|24.8829|88.128|81|60|BD IN
Two Towers, Bologna|44.4943|11.3468|41|60|IT
Upolu|-13.917|-171.75|69|59|WS|27000
Phanom Rung Historical Park|14.5319|102.9403|77|59|TH
Kennedy Space Center Visitor Complex|28.5233|-80.6819|33|59|US
Erdene Zuu Monastery|47.2017|102.8433|7|59|MN
Maschsee|52.353|9.745|68|59|DE|670
Kuybyshev Reservoir|53.45|49.167|68|59|RU|64000
Ashio Copper Mine|36.6333|139.4397|88|59|JP
Baengnyeongdo|37.967|124.65|69|59|KR|5400
Mandhata|22.25|76.15|69|59|IN
Umm El Qa'ab|26.1749|31.9079|45|59|EG
Hiva Oa|-9.75|-139|69|59|FR|14000
Sans-Souci Palace|19.6047|-72.2186|19|59|HT
Dugi Otok|44.019|15.029|69|59|HR|9600
Takamatsu Castle|34.3504|134.052|18|59|JP
Levanzo|38|12.333|69|59|IT|1900
El Qoseir|26.1091|34.276|81|59|EG
Diaoyucheng|30.0056|106.3104|15|59|CN
Städel|50.1032|8.6739|33|59|DE
Sarez Lake|38.25|72.617|68|59|TJ|7100
Sino-Korean Friendship Bridge|40.1145|124.393|37|59|CN KP
Tsutsujigasaki Castle|35.6869|138.5775|18|59|JP
HITEC City|17.4415|78.3826|77|59|IN
Sri Lakshmi Narasimha Swamy Temple, Yadagirigutta|17.5848|78.9442|9|59|IN
Magnesia on the Maeander|37.8527|27.5271|81|59|TR
Curtea de Argeș Cathedral|45.1569|24.6754|1|59|RO
Mandu, Madhya Pradesh|22.3353|75.4158|81|59|IN
Blagaj, Mostar|43.2574|17.8947|88|59|BA
Mount Bazardüzü|41.234|47.837|66|59|AZ RU
Cheyenne Mountain|38.737|-104.881|66|59|US
Three-Country Cairn|69.06|20.5486|88|59|FI NO SE
Rogun Dam|38.6825|69.7725|38|59|TJ
Mount Song|34.485|112.96|66|59|CN
Ōnaruto Bridge|34.2383|134.6503|37|59|JP
Larsa|31.2833|45.8498|81|59|IQ
Valdés Peninsula|-42.5|-63.933|106|59|AR
Qingdao Jiaozhou Bay Bridge|36.1705|120.2999|37|59|CN
Sebastia, Nablus|32.267|35.183|106|59
Millstätter See|46.795|13.58|68|59|AT|2900
Riga Cathedral|56.9492|24.1044|1|59|LV
Eads Bridge|38.6281|-90.1714|37|59|US
Basilica of Our Lady of Luján|-34.5644|-59.1214|8|59|AR
Český Krumlov Castle|48.8125|14.3153|18|59|CZ
Basilica of Sainte-Anne-de-Beaupré|47.0239|-70.929|8|59|CA
King's College Chapel, Cambridge|52.2047|0.1164|8|59|GB
Chaotian Temple|23.5682|120.3047|9|59|TW
Hochkönig|47.421|13.063|66|59|AT
Fort Saint Elmo|35.9019|14.5186|16|59|MT
St. Olaf's Church, Tallinn|59.4414|24.7478|8|59|EE
Classical Gardens of Suzhou|31.3267|120.6256|76|59|CN|410
Channel Islands National Park|33.66|-119.64|65|59|US|25000
Mount Meru|-3.247|36.76|66|59|TZ
Gros Morne National Park|49.689|-57.738|65|59|CA|34000
La Venta|18.1053|-94.0317|81|59|MX
Berenice Troglodytica|23.9431|35.4894|81|59|EG
Blair Castle|56.7734|-3.8575|18|59|GB
Hooge|54.569|8.544|69|59|DE|1900
Mevlâna Museum|37.8706|32.5047|33|59|TR
Castillo San Felipe de Barajas|10.4222|-75.5381|18|59|CO
Roman bridge of Córdoba|37.8766|-4.7779|37|59|ES
Genoa: Le Strade Nuove and the system of the Palazzi dei Rolli|44.412|8.931|98|59|IT
Lakewood Church Central Campus|29.7303|-95.435|8|59|US
Great Escarpment, Southern Africa|-32.2|22.64|60|59|AO LS NA SZ ZA ZW
Choquequirao|-13.3947|-72.8722|81|59|PE
Mount Ishizuchi|33.767|133.117|66|59|JP
Hells Canyon|45.371|-116.638|53|59|US|3000
Cemetery of Confucius|35.6186|116.9864|45|59|CN
Kvitøya|80.151|32.594|69|58|NO|21000
Castle Tioram|56.7846|-5.8291|18|58|GB
Jetavanaramaya|8.3517|80.4036|5|58|LK
Airavatesvara Temple|10.9484|79.3567|9|58|IN
Kuwait Towers|29.39|48.0031|95|58|KW
Napata|18.5333|31.8167|81|58|SD
Upper Germanic-Rhaetian Limes|49.7964|9.1575|81|58|DE
Salvation Mountain|33.2541|-115.4726|88|58|US
Veerabhadra Temple, Lepakshi|13.8018|77.6096|9|58|IN
Tell Abu Hureyra|35.8667|38.4|81|58|SY
La Digue|-4.367|55.833|69|58|SC|2500
Naranjo de Bulnes|43.2|-4.817|66|58|ES
Château de Valençay|47.1575|1.5633|20|58|FR
Catania Cathedral|37.5025|15.0882|1|58|IT
Savur-Mohyla|47.9219|38.7403|88|58
Kumano Hongū Taisha|33.8404|135.7736|6|58|JP
Dōgo Onsen|33.8519|132.7864|50|58|JP|320
Masani Amman|10.5756|76.9348|9|58|IN
Soltaniyeh|36.435|48.797|106|58|IR
Torne Valley|67.058|23.676|97|58|FI SE
Goodwood Circuit|50.8594|-0.7592|31|58|GB
General Grant Tree|36.748|-118.9711|59|58|US
Shirakami-Sanchi|40.45|140.199|106|58|JP
Discovery Island|28.414|-81.567|69|58|US|320
Heddal Stave Church|59.5796|9.1762|8|58|NO
Salvation Islands|5.286|-52.586|100|58|FR|630
Railay Beach|8.0106|98.8394|55|58|TH|700
Malinche|19.231|-98.032|51|58|MX
Pha That Luang|17.9762|102.6342|5|58|LA
Capraia|43.042|9.808|69|58|IT|3500
Computer History Museum|37.4144|-122.077|33|58|US
Château de Villandry|47.3405|0.5145|20|58|FR
Château du Champ de Bataille|49.1683|0.8592|18|58|FR
Knidos|36.6902|27.3716|81|58|TR
Palazzina di caccia of Stupinigi|44.995|7.6039|19|58|IT
Caves of Nerja|36.762|-3.8449|46|58|ES|320
Ernest Hemingway House|24.5511|-81.8008|33|58|US
Dom|46.094|7.859|66|58|CH
Mieza|40.6453|22.1235|81|58|GR
Mount Iwaki|40.653|140.307|51|58|JP
Tierpark Hagenbeck|53.5964|9.9378|21|58|DE
Goharshad Mosque|36.2875|59.6147|2|58|IR
Ometepe|11.498|-85.626|69|58|NI|13000
Palazzo della Ragione, Padua|45.4072|11.8753|19|58|IT
Maulbronn Monastery|49.0011|8.8129|7|58|DE
Wollaton Hall|52.9479|-1.2097|33|58|GB
Royal Crypt of the Royal Monastery of San Lorenzo de El Escorial|40.5889|-4.1468|13|58|ES
Walls of Dubrovnik|42.64|18.108|84|58|HR
St. John's Cathedral|51.6881|5.3083|1|58
Sarek National Park|67.288|17.669|65|58|SE|36000
Lucca Cathedral|43.8407|10.5059|1|58|IT
Hagia Sophia, Trabzon|41.0033|39.6961|2|58|TR
Caracol|16.7639|-89.1176|81|58|BZ
Grimeton Radio Station|57.114|12.4044|33|58|SE
Cape Chelyuskin|77.717|104.3|64|58|RU
Limes Germanicus|49.5|9.5|81|58|DE
Palmarola|40.938|12.857|69|58|IT|930
Dessau-Wörlitz Garden Realm|51.8636|12.2814|77|58|DD DE|9600
Imperial Palace of Goslar|51.9028|10.4258|18|58|DE
Agios Efstratios|39.517|25|69|58|GR|5300
Grand Bahama|26.65|-78.317|69|58|BS|26000
Sindalah|28.047|34.713|69|58|SA|730
Mount Ngauruhoe|-39.157|175.632|66|58|NZ
Camino Real de Tierra Adentro|22.608|-102.379|106|58|MX US
Melbourne Park|-37.8227|144.9801|77|58|AU
Fukuoka Castle|33.5844|130.3831|18|58|JP
Cueva de los Tayos|-3.0515|-78.2054|46|58|EC|320
Besakih Temple|-8.3741|115.4522|9|58|ID
Araku Valley|18.333|82.867|97|58|IN
La Cambe German war cemetery|49.3419|-1.0264|45|58|FR
Cayman Brac|19.714|-79.808|69|58|GB KY|4900
Centre Block|45.425|-75.6997|90|58|CA
Hot Springs National Park|34.514|-93.054|65|58|US|3800
Agaléga|-10.415|56.635|69|58|MU|3900
Jostedal Glacier|61.711|6.924|52|58|NO|3000
Mount Yari|36.342|137.648|66|58|JP
Balasagun|42.7476|75.2484|81|58|KG
Chappaquiddick Island|41.375|-70.474|69|58|US|3200
Breithorn|45.941|7.747|66|58|CH IT
Seven Islands of Bombay|19.09|72.883|100|58|IN
Nilgiri Mountain Railway|11.3443|76.7919|33|58|IN
Powderham Castle|50.643|-3.46|18|57|GB
Owens Valley|36.803|-118.2|97|57|US
Daufuskie Island|32.113|-80.866|69|57|US
D-Day beaches|49.3708|-0.8796|81|57|FR
Bruny Island|-43.3|147.3|69|57|AU|15000
Jirisan|35.337|127.731|66|57|KR
Lake Teletskoye|51.529|87.715|68|57|RU|12000
Reynisfjara|63.4049|-19.064|55|57|IS|700
Lena Bridge|61.8011|129.6889|37|57|RU
Burgh Island|50.28|-3.9|69|57|GB|320
Hamilton Island|-20.35|148.95|69|57|AU|1800
Rangiroa|-15.117|-147.633|69|57|FR|30000
Hortobágy National Park|47.595|21.157|65|57|HU|23000
Lindisfarne Castle|55.6691|-1.7848|18|57|GB
Glasgow School of Art|55.8661|-4.2637|33|57|GB
Owens Lake|36.433|-117.951|68|57|US|3200
North American Aerospace Museum|45.2036|-123.143|33|57|US
Skanderbeg Square|41.3279|19.8185|71|57|AL
Kornati|43.783|15.333|100|57|HR|14000
T-Mobile Center|39.0975|-94.5803|29|57|US
Cathedral of St. Elizabeth|48.7205|21.2576|1|57|SK
Cro-Magnon rock shelter|44.9403|1.0097|46|57|FR|320
Braunfels Castle|50.5138|8.3876|18|57|DE
Møns Klint|54.9642|12.5522|63|57|DK
Palazzo Pubblico|43.318|11.3319|19|57|IT
Orléans Cathedral|47.9019|1.9104|1|57|FR
Arkadi Monastery|35.31|24.6294|7|57|GR
Pishchalauski Castle|53.8989|27.5481|18|57|BY
Mount Sinabung|3.17|98.392|51|57|ID
Fanø|55.414|8.41|69|57|DK
Norfolk Southern–Gregson Street Overpass|35.9991|-78.9101|37|57|US
Žiča|43.6963|20.6457|7|57|RS
Mykines, Faroe Islands|62.106|-7.597|69|57|FO|2600
MOA Museum of Art|35.1093|139.0752|33|57|JP
Murugan Temple, Pazhamudircholai|10.0941|78.2235|9|57|IN
Heimaey|63.427|-20.269|69|57|IS|2900
Aira Caldera|31.65|130.7|51|57|JP
Ali and Nino|41.6556|41.6431|44|57|GE
Mount Takamagahara|35.992|138.689|66|57|JP
Okinoerabujima|27.369|128.567|69|57|JP|7700
Onbashira|36.0753|138.0914|6|57|JP
Apamea, Syria|35.4167|36.4|81|57|SY
Isola Bella|37.85|15.3|69|57|IT
Maddalena archipelago|41.22|9.389|100|57|IT|5600
Abdera, Thrace|40.9337|24.9733|81|57|GR
Lake Seliger|57.189|33.083|68|57|RU|12000
Virgin of Candelaria|28.3514|-16.3697|44|57|ES
Vogelsberg|50.533|9.233|51|57|DE
Martinsville Speedway|36.6341|-79.8517|31|57|US
Psychro Cave|35.1629|25.4451|46|57|GR|320
Volcán de Colima|19.511|-103.618|66|57|MX
Belitung|-2.856|107.916|69|57|ID|54000
Manas National Park|26.717|90.933|65|57|IN|41000
Mount Wilhelm|-5.78|145.03|66|57|PG
Turku Castle|60.4353|22.2276|18|57|FI
Bell Rock Lighthouse|56.4329|-2.3881|0|57|GB|130
Royal Tombs of the Joseon Dynasty|37.1972|128.4528|13|57|KR
Takamatsu Castle|34.693|133.822|18|57|JP
Madhyamaheshwar|30.6369|79.2161|9|57|IN
Cathedral-Basilica of Our Crowned Mother of Palmar|37.0561|-5.8089|8|57|ES
Emirates Palace Mandarin Oriental, Abu Dhabi|24.4617|54.3173|92|57|AE
Ru ware|33.9272|112.8564|81|57|CN
Ahsan Manzil|23.7086|90.4061|19|57|BD
Mercantour National Park|44.167|7.083|65|57|FR|21000
Xanthos|36.3571|29.3193|81|57|TR
Praslin|-4.321|55.732|69|57|SC|4900
Namcha Barwa|29.631|95.055|66|57|CN
Schöningen spears|52.1335|10.9893|81|57|DE
Colorado Desert|32.83|-115.27|70|57|MX US|4200
Aqua Virgo|41.9102|12.6269|36|57|IT
Pagan|18.111|145.772|69|57|US|5500
Itmad Ud Daulah|27.1925|78.0314|13|57|IN
Khunjerab Pass|36.85|75.428|67|57
Mount Pulag|16.584|120.884|66|57|PH
Nantes Cathedral|47.2184|-1.5502|1|57|FR
Dahlak Archipelago|15.833|40.2|100|56|ER|24000
Western Qing tombs|39.3684|115.3452|87|56|CN
Gliwice Radio Tower|50.3134|18.6888|41|56|PL|140
Mount of Beatitudes|32.881|35.556|66|56
Harpoot|38.7039|39.25|81|56|TR
Matka Canyon|41.94|21.3|53|56||6500
Ebenezer Baptist Church|33.7553|-84.3742|8|56|US
Osorno|-41.105|-72.496|51|56|CL
San Pietro Island|39.146|8.273|69|56|IT|5900
Little White House|32.8814|-84.6876|33|56|US
Château d'Hérouville|49.1017|2.1331|20|56|FR
Darmstadt Artists' Colony|49.8754|8.6665|35|56|DE
Astoria–Megler Bridge|46.1933|-123.8508|37|56|US
Wildspitze|46.885|10.867|66|56|AT
Rukatunturi|66.166|29.152|66|56|FI
Rezang La|33.519|78.731|67|56
Château d'Azay-le-Rideau|47.259|0.4658|20|56|FR
Leptokarya|40.0603|22.5612|55|56|GR|700
Bohemian Switzerland|50.833|14.25|98|56|CZ
Walibi Holland|52.44|5.7625|23|56||510
Emi Koussi|19.789|18.551|51|56|TD
Roman walls of Lugo|43.0142|-7.5599|84|56|ES
North Jutlandic Island|57.1|9.5|69|56|DK|55000
Great Barrier Island|-36.18|175.42|69|56|NZ|14000
Museum of the Second World War|54.3558|18.6606|33|56|PL
Leipsoi|37.3|26.75|69|56|GR|3200
Haghpat Monastery|41.0937|44.7121|7|56|AM
Santa María del Naranco|43.379|-5.866|8|56|ES
Teide National Park|28.265|-16.618|65|56|ES|11000
Mount Helicon|38.352|22.825|66|56|GR
Desert Memorial Park|33.8198|-116.4423|45|56|US
Camber Sands|50.9332|0.7961|55|56|GB|700
Gate of the Sun|-16.5544|-68.6741|88|56|BO
Slovincian National Park|54.703|17.307|65|56|PL|14000
Abbey of Thelema|38.0316|14.0271|7|56|IT
Cape Fear|33.841|-77.96|64|56|US
San Isidoro, León|42.6007|-5.5709|8|56|ES
Franz Josef Glacier|-43.475|170.2|52|56|NZ|3000
Yala National Park|6.55|81.5|65|56|LK|980
Vršič Pass|46.436|13.745|67|56|SI
Royal Monastery of San Juan de la Peña|42.5078|-0.6726|7|56|ES
Mohéli|-12.317|43.733|69|56|KM|14000
Padma Bridge|23.4443|90.261|37|56|BD
Craters of the Moon National Monument and Preserve|43.462|-113.563|98|56|US
Lac Pavin|45.496|2.888|68|56|FR|530
Rockingham Speedway|34.9742|-79.6104|31|56|US
Thurii|39.695|16.4711|81|56|IT
Mauterndorf Castle|47.1375|13.6783|18|56|AT
Dorney Park & Wildwater Kingdom|40.5778|-75.5331|23|56|US
Villa San Martino|45.6264|9.3172|91|56|IT
Road Atlanta|34.1467|-83.8178|31|56|US
St. Elizabeth's Church, Marburg|50.815|8.7697|8|56|DE
Desertas Islands|32.546|-16.525|69|56|PT|3000
Al Alam Palace|23.616|58.5947|19|56|OM
Haesindang Park|37.269|129.326|98|56|KR
Rock Garden of Chandigarh|30.752|76.807|33|56|IN
Villa Cavrois|50.6667|3.1641|91|56|FR
Dike Kokaral|46.0967|60.7931|38|56|KZ
Montezuma Castle National Monument|34.6131|-111.84|88|56|US
Bromo Tengger Semeru National Park|-8.025|112.961|65|56|ID|18000
Khewra Salt Mine|32.6531|73.01|96|56
East Falkland|-51.806|-58.787|69|56|GB|65000
Pratas Island|20.704|116.728|69|56|TW|1100
Messene|37.05|22|81|56|GR
Roman Theatre|38.9154|-6.3387|28|56|ES
Sofiyivka Park|48.7631|30.2225|24|56|UA|1100
Banteay Srei|13.5989|103.9629|9|56|KH
Mutianyu|40.438|116.5619|77|56|CN
Weissensee|46.706|13.34|68|56|AT|2000
Seminole Hard Rock Hotel & Casino Hollywood|26.0507|-80.2106|92|56|US
Nashville Superspeedway|36.0444|-86.4126|31|56|US
Lake Chūzenji|36.741|139.462|68|56|JP|2800
As-Salt|32.0392|35.7272|81|56
Ryukyu Islands|26.5|127.9|100|56|JP|55000
Nightingale Island|-37.417|-12.467|69|56|GB|1300
Second Thomas Shoal|9.65|115.85|69|56
Turku Cathedral|60.4525|22.2785|1|56|FI
Black Obelisk of Shalmaneser III|36.0981|43.3289|89|56
Ark of Bukhara|39.7778|64.4103|15|56|UZ
Mount Chōkai|39.099|140.049|51|56|JP
Seljalandsfoss|63.6158|-19.9928|48|56|IS|340
Seongsan Ilchulbong|33.458|126.942|66|56|KR
Weltenburg Abbey|48.8992|11.8204|7|56|DE
Lake Ritsa|43.481|40.541|68|56||980
Erta Ale|13.603|40.663|51|55|ET
Fukuyama Castle|34.491|133.3611|18|55|JP
Kamaʻehuakanaloa Seamount|18.92|-155.27|51|55|US
Shalamar Gardens, Lahore|31.5858|74.3819|76|55|PK|320
Lions Gate Bridge|49.3153|-123.1383|37|55|CA
Blyde River Canyon|-24.564|30.808|53|55|ZA|3000
Ujung Kulon National Park|-6.75|105.333|65|55|ID|28000
Government Palace, Peru|-12.0451|-77.0299|19|55|PE
Nevado Sajama|-18.108|-68.883|51|55|BO
Dumbarton Castle|55.936|-4.5628|18|55|GB
Cát Bà Island|20.8|107|69|55|VN|10000
Monte Seceda|46.601|11.726|66|55|IT
Lychakiv Cemetery|49.8325|24.0561|45|55|UA
Piz Palü|46.379|9.96|66|55|CH IT
El Ghriba Synagogue|33.8139|10.8594|3|55|TN
Stjepan Filipović|44.7004|19.3837|88|55
Illimani|-16.633|-67.791|66|55|BO
Villa Certosa|41.0223|9.5592|91|55|IT
Lake Mashū|43.583|144.517|68|55|JP|3500
Taman Negara|4.7|102.467|98|55|MY|53000
Belle Isle Park|42.3383|-82.9781|24|55|US|1600
Bank of America Plaza|33.7708|-84.3861|40|55|US|410
Château de Compiègne|49.4192|2.8311|20|55|FR
Charyn Canyon|43.362|79.091|53|55|KZ|3000
Eszterháza|47.6194|16.8717|20|55|HU
Qinngua Valley|60.302|-44.475|97|55|GL
Gasherbrum IV|35.759|76.616|66|55
Garuda Wisnu Kencana Cultural Park|-8.8098|115.1681|77|55|ID
Khumbu Glacier|27.932|86.805|52|55|NP|3000
Kasta Tomb|40.8394|23.8628|45|55|GR
Castello Estense|44.8376|11.6194|18|55|IT
Barnenez|48.6675|-3.8586|81|55|FR
Young Mao Zedong statue|28.171|112.9547|44|55|CN
Bremen Cathedral|53.0755|8.8091|1|55|DE
Volcán Tajumulco|15.033|-91.9|51|55|GT
Eternal Flame Falls|42.7018|-78.7517|48|55|US|340
Texas Motor Speedway|33.0363|-97.2816|31|55|US
Monastery of Saint Anthony|28.9239|32.35|7|55|EG
Falaknuma Palace|17.331|78.4675|19|55|IN
Exeter Cathedral|50.7225|-3.5297|1|55|GB
Al Noor Mosque, Christchurch|-43.5329|172.6118|2|55|NZ
Hillsborough Castle|54.4612|-6.0861|18|55|GB
Shuruppak|31.7774|45.5098|81|55|IQ
Necropolis of Pantalica|37.1333|14.9833|45|55|IT
Ryurikovo Gorodishche|58.4942|31.2979|81|55|RU
Great Sandy Desert|-20.916|124.685|70|55|AU|400000
Shrine of Abu Lu'lu'a|33.9697|51.4166|13|55|IR
Domus de Janas|40.085|8.951|87|55|IT
Laguna Garzón Bridge|-34.8024|-54.5721|37|55|UY
Latin Bridge|43.8577|18.429|37|55|BA
Uzungöl|40.619|40.295|68|55|TR|3200
Palagruža|42.392|16.259|100|55|HR|510
La Boisserie|48.2188|4.8832|33|55|FR
Glacier Bay National Park and Preserve|58.7|-137|65|55|US|92000
Shakespeare's Birthplace|52.1939|-1.708|33|55|GB
Blickling Hall|52.8117|1.2317|33|55|GB
Legoland Deutschland Resort|48.4244|10.2997|22|55|DE
Kizil Caves|41.7844|82.5047|46|55|CN|7900
Mount Circeo|41.231|13.056|66|55|IT
Gaustatoppen|59.854|8.649|66|55|NO
Marienberg Fortress|49.7898|9.9211|15|55|DE
Wikipedia Monument|52.3493|14.5604|88|55|PL
Kyaiktiyo Pagoda|17.4836|97.0984|4|55|MM
Veste Coburg|50.2639|10.9814|15|55|DE
Ram Janmabhoomi|26.7956|82.1943|81|55|IN
El Drago Milenario|28.3666|-16.7222|59|55|ES
Pearl Islands|8.333|-79.117|100|55|PA|15000
Parma Cathedral|44.8033|10.3309|1|55|IT
Homestead–Miami Speedway|25.4519|-80.4093|31|54|US
Siam Amazing Park|13.8052|100.6972|23|54|TH
Wood Buffalo National Park|59.383|-112.983|65|54|CA|170000
Dragon Bridge|16.0611|108.2267|37|54|VN
Flannan Isles|58.283|-7.583|100|54|GB|610
Pingualuit crater|61.2775|-73.6636|58|54|CA
Dümmer|52.5|8.35|68|54|DE|2900
Sima de los Huesos hominins|42.35|-3.5|46|54|ES|320
Ranakpur Jain temple|25.135|73.447|9|54|IN
Lake Sorapiss|46.52|12.224|68|54|IT|3200
Kosvinsky Kamen|59.517|59.05|66|54|RU
Erromango|-18.8|169.067|69|54|VU|24000
Château Latour|45.1767|-0.745|20|54|FR
Mount Bandai|37.601|140.072|51|54|JP
Ikeshima|32.883|129.6|69|54|JP
Minack Theatre|50.041|-5.6513|28|54|GB
Lago di Tenno|45.938|10.816|68|54|IT|350
Kollur Mine|16.7029|80.0315|96|54|IN
The Doughnut|51.8996|-2.1244|93|54|GB
Bwindi Impenetrable National Park|-1.05|29.717|65|54|UG|15000
Markermeer|52.567|5.217|68|54||21000
Queen Elizabeth Islands|80|-93|100|54|CA|400000
Nabta Playa|22.5079|30.7257|81|54|EG
Hanging Rock, Victoria|-37.33|144.595|98|54|AU
Volcán de Agua|14.465|-90.743|51|54|GT
Mont Gerbier de Jonc|44.845|4.22|66|54|FR
Själö|60.24|21.962|69|54|FI|1000
Dome A|-80.367|77.35|52|54||3000
Abraham Lake|52.224|-116.427|68|54|CA|5900
Huguenot Church|32.7805|-79.9292|8|54|US
Konopiště Castle|49.7794|14.6567|18|54|CZ
National Congress Palace|-15.7997|-47.8642|19|54|BR
Mount Siguniang|31.106|102.902|66|54|CN
Nasir-ol-Molk Mosque|29.6086|52.5485|2|54|IR
Stone Bridge|49.0218|12.0973|37|54|DE
Villa of Livia|42.0021|12.4936|81|54|IT
Vithoba Temple|17.67|75.33|9|54|IN
Mozart's birthplace|47.8|13.0433|33|54|AT
Khara-Khoto|41.765|101.145|81|54|CN
Cap Blanc-Nez|50.925|1.709|64|54|FR
Kek Lok Si|5.3983|100.2731|9|54|MY
Fort Snelling|44.8928|-93.1806|16|54|US
Sayyida Zaynab Mosque, Syria|33.4444|36.3408|2|54|SY
Château de Coucy|49.5217|3.3186|18|54|FR
Ulithi|9.97|139.67|69|54|FM|1700
Dreamworld|-27.864|153.316|23|54|AU
McDonald's No. 1 Store Museum|42.0461|-87.8861|33|54|US
Li River|24.6331|110.6333|104|54|CN
Woody Island|16.834|112.338|69|54||1300
Mount Scenery|17.635|-63.239|51|54
Bugatti Circuit|47.9537|0.2108|31|54|FR
Edmund Pettus Bridge|32.4056|-87.0186|37|54|US
Bawean|-5.792|112.654|69|54|ID|11000
Ranthambore Fort|26.0204|76.455|16|54|IN
Rozafa Castle|42.0463|19.493|18|54|AL
Ushuaïa Ibiza|38.8851|1.4052|92|54|ES
Skibo Castle|57.873|-4.1323|18|54|GB
Hill House, Helensburgh|56.017|-4.728|33|54|GB
Kanha Tiger Reserve|22.227|80.645|65|54|IN|25000
Three Sisters|44.103|-121.769|51|54|US
Great Appalachian Valley|39.5|-77.833|97|54|US
Autun Cathedral|46.945|4.2992|1|54|FR
Amphitheatre of ancient Capua|41.0861|14.25|14|54|IT
Priest-King|24.8526|67.0179|89|54
Royal Gorge Bridge|38.4617|-105.325|37|54|US
Christiansfeld|55.357|9.483|106|54|DK
Roque Nublo|27.971|-15.613|66|54|ES
Ascension Cathedral, Almaty|43.2586|76.9533|1|54|KZ SU
Hermann Castle|59.3758|28.2014|18|53|EE
Hardangerfjord|60.167|6|54|53|NO|5000
Ocean Flower Island|19.665|109.175|69|53|CN|2300
Norwich Cathedral|52.6319|1.3011|1|53|GB
Zeugma|37.0586|37.8658|81|53|TR
Avşa|40.507|27.511|69|53|TR|3600
Qusayr 'Amra|31.8017|36.5873|20|53|JO
Santa María|14.756|-91.552|51|53|GT
Gran Paradiso National Park|45.503|7.31|65|53|IT|21000
Cave of Swallows|21.5997|-99.0989|46|53|MX|320
Nilkanth Mahadev|30.0807|78.3409|9|53|IN
Poznań Cathedral|52.4114|16.9478|1|53|PL
Al Wahda Dam|34.5962|-5.198|38|53|MA
Mount Blue Sky|39.588|-105.644|66|53|US
Prince of Wales Island|55.632|-132.907|69|53|US|65000
Karaj B1 bridge|35.8287|51.0366|37|53|IR
Lac de Vouglans|46.501|5.678|68|53|FR|3200
Mount Kawi|-7.92|112.45|51|53|ID
St Martin's Church, Canterbury|51.278|1.0937|8|53|GB
Orestias|41.6667|26.5667|81|53|GR TR
Lavan Island|26.817|53.267|69|53|IR|7100
Iōjima|30.791|130.296|69|53|JP|2700
Koh Ker|13.7499|104.5473|81|53|KH
St. Michael's Church, Hildesheim|52.1529|9.9435|8|53|DE
Sanur, Bali|-8.6833|115.2667|55|53|ID|700
Daisetsuzan Volcanic Group|43.65|142.85|51|53|JP
Gonâve Island|18.833|-73.083|69|53|HT|22000
Olympus|36.3966|30.4735|81|53|TR
Jebel Shams|23.237|57.264|66|53|OM
Lake Elton|49.133|46.7|68|53|RU|9900
Jomtien Beach|12.8823|100.8937|55|53|TH|700
Dilwara Temples|24.6093|72.7231|9|53|IN
Lakes of Covadonga|43.268|-4.986|67|53|ES
Bandipur National Park|11.664|76.627|65|53|IN|24000
Caumasee|46.82|9.296|68|53|CH|320
Shrinathji Temple|24.929|73.8151|9|53|IN
Gediminas's Tower|54.6868|25.2907|18|53|LT
Japanese Bridge|15.8772|108.326|37|53|VN
San Cristóbal Island|-0.8|-89.4|69|53|EC|19000
Eastern Desert|27.3|32.6|70|53|EG ER ET SD|380000
Bixby Bridge|36.3714|-121.902|37|53|US
Donnafugata Castle|36.882|14.5641|18|53|IT
David Gareji monastery complex|41.4475|45.3764|7|53|GE
Elugelab|11.667|162.187|69|53|MH
Malabadi Bridge|38.1535|41.2037|37|53|TR
Alcázar de los Reyes Cristianos|37.8766|-4.7814|17|53|ES
Al-Zaytuna Mosque|36.7972|10.1711|2|53|TN
Church of Saint Lazarus, Larnaca|34.9117|33.6347|8|53|CY
New Cathedral of Salamanca|40.9607|-5.666|1|53|ES
Mount Sidley|-77.04|-126.1|66|53
Penang Bridge|5.3539|100.3526|37|53|MY
Lake Kaindy|42.985|78.466|68|53|KZ|3200
Imperial Castle, Poznań|52.4078|16.9186|18|53|PL
Merriweather Post Pavilion|39.2093|-76.863|29|53|US
San Juan Island|48.533|-123.083|69|53|US|9600
Kunōzan Tōshō-gū|34.9647|138.4676|6|53|JP
Aihole|16.0189|75.8819|81|53|IN
Danube Bridge|43.8875|26.0072|37|53|BG RO
Makgadikgadi Pan|-20.717|24.951|68|53|BW|81000
Phuket Big Buddha|7.8277|98.3129|44|53|TH
Pasterze Glacier|47.086|12.723|52|53|AT|3000
Karla Caves|18.7833|73.4706|7|53|IN
Heliodorus pillar|23.5493|77.8003|88|53|IN
Erebuni Fortress|40.1406|44.5379|15|53|AM
Michigan International Speedway|42.0663|-84.2414|31|53|US
Guanyin of Nanshan|18.2922|109.2083|44|53|CN
Château des Milandes|44.8236|1.1133|18|53|FR
Simpson Desert|-24.57|137.42|70|53|AU|340000
Erg Chebbi|31.167|-3.983|70|53|MA|40000
Basilica of Saint Augustine|36.8819|7.7447|1|53|DZ
Casa del Fascio|45.8123|9.0859|19|53|IT
Pravčická brána|50.884|14.2814|57|53|CZ
Republican Palace, Baghdad|33.3042|44.4086|19|52|IQ
Giza Plateau|29.9761|31.1328|81|52|EG
Kitzsteinhorn|47.188|12.688|66|52|AT
Prato della Valle|45.3983|11.8758|71|52|IT
Shiretoko Peninsula|44|145|106|52|JP
Kairaku-en|36.3731|140.4562|76|52|JP|1400
Vemork|59.8717|8.4944|88|52|NO
Cavallo|41.368|9.262|69|52|FR|880
Farne Islands|55.622|-1.628|100|52|GB|790
Mont Aigoual|44.117|3.583|66|52|FR
Vikramashila|25.3244|87.2867|7|52|IN
Oklahoma City National Memorial|35.4728|-97.5172|88|52|US
Key Largo|25.18|-80.366|69|52|US|9800
Palace of Darius in Susa|32.1922|48.2489|19|52|IR
Anza-Borrego Desert State Park|33.2592|-116.399|77|52|US
Qashliq|58.1494|68.5205|81|52|RU
Karl Marx Monument, Chemnitz|50.8358|12.9233|88|52|DE
St. Joseph's Church, Le Havre|49.491|0.1011|8|52|FR
Ljubljana Castle|46.0487|14.5086|18|52|SI
Kopet Dag|38.067|57.373|98|52|IR TM|150000
Pazyryk burials|49.579|88.153|81|52|RU
Hochvogel|47.38|10.437|66|52|AT DE
Mapimí Silent Zone|26.6862|-103.7473|77|52|MX
Abbey of Fontenay|47.6397|4.3893|7|52|FR
Hula Valley|33.103|35.609|97|52
Parque Central Complex|10.4983|-66.9013|95|52|VE
Miboro Dam|36.1382|136.9108|38|52|JP
Black Elk Peak|43.872|-103.532|66|52|US
Basilica of Our Lady of Good Health, Velankanni|10.6803|79.8496|8|52|IN
Lookout Mountain|34.864|-85.392|66|52|US
Periyar National Park|9.578|77.18|65|52|IN|22000
Schlosshotel Kronberg|50.1889|8.51|20|52|DE
Ed-Deir, Petra|30.3382|35.4309|87|52|JO
King Fahd's Fountain|21.5156|39.145|43|52|SA
Boris Yeltsin Presidential Center|56.8448|60.591|33|52|RU
Atokos|38.486|20.814|69|52|GR|1700
Statue of Equality|17.186|78.3332|44|52|IN
Mischief Reef|9.917|115.533|69|52||1900
Casa Botines|42.5984|-5.5707|88|52|ES
Hujra|24.4676|39.6114|45|52|SA
Rocchetta Mattei|44.2238|11.0598|18|52|IT
Holy Land Experience|28.4962|-81.433|22|52|US
Naukan|66.0179|-169.7089|81|52|RU
Carriacou|12.467|-61.45|69|52|GD|4600
Langley Research Center|37.0925|-76.3825|95|52|US
Yacyretá Dam|-27.4828|-56.7358|38|52|AR PY
Erhai Lake|25.763|100.188|68|52|CN|13000
Ducal Palace, Urbino|43.7242|12.636|19|52|IT
St. George's Cathedral, Lviv|49.8386|24.0131|1|52|UA
Gorgona Island|2.971|-78.184|69|52|CO|3900
Santa Cruz Island|34.004|-119.726|69|52|US|13000
Old city of Damascus|33.511|36.306|106|52|SY
Ocean Casino Resort|39.3618|-74.4135|92|52|US
Nurek Dam|38.3712|69.3482|38|52|TJ
Tanezrouft|22.251|-2.246|70|52|DZ|40000
Koneswaram Temple|8.5825|81.2456|9|52|LK
Boyoma Falls|0.4911|25.2064|48|52|CD|340
Subramaniya Swamy Temple, Tiruttani|13.1718|79.6038|9|52|IN
Longwood Gardens|39.8712|-75.6747|24|52|US|1700
Alexander Island|-71|-70|69|52||180000
Cleveland Museum of Art|41.5089|-81.6117|33|52|US
Ban Gioc–Detian Falls|22.8564|106.7219|48|52|CN VN|340
Qiddiya Speed Park Track|24.5824|46.3226|31|52|SA
Trieste Cathedral|45.6464|13.7725|1|52|IT
Africa Museum|51.8125|5.9094|33|52
Sharada Peeth|34.7922|74.19|9|52
Novgorod Detinets|58.5215|31.2757|15|52|RU
Belize Barrier Reef|17.262|-88.053|69|52|BZ|25000
Tikal Temple I|17.2221|-89.6231|9|52|GT
Puerto del Hambre|-53.6074|-70.9343|81|52|CL
Kalinjar Fort|24.9997|80.4852|16|52|IN
BOK Tower|36.155|-95.9903|40|52|US
Jebel Musa|35.899|-5.413|66|52|MA
Château des ducs de Bretagne|47.2161|-1.5491|18|52|FR
Wat Phra Mahathat|8.4114|99.9667|7|52|TH
Magome-juku|35.5247|137.5583|92|52|JP
Fontfroide Abbey|43.1274|2.8983|7|52|FR
Royal Museum of Fine Arts Antwerp|51.2088|4.3943|33|52|BE
Notre-Dame Cathedral, Luxembourg|49.6097|6.1316|1|52|LU
Daphni Monastery|38.0131|23.6358|7|52|GR
Southfork Ranch|33.0492|-96.6092|33|52|US
Galunggung|-7.257|108.077|51|52|ID
Tuzla Island|45.268|36.55|69|52||1500
Swains Island|-11.056|-171.078|69|52|TK US|1100
Ranganathaswamy Temple, Srirangapatna|12.4248|76.6797|9|52|IN
Leeward Islands|-16.672|-151.479|100|52|FR|16000
Val Badia|46.684|11.899|97|52|IT
Gudbrandsdalen|61.66|9.608|97|52|NO|99000
Necromanteion of Acheron|39.2362|20.5345|81|52|GR
Santa Cruz Islands|-11|166.25|100|52|SB|22000
St. Nicholas Church, Leipzig|51.3403|12.3786|8|52|DE
Nevalı Çori|37.5183|38.6056|81|52|TR
Banda Neira|-4.518|129.903|69|52|ID|1500
French Frigate Shoals|23.663|-166.081|69|52|US|400
Tay Bridge|56.4389|-2.9886|37|52|GB
Bolghar|54.9774|49.0543|81|52|RU
Ein Gedi Nature Reserve|31.467|35.394|65|52||3000
Badarian culture|27|31.4167|81|52|EG
Harpa|64.1503|-21.9325|27|51|IS
Fort Laramie National Historic Site|42.203|-104.5459|88|51|US
Winchester Castle|51.0618|-1.3203|18|51|GB
Lokrum|42.627|18.119|69|51|HR|680
Atchafalaya Basin Bridge|30.3325|-91.7592|37|51|US
Kahler Asten|51.179|8.489|66|51|DE
Münster Cathedral|51.9631|7.6256|1|51|DE
Helsinki Central Library Oodi|60.1738|24.9381|32|51|FI
Palo Duro Canyon|34.95|-101.667|53|51|US|3000
Maiden Castle, Dorset|50.695|-2.47|18|51|GB
Gobustan State Historical and Cultural Reserve|40.106|49.389|106|51|AZ
Tepe Sialk|33.9689|51.4047|81|51|IR
Filoli|37.4704|-122.3107|33|51|US
Belur Math|22.6324|88.3565|7|51|IN
Parliament Buildings|54.6055|-5.8326|90|51|GB
Pico de las Nieves|27.962|-15.572|66|51|ES
Gurdwara Darbar Sahib Kartarpur|32.0873|75.0168|9|51|PK
Monrepos Park|60.7318|28.7279|77|51|RU|1100
Holy Trinity Church of Peace in Świdnica|50.8462|16.4916|8|51|PL
Segovia Cathedral|40.9502|-4.1256|1|51|ES
Castle of Loarre|42.3256|-0.6119|18|51|ES
Santa Cruz Island|-0.644|-90.358|69|51|EC|25000
Saint Paul and Amsterdam Islands|-37.8|77.533|100|51|FR|110000
Don Juan Pond|-77.562|161.191|68|51|NZ|320
Lot's Wife|29.794|140.342|69|51|JP|320
Muztagh Ata|38.278|75.116|66|51|CN
Pool Malebo|-4.282|15.489|68|51|CD CG|16000
Haleakalā National Park|20.72|-156.155|65|51|US|9300
Via Domitia|43.7172|4.1519|81|51|ES FR
Kanmon Bridge|33.9619|130.9584|37|51|JP
Riga Radio and TV Tower|56.9239|24.1369|41|51|LV|480
Schloss Esterházy|47.8465|16.5193|18|51|AT
Baltoro Glacier|35.736|76.381|52|51||3000
Kirkjufell|64.937|-23.309|66|51|IS
Fiume Road Graveyard|47.4958|19.0906|45|51|HU
Chūson-ji|39.0014|141.0997|9|51|JP
Dolmen of Menga|37.024|-4.5485|81|51|ES
Ocean Cay|25.421|-79.206|69|51|BS|500
Walters Art Museum|39.2964|-76.6165|33|51|US
Matsumae Castle|41.4298|140.1084|18|51|JP
Omaha's Henry Doorly Zoo and Aquarium|41.2247|-95.9287|21|51|US
Wind Cave National Park|43.556|-103.479|65|51|US|8500
Hiddensee|54.568|13.106|69|51|DE
Peckforton Castle|53.1175|-2.699|18|51|GB
Old Town of Lijiang|26.8667|100.2333|104|51|CN|1200
Santa Clara Valley|37.367|-121.984|97|51|US
Pedra Branca, Singapore|1.33|104.406|69|51|SG|320
Castle of Good Hope|-33.9259|18.4277|18|51|ZA
Pelee, Ontario|41.778|-82.656|69|51|CA|5200
Tory Island|55.264|-8.222|69|51|IE|1400
Svitiaz|51.497|23.839|68|51|UA|4200
Royal Palace of Fez|34.0532|-4.9936|19|51|MA
Cala Goloritzé|40.1079|9.6898|55|51|IT|700
Christ of the Ozarks|36.4069|-93.7232|44|51|US
Mar Chiquita Lake|-30.628|-62.559|68|51|AR|61000
Green Gables|46.4917|-63.385|33|51|CA
Coligny calendar|46.3831|5.3461|89|51|FR
Cajon Pass|34.326|-117.428|67|51|US
Azrieli Center|32.0743|34.7921|95|51|IL
Wallis|-13.3|-176.2|69|51|FR|7100
HM Fort Roughs|51.8952|1.4805|16|51|GB
Miki Castle|34.7999|134.988|18|51|JP
Bangka Island|-2.25|106|69|51|ID|85000
Tiree|56.506|-6.878|69|51|GB|7100
Cave of the Apocalypse|37.3142|26.5444|46|51|GR|320
Auyán-tepui|5.901|-62.55|66|51|VE
Clinton Presidential Center|34.7464|-92.2585|32|51|US
Château de Châlus-Chabrol|45.6576|0.9793|18|51|FR
Rakaposhi|36.142|74.489|66|51
Ancient Aleppo|36.1833|37.15|17|51|SY
Our Lady of Covadonga|43.3089|-5.054|44|51
Sainte Marie de La Tourette|45.8194|4.6225|7|51|FR
Rutland Water|52.667|-0.667|68|51|GB|2600
Katchatheevu|9.383|79.517|69|51|IN|860
Chottanikkara Temple|9.933|76.391|9|51|IN
Clérigos Church|41.1459|-8.614|8|51|PT
Solnhofen Limestone|48.9|11|60|51|DE
Kraton Ngayogyakarta Hadiningrat|-7.8058|110.3641|19|51|ID
Lac de Paladru|45.45|5.533|68|51|FR|1600
Playa de Las Teresitas|28.5086|-16.1858|55|51|ES|700
Volcano Islands|25|141|100|51|JP|4600
Hildesheim Cathedral|52.1489|9.9472|1|51|DE
Krämerbrücke|50.9787|11.0308|37|51|DE
Đurđevića Tara Bridge|43.1504|19.2952|37|51|ME
Glass House|41.1424|-73.5294|33|51|US
Alta Mesa Memorial Park|37.3983|-122.129|45|51|US
Inagua|21.077|-73.287|69|51|BS|33000
Ko Chang|12.104|102.352|69|50|TH|12000
Masirah Island|20.471|58.815|69|50|OM|20000
Lalbagh Fort|23.719|90.3881|16|50|BD
Farasan Islands|16.8|41.85|100|50|SA|21000
Aswan Low Dam|24.0339|32.8658|38|50|EG
Raghadan Palace|31.9561|35.9494|19|50
Ambergris Caye|18.014|-87.931|69|50|BZ|6400
Masuleh|37.155|48.9897|103|50|IR
Turbacz|49.543|20.104|66|50|PL
Mountain Pass Rare Earth Mine|35.4786|-115.5325|96|50|US
Mount Washington Hotel|44.2576|-71.4402|92|50|US
Tham Luang Nang Non|20.3812|99.8676|46|50|TH|320
Kadesh|30.6483|34.4222|81|50
Çayönü|38.216|39.725|81|50|TR
Tracy Arm|57.911|-133.402|54|50|US|5000
Lubiąż Abbey|51.262|16.469|7|50|PL
Monastery of Iviron|40.2455|24.2849|7|50|GR
Glacial Lake Missoula|46.939|-114.144|68|50|US|71000
Fort Nossa Senhora da Conceição|27.1007|56.4521|18|50|IR
Cap de Creus|42.319|3.322|64|50|ES
San Giulio Island|45.796|8.4|69|50|IT
Motya|37.8663|12.4693|81|50|IT
Othonoi|39.851|19.396|69|50|GR|2500
Jebel Barkal|18.5368|31.8276|12|50|SD
Kalka–Shimla Railway|31.1046|77.1734|33|50|IN
Pavilion of Prince Teng|28.684|115.8757|104|50|CN
Kōzu-shima|34.217|139.15|69|50|JP|3400
Lake Chelan|48|-120.25|68|50|US|9300
Ducal Castle, Szczecin|53.4262|14.5604|18|50|PL
UNVRS|38.9578|1.4081|29|50|ES
Basilica di Santa Maria Assunta, Aquileia|45.7698|13.3712|8|50|IT
Bagni San Filippo|42.93|11.7014|50|50|IT|320
Musée des Confluences|45.7324|4.8179|33|50|FR
Eilean Donan Castle|57.2739|-5.5161|18|50|GB
Wilhelmshöhe Palace|51.315|9.4161|19|50|DE
Lismore Castle|52.1406|-7.9325|18|50|IE
Romney, Hythe and Dymchurch Railway|51.0333|1|33|50|GB
Villa Necchi Campiglio|45.4683|9.2019|33|50|IT
Como Cathedral|45.8118|9.0837|1|50|IT
Cashew of Pirangi|-5.974|-35.129|59|50|BR
Te Papa|-41.2906|174.7819|33|50|NZ
Château d'Anet|48.8583|1.4386|20|50|FR
Saadian Tombs|31.6172|-7.9886|13|50|MA
Palais Schaumburg|50.7202|7.1174|19|50|DE
Keezhadi excavation site|9.8631|78.1821|81|50|IN
Pacaya|14.381|-90.601|51|50|GT
Kala Patthar|27.996|86.828|66|50|NP
Lago di Scanno|41.92|13.864|68|50|IT|800
Ruhnu|57.8|23.25|69|50|EE|2800
Medina of Tunis|36.799|10.17|106|50|TN
Battle of Slankamen|45.1333|20.2333|88|50|RS
Baihetan Dam|27.2231|102.9031|38|50|CN
Caye Caulker|17.742|-88.029|69|50|BZ|1600
Udayagiri and Khandagiri caves|20.2628|85.786|9|50|IN
Six Flags Darien Lake|42.9285|-78.3849|23|50|US|1800
Culzean Castle|55.3546|-4.7893|18|50|GB
Amorium|39.0265|31.2666|81|50|TR
Balıklıgöl|37.1478|38.7844|13|50|TR
Erligang culture|34.754|113.676|81|50|CN
Samosir|2.583|98.817|69|50|ID|20000
Borders of the Roman Empire|54.993|-2.601|106|50|DE GB
San Antonio River Walk|29.4252|-98.4916|75|50|US
Havelock Island|11.967|93|69|50|IN|8500
Lake Toplitz|47.644|13.928|68|50|AT|590
Colca Valley|-15.597|-72.056|97|50|PE
Plopsaland Belgium|51.0797|2.5969|22|50|BE
Turbinia|54.9691|-1.6245|33|50|GB
Naica Mine|27.8453|-105.5067|96|50|MX
York Factory|57.0028|-92.3047|73|50|CA
Fort Bard|45.6082|7.7446|18|50|IT
Bassas da India|-21.483|39.672|69|50|FR|360
Tomb of Fu Hao|36.121|114.3162|88|50|CN
Pic Saint-Loup|43.779|3.811|66|50|FR
Keoladeo National Park|27.167|77.517|65|50|IN|4300
Tokyo Islands|34.366|139.261|100|50|JP|16000
Arlberg|47.13|10.211|67|50|AT
Grand Ducal Palace, Luxembourg|49.6109|6.1328|19|50|LU
Blombos Cave|-34.4144|21.2225|46|50|ZA|320
Cadair Idris|52.7|-3.909|66|50|GB
Nærøyfjord|60.944|6.931|54|50|NO|5000
Audley End House|52.0208|0.2206|33|50|GB
Teghut mine|41.0881|44.8463|96|50|AM SU
Oviedo Cathedral|43.3626|-5.8431|1|50|ES
Valle Verzasca|46.258|8.835|97|50|CH
Lake Athabasca|59.267|-109.45|68|50|CA|71000
Yeonpyeongdo|37.665|125.697|100|50|KR|2200
Krk Bridge|45.2472|14.5703|37|50|HR
Shulgan-Tash Cave|53.0444|57.0639|46|50|RU|320
Pitons|13.807|-61.07|66|50|LC
Al Hamra Tower|29.3786|47.9928|40|49|KW|540
Yakov Novichenko Bridge|42.412|130.6458|37|49|KP RU
Museum of the Imperial Palace of Manchukuo|43.9036|125.3422|33|49|CN
Pidhirtsi Castle|49.9431|24.9835|18|49|UA
Tanglewood|42.3492|-73.31|27|49|US
Mount Jiuhua|30.482|117.804|66|49|CN
Yathkyed Lake|62.667|-97.967|68|49|CA|29000
South China Sea Islands|15|115|100|49
Narbonne Cathedral|43.1847|3.0039|1|49|FR
Tongariro National Park|-39.2|175.583|65|49|NZ|23000
Tashi Lhunpo Monastery|29.2671|88.8705|7|49|CN
Westfalenhallen|51.4964|7.4558|29|49|DE
Bishapur|29.7778|51.5708|81|49|IR
Sanctuary of Oropa|45.6283|7.9789|8|49|IT
Seram Island|-3|129|69|49|ID|210000
Isla de Mona|18.081|-67.891|69|49|US
Six Flags Discovery Kingdom|38.1378|-122.23|21|49|US
Île de Ré bridge|46.1717|-1.2392|37|49|FR
Berlengas|39.416|-9.51|100|49|PT|25000
Kilkenny Castle|52.6503|-7.2492|18|49|IE
Pura Ulun Danu Bratan|-8.2706|115.1666|9|49|ID
Sakuma Dam|35.0997|137.7939|38|49|JP
Cabo de Gata-Níjar Natural Park|36.9|-2.03|98|49|ES|18000
Musée des Blindés|47.2437|-0.0717|33|49|FR
St. Philomena's Cathedral, Mysore|12.3211|76.6583|1|49|IN
Zoji La|34.261|75.442|67|49
Lac d'Aiguebelette|45.553|5.797|68|49|FR|1900
Fagradalsfjall|63.905|-22.273|51|49|IS
Thirumalai Nayakkar Mahal|9.9149|78.1243|19|49|IN
Inle Lake|20.55|96.917|68|49|MM|8800
Antioch of Pisidia|38.3042|31.1897|81|49|TR
Royal Tyrrell Museum of Palaeontology|51.4792|-112.79|33|49|CA
Cathedral of Saint Paul|44.9469|-93.1089|1|49|US
Saddleback Church|33.6633|-117.647|8|49|US
Dhari Devi|30.2581|78.8774|9|49|IN
Pyramids of Meroë|16.9383|33.7492|81|49|SD
Louisiana State Capitol|30.4571|-91.1874|40|49|US
Toyokawa Inari|34.8245|137.392|9|49|JP
Great Bath|27.3292|68.1389|81|49|PK
Lal Bagh|12.95|77.59|24|49|IN|6900
Giannutri|42.25|11.1|69|49|IT|1300
Lednice–Valtice Cultural Landscape|48.776|16.775|106|49|CZ
Fort Bridger|41.3178|-110.3919|16|49|US
Maglić|43.281|18.733|66|49|BA ME
Huayna Potosí|-16.262|-68.149|66|49|BO
Gannett Peak|43.184|-109.654|66|49|US
Hornindalsvatnet|61.933|6.35|68|49|NO|5700
Mammoth Mountain|37.631|-119.033|51|49|US
Madonna delle Lacrime, Siracusa|37.0747|15.2853|8|49|IT
Chüy Valley|42.917|75.083|97|49|KG KZ SU
Haghartsin Monastery|40.8018|44.8907|7|49|AM
Sanctuary of Vicoforte|44.3634|7.863|8|49|IT
Sunway Lagoon|3.0692|101.607|22|49|MY
Dumat al-Jandal|29.8114|39.8683|81|49|SA
Kalyan Minaret|39.7757|64.415|41|49|UZ
Pozzo di San Patrizio|42.7225|12.1204|33|49|IT
Palmeral of Elche|38.2644|-0.6908|76|49|ES|1800
Palácio da Bolsa|41.1414|-8.6157|19|49|PT
St. Stephen's Cathedral, Passau|48.5742|13.4655|1|49|DE
Odesa Opera and Ballet Theatre|46.4855|30.7413|26|49|UA
Homestake Mine|44.3561|-103.765|96|49|US
Oroville Dam|39.5389|-121.486|38|49|US
Tajbeg Palace|34.4548|69.1133|19|49|AF
Namhansanseong|37.478|127.1842|18|49|KR
Blue Eye, Albania|39.924|20.193|98|49|AL|1100
Balos Lagoon|35.5824|23.5885|55|49|GR|700
Jyotir Math|30.5506|79.566|9|49|IN
Tancarville Bridge|49.4722|0.4647|37|49|FR
Disney's Typhoon Lagoon|28.3657|-81.5296|22|49|US
Isla del Sol|-16.021|-69.176|69|49|BO|3000
Anji Bridge|37.7202|114.7632|37|49|CN
Murchison Falls|2.2783|31.6856|48|49|UG|340
Volcán Barú|8.808|-82.543|51|49|PA
Six Flags New England|42.0377|-72.6157|23|49|US
Chufut-Kale|44.741|33.9245|81|49
Lake Kussharo|43.617|144.333|68|49|JP|7100
Creux du Van|46.937|6.728|66|49|CH
Monastery of Rousanou|39.7217|21.6321|7|49|GR
Gassantoda Castle|35.361|133.1849|18|49|JP
Heraion of Samos|37.6719|26.8856|9|48|GR
Adršpach-Teplice Rocks|50.611|16.115|98|48|CZ|3300
Monastery of the Holy Trinity, Meteora|39.7133|21.6358|7|48|GR
Dome of Soltaniyeh|36.4338|48.7959|13|48|IR
Disko Island|69.75|-53.5|69|48||74000
Yosemite Falls|37.755|-119.5973|48|48|US|340
Esphigmenou|40.3527|24.1381|7|48|GR
Koshikishima Islands|31.753|129.784|100|48|JP|8700
Inverness Castle|57.4763|-4.2255|18|48|GB
Banks Island|72.75|-121.503|69|48|CA|210000
Brownsea Island|50.692|-1.972|69|48|GB|1100
Kerkennah Islands|34.716|11.19|100|48|TN|10000
Krasnoyarsk Dam|55.9347|92.2944|38|48|RU
PortAventura Park|41.0878|1.1578|23|48|ES|580
Falak-ol-Aflak|33.4837|48.3533|18|48|IR
Haskell Free Library and Opera House|45.0058|-72.0977|26|48|CA US
Jellyfish Lake|7.161|134.376|68|48|PW|320
Futuna|-14.277|-178.14|69|48|FR|5400
Jersey|49.21|-2.15|69|48|JE|8700
Castle Stalker|56.5715|-5.3862|18|48|GB
Failaka Island|29.433|48.333|69|48|KW|5200
Rising Star Cave|-26.0204|27.7092|46|48|ZA|320
Taposiris Magna|30.95|29.5167|81|48|EG
Saint Spyridon Church|39.6251|19.9227|8|48|GR
Esagila|32.5339|44.4214|9|48|IQ
Leaning Tower of Suurhusen|53.4135|7.2233|41|48|DE
Dunfermline Abbey|56.0697|-3.4635|7|48|GB
Kavaratti|10.567|72.639|69|48|IN|1600
Babeldaob|7.53|134.565|69|48|PW|15000
Mount Greylock|42.638|-73.167|66|48|US
Minicoy|8.275|73.053|69|48|IN|1800
Clonmacnoise|53.3239|-7.9911|7|48|IE
Ruins of São Miguel das Missões|-28.5491|-54.5559|81|48|BR
Kingdom of the Little People|24.8504|102.6223|77|48|CN
Goseck Circle|51.1983|11.8647|33|48|DE
Isle of Pines|-22.617|167.467|69|48|FR|9100
Iguazú National Park|-25.683|-54.455|65|48|AR|21000
Columbia River Gorge|45.705|-121.792|53|48|US|3000
Mullayyanagiri|13.391|75.721|66|48|IN
Łysica|50.892|20.897|66|48|PL
Ras Muhammad National Park|27.769|34.21|65|48|EG|23000
Portsea Island|50.803|-1.07|69|48|GB|3900
Hercílio Luz Bridge|-27.5939|-48.5661|37|48|BR
Wernigerode Castle|51.8303|10.795|18|48|DE
Monte Terminillo|42.473|12.997|66|48|IT
Qal'at Bani Hammad|35.8139|4.7933|17|48|DZ
Khardung La|34.278|77.604|67|48
Temple of Apollo|36.7643|31.3864|9|48|TR
Foulness Island|51.598|0.895|69|48|GB
Mount Meron|32.998|35.412|66|48
Bilhorod-Dnistrovskyi fortress|46.2006|30.3507|15|48|UA
Monte Cimone|44.194|10.701|66|48|IT
Lake Kerkini|41.21|23.13|68|48|GR|3200
Citadel of the Hồ Dynasty|20.0781|105.6047|17|48|VN
Mangup|44.5931|33.8014|15|48
Grande Terre|-21.41|165.49|69|48|FR|100000
Kekova|36.183|29.883|69|48|TR|1900
Osu Castle|5.5469|-0.1835|18|48|GH
Shah Cheragh|29.6096|52.5433|13|48|IR
Vikramshila Setu|25.3756|85.9983|37|48|IN
Sriharikota|13.7|80.2|69|48|IN
Lednice Castle|48.8014|16.8056|18|48|CZ
Palace of Peace and Reconciliation|51.1231|71.4636|19|48|KZ
Astola Island|25.122|63.847|69|48|PK|2100
Alexandrov Kremlin|56.4006|38.7403|15|48|RU
Fort Necessity National Battlefield|39.8139|-79.5889|81|48|US
Sarygamysh Lake|42|57.333|68|48|TM UZ|50000
Lagoa dos Patos|-31.15|-51.39|68|48|BR|80000
Great Stirrup Cay|25.833|-77.9|69|48|BS
Pompey's Pillar|31.1825|29.8964|88|48|EG
Polesie State Radioecological Reserve|51.65|29.983|98|48|BY|37000
Saint Sophia Cathedral, Polotsk|55.4863|28.7586|1|48|BY
Birla Mandir, Hyderabad|17.38|78.4|9|48|IN
Milwaukee Mile|43.0185|-88.0103|31|48|US
Shiveluch|56.654|161.363|51|48|RU
Framlingham Castle|52.2246|1.3466|18|48|GB
National Pantheon of Venezuela|10.5129|-66.9126|13|48|VE
Capilano Suspension Bridge|49.3428|-123.112|37|48|CA
Mount Monadnock|42.861|-72.108|66|48|US
Bezeklik Thousand Buddha Caves|42.9554|89.5397|46|48|CN|320
Mount Slamet|-7.239|109.22|51|48|ID
Lago di Mergozzo|45.956|8.467|68|48|IT|3200
Temple of Apollo at Bassae|37.4297|21.9004|9|48|GR
Cat Island, Bahamas|24.311|-75.423|69|48|BS|16000
Angers Cathedral|47.4706|-0.555|1|48|FR
Gurudongmar Lake|28.02|88.71|68|48|IN|870
Sumidero Canyon|16.848|-93.106|53|48|MX|3000
Wolfe Creek Crater|-19.1717|127.7956|58|48|AU|3100
Cape Spartel|35.801|-5.906|64|48|MA
Mount Sipylus|38.567|27.455|66|48|TR
Bell Island|47.633|-52.966|69|48|CA|4700
Larrun|43.309|-1.636|66|48|ES FR
Theme Building|33.9441|-118.402|41|48|US
Chonhar Bridge|45.9523|34.4795|37|48
Swaminatha Swamy Temple|10.9568|79.3258|9|48|IN
Jabal An-Nabi Shu'ayb|15.279|43.976|66|48|YE
Westerheversand Lighthouse|54.3734|8.6399|0|48|DE|130
Herrenhausen Gardens|52.3917|9.6983|24|48|DE
Tayma|27.6261|38.5476|81|48|SA
Erlitou|34.6925|112.69|81|48|CN
Mývatn|65.6|-16.985|68|47|IS|4900
Beto Carrero World|-26.8017|-48.6139|23|47|BR
Forest Park|45.5453|-122.736|76|47|US
Egeskov Castle|55.1764|10.4894|18|47|DK
New Cathedral, Linz|48.3002|14.286|1|47|AT
Château de Suscinio|47.5128|-2.7294|18|47|FR
Castello Orsini-Odescalchi|42.1044|12.1778|18|47|IT
Psara|38.55|25.567|69|47|GR|5100
Bardsey Island|52.757|-4.791|69|47|GB|1100
Pinehurst Resort|35.1895|-79.4678|92|47|US
Clear Lake|39.062|-122.827|68|47|US|11000
Statue of Guan Yu|30.3413|112.2079|44|47|CN
Diani Beach|-4.3222|39.575|55|47|KE|700
Sacred Sites and Pilgrimage Routes in the Kii Mountain Range|33.837|135.776|106|47|JP
Benjamin Franklin Bridge|39.953|-75.134|37|47|US
Minden Aqueduct|52.3031|8.9317|36|47|DE
Eshima Ohashi Bridge|35.5192|133.2|37|47|JP
Unakoti|24.3166|92.0666|81|47|IN
Utila|16.097|-86.937|69|47|HN|5200
Chimney Rock National Historic Site|41.7037|-103.348|88|47|US
Nohkalikai Falls|25.2755|91.6867|48|47|IN|340
Vulture Peak|25.002|85.446|66|47|IN
Chapelle royale de Dreux|48.7385|1.3636|8|47|FR
Fenestrelle Fort|45.0324|7.057|16|47|IT
Vivekananda Rock Memorial|8.0781|77.5554|88|47|IN
Canton Island|-2.811|-171.676|69|47|KI|2400
Pietra di Bismantova|44.42|10.41|66|47|IT
Ritsurin Garden|34.3296|134.0439|76|47|JP|690
Shikharji|23.9611|86.1371|9|47|IN
Ankara Castle|39.9417|32.865|18|47|TR
Qaa|34.3436|36.4756|81|47|LB
Columbia Icefield|52.157|-117.314|52|47|CA|3000
Lotus Tower|6.9269|79.8583|41|47|LK
Tirta Empul|-8.4164|115.315|9|47|ID
Kathmandu Durbar Square|27.7041|85.3071|71|47|NP
Cape Juby|27.948|-12.923|64|47|MA
Katskhi Pillar|42.2876|43.2157|60|47
Fossanova Abbey|41.4381|13.1957|7|47|IT
Unst|60.75|-0.89|69|47|GB|8800
Herrenhausen Palace|52.3914|9.6972|19|47|DE
Vikos Gorge|39.929|20.741|53|47|GR|3000
St Mary's, Isles of Scilly|49.914|-6.292|69|47|GB|2000
Yellowstone Lake|44.467|-110.367|68|47|US|15000
Cathedral of the Holy Cross, Aghtamar|38.3417|43.0353|1|47|TR
Naucratis|30.9007|30.5918|81|47|EG
Cathedral of Saint Andrew, Patras|38.2424|21.7279|1|47|GR
Dover Motor Speedway|39.19|-75.53|31|47|US
Cao Cao Mausoleum|36.2408|114.2597|45|47|CN
Kakegawa Castle|34.7754|138.0147|18|47|JP
Pernštejn Castle|49.4508|16.3189|18|47|CZ
Cottbuser Ostsee|51.788|14.432|68|47|DE|3500
"Home Front to Front" Memorial|53.4072|58.9926|88|47|RU
Cairngorms National Park|57.083|-3.667|65|47|GB|54000
Tyne Bridge|54.9682|-1.6063|37|47|GB
Talheim Death Pit|49.0826|9.186|81|47|DE
Tomb of Nader Shah|36.2949|59.6104|13|47|IR
Kenting National Park|21.98|120.797|65|47|TW|15000
Hazrati Imam Complex|41.3374|69.2399|95|47|UZ
Euphrates Dam|35.8722|38.5667|38|47|SY
Chesil Beach|50.604|-2.516|55|47|GB|700
Raqqada|35.5962|10.0569|81|47|TN
La Serena Dam and Reservoir|38.913|-5.414|68|47|ES|9400
Loktak Lake|24.55|93.783|68|47|IN|14000
Palacio de la Magdalena|43.4692|-3.7661|19|47|ES
Koryaksky|53.317|158.683|51|47|RU
Queen Mary's Peak|-37.112|-12.288|66|47|GB
Shrine of Our Lady of Altötting|48.2263|12.6765|8|47|DE
Lubart's Castle|50.7389|25.3233|18|47|UA
Milwaukee Art Museum|43.04|-87.8972|33|47|US
National Library of Belarus|53.9314|27.6458|32|47|BY
Arab-Norman Palermo and the Cathedral Churches of Cefalù and Monreale|38.111|13.353|106|47|IT
Inisheer|53.058|-9.527|69|47|IE|2300
Palais Longchamp|43.3043|5.3945|41|47|FR
Sabarmati Ashram|23.06|72.5808|33|47|IN
Fehmarn Sound Bridge|54.4|11.1117|37|47|DE
Subaru Telescope|19.8256|-155.4761|34|47|US
Zeugma Mosaic Museum|37.0749|37.3862|33|47|TR
Christ Church Cathedral, Christchurch|-43.531|172.637|1|47|NZ
Phuket Island|7.994|98.344|69|47|TH|19000
Tseax Cone|55.111|-128.899|66|47|CA
Cádiz Cathedral|36.529|-6.2952|1|47|ES
Solway Firth|54.75|-3.667|54|47|GB|5000
Cát Tiên National Park|11.347|107.151|65|47|VN|22000
Kerma|19.6008|30.4097|81|47|SD
Amik Valley|36.3414|36.3161|81|47|TR
Jean-Marie Tjibaou Cultural Centre|-22.2564|166.4817|35|47|FR
Monastery of Saint John the Theologian|37.3092|26.5481|7|46|GR
Green Mosque, Bursa|40.1822|29.0746|2|46|TR
Seneca Lake|42.656|-76.897|68|46|US|11000
Wave Rock|-32.4439|118.8983|60|46|AU
Sandakphu|27.104|88|66|46|IN NP
Scharmützelsee|52.244|14.051|68|46|DE|2800
Old Fortress, Corfu|39.6233|19.9294|15|46|GR
Vir|44.3|15.083|69|46|HR|3800
Band-e Amir National Park|34.84|67.231|65|46|AF|19000
Taketomi Island|24.325|124.088|69|46|JP|1900
Drepung Monastery|29.6767|91.047|7|46|CN
Guri Dam|7.7656|-63.0003|38|46|VE
National Gallery of Victoria|-37.8225|144.9689|33|46|AU
Ciudad Colonial|18.473|-69.883|106|46|DO
Tree of Life|25.9941|50.5831|59|46|BH
Landwasser Viaduct|46.6808|9.6758|37|46|CH
Three Parallel Rivers|27.895|98.406|98|46|CN|100000
Paradise Valley|45.396|-110.736|97|46|US
Prince of Wales Island|72.667|-99|69|46|CA|150000
Capital Gate|24.4186|54.4347|40|46|AE|210
Buckfast Abbey|50.4928|-3.7756|7|46|GB
São Jorge Island|38.628|-28.017|69|46|PT|12000
North Uist|57.6|-7.333|69|46|GB|14000
Avenue of the Baobabs|-20.251|44.418|98|46|MG|1400
Adventure World|33.6677|135.3758|21|46|JP
Fort Jesus|-4.0712|39.6821|16|46|KE
Pavlopetri|36.517|22.9886|81|46|GR
Ferropolis|51.7617|12.4489|33|46|DE
Lake Ossiach|46.667|13.967|68|46|AT|2600
Chobe National Park|-18.65|24.4|65|46|BW|87000
Friedenstein Palace|50.9458|10.7044|19|46|DE
Hanuman Garhi Temple|26.7956|82.2016|9|46|IN
Plaza de Toros de Ronda|36.7424|-5.1671|28|46|ES
Mont Chaberton|44.964|6.752|66|46|FR
Voyageurs National Park|48.5|-92.883|65|46|US|24000
Dachen Islands|28.46|121.9|100|46|CN|3100
Disney's Blizzard Beach|28.3518|-81.5754|22|46|US
Virgin Gorda|18.47|-64.4|69|46|GB|3700
Mount Shahdagh|41.273|48.004|66|46|AZ
Narayanhiti Palace Museum|27.7156|85.32|33|46|NP
Naissaar|59.567|24.517|69|46|EE|3500
Sela Pass|27.503|92.105|67|46
Ammouliani|40.327|23.915|69|46|GR|1700
Lille Cathedral|50.6402|3.0628|1|46|FR
Havasu Falls|36.255|-112.6978|48|46|US|340
Gyaros|37.617|24.717|69|46|GR|3300
Loch Morar|56.95|-5.672|68|46|GB|4100
Cathedral of the Savior of Zaragoza|41.6546|-0.8759|1|46|ES
Great Salt Lake Desert|40.7|-113.6|70|46|US|82000
San Lorenzo Tenochtitlán|17.7333|-94.8|81|46|MX
Steilneset Memorial|70.3695|31.0918|88|46|NO
Göreme Historical National Park|38.653|34.863|65|46|TR|7800
Venus of Lespugue|43.2346|0.6627|44|46|FR
A Famosa|2.1916|102.2503|16|46|MY
Lake Saroma|44.167|143.717|68|46|JP|9900
Ivangorod Fortress|59.375|28.2075|15|46|RU
Kykkos Monastery|34.9839|32.7411|7|46
Srebrenica Genocide Memorial|44.1581|19.3017|45|46|BA
La Soufrière|13.333|-61.183|51|46|VC
Padmanabhapuram Palace|8.2509|77.3267|19|46|IN
De Hoge Veluwe National Park|52.083|5.799|65|46||5900
Mtatsminda Pantheon|41.696|44.7887|45|46|GE
Currahee Mountain|34.529|-83.376|66|46|US
Routes of Santiago de Compostela in France|45.184|-0.723|106|46|FR
Kolguyev Island|69|49|69|46|RU|58000
Khadakwasla Dam|18.4417|73.7681|38|46|IN
Radha Rani Temple|27.6503|77.3736|9|46|IN
Barber Motorsports Park|33.5325|-86.6189|31|46|US
Tsukuba Circuit|36.1517|139.9214|31|46|JP
Vall de Núria|42.4|2.15|97|46|ES
Silverthrone Caldera|51.433|-126.3|66|46|CA
Doddabetta|11.402|76.737|66|46|IN
Langeland|54.93|10.778|69|46|DK|14000
Hidimba Devi Temple|32.248|77.1805|9|46|IN
Akhmad Kadyrov Mosque|43.3175|45.6939|2|46|RU
Punta de Tarifa|36.004|-5.61|64|46|ES
Goðafoss|65.6831|-17.5504|48|46|IS|340
Ulva|56.48|-6.205|69|46|GB|3600
Corno alle Scale|44.119|10.83|66|46|IT
Muzdalifah|21.3925|39.9378|10|46|SA
Huangguoshu Waterfall|25.992|105.666|48|46|CN|340
Uvs Lake|50.3|92.7|68|46|RU|46000
Pankisi|42.117|45.267|53|46|GE|3000
Walls of Ávila|40.6575|-4.7073|84|46|ES
Hungarian National Museum|47.4911|19.0628|33|46|HU
Samanid Mausoleum|39.777|64.4006|13|46|UZ
Abbey of Santa María la Real de Las Huelgas|42.3361|-3.7202|7|46|ES
Karmadon Gorge|42.8564|44.5236|60|46
Seat of the European Parliament in Strasbourg|48.5974|7.7696|90|45|FR
Savaiʻi|-13.583|-172.417|69|45|WS|33000
Tell Brak|36.6667|41.0583|81|45|SY
Sanabria Lake|42.123|-6.719|68|45|ES|1500
Musée Fabre|43.6117|3.8802|33|45|FR
Temple of Dendur|23.3831|32.95|9|45|EG
South Iwo Jima|24.234|141.464|69|45|JP|1500
Balls 8|34.9929|-117.8835|88|45
Pszczyna Castle|49.9782|18.9405|18|45|PL
Lake Winnebago|44.017|-88.41|68|45|US|19000
Pima Air & Space Museum|32.1401|-110.8648|33|45|US
Jindo|34.458|126.253|69|45|KR|15000
Crown Hill Cemetery|39.8189|-86.1725|45|45|US
Tomb of Khải Định|16.3986|107.588|13|45|VN
Huahine|-16.733|-151.033|69|45|FR|7000
Xiamen Island|24.497|118.132|69|45|CN|10000
Mardan Palace|36.8572|30.9201|19|45|TR
Laysan|25.77|-171.738|69|45|US|1600
Islas Marías|21.479|-106.456|100|45|MX|63000
Kimbell Art Museum|32.7486|-97.365|33|45|US
Sanctuary of Arantzazu|42.9789|-2.3986|7|45|ES
Legoland California|33.1282|-117.3117|22|45|US
Venus of Laussel|44.9472|1.1069|44|45|FR
Balandrau|42.37|2.22|66|45|ES
Xichang Satellite Launch Center|28.2456|102.0267|79|45|CN
Maurienne|45.2|6.667|97|45|FR
Torre|40.322|-7.613|66|45|PT
Palacio Salvo|-34.9067|-56.1983|40|45|UY|140
Gonbad-e Qabus|37.2581|55.169|13|45|IR
Cape Morris Jesup|83.627|-32.664|64|45|GL
Cilician Gates|37.285|34.786|67|45|TR
Jabal as-Sūda|18.267|42.368|66|45|SA
Nordkirchen Castle|51.7326|7.5337|18|45|DE
Cristo Redentore|39.9894|15.7219|44|45|IT
Kjeragbolten|59.034|6.593|66|45|NO
Rova of Antananarivo|-18.9236|47.5322|19|45|MG
Margravial Opera House|49.9443|11.5787|26|45|DE
Yaxchilan|16.9|-90.9667|81|45|MX
Sénanque Abbey|43.9283|5.1869|7|45|FR
Inga Falls|-5.5331|13.6064|48|45|CD|340
Bohus Fortress|57.8619|11.9994|15|45|SE
Lausanne Cathedral|46.5225|6.6356|1|45|CH
Basilica of Santa Croce, Lecce|40.3547|18.1731|8|45|IT
Benbulbin|54.367|-8.467|66|45|IE
Andøya|69.1|15.717|69|45|NO|18000
Cape Sōya|45.523|141.937|64|45|JP
Fasil Ghebbi|12.6081|37.4697|15|45|ET
Watarrka National Park|-24.252|131.632|65|45|AU|26000
Temple of the Feathered Serpent, Teotihuacan|19.6818|-98.8461|9|45|MX
Hôtel du Palais|43.4867|-1.5564|92|45|FR
Historic Monuments and Sites of Hiraizumi|38.9886|141.1103|88|45|JP
Le Mans Cathedral|48.0092|0.1989|1|45|FR
Hidden Christian Sites in the Nagasaki Region|32.802|128.904|106|45|JP
Nii-jima|34.376|139.264|69|45|JP|3800
Tule Lake War Relocation Center|41.8894|-121.3747|88|45|US
Aulis|38.4333|23.5925|81|45|GR
Mount Iwate|39.852|141.001|51|45|JP
Baintha Brakk|35.948|75.754|66|45
Mother of All Asia – Tower of Peace|13.6423|121.0433|44|45|PH
Kulikovo Field|53.6078|38.6714|81|45|RU SU
John Frost Bridge|51.9749|5.9118|37|45
Sikinos|36.683|25.117|69|45|GR|5200
Llangernyw Yew|53.1923|-3.685|59|45|GB
Tarnica|49.069|22.738|66|45|PL
Ouzoud Falls|32.0153|-6.7189|48|45|MA|340
Heracleopolis Magna|29.0833|30.9333|81|45|EG
Saint Emmeram's Abbey|49.0153|12.0928|7|45|DE
Nord-Pas de Calais Mining Basin|50.462|3.546|106|45|FR
Barren Island|12.278|93.858|51|45|IN
Ko Lan|12.916|100.778|69|45|TH|1900
Cúc Phương National Park|20.317|105.608|65|45|VN|12000
Sevanavank|40.5639|45.0108|7|45|AM
Moneron Island|46.254|141.233|69|45|RU|3200
Bostalsee|49.568|7.072|68|45|DE|3200
Powis Castle|52.65|-3.1606|18|45|GB
Makronisos|37.7|24.12|69|45|GR|3600
Museum of Anatolian Civilizations|39.9383|32.8619|33|45|TR
Comcast Center|39.9547|-75.1684|40|45|US|390
Tianjin CTF Finance Centre|39.0214|117.6985|40|45|CN|690
Cocora Valley|4.641|-75.541|97|45|CO
KK100|22.5458|114.1016|40|45|CN|570
Amakusa|32.4|130.117|100|45|JP|25000
Aydar Lake|40.917|66.75|68|45|UZ|44000
Meganisi|38.641|20.754|69|45|GR|3800
South Uist|57.267|-7.317|69|45|GB|14000
Guadalajara Cathedral|20.677|-103.347|1|45|MX
Kotelny Island|75.439|138.827|69|45|RU|120000
Tree of Hippocrates|36.8947|27.291|59|45|GR
Omo River|4.497|36.014|106|45|ET
Monte Conero|43.551|13.605|66|45|IT
Quilotoa|-0.861|-78.897|51|45|EC
Chapel of the Holy Cross|34.832|-111.7668|8|45|US
Laguna de Bay|14.3|121.27|68|45|PH|24000
Tomb of Aurangzeb|20.0051|75.1914|87|45|IN
Tayrona National Natural Park|11.31|-73.997|65|45|CO|12000
Mariupol theatre|47.0961|37.5486|28|45
Imabari Castle|34.0633|133.0068|18|45|JP
Mount Tahat|23.289|5.534|66|45|DZ
Isla de Aves|15.67|-63.619|69|45|VE|320
Brihadisvara Temple, Gangaikonda Cholapuram|11.2063|79.4484|9|45|IN
Mont Aiguille|44.842|5.553|66|45|FR
Great Escape|43.351|-73.6901|23|45|US
Angel Oak|32.7178|-80.0794|59|45|US
Château de Chaumont|46.0518|2.365|20|45|FR
Cerro Chirripó|9.484|-83.489|66|45|CR
Valley of Fire State Park|36.4389|-114.5325|77|45|US
Çanakkale Martyrs' Memorial|40.0502|26.2193|88|45|TR
We Are Our Mountains|39.8371|46.7698|89|45|AZ
Pech Merle|44.5081|1.6444|46|45|FR|320
Ras Dashen|13.237|38.373|66|45|ET
Phimai Historical Park|15.2207|102.4939|77|44|TH
Nahargarh Fort|26.9375|75.8158|16|44|IN
Table Rock Lake|36.567|-93.3|68|44|US|3200
Tindhólmur|62.078|-7.435|69|44|FO|640
Brasstown Bald|34.874|-83.811|66|44|US
Fakarava|-16.31|-145.625|69|44|FR|27000
Bari Cathedral|41.1285|16.8689|1|44|IT
Päijänne|61.508|25.379|68|44|FI|26000
Khadjibey|46.4857|30.7434|18|44
Lake Tekapo|-43.9|170.525|68|44|NZ|7500
Certosa di Padula|40.3372|15.6519|7|44|IT
St Davids Cathedral|51.8819|-5.2678|1|44|GB
François Tomb|42.4174|11.6391|81|44|IT
Maison Bonaparte|41.9179|8.7383|33|44|FR
Alanya Castle|36.5333|31.9933|18|44|TR
Rongbuk Monastery|28.1952|86.8279|7|44|CN
Sweet Track|51.1642|-2.8264|81|44|GB
Kinugawa Onsen|36.8247|139.7164|50|44|JP|320
Mount Ebal|32.234|35.273|66|44
Spike Island, County Cork|51.835|-8.285|16|44|IE
Princely Abbey of Fulda|50.554|9.6717|7|44|DE
Vai|35.2542|26.2647|55|44|GR|700
Fiordland National Park|-45.386|167.347|65|44|NZ|89000
Namib-Naukluft National Park|-24.546|15.33|65|44|NA|180000
Longs Peak|40.255|-105.615|66|44|US
Mounts of Cantal|45.109|2.676|51|44|FR
Wat Phra Singh|18.7888|98.9812|9|44|TH
Ada Bojana|41.862|19.361|69|44|ME|1800
Ponmudi|8.76|77.117|66|44|IN
Bandhavgarh National Park|23.699|80.962|65|44|IN|17000
Alejandro Selkirk Island|-33.769|-80.801|69|44|CL|5600
Bulgarian Black Sea Coast|42.368|27.708|55|44|BG|700
Timna Valley|29.7878|34.9889|81|44|IL
Jumièges Abbey|49.4319|0.8192|7|44|FR
Palace of the Dukes of Burgundy|47.3219|5.0414|19|44|FR
Museum of Old and New Art|-42.8119|147.2594|33|44|AU
Antium|41.4483|12.6286|81|44|IT
Plaza Mayor, Salamanca|40.965|-5.6641|71|44|ES
Juan de Nova Island|-17.054|42.725|69|44|FR MG|1800
Artesonraju|-8.95|-77.633|66|44|PE
Bauhaus and its Sites in Weimar, Dessau and Bernau|50.975|11.329|106|44|DE
Heybeliada|40.875|29.089|69|44|TR|1200
Asse II mine|52.1289|10.6708|96|44|DE
Kaunos|36.8283|28.6258|81|44|TR
Ban Jelačić Square|45.8131|15.9772|71|44|HR
Mur de Huy|50.5155|5.2467|75|44|BE
Mocha Island|-38.365|-73.915|69|44|CL|5500
Lviv Theatre of Opera and Ballet|49.844|24.0262|26|44|UA
Šibenik Cathedral|43.7356|15.8892|1|44|HR
Babak Fort|38.8372|46.9808|16|44|IR
Mount Mansfield|44.544|-72.814|66|44|US
Abbasid Samarra|34.3617|43.8019|81|44|IQ
Quiriguá|15.2694|-89.0403|81|44|GT
Augustine Volcano|59.363|-153.433|51|44|US
Mount Olympus|47.801|-123.711|66|44|US
Stowe House|52.0312|-1.018|33|44|GB
Redang Island|5.775|103.015|69|44|MY|4000
Hawar Islands|25.65|50.783|100|44|BH QA|5800
Wuhou Shrine, Chengdu|30.6483|104.047|9|44|CN
New Hampshire Motor Speedway|43.3623|-71.4613|31|44|US
Moray|-13.3293|-72.1964|81|44|PE
Ford Island|21.364|-157.96|69|44|US|1100
Dyatlov Pass|61.755|59.463|67|44|RU
Cittadella|36.0464|14.2394|17|44|MT
Honshū–Shikoku Bridge Project|33.7495|133.4976|37|44|JP
Śnieżne Kotły|50.783|15.567|97|44|PL
21st Century Museum of Contemporary Art, Kanazawa|36.5608|136.658|33|44|JP
Praia da Marinha|37.0897|-8.412|55|44|PT|700
Butchart Gardens|48.5653|-123.4694|76|44|CA|380
Karimunjawa|-5.833|110.417|100|44|ID|6800
Söyembikä Tower|55.8005|49.1052|41|44|RU|130
Hachijō-kojima|33.125|139.688|69|44|JP|1400
Church of the Jacobins|43.6039|1.4402|8|44|FR
South Pass|42.37|-108.914|67|44|US
Laetoli|-2.9962|35.3524|81|44|TZ
Tombs of the Kings|34.7761|32.4047|45|44|CY
Maragheh observatory|37.3959|46.2093|34|44|IR
Quedlinburg Abbey|51.7859|11.1368|7|44|DE
Udayagiri Caves|23.5387|77.7721|46|44|IN|320
St. Martin's Church, Landshut|48.5341|12.1511|8|44|DE
Alcohol and Drug Abuse Lake|34.091|-80.984|68|44|US|490
Barry Island|51.392|-3.275|69|44|GB
Nagasaki Peace Park|32.7756|129.8631|77|44|JP
Mangla Dam|33.1287|73.6452|38|44
Ettal Abbey|47.5696|11.0947|7|44|DE
Würzburg Cathedral|49.7934|9.9324|1|44|DE
Laykyun Sekkya|22.0802|95.2894|44|44|MM
Schluchsee|47.821|8.153|68|44|DE|1800
West Falkland|-51.797|-60.132|69|44|GB|54000
Nīhoa|23.061|-161.922|69|44|US|670
Salar de Atacama|-23.417|-68.267|68|44|CL|3200
Beach of La Concha|43.3152|-1.9915|55|44|ES|700
Kirtland Temple|41.6253|-81.3622|9|44|US
Findlater Castle|57.6924|-2.7704|18|44|GB
Moomin World|60.4731|22.0047|22|44|FI
Dykh-Tau|43.053|43.132|66|44
Lake Rakshastal|30.683|81.233|68|44|CN|13000
Samothrace temple complex|40.5008|25.5301|9|44|GR
Nastapoka arc|56.5|-76.5|60|44|CA
Barre des Écrins|44.922|6.36|66|44|FR
Mersea Island|51.796|0.94|69|44|GB|3400
Yoho National Park|51.395|-116.487|65|44|CA|29000
Petra tou Romiou|34.664|32.627|66|44|CY
Al-Balad, Jeddah|21.483|39.2|106|44|SA
Kuélap|-6.4179|-77.9233|15|44|PE
Kaal Bhairav Mandir, Varanasi|25.3176|82.9739|9|44|IN
Orlík Reservoir|49.578|14.164|68|44|CZ|4000
Bodmin Moor|50.563|-4.613|98|44|GB
Grand Canyon Skywalk|36.0122|-113.811|37|43|US
Benbecula|57.446|-7.32|69|43|GB|7300
Oplenac|44.25|20.6667|8|43|RS
Chimei Museum|22.9267|120.2436|33|43|TW
Punta La Marmora|39.988|9.324|66|43|IT
El Chichón|17.36|-93.228|51|43|MX
Mount Merbabu|-7.455|110.44|51|43|ID
Heraclea Pontica|41.2847|31.4147|81|43|TR
Sapporo TV Tower|43.0611|141.3564|41|43|JP|190
Mayapan|20.6294|-89.4606|81|43|MX
Centre Pompidou-Metz|49.1081|6.18|33|43|FR
Sahyun Castle|35.5958|36.0572|18|43|SY
Maeshowe|58.9966|-3.1882|81|43|GB
Kem Kem Group|30.9|-4|66|43|MA
Ganina Yama|56.9419|60.4738|96|43|RU
Wallops Flight Facility|37.9331|-75.4721|79|43|US
Kyiv Reservoir|50.906|30.499|68|43|BY UA|24000
Guadalupe Mountains National Park|31.917|-104.867|65|43|US|15000
Thracian Tomb of Kazanlak|42.6256|25.3992|33|43|BG
Manu National Park|-12.14|-71.66|65|43|PE|100000
Valentia Island|51.9|-10.35|69|43|IE|4100
Cathedral of Saint Demetrius|56.1292|40.4109|1|43|RU
Mangueshi Temple|15.5163|73.983|9|43|IN
Manuel Antonio National Park|9.376|-84.136|65|43|CR|21000
Sanahin Monastery|41.0872|44.6661|7|43|AM
Strokkur|64.3127|-20.3008|49|43|IS|320
Alaca Höyük|40.2339|34.6956|77|43|TR
Žitný ostrov|47.901|17.476|69|43|SK|35000
Tripura Sundari Temple|23.5089|91.4981|9|43|IN
Anghel Saligny Bridge|44.3404|28.017|37|43|RO
Crescent Lake|40.087|94.669|68|43|CN|320
Ennedi Plateau|17|23|106|43|TD
Wheeler Peak|36.557|-105.417|66|43|US
Ushba|43.124|42.66|66|43
Basilica of St. Pius X|43.0972|-0.0536|8|43|FR
Lincoln Castle|53.2349|-0.5409|18|43|GB
Cubbon Park|12.975|77.5933|77|43|IN|880
Well of Barhout|17.3403|52.4439|46|43|YE|320
Hansa-Park|54.0755|10.7802|23|43|DE
Kurapaty|53.9655|27.6113|45|43|BY
Mafate|-21.054|55.421|97|43|FR
Abruzzo, Lazio and Molise National Park|41.808|13.786|65|43|IT|18000
Tannheimer Tal|47.507|10.49|97|43|AT
Braga Cathedral|41.55|-8.427|1|43|PT
Andechs Abbey|47.9747|11.1825|7|43|DE
Primăverii Palace|44.4692|26.0924|19|43|RO
Mitla|16.9264|-96.3594|81|43|MX
Keros|36.891|25.649|69|43|GR|3100
Jebel Sahaba|21.9833|31.3333|45|43|SD
Beppu Onsen|33.2803|131.5|50|43|JP|320
Šolta|43.384|16.29|69|43|HR|6200
Jabal al-Lawz|28.654|35.306|66|43|SA
Alyosha Monument, Murmansk|68.9929|33.071|88|43|RU
Lala Mustafa Pasha Mosque|35.1249|33.9427|2|43
Vyborg Library|60.7089|28.7475|32|43|RU
Lysá hora|49.546|18.448|66|43|CZ
Catanduanes|13.833|124.25|69|43|PH|31000
Wilhelma|48.805|9.205|21|43|DE|440
Patriarchate of Peć|42.6612|20.2656|7|43
Saray-Jük|47.5|51.7333|81|43|KZ
Slieve League|54.638|-8.681|66|43|IE
Bear Lake|42|-111.333|68|43|US|13000
San Gorgonio Mountain|34.099|-116.825|66|43|US
Hvalsey Church|60.8281|-45.7804|8|43|GL
Adam-ondi-Ahman|39.9839|-93.9767|88|43|US
Thiepval Memorial|50.0506|2.6858|88|43|FR
Iejima|26.716|127.79|69|43|JP|3800
Lugu Lake|27.701|100.797|68|43|CN|5600
Bridal Veil Falls|43.0835|-79.0707|48|43|US|340
Onekotan|49.444|154.758|69|43|RU|14000
Mid-Ohio Sports Car Course|40.6893|-82.6364|31|43|US
Legoland Florida|27.9892|-81.6899|22|43|US
Bazaar of Tabriz|38.0808|46.2923|103|43|IR
Lavezzi archipelago|41.341|9.254|100|43|FR
20th-Century Architecture of Frank Lloyd Wright|39.906|-79.466|106|43|US
Murter|43.8|15.62|69|43|HR|3500
Lake Nipigon|49.833|-88.5|68|43|CA|56000
Pollino National Park|39.931|16.126|65|43|IT|35000
Algerian Desert|27.317|3.967|70|43|DZ|40000
İzmir Clock Tower|38.4189|27.1287|41|43|TR|130
Ipatiev Monastery|57.7772|40.8942|7|43|RU
Embiez|43.076|5.783|69|43|FR|780
City|38.03|-115.4361|89|43|US
Belton House|52.9431|-0.6178|33|43|GB
Monte Santo di Lussari|46.48|13.523|66|43|IT
Qiandao Lake|29.609|118.99|68|43|CN|19000
Heraklion Archaeological Museum|35.3392|25.1375|33|43|GR
Zuma Rock|9.13|7.234|66|43|NG
Isola del Garda|45.594|10.587|69|43|IT|320
Bahrain Island|26.036|50.551|69|43|BH|21000
Saint Petersburg Dam|60.0064|29.7483|38|43|RU
Gotska Sandön|58.361|19.248|69|43|SE|4800
Universal Beijing|39.854|116.6752|23|43|CN
Lake Tharthar|33.967|43.183|68|43|IQ|42000
Hin Sam Wan|18.251|103.8139|60|43|TH
Great Rift Valley, Kenya|0.443|36.24|106|43|KE
Temple of Confucius, Qufu|35.5967|116.984|9|43|CN
Palmerston Island|-18.067|-163.167|69|43|CK|1200
The Mission Inn Hotel & Spa|33.9833|-117.3728|92|43|US
Kition|34.9296|33.6295|81|43|CY
Sopoćani|43.1189|20.4228|7|43
Kasugayama Castle|37.1471|138.2056|18|43|JP
Szrenica|50.791|15.514|66|43|CZ PL
Stari Ras|43.1283|20.4157|81|43
Santa Ynez Valley|34.547|-119.858|97|43|US
Khüiten Peak|49.146|87.819|66|43|CN MN
Fulda Cathedral|50.554|9.672|1|43|DE
Koh Rong|10.7|103.233|69|42|KH|7100
Putna Monastery|47.866|25.5965|7|42|RO
Otranto Cathedral|40.1458|18.491|1|42|IT
Maarat al-Numan|35.6433|36.6683|81|42|SY
Mont Orohena|-17.623|-149.477|66|42|FR
Albrechtsburg|51.1666|13.4714|18|42|DE
Biak|-0.945|135.936|69|42|ID|84000
Baelo Claudia|36.0899|-5.7746|81|42|ES
Durango and Silverton Narrow Gauge Railroad|37.2692|-107.8826|33|42|US
Castello Normanno-Svevo|41.1281|16.8664|33|42|IT
Constantine's Bridge|43.7636|24.4569|37|42|BG
Ananuri|42.1636|44.7039|7|42|GE
Houtman Abrolhos|-28.717|113.783|100|42|AU|3200
Nojpetén|16.9297|-89.8917|81|42
Big Ben|-53.104|73.518|51|42|AU
Torre Egger|-49.293|-73.098|66|42|AR CL
Igora Drive|60.5144|30.1942|31|42|RU
Palais des Beaux-Arts de Lille|50.6309|3.0612|33|42|FR
Mano del Desierto|-24.1583|-70.1565|89|42|CL
Mount Wycheproof|-36.077|143.234|66|42|AU
Jack Hills|-26.117|117.15|66|42|AU
Cesana Pariol|44.9523|6.8051|77|42|IT
Redwood National Park|41.529|-124.058|65|42|US|14000
Redonda|16.938|-62.345|69|42|AG|980
Plöcken Pass|46.604|12.945|67|42|AT IT
El Ávila National Park|10.533|-66.867|65|42|VE|23000
Gulf Islands|48.95|-123.533|100|42|CA
Mount Lawu|7.627|111.194|51|42
Horsley Hills|13.651|78.397|66|42|IN
Haeinsa|35.8|128.1|9|42|KR
Cave Hill Cemetery|38.2456|-85.7158|45|42|US
RAAF Woomera Range Complex|-30.9553|136.5322|79|42|AU
Isin|31.9335|45.2852|81|42|IQ
Point Reyes National Seashore|38.067|-122.883|98|42|US
Populonia|42.9894|10.4914|81|42|IT
Unterlinden Museum|48.0798|7.3555|33|42|FR
Britannia Bridge|53.2163|-4.1858|37|42|GB
Hierve el Agua|16.8655|-96.276|48|42|MX|340
Đavolja Varoš|42.988|21.394|98|42
Pomposa Abbey|44.8319|12.1757|7|42|IT
Kansas Speedway|39.1158|-94.8311|31|42|US
Rasuwa Fort|28.2778|85.3778|16|42|NP
Lake Akan|43.452|144.099|68|42|JP|2900
Selimiye Mosque, Nicosia|35.1764|33.3644|2|42
Devils Postpile National Monument|37.6244|-119.084|88|42|US
Canossa Castle|44.576|10.4558|18|42|IT
Sita Ramachandraswamy Temple, Bhadrachalam|17.6669|80.8828|9|42|IN
Tomb of Hafez|29.6258|52.5584|87|42|IR
Lampione|35.552|12.321|69|42|IT|320
Lake Faak|46.578|13.925|68|42|AT|1200
Caroline Island|-9.955|-150.213|100|42|KI|1600
Admont Abbey|47.575|14.4622|7|42|AT
Dragonera|39.584|2.321|69|42|ES|1400
Truong Tien Bridge|16.4689|107.5886|37|42|VN
Livingston Island|-62.6|-60.5|69|42||25000
Super Pit gold mine|-30.7747|121.509|96|42|AU
Khandoba Temple, Jejuri|18.2724|74.1604|9|42|IN
Panagia Ekatontapiliani|37.0849|25.1519|8|42|GR
Kerama Islands|26.2|127.35|100|42|JP|4700
Fort Pulaski National Monument|32.0271|-80.8905|16|42|US
Greenway Estate|50.3819|-3.5878|33|42|GB
Kishiwada Castle|34.4588|135.3708|18|42|JP
Shemya|52.724|174.119|69|42|US|3100
Kalmar Castle|56.6581|16.3553|18|42|SE
Kjerag|59.033|6.596|66|42|NO
Empire State Plaza|42.6503|-73.7597|71|42|US
Dead Cities|36.3342|36.8442|81|42|SY
Rano Raraku|-27.122|-109.289|51|42|CL
Battle at the Harzhorn|51.8324|10.105|81|42|DE
Three Sisters|-33.7356|150.3144|60|42|AU
Okushiri Island|42.149|139.467|69|42|JP|9600
Gamzigrad|43.899|22.186|106|42|RS
Martand Sun Temple|33.7454|75.22|9|42
Nelson-Atkins Museum of Art|39.045|-94.581|33|42|US
Pico Simón Bolívar|10.834|-73.691|66|42|CO
Nusa Kambangan|-7.727|108.862|69|42|ID|8800
Alexander Archipelago|56.667|-134.083|100|42|US|150000
Group of Monuments at Mahabalipuram|12.6167|80.1917|9|42|IN
Western Xia mausoleums|38.435|105.9872|45|42|CN
Mount Pentelicus|38.081|23.883|66|42|GR
Putra Mosque|2.9361|101.689|2|42|MY
Bratsk Hydroelectric Power Station|56.2861|101.7861|38|42|RU
Mount Süphan|38.93|42.83|51|42|TR
Tara River Canyon|43.251|19.008|53|42|BA ME|3000
Mont Ross|-49.6|69.5|51|42|FR
Todgha Gorge|31.588|-5.593|53|42|MA|3000
Eggenberg Palace, Graz|47.0739|15.3913|19|42|AT
Daksharamam|16.792|82.0633|9|42|IN
Song-Köl|41.85|75.15|68|42|KG|13000
Cape Bon|37.069|11.043|64|42|TN
Cathedral Basilica of Our Lady of the Rosary, Manizales|5.0675|-75.5174|1|42|CO
Lowell Observatory|35.2028|-111.6644|34|42|US
Rouen-Les-Essarts|49.3306|1.0046|31|42|FR
Hương Temple|20.6183|105.7475|9|42|VN
Quabbin Reservoir|42.359|-72.3|68|42|US|8000
Haystack Rock|45.8844|-123.9681|60|42|US
Langtang|28.25|85.5|97|42|NP
The Senator|28.7198|-81.3313|59|42|US
Fort Sumner|34.4019|-104.1947|16|42|US
Kellie's Castle|4.4744|101.0878|18|42|MY
Ananthagiri Hills, Vikarabad district|17.312|77.863|66|42|IN
Utah Lake|40.22|-111.8|68|42|US|16000
Montreux Casino|46.4295|6.9117|29|42|CH
Duge Bridge|26.3856|104.6739|37|42|CN
Saint Michel d'Aiguilhe|45.05|3.8825|8|42|FR
Häme Castle|61.0035|24.4598|18|42|FI
Mahendragiri|18.967|84.365|66|41|IN
Gniezno Cathedral|52.5368|17.5926|1|41|PL
Puy Mary|45.109|2.676|66|41|FR
Kal Bhairav Temple, Ujjain|23.2182|75.7686|9|41|IN
Ordesa y Monte Perdido National Park|42.672|0.056|65|41|ES|10000
Akosombo Dam|6.2989|0.0585|38|41|GH
ESO Hotel|-24.6403|-70.3883|92|41|CL
Hengam Island|26.633|55.867|69|41|IR|4800
Boulders Beach|-34.197|18.451|55|41|ZA|700
Red River Valley|49|-97.5|97|41|CA US
Korčula|42.95|17.1167|81|41|HR
Kentucky Kingdom|38.1954|-85.7472|23|41|US
Hohenstaufen Castle|48.7431|9.7164|18|41|DE
Kirillo-Belozersky Monastery|59.8572|38.3686|7|41|RU
Karakul|39.04|73.42|68|41|TJ|16000
Grüner See|47.542|15.056|68|41|AT|320
Coco Islands|14.117|93.368|100|41|MM|3600
St. Salvator's Cathedral|51.2055|3.2216|1|41|BE
Great Living Chola Temples|10.7831|79.1325|88|41|IN
Knap of Howar|59.3493|-2.9108|81|41|GB
Battle Abbey|50.915|0.4858|7|41|GB
Fiery Cross Reef|9.617|112.967|69|41||1300
Tadoba Andhari Tiger Reserve|20.249|79.425|65|41|IN|33000
Îles d'Hyères|43.01|6.404|100|41|FR|4300
Sterkfontein|-26.016|27.7346|46|41|ZA|320
National Memorial Cemetery of the Pacific|21.3123|-157.8461|45|41|US
Si Thep Historical Park|15.4666|101.1501|77|41|TH
Jameos del Agua|29.1569|-13.4321|46|41|ES|320
Jezercë|42.442|19.813|66|41|AL
Miyako Islands|24.4|125|100|41|JP|12000
Gunung Mulu National Park|4.043|114.813|65|41|MY|18000
Grottoes of Catullus|45.5015|10.6064|81|41|IT
Hala Sultan Tekke|34.8853|33.61|2|41|CY
Porto Santo|33.062|-16.356|69|41|PT|5100
General Carrera Lake|-46.438|-71.715|68|41|AR CL|34000
Sakya Monastery|28.9048|88.0178|7|41|CN
Joseph Stalin Museum|41.9872|44.1136|33|41|GE
Ningaloo Coast|-22.739|113.628|69|41|AU|67000
Six Flags Fiesta Texas|29.5995|-98.6094|23|41|US
Lake Doxa|37.929|22.286|68|41|GR|3200
La Mano de Punta del Este|-34.9579|-54.9372|89|41|UY
Temple of Apollo|37.1103|25.3723|9|41|GR
Cantacuzino Castle|45.414|25.5428|18|41|RO
Jameh Mosque of Makki|29.4888|60.854|2|41|IR
Gandantegchinlen Monastery|47.9231|106.895|7|41|MN
Yading|28.463|100.281|98|41|CN|320
Arslantepe|38.3819|38.3611|81|41|TR
Belcher Islands|56.333|-79.5|100|41|CA|43000
Western Desert|26.583|28.417|70|41|EG|400000
Dinosaur Provincial Park|50.7617|-111.485|77|41|CA|7200
Hoh Xil|35.15|91|106|41|CN
Mount Wellington|-42.899|147.232|66|41|AU
Dikson Island|73.507|80.546|69|41|RU|4000
Tournai Cathedral|50.6065|3.3889|1|41|BE
Saguia el-Hamra|27.154|-13.203|97|41
Rosary Basilica|43.0975|-0.0575|8|41|FR
Aitana|38.661|-0.275|66|41|ES
Trani Cathedral|41.2822|16.4185|1|41|IT
České Švýcarsko National Park|50.883|14.389|65|41|CZ|7100
Samye|29.3264|91.5042|7|41|CN
Tower of the Americas|29.4189|-98.4836|41|41|US
Machias Seal Island|44.5|-67.101|69|41|CA US|320
Ban Chiang|17.5486|103.3583|81|41|TH
South China Karst|24.9233|110.3544|60|41|CN|22000
Islamic Civilization Center|41.3353|69.2403|35|41|UZ
Tindari|38.1456|15.0397|81|41|IT
Shivagange|13.168|77.222|66|41|IN
Ebon Atoll|4.633|168.717|69|41|MH|1900
Lake Argentino|-50.233|-72.767|68|41|AR|30000
Temple of Bacchus|34.0061|36.2039|9|41|LB
Lamu Island|-2.283|40.867|69|41|KE
Eshnunna|33.75|44.75|81|41|IQ
Mount Elgon|1.119|34.526|51|41|KE UG
Shiv Mandir, Ambarnath|19.1986|73.1766|9|41|IN
Tuman Monastery|44.5914|21.6442|7|41|RS
Manus Island|-2.1|146.9|69|41|PG|35000
Monasterio de Piedra|41.1933|-1.7825|7|41|ES
Cremona Cathedral|45.1335|10.0255|1|41|IT
Lake Baskunchak|48.167|46.883|68|41|RU|8600
Pachacamac|-12.2518|-76.9062|81|41|PE
Brunswick Cathedral|52.2642|10.5242|1|41|DE
Gallinara|44.026|8.226|69|41|IT|320
Rapa Nui National Park|-27.073|-109.349|65|41|CL|6600
Fastnet Lighthouse|51.3933|-9.6049|0|41|IE|130
Bananal Island|-11.333|-50.417|69|41|BR|110000
Alden Biesen Castle|50.8417|5.5206|18|41|BE
Iliamna Lake|59.536|-155.024|68|41|US|41000
Tihuța Pass|47.269|25.019|67|41|RO
Musée Condé|49.1939|2.4853|33|41|FR
Torre del Mangia|43.3182|11.3322|33|41|IT
Annie Palmer|18.0839|-77.1339|33|41|JM
Kuhikugu|-12.5583|-53.1111|81|41|BR
Fortress of Klis|43.56|16.5239|15|41|HR
Castle of Guimarães|41.4478|-8.2903|18|41|PT
Iguaçu National Park|-25.5|-53.95|65|41|BR|34000
Atafu|-8.558|-172.497|69|41|TK|1500
Salt Lake Tabernacle|40.7704|-111.893|8|41|US
Sphinx|45.4083|25.4698|60|41|RO
Château de Falaise|48.8932|-0.2039|18|40|FR
Yuzhny Island|72|54|69|40|RU|150000
Qurnat as Sawda'|34.3|36.117|66|40|LB
Tangkuban Perahu|-6.77|107.6|51|40|ID
John and Mable Ringling Museum of Art|27.3815|-82.5598|33|40|US
Ai-Petri|44.451|34.053|66|40
Yufuin Onsen|33.266|131.3686|50|40|JP|320
La Désirade|16.317|-61.05|69|40|FR|3700
Lingering Garden|31.3175|120.5881|76|40|CN|260
Taal Lake|13.987|121.012|68|40|PH|12000
Auckland Island|-50.708|166.113|69|40|NZ|18000
Mount Waddington|51.374|-125.263|66|40|CA
Yahiko Shrine|37.7066|138.826|6|40|JP
Rose Valley, Bulgaria|42.583|25.167|97|40|BG
Kosava Castle|52.7656|25.1217|18|40|BY
Santa Rosa Island|33.95|-120.101|69|40|US|12000
Murcia Cathedral|37.984|-1.1286|1|40|ES
Sri Aurobindo Ashram|11.9367|79.8342|8|40|IN
Lake Enriquillo|18.486|-71.615|68|40|DO|15000
El Torcal de Antequera|36.964|-4.546|98|40|ES|3700
Bruniquel Cave|44.062|1.6762|46|40|FR|320
Akhaltsikhe Castle|41.6429|42.9781|18|40|GE
Dumfries House|55.4551|-4.3111|33|40|GB
Tresco, Isles of Scilly|49.954|-6.332|69|40|GB|1400
Eanna|31.3222|45.6361|9|40|IQ
Novosibirsk Opera and Ballet Theatre|55.0303|82.9235|26|40|RU
Anzhu Islands|75.475|143.042|100|40|RU
Acasta Gneiss|65.1666|-115.582|60|40|CA
Arco de Santa Catalina|14.5596|-90.7341|37|40|GT
Hamun Lake|30.765|61.637|98|40|AF IR|79000
Puebla Cathedral|19.0428|-98.1984|1|40|MX
Monegros Desert|41.633|-0.183|70|40|ES|40000
Lac Saint-Jean|48.594|-72.03|68|40|CA|25000
Perperikon|41.7147|25.4653|81|40|BG
Solesmes Abbey|47.8521|-0.3031|7|40|FR
Quiraing|57.641|-6.267|66|40|GB
Sindhudurg Fort|16.042|73.4599|16|40|IN
Darul Aman Palace|34.4648|69.1089|19|40|AF
Kravica|43.1558|17.6083|48|40|BA|340
Göttweig Abbey|48.3666|15.6123|7|40|AT
Rheinsberg Palace|53.0986|12.8894|19|40|DE
Batt Reef|-16.4|145.767|69|40|AU
Mor Gabriel Monastery|37.3218|41.5385|7|40|TR
Cueva de los Verdes|29.1608|-13.4387|46|40|ES|320
Toba Aquarium|34.4817|136.846|21|40|JP|260
Mount Lemmon|32.443|-110.788|66|40|US
Dalain Modon Khüis|50.978|100.506|69|40|MN
Salvador Dalí Museum|27.766|-82.6315|33|40|US
Barania Góra|49.611|19.011|66|40|PL
Gunung Leuser National Park|3.5|97.5|65|40|ID|75000
Badain Jaran Desert|40.072|102.21|70|40|CN|180000
Ravanica|43.9728|21.4967|7|40|RS
Shoshone Falls|42.5952|-114.4009|48|40|US|340
Hangzhou Bay Bridge|30.45|121.1333|37|40|CN
Tara Tarini Mandir|19.4897|84.8998|9|40|IN
Necker Island|23.575|-164.7|69|40|US|340
Shoushtar Historical Hydraulic System|32.054|48.849|106|40|IR
Geospatial Information Authority of Japan|36.1046|140.0846|34|40|JP
Nagarhole National Park|12.06|76.151|65|40|IN|20000
Arguin|20.603|-16.461|69|40|MR|3000
Taj-ul-Masajid|23.2629|77.3928|2|40|IN
Great Mosque of Diyarbakır|37.9122|40.2358|2|40|TR
Christiansø|55.32|15.188|69|40|DK|1200
National Museum of Racing and Hall of Fame|43.0764|-73.7733|33|40|US
Skokloster Castle|59.7031|17.6214|18|40|SE
Russian village of Niigata|37.8404|139.2931|33|40|JP
Peasants' War Panorama|51.3661|11.1033|33|40|DE
Tour Perret|49.8909|2.3063|40|40|FR
Augsburg Cathedral|48.3727|10.8966|1|40|DE
Kuon-ji|35.3819|138.4248|9|40|JP
Doiran Lake|41.217|22.75|68|40|GR MK|5300
Hokkaido Koma-ga-take|42.063|140.677|51|40|JP
Avicenna Mausoleum|34.7915|48.5132|13|40|IR
The Storr|57.507|-6.183|66|40|GB
Bhoganandishwara Temple|13.3868|77.698|9|40|IN
Cholula|19.0569|-98.3014|81|40|MX
National Library of Australia|-35.2964|149.1294|32|40|AU
Santa Catarina Island|-27.552|-48.479|69|40|BR|16000
Gombe National Park|-4.667|29.633|65|40|TZ|5800
Taftan|28.6|61.133|51|40|IR
U.S. Space & Rocket Center|34.7114|-86.6542|33|40|US
St. Mark's Church, Zagreb|45.8161|15.9739|8|40|HR
Papa Westray|59.353|-2.891|69|40|GB|2400
Custer State Park|43.7458|-103.418|77|40|US|14000
Kandariya Mahadeva Temple|24.853|79.9196|9|40|IN
Koporye|59.7092|29.0322|15|40|RU
Lake Naivasha|-0.769|36.351|68|40|KE|9400
Castle of Púbol|42.0146|2.9832|18|40|ES
Hasanamba Temple|13.0024|76.0934|9|40|IN
Bargi Dam|22.9417|79.925|38|40|IN
Wolf Rock Lighthouse|49.9453|-5.8083|0|40|GB|130
Groote Eylandt|-13.933|136.6|69|40|AU|38000
Maroon Bells|39.071|-106.989|66|40|US
Imperial Tombs of the Ming and Qing Dynasties|31.0167|112.65|45|40|CN
Gorham's Cave|36.1208|-5.3424|46|40|GB|320
Tokuyama Dam|35.6653|136.5022|38|40|JP
Vembanad|9.85|76.35|68|40|IN|36000
Anderstorp Raceway|57.2642|13.6014|31|40|SE
Iwamura Castle|35.3603|137.4513|18|40|JP
Atlasov Island|50.86|155.559|51|40|RU
McNeil Island|47.207|-122.682|69|40|US|3400
Constanța Casino|44.1705|28.6635|35|40|RO
Hisingen|57.767|11.883|69|40|SE|11000
Namiseom|37.792|127.525|69|40|KR
Greater Tunb Island|26.264|55.305|69|40|IR|2600
Bâlea Lake|45.602|24.617|68|40|RO|320
Sea Island, Georgia|31.2|-81.333|69|40|US
White Desert National Park|27.277|28.2|65|40|EG|6000
San Cristóbal Hill|-33.425|-70.633|66|40|CL
Qal'at al-Bahrain|26.2336|50.5206|81|40|BH
Rote Island|-10.744|123.118|69|40|ID|28000
Observation Post Alpha|50.7239|9.9319|32|40|DE
Fuji-Hakone-Izu National Park|34.667|139|65|40|JP|33000
San Diego Zoo Safari Park|33.1|-117.0025|21|40|US
Hayli Gubbi|13.51|40.716|51|39|ET
Sapelo Island|31.4775|-81.2417|55|39|US|700
Ohara Museum of Art|34.5962|133.7707|33|39|JP
Kihnu|58.129|23.985|69|39|EE|3200
Kyparissia|37.2508|21.6705|81|39|GR
Basílica del Voto Nacional|-0.215|-78.5074|8|39|EC
Ding Mausoleum|40.295|116.2158|13|39|CN
Uwajima Castle|33.2195|132.565|18|39|JP
Yassıada|40.864|28.993|69|39|TR|320
Mount Kaimon|31.18|130.528|51|39|JP
Zhouzhuang|31.131|120.8355|104|39|CN
Cristo de la Concordia|-17.3843|-66.135|44|39|BO
Bachkovo Monastery|41.9423|24.8499|7|39|BG
Plimoth Patuxet|41.9391|-70.626|33|39|US
Circuit de Charade|45.7425|3.0289|31|39|FR
Hubbard Glacier|60.314|-139.371|52|39|CA US|3000
Los Millares|36.9626|-2.5216|45|39|ES
Iowa Speedway|41.6741|-93.0163|31|39|US
Jebel Hafeet|24.058|55.781|66|39|AE OM
Quebrada de Humahuaca|-23.2|-65.349|53|39|AR|49000
Donousa|37.105|25.814|69|39|GR|3000
Sculptural Ensemble of Constantin Brâncuși at Târgu Jiu|45.0374|23.2854|89|39|RO
Siurana|41.2578|0.9319|88|39|ES
Sinharaja Forest Reserve|6.24|80.28|98|39|LK|7500
Palmaria|44.043|9.844|69|39|IT|1000
Kentucky Speedway|38.7096|-84.9162|31|39|US
Utö|59.783|21.367|69|39|FI|720
Big Cypress National Preserve|25.97|-81.081|98|39|US
Kostyonki–Borshchyovo|51.3858|39.0517|81|39|RU
Château Cheval Blanc|44.9195|-0.1893|20|39|FR
Pserimos|36.94|27.141|69|39|GR|3000
Universidad Laboral de Gijón|43.5241|-5.6135|33|39|ES
Pazo de Meirás|43.3575|-8.2961|88|39|ES
Aqueduct of Vanvitelli|41.0593|14.402|36|39|IT
Yusufeli Dam|40.8161|41.6447|38|39|TR
Cézembre|48.677|-2.071|69|39|FR
Château de Quéribus|42.8367|2.6217|18|39|FR
Teshima|34.483|134.067|69|39|JP|3000
Kitadaitōjima|25.945|131.306|69|39|JP|2800
Toyama Castle|36.6933|137.211|18|39|JP
Apostle Islands|46.965|-90.664|100|39|US|12000
Caravan Bridge|38.4221|27.1521|37|39|TR
Friendship Bridge|-25.5096|-54.6011|37|39|BR PY
Lake Sfânta Ana|46.126|25.888|68|39|RO|350
Roman theatre of Philippopolis|42.1468|24.751|28|39|BG
Lysefjord|59.01|6.359|54|39|NO|5000
Temple Square|40.7706|-111.8925|71|39|US
Ještěd Tower|50.7326|14.9846|41|39|CZ|130
The Endless Column|45.0374|23.2854|88|39|RO
Castle Drogo|50.6959|-3.811|33|39|GB
Matsuo mine|39.9381|140.9377|96|39|JP
PPG Place|40.4398|-80.0032|95|39|US
Santo Toribio de Liébana|43.1503|-4.6543|7|39|ES
Hardanger Bridge|60.4792|6.8297|37|39|NO
Kamieniec Ząbkowicki Palace|50.5208|16.8808|19|39|PL
National Park of American Samoa|-14.258|-170.683|65|39|US|5900
Buru|-3.446|126.632|69|39|ID|230000
Suramadu Bridge|-7.1833|112.7803|37|39|ID
Mount Danxia|25.0319|113.7461|104|39|CN|10000
Lion's Head|-33.935|18.389|66|39|ZA
Château d'Eu|50.0494|1.4169|20|39|FR
Tobu World Square|36.8078|139.712|71|39|JP
Ancient Thera|36.3634|25.4778|81|39|GR
Winterthur Museum, Garden and Library|39.8058|-75.6008|33|39|US
Kami-shima|34.533|136.983|69|39|JP|700
Vanderbilt Mansion National Historic Site|41.7961|-73.9419|88|39|US
Rat Islands|51.788|178.303|100|39|US|24000
Lake Simcoe|44.437|-79.339|68|39|CA|22000
Goguryeo tombs|38.8631|125.415|81|39|KP
Storstrøm Bridge|54.966|11.8848|37|39|DK
Larsen Ice Shelf|-67.5|-62.5|52|39||3000
Alegranza|29.393|-13.509|69|39|ES|2600
World Figure Skating Hall of Fame|38.7938|-104.849|33|39|US
BAPS Hindu Mandir Abu Dhabi|24.6165|54.7319|9|39|AE
Lake Pleshcheyevo|56.766|38.784|68|39|RU|5700
Jamaica Inn|50.5623|-4.5667|33|39|GB
Galápagos National Park|-0.333|-90|65|39|EC|70000
Brazzaville–Kinshasa Bridge|-4.2592|15.2847|37|39|CD CG
Butrón|43.3717|-2.9144|18|39|ES
Zoara|31.0469|35.5025|81|39|JO
Vignemale|42.774|-0.147|66|39|ES FR
Château de Carrouges|48.5601|-0.1544|20|39|FR
Akhmim|26.5642|31.7461|81|39|EG
Branicki Palace, Białystok|53.1306|23.165|19|39|PL
Palace of Culture|47.1574|27.587|19|39|RO
Dubai International Financial Centre|25.2142|55.2814|77|39|AE
Teatro Ariston|43.8174|7.7774|29|39|IT
Sükhbaatar Square|47.9189|106.918|71|39|MN
Abydos|40.1953|26.405|81|39|TR
Cathedral of La Plata|-34.9229|-57.9563|1|39|AR
Casapueblo|-34.9089|-55.0449|92|39|UY
Grand Inga Dam|-5.5458|13.5569|38|39|CD
Arctic World Archive|78.2383|15.4471|32|39|NO
Desventuradas Islands|-26.32|-80|100|39|CL|1900
Vatnajökull National Park|64.5|-17|65|39|IS|97000
Nabi Shu'ayb|32.8053|35.4505|88|39
Olesko Castle|49.9683|24.9006|18|39|UA
Wuhan Yangtze River Bridge|30.5522|114.2828|37|39|CN
Nairobi National Park|-1.373|36.859|65|39|KE|8700
Almendres Cromlech|38.5575|-8.0611|81|39|PT
Maruthamalai Marudhachalamurthy Temple|11.0461|76.8519|9|39|IN
Haeundae LCT The Sharp|35.1604|129.1689|40|39|KR|530
Pico Cão Grande|0.118|6.566|66|39|ST
Basilique Sainte-Marie-Madeleine de Saint-Maximin-la-Sainte-Baume|43.4526|5.8637|8|39|FR
Rathcroghan|53.802|-8.304|81|39|IE
Cuevas del Drach|39.5357|3.3306|46|39|ES|320
Kodori Valley|43.1|41.8|53|39||3000
Green Citadel of Magdeburg|52.1269|11.6343|93|39|DE
Alaverdi Monastery|42.0333|45.3667|7|39|GE
Vágar|62.083|-7.267|69|39|FO|11000
Ogurja Ada|38.969|53.048|69|39|TM|5400
Kydonia|35.5173|24.0195|81|39|GR
Chhatarpur Temple|28.4944|77.1842|9|39|IN
Takatō Castle|35.8331|138.0628|18|39|JP
Stalin's bunker, Samara|53.1968|50.0976|88|39|RU
Fraser Valley|49.108|-122.292|97|39|CA
Sheikh Safi al-Din Khānegāh and Shrine Ensemble|38.2486|48.2914|13|39|IR
Mount Edziza|57.716|-130.635|66|39|CA
Pichincha|-0.177|-78.599|51|39|EC
Truso|54.2667|19.2636|81|39|PL
Oshima|41.5|139.383|69|39|JP|2500
Kromlau Azalea and Rhododendron Park|51.5356|14.6361|77|39|DE
Ohel|40.6862|-73.7371|13|39|US
Ferrara Cathedral|44.8358|11.6197|1|39|IT
San Jacinto Peak|33.815|-116.679|66|39|US
Łańcut Castle|50.0685|22.2346|18|39|PL
Vanikoro|-11.617|166.967|69|39|SB|11000
Men at Sea|55.4878|8.4112|44|39|DK
Smederevo Fortress|44.6686|20.9292|15|39|RS
Puyehue-Cordón Caulle|-40.59|-72.117|51|39|CL
Tegea|37.4553|22.4205|81|39|GR
Île Vierge Lighthouse|48.6389|-4.5669|0|39|FR|130
Idukki Dam|9.85|76.9667|38|39|IN
Terra Mítica|38.5603|-0.1589|22|39|ES
Bounty Islands|-47.756|179.047|100|39|NZ|930
Valles Caldera|35.867|-106.567|51|38|US
Yamunotri|31.0167|78.4125|10|38|IN
Mountain Lake|37.36|-80.534|68|38|US|360
Parkes Observatory|-32.9978|148.2629|34|38|AU
Carahunge|39.5507|46.0286|81|38|AM
Togakushi Shrine|36.7425|138.0851|6|38|JP
Baiheliang|29.715|107.388|98|38|CN
Shantar Islands|55|137.75|100|38|RU|40000
Alter do Chão, Pará|-2.5167|-54.95|55|38|BR|700
Grand Manan|44.708|-66.789|69|38|CA|9400
Whitehaven Beach|-20.2827|149.0349|55|38|AU|700
Yusupov Palace|44.4325|34.0894|19|38
Hongcun|30.0036|117.9817|104|38|CN|1500
Hotel Nacional de Cuba|23.1431|-82.3806|92|38|CU
Cusco Cathedral|-13.5163|-71.9781|1|38|PE
Taku Forts|38.9771|117.7053|15|38|CN
Russian Fort Elizabeth|21.9517|-159.6642|15|38|US
Reunion Tower|32.7753|-96.8089|41|38|US|220
Belfries of Belgium and France|50.635|3.515|106|38|BE FR
Jebel Jais|25.953|56.184|66|38|OM
Mount Gassan|38.546|140.027|51|38|JP
Bhangarh|27.0947|76.2906|81|38|IN
Engyō-ji|34.8911|134.6581|9|38|JP
Nellaiappar Temple|8.7279|77.6872|9|38|IN
Sankat Mochan Hanuman Temple|25.2821|83|9|38|IN
Hathigumpha inscription|20.263|85.7856|46|38|IN|320
Tutuila|-14.3|-170.722|69|38|US|9500
Alcazaba of Almería|36.8411|-2.4719|15|38|ES
Pelișor Castle|45.3606|25.5391|18|38|RO
Tiburón Island|28.967|-112.367|69|38|MX|28000
St. George Island|29.656|-84.881|69|38|US
Drumlanrig Castle|55.2737|-3.8087|18|38|GB
Jaromarsburg|54.677|13.436|9|38|DE
Vulci|42.4191|11.6281|81|38|IT
Vanua Levu|-16.583|179.183|69|38|FJ|60000
Oliwa Cathedral|54.4111|18.5578|1|38|PL
Tawang Monastery|27.5864|91.8575|7|38
Lyndon Baines Johnson Library and Museum|30.2857|-97.7292|33|38|US
Lystra|37.6635|32.2114|81|38|TR
Saadiyat Island|24.532|54.443|69|38|AE|4200
Baluarte Bridge|23.5343|-105.7596|37|38|MX
Dijon-Prenois|47.362|4.8996|31|38|FR
Dudhwa National Park|28.471|80.699|65|38|IN|18000
Vallée de Joux|46.583|6.217|97|38|CH
Magdeburg Water Bridge|52.2304|11.6963|36|38|DE
Lake Wānaka|-44.5|169.133|68|38|NZ|11000
Kaliakra|43.361|28.465|64|38|BG|2100
Bet Dwarka|22.456|69.101|69|38|IN|2700
Australian Convict Sites|-33.378|150.994|106|38|AU
Kings Peak|40.776|-110.373|66|38|US
Abbey of Saint-Michel-de-Cuxa|42.595|2.4167|7|38|FR
Temple of the Inscriptions|17.4836|-92.0468|9|38|MX
American Falls|43.085|-79.07|48|38|US|340
Monarch Butterfly Biosphere Reserve|19.606|-100.242|98|38|MX|17000
Hill Forts of Rajasthan|24.883|74.646|106|38|IN
Tubbataha Reef|8.953|119.868|106|38|PH
Lake Pamvotida|39.663|20.885|68|38|GR|3500
Columbretes Islands|39.898|0.685|100|38|ES|350
Montreal|30.5314|35.5608|17|38|JO
Castle of Almodóvar del Río|37.8074|-5.0237|18|38|ES
Green Island, Taiwan|22.662|121.49|69|38|TW|3100
Saint-Nazaire submarine base|47.2758|-2.2025|33|38|FR
Gerald R. Ford Presidential Museum|42.9683|-85.6775|33|38|US
Chilkoot Pass|59.697|-135.239|67|38|CA US
Rievaulx Abbey|54.2575|-1.1167|7|38|GB
La Trappe Abbey|48.6372|0.5733|7|38|FR
Meije|45.007|6.312|66|38|FR
Betio|1.356|172.932|69|38|KI|990
Synagogue of Santa María la Blanca|39.8569|-4.0304|3|38|ES
Araguainha crater|-16.7833|-52.9833|58|38|BR
Abbey of Santo Domingo de Silos|41.9619|-3.4191|7|38|ES
Col de la Schlucht|48.064|7.023|67|38|FR
Sighnaq|44.1567|66.9639|81|38|KZ
Piotrkowska Street|51.7761|19.4547|75|38|PL
Mount Osutaka|36.016|138.688|66|38|JP
Jost Van Dyke|18.45|-64.733|69|38|GB|2300
Thanh Hóa Bridge|19.8381|105.794|37|38|VN
Sunsphere|35.9617|-83.9233|41|38|US|130
Costanera Center|-33.4175|-70.6067|95|38|CL
Vellore Fort|12.9208|79.1283|16|38|IN
Three Mountains of Dewa|38.639|139.988|66|38|JP
Mary, Queen of the World Cathedral|45.4991|-73.5683|1|38|CA
Place de la Bourse, Bordeaux|44.8414|-0.5701|71|38|FR
Berg Castle|49.8142|6.0869|18|38|LU
Gaet'ale Pond|14.213|40.321|68|38|ET|3200
Ons Island|42.381|-8.933|69|38|ES|1700
Turkish State Cemetery|39.9369|32.8072|45|38|TR
Gleneagles Hotel, Torquay|50.4697|-3.5038|92|38|GB
Lake Tisza|47.6|20.667|68|38|HU|9000
Panhala Fort|16.8089|74.1092|16|38|IN
Dubai Fountain|25.1952|55.2751|43|38|AE
New Zealand Subantarctic Islands|-50.75|166.104|100|38|NZ|22000
Mago Island|-17.45|-179.15|69|38|FJ|3800
Fortifications of Diyarbakır|37.9109|40.2273|15|38|TR
Saana|69.044|20.855|66|38|FI
Batan Island|20.417|121.95|69|38|PH|7000
North Aegean Islands|40.333|25.333|100|38|GR TR
Scoresby Sound|70.5|-25|54|38|GL|5000
Herstmonceux Castle|50.8702|0.3392|18|38|GB
Histria|44.5475|28.7747|81|38|RO
Memorial Necrópole Ecumênica|-23.9485|-46.3437|41|38|BR
Vukovar water tower|45.344|19.0123|41|38|HR|130
Sacramento Valley|39|-121.5|97|38|US
Mount Yasur|-19.533|169.442|51|38|VU
Pont d'Arc|44.3819|4.4167|57|38|FR
Monastery of Varlaam|39.7252|21.6302|7|38|GR
Wizard Island|42.939|-122.146|69|38|US
Trowulan|-7.55|112.3667|5|38|ID
Lohagarh Fort|27.2197|77.4953|16|38|IN
Dukla Pass|49.418|21.696|67|38|PL SK
Ludwigslust Palace|53.3248|11.4882|19|38|DE
Esrange|67.8917|21.0814|79|38|SE
Cârța Monastery|45.7921|24.5691|7|38|RO
Maio, Cape Verde|15.231|-23.156|69|38|CV|13000
Dragon Bridge|46.0519|14.5103|37|38|SI
Ekʼ Balam|20.8911|-88.1363|81|38|MX
Gili Trawangan|-8.351|116.036|69|38|ID|1500
Vostok Island|-10.1|-152.383|69|38|GB KI|390
Hammershus|55.2712|14.7558|18|38|DK
Galeras|1.217|-77.367|51|38|CO
Santa Ana Volcano|13.853|-89.63|51|37|SV
Trị An Dam|11.1053|106.984|38|37|VN
Bouzov Castle|49.7044|16.8897|18|37|CZ
Penmarc'h Lighthouse|47.7982|-4.3728|0|37|FR|130
Ferapontov Monastery|59.9564|38.5675|7|37|RU
Lake Coeur d'Alene|47.515|-116.832|68|37|US|3200
Tantallon Castle|56.0564|-2.6506|18|37|GB
Falster|54.8|11.967|69|37|DK|18000
Beechey Island|74.717|-91.85|69|37|CA|1700
National Palace, Addis Ababa|9.0165|38.7605|19|37|ET
Beaufort Castle, Scotland|57.4527|-4.4903|18|37|GB
Lake Hazar|38.484|39.405|68|37|TR|7200
Paderborn Cathedral|51.7189|8.7553|1|37|DE
Falkenstein Castle|51.6817|11.265|18|37|DE
Orkhon Valley|47.557|102.831|97|37|MN|28000
Yerkes Observatory|42.5703|-88.5567|34|37|US
Mainland, Orkney|59|-3.1|69|37|GB|19000
Portland Head Light|43.6231|-70.2078|0|37|US|130
Mount Tendürek|39.355|43.867|51|37|TR
Maine penny|44.235|-68.5439|89|37
Siljan|60.85|14.8|68|37|SE|14000
Bageshwar Dham Balaji Temple|24.9306|79.5958|9|37|IN
Bieszczady National Park|49.112|22.665|65|37|PL|14000
Our Lady of Ljeviš|42.2114|20.7358|1|37
Umma|31.6674|45.8877|81|37|IQ
Lake Klopein|46.604|14.583|68|37|AT|840
Bulls of Guisando|40.3607|-4.4416|81|37|ES
Mines of Rammelsberg|51.8875|10.4317|33|37|DE
Disappointment Island|-50.607|165.97|69|37|NZ|1400
Vaygach Island|70.017|59.55|69|37|RU|46000
Avignon Cathedral|43.9517|4.8075|1|37|FR
Lixus|35.1987|-6.1104|81|37|MA
Second Temple of Hera|40.42|15.0056|9|37|IT
Yeongjongdo|37.483|126.517|69|37|KR|7900
Tsarevets|43.0833|25.6528|15|37|BG
Granite Peak|45.163|-109.807|66|37|US
The National WWII Museum|29.9431|-90.0704|33|37|US
Hokkaidō Shrine|43.0542|141.3077|6|37|JP
Leonel Viera Bridge|-34.911|-54.8729|37|37|UY
Křivoklát Castle|50.0378|13.8725|18|37|CZ
Sipadan|4.115|118.629|69|37|MY|320
Library of Pergamum|39.1325|27.1842|32|37|TR
Cathedral of San Juan, Puerto Rico|18.4658|-66.1178|1|37|US
Antelope Reef|16.45|111.58|69|37||2000
Trenčín Castle|48.8942|18.0447|18|37|SK
Starved Rock State Park|41.3214|-88.9903|77|37|US|2600
Lago del Turano|42.211|12.957|68|37|IT|1900
Troyes Cathedral|48.3003|4.0814|1|37|FR
Masaya Volcano|11.982|-86.162|66|37|NI
Sula Sgeir|59.096|-6.156|69|37|GB|440
Run|-4.558|129.681|69|37|ID|1500
Colophon|38.1156|27.1422|81|37|TR
Mont Mézenc|44.911|4.195|51|37|FR
Bochnia Salt Mine|49.9692|20.4175|96|37|PL|1400
Lim|45.132|13.669|68|37|HR|3200
Schloss Hartheim|48.2812|14.1138|20|37|AT
Khalid ibn al-Walid Mosque|34.7368|36.7156|2|37|SY
Rosario Islands|10.175|-75.75|100|37|CO
Monte Vettore|42.817|13.267|66|37|IT
Bobbio Abbey|44.7667|9.387|7|37|IT
Irakleia|36.833|25.45|69|37|GR|3400
Aix Cathedral|43.5319|5.4472|1|37|FR
Sambhar Salt Lake|26.942|75.076|68|37|IN|12000
Beni Hasan|27.9314|30.8753|45|37|EG
Radha Raman Temple, Vrindavan|29.6953|77.6806|9|37|IN
Racconigi Castle|44.7689|7.6757|18|37|IT
Muséum de Toulouse|43.5931|1.4492|33|37|FR
Kocher Viaduct|49.178|9.7838|37|37|DE
Koli, Finland|63.094|29.809|66|37|FI
Peștera cu Oase|45.0167|21.8333|46|37|RO|320
Ulpia Traiana Sarmizegetusa|45.5158|22.7881|81|37|RO
Xinghai Square|38.8811|121.583|71|37|CN
Liptovská Mara|49.099|19.489|68|37|SK|3200
Ben Macdui|57.07|-3.669|66|37|GB
Basilica of Saint-Remi|49.2431|4.0419|8|37|FR
Triumphal Arch of Orange|44.1422|4.8048|11|37|FR
Lime Rock Park|41.9277|-73.3836|31|37|US
Blue Mosque, Tabriz|38.0736|46.3011|2|37|IR
Valle del Jerte|40.1397|-5.8806|88|37|ES
Klínovec|50.396|12.968|66|37|CZ
Vilm|54.323|13.533|69|37|DE|780
New Slains Castle|57.4154|-1.8323|18|37|GB
Church of Santo Domingo de Guzmán|17.0656|-96.7231|8|37|MX
West Island, Cocos (Keeling) Islands|-12.187|96.828|69|37|AU|2000
Kamogawa Sea World|35.1161|140.1206|21|37|JP
Farsi Island|27.993|50.172|69|37|IR|400
Fort Caroline|30.3869|-81.5006|16|37|US
Yasuní National Park|-0.77|-76.1|65|37|EC|79000
Miangas|5.556|126.585|69|37|ID|1400
Cape Hatteras Lighthouse|35.2506|-75.5288|0|37|US|130
Valley of Geysers|54.431|160.139|53|37|RU|3000
Nakaumi|35.467|133.2|68|37|JP|7400
Mount Heng|27.302|112.685|66|37|CN
Licancabur|-22.834|-67.883|51|37|BO CL
Tatsuno Castle|34.8688|134.5448|18|37|JP
Rock of Solutré|46.299|4.719|66|37|FR
Monte d'Accoddi|40.7907|8.4489|81|37|IT
Cape Ann|42.636|-70.632|64|37|US
Seven Coloured Earths|-20.4403|57.3734|60|37|MU
Melville Island|-11.5|130.933|69|37|AU|61000
Schloss Weißenstein|49.7627|10.8205|19|37|DE
Kaniv Hydroelectric Power Plant|49.7665|31.4717|38|37|UA
Shankaracharya Temple|34.0789|74.8436|9|37
Awashima Island, Niigata|38.461|139.241|69|37|JP|2500
Xueshan|24.383|121.23|66|37|TW
Wager Island|-47.724|-74.96|69|37|CL
Bilge Qaghan inscriptions|47.5573|102.8367|81|37
Washington-on-the-Brazos, Texas|30.324|-96.1535|77|37|US
Old Man of Hoy|58.8862|-3.4321|60|37|GB
Puʻu ʻŌʻō|19.386|-155.105|51|37|US
Vadstena Abbey|58.4506|14.8914|7|37|SE
Johnson South Reef|9.714|114.286|69|37||320
Spratly Island|8.645|111.92|69|37||480
Rohtas Fort|32.9653|73.5764|16|37
Kirstenbosch National Botanical Garden|-33.9875|18.4325|24|37|ZA
Salang Pass|35.314|69.037|67|37|AF
America's Stonehenge|42.8431|-71.2069|81|37|US
Ben Lomond|56.19|-4.633|66|37|GB
Alcântara Space Center|-2.3731|-44.3964|79|37|BR
Wat Phnom|11.576|104.9231|7|37|KH
Whiteface Mountain|44.366|-73.903|66|37|US
Kagoshima Castle|31.5985|130.5546|18|37|JP
Terminal Tower|41.4983|-81.6939|40|37|US|280
Goldstone Deep Space Communications Complex|35.4267|-116.89|95|37|US
Mytikas|40.086|22.359|66|37|GR
Kumbum Monastery|36.4901|101.5671|7|37|CN
Fukue Island|32.683|128.75|69|37|JP|14000
Saint Stepanos Monastery|38.9791|45.4733|7|37|IR
Tabuaeran|3.877|-159.337|69|37|KI|4600
Gnezdovo|54.7847|31.8795|81|37|RU
Juyong Pass|40.288|116.069|67|37|CN
Lake Lahontan|39.8|-118.5|68|37|US|3200
Garajonay National Park|28.126|-17.237|65|37|ES|5000
Bagalamukhi Temple, Himachal Pradesh|31.968|76.207|9|37|IN
Fort Pitt|40.4411|-80.009|16|37|US
Lake Ilopango|13.667|-89.05|68|37|SV|6800
Schouwen-Duiveland|51.665|3.884|69|37||14000
Wuhan Greenland Center|30.5859|114.3175|40|37|CN|620
Hood Canal|47.8|-122.7|54|37|US|16000
Devils Thumb|57.092|-132.369|66|37|CA US
Maijishan Grottoes|34.3501|106.006|46|36|CN|2800
Hecatompylos|35.9531|54.1037|81|36|IR
James A. Garfield Memorial|41.51|-81.5914|88|36|US
Mekedatu|12.2582|77.4487|48|36|IN|340
October Revolution Island|79.483|96.833|69|36|RU|95000
Oakwood Theme Park|51.7794|-4.8048|23|36|GB
Lake Bosumtwi|6.505|-1.409|68|36|GH|5600
Graciosa|39.053|-28.01|69|36|PT|6200
Pithom|30.5519|32.0986|81|36|EG
Čiovo|43.498|16.301|69|36|HR|4300
Navoi Theater|41.3092|69.2717|26|36|UZ
Pico Paraná|-25.253|-48.809|66|36|BR
Khone Phapheng Falls|13.9597|105.9867|48|36|LA|340
Jaufen Pass|46.826|11.311|67|36|IT
Duart Castle|56.4562|-5.6549|18|36|GB
Mount Tarawera|-38.227|176.507|66|36|NZ
Chongming Island|31.618|121.553|69|36|CN|28000
Wolfsschlucht II|49.4467|3.4077|33|36|FR
Hells of Beppu|33.3161|131.4689|50|36|JP|320
Broughton Castle|52.0404|-1.3919|18|36|GB
Tell Halaf|36.8268|40.0397|81|36|SY
Luray Caverns|38.6691|-78.5019|46|36|US|320
Bicaz Gorge|46.812|25.819|53|36|RO|3000
Tofua|-19.75|-175.067|66|36|TO
Preveli Beach|35.1522|24.4739|55|36|GR|700
Mamula|42.395|18.558|69|36|ME|320
Volga Hydroelectric Station|48.8261|44.6719|37|36|RU
Palace of the Kings of Navarre of Olite|42.4817|-1.6496|19|36|ES
Sutjeska National Park|43.337|18.684|65|36|BA|11000
Mount Chimaera|36.4314|30.4558|81|36|TR
Jackson Square|29.9575|-90.0631|71|36|US
Lipulekh Pass|30.234|81.029|67|36|IN
Aazhimala Shiva Temple|8.3569|77.0111|9|36|IN
Trakošćan Castle|46.2592|15.95|18|36|HR
Hirta|57.815|-8.581|69|36|GB|2100
Nufenen Pass|46.478|8.389|67|36|CH
Leap Castle|53.0281|-7.8085|18|36|IE
Suez Canal Bridge|30.8281|32.3177|37|36|EG
La Tortuga Island|10.932|-65.308|69|36|VE|10000
Bonneville Dam|45.6442|-121.9408|38|36|US
Lindisfarne Priory|55.6692|-1.8008|7|36|GB
Elevador Lacerda|-12.9742|-38.5131|88|36|BR
Gazivoda Lake|42.962|20.567|68|36||2800
Dashavatara Temple, Deogarh|24.5269|78.24|9|36|IN
Catalina Island|18.36|-69.005|69|36|DO|2400
Grand Buddha at Ling Shan|31.4319|120.0914|44|36|CN
Church of Cristo de la Luz|39.8606|-4.0243|8|36|ES
Innoshima|34.322|133.174|69|36|JP|4700
Rock Carvings in Tanum|58.7|11.3364|81|36|SE
Cape Froward|-53.893|-71.306|64|36|CL
Volga source|57.2513|32.468|88|36|RU
Bandelier National Monument|35.7789|-106.321|88|36|US
Fly Geyser|40.8594|-119.332|49|36|US|320
Yueyang Tower|29.3847|113.0883|41|36|CN
Smolensk Kremlin|54.7818|32.0391|15|36|RU
Île de la Possession|-46.407|51.758|69|36|FR|9800
Bhojeshwar Temple|23.1003|77.5797|9|36|IN
Mount Myōgi|36.289|138.744|66|36|JP
Tierra del Fuego National Park|-54.667|-68.5|65|36|AR|20000
Virgin Komi Forests|65.067|60.15|106|36|RU
Hulhumalé|4.213|73.54|69|36|MV|1100
Cawdor Castle|57.5243|-3.9266|18|36|GB
Temple of Music|42.9387|-78.8736|27|36|US
Gandzasar monastery|40.0568|46.5312|7|36|AZ
Tres Zapotes|18.4667|-95.4333|81|36|MX
Santa Maria di Collemaggio|42.3428|13.4047|8|36|IT
Kenai Fjords National Park|59.918|-149.988|65|36|US|42000
Cape Flattery|48.383|-124.714|64|36|US
Gujō Hachiman Castle|35.7533|136.9614|18|36|JP
Mariazell Basilica|47.7728|15.3186|8|36|AT
Chapada dos Veadeiros National Park|-13.95|-47.4|65|36|BR|39000
Wrest Park|52.008|-0.4121|77|36|GB
Antonivka Road Bridge|46.67|32.7203|37|36
Cannery Row|36.6165|-121.9006|75|36|US
Parque Arqueológico do Solstício|2.4767|-51.0106|81|36|BR
Pribilof Islands|57.18|-170.234|100|36|US|11000
Rosecliff|41.4653|-71.3056|33|36|US
Mangaia|-21.921|-157.923|69|36|CK|5800
Musa Dagh|36.258|35.904|66|36|TR
Cayambe|0.024|-77.989|51|36|EC
St Magnus Cathedral|58.9814|-2.9599|1|36|GB
Silver Lake|44.768|21.4|68|36|RS|3200
Kumbhakarna Mountain|27.667|88.033|66|36|NP
Cave of the Trois-Frères|43.0322|1.2121|46|36|FR|320
Takht Sri Patna Sahib|25.5961|85.2301|9|36|IN
Maguelone Cathedral|43.5125|3.8836|1|36|FR
Warrior of Capestrano|42.2667|13.7667|44|36
Shimao|38.5615|110.3074|81|36|CN
Clarion Island|18.359|-114.722|69|36|MX|32000
Korvatunturi|68.074|29.315|66|36|FI RU
Narach|54.852|26.75|68|36|BY|7100
Fort de Joux|46.8725|6.3742|16|36|FR
Torrazzo of Cremona|45.1337|10.0252|41|36|IT
Tomasee|46.633|8.672|68|36|CH|320
Kuno National Park|25.667|77.25|65|36|IN|15000
Susak|44.51|14.301|69|36|HR|1600
Bir Hakeim|31.5939|23.48|16|36|LY
Fortress of Deva|45.8886|22.8972|15|36|RO
Birth of the New World|18.4861|-66.6247|44|36|US
Palazzo della Pilotta|44.805|10.3261|19|36|IT
Bhutto family mausoleum|27.6947|68.3375|13|36|PK
Minusinsk Hollow|53.5|92|97|36|RU
Sultan Haji Omar Ali Saifuddien Bridge|4.8863|115.0835|37|36|BN
Sulak Canyon|43.01|46.828|53|36|RU|3000
Narai-juku|35.9653|137.8114|92|36|JP
Inhotim|-20.1241|-44.2188|24|36|BR
Côn Sơn Island|8.691|106.59|69|36|VN|5700
Pilgrimage Church of Saint John of Nepomuk|49.58|15.9419|8|36|CZ
Waitomo Glowworm Cave|-38.2608|175.1036|46|36|NZ|320
Périgueux Cathedral|45.1836|0.7228|1|36|FR
Tarangire National Park|-4|35.979|65|36|TZ|41000
Roque de los Muchachos|28.754|-17.885|66|36|ES
Xiaohe Cemetery|40.3364|88.6725|45|36|CN
Vía de la Plata|41.0881|-5.7036|81|36|ES
Lost Gardens of Heligan|50.2857|-4.8116|18|36|GB
Atlin Lake|60.013|-133.831|68|36|CA|22000
Alam-Kuh|36.376|50.962|66|36|IR
Kume Island|26.354|126.771|69|36|JP|6200
Pellworm|54.521|8.656|69|36|DE
Mount Nokogiri|35.16|139.841|66|36|JP
Ordu-Baliq|47.4311|102.6594|81|36|MN
Bavarian Forest National Park|48.967|13.383|65|36|DE|12000
Château de Hautefort|45.2596|1.145|20|36|FR
Laie Hawaii Temple|21.6471|-157.931|9|36|US
Circuit Mont-Tremblant|46.1877|-74.6099|31|36|CA
Arasbaran|38.74|46.7|66|36|IR
Hohle Fels|48.3792|9.7556|46|36|DE|320
Chopok|48.943|19.593|66|36|SK
Kawagarbo|28.438|98.683|66|36|CN
Tomb of King Tongmyong|38.8953|125.923|13|35|KP
Pangkor Island|4.22|100.555|69|35|MY|3400
Moissac Abbey|44.1056|1.0847|7|35|FR
Kodiak Archipelago|57.396|-153.483|100|35|US|94000
Holy Trinity Column, Olomouc|49.594|17.2505|44|35|CZ
Küstendorf|43.7956|19.5081|33|35|RS
Mausoleum of Omar Khayyám|36.1659|58.8222|13|35|IR
Monte Zoncolan|46.5|12.917|66|35|IT
Corcovado National Park|8.55|-83.583|65|35|CR|16000
Mount Tsurugi|33.854|134.094|66|35|JP
Pedraforca|42.24|1.703|66|35|ES
Lake Viverone|45.417|8.033|68|35|IT|1900
Kalozha Church|53.6784|23.8186|8|35|BY
Shazdeh Garden|30.0239|57.2821|76|35|IR|6300
Lawang Sewu|-6.9839|110.4106|93|35|ID
Roncevaux Pass|43.02|-1.324|67|35|ES
Kumano Hayatama Taisha|33.7321|135.9836|6|35|JP
Iğdır Genocide Memorial and Museum|39.9368|44.0795|33|35|TR
Muhu|58.6|23.25|69|35|EE|11000
St. Francis Xavier Cathedral, Grodno|53.6782|23.8316|1|35|BY
Amaravati Stupa|16.5755|80.3566|5|35|IN
Newstead Abbey|53.0784|-1.1929|7|35|GB
Sutter's Fort|38.5722|-121.47|16|35|US
Korela Fortress|61.0298|30.1225|15|35|RU
Anegada|18.731|-64.329|69|35|GB|5000
Kopeshwar Temple|16.7|74.6847|9|35|IN
Gleneagles Hotel|56.2831|-3.7514|92|35|GB
Mohonk Mountain House|41.7686|-74.1556|92|35|US
Brava, Cape Verde|14.867|-24.7|69|35|CV|6500
Nootka Island|49.743|-126.769|69|35|CA|18000
Lechuguilla Cave|32.1906|-104.5033|46|35|US|320
Penyal d'Ifac Natural Park|38.635|0.074|66|35|ES
Écréhous|49.283|-1.933|100|35|JE
Nemrut|38.623|42.247|51|35|TR
Clare Island|53.802|-9.986|69|35|IE|3200
Dürnstein Castle|48.3978|15.5219|18|35|AT
Wat Phra Si Rattana Mahathat|16.8236|100.2625|7|35|TH
Genoese fortress, Sudak|44.8416|34.9579|15|35
Biblioteca Joanina|40.2071|-8.4265|32|35|PT
Al Wusta Wildlife Reserve|19.7|57|98|35|OM|130000
Waw an Namus|24.9|17.75|66|35|LY
South Fork Dam|40.3483|-78.7753|38|35|US
Gran Sasso and Monti della Laga National Park|42.491|13.495|65|35|IT|31000
Monastery of San Juan de los Reyes|39.8577|-4.0316|7|35|ES
Richmond Raceway|37.5917|-77.4209|31|35|US
Srisailam Dam|16.0869|78.8972|38|35|IN
Tupungato|-33.359|-69.77|51|35|AR
Sulayman Mountain|40.529|72.783|66|35|KG
Fogo Island, Newfoundland and Labrador|49.664|-54.17|69|35|CA|13000
Southend Pier|51.5215|0.7195|56|35|GB
Pico Turquino|19.989|-76.836|66|35|CU
Ancient Siam|13.5458|100.6281|33|35|TH
Bergenhus Fortress|60.3997|5.3175|15|35|NO
Vallée du Rhône|45|4.83|97|35|FR
Monument to the uprising of the people of Kordun and Banija|45.3164|15.8049|88|35|HR
Black Mesa|36.932|-102.997|66|35|US
Praia do Cassino|-32.1917|-52.1583|55|35|BR|700
Unalaska Island|53.673|-166.648|69|35|US|42000
Bharhut|24.4469|80.845|81|35|IN
Bolingbroke Castle|53.1651|0.0169|18|35|GB
Sierra de Grazalema Natural Park|36.733|-5.386|98|35|ES|18000
Sprogø|55.333|10.967|69|35|DK|990
Dajia Jenn Lann Temple|24.3452|120.6236|9|35|TW
Tsavo East National Park|-2.779|38.772|65|35|KE|87000
Sir Bani Yas|24.333|52.633|69|35|AE|7500
Rio Negro Bridge|-3.1219|-60.0794|37|35|BR
Rt Kamenjak|44.783|13.91|64|35|HR|1600
Lake Plastiras|39.3|21.75|68|35|GR|3900
Trans-Pecos|30.56|-103.79|97|35|US
Contra Dam|46.1966|8.8482|38|35|CH
La Cabaña|23.1472|-82.35|16|35|CU
Lake Turgoyak|55.15|60.067|68|35|RU|4100
Aulani|21.3398|-158.1232|92|35|US
Blues Hall of Fame|35.1351|-90.0588|33|35|US
Svan towers|42.9164|43.0114|41|35
Changtai Yangtze River Bridge|32.0086|119.9683|37|35|CN
Lake Travis|30.392|-97.907|68|35|US|7000
Mosquito Island|18.511|-64.394|69|35|GB|570
Jebel Aqra|35.953|35.969|66|35|SY TR
Korangal Valley|34.881|70.905|97|35|AF
Krasnoyarsk Pillars|55.883|92.767|65|35|RU|17000
Lünersee|47.05|9.75|68|35|AT|850
Sambor Prei Kuk|12.8673|105.04|81|35|KH
Old Orhei|47.3014|28.9725|81|35|MD
Khangchendzonga National Park|27.656|88.312|65|35|IN|34000
Lago di Santa Croce|46.106|12.336|68|35|IT|3200
Le Puy Cathedral|45.0456|3.8848|1|35|FR
Bandiagara Escarpment|14.417|-3.317|98|35|ML|46000
Dades Gorges|31.583|-5.9|53|35|MA|3000
Roter Sand Lighthouse|53.855|8.0817|0|35|DE|130
Sázava Monastery|49.8774|14.8981|7|35|CZ
Ljubljana Cathedral|46.0507|14.5082|1|35|SI
Jinggang Mountains|26.6036|114.1958|104|35|CN|21000
Pescara Circuit|42.475|14.15|31|35|IT
Wular Lake|34.355|74.548|68|35||3900
Muthappan Temple|11.9825|75.4021|9|35|IN
Bodbe Monastery|41.6068|45.9331|7|35|GE
Biggesee|51.11|7.896|68|35|DE|1800
Hereford Cathedral|52.0542|-2.716|1|35|GB
Houtribdijk|52.6354|5.4142|38|35
Pamplona Cathedral|42.8197|-1.6411|1|35|ES
Val Canale|46.502|13.382|97|35|IT
Château de Roquetaillade|44.4926|-0.2698|18|35|FR
Shangchuan Island|21.665|112.796|69|35|CN|9400
Taal Basilica|13.8806|120.9248|8|35|PH
Notsuke Peninsula|43.6003|145.2976|55|35|JP|700
Land Between the Lakes National Recreation Area|36.857|-88.075|98|35|US
Mount Sanqing|28.952|118.052|66|35|CN
Es Trenc|39.3456|2.9833|55|35|ES|700
Arezzo Cathedral|43.467|11.8832|1|35|IT
Astrid Lindgren's World|57.6744|15.8436|22|35|SE
Volcanoes National Park|-1.468|29.492|65|35|RW|9100
Itria Valley|40.717|17.333|97|35|IT
International Volleyball Hall of Fame|42.2059|-72.6058|33|35|US
Tungurahua|-1.467|-78.442|51|35|EC
Ljubostinja|43.6514|20.9975|7|35|RS
Cypress Gardens|27.9901|-81.6919|23|35|US
Minnesota State Capitol|44.9543|-93.1022|33|35|US
Gjeravica|42.533|20.141|66|35
Tonyukuk inscriptions|47.6945|107.4761|89|35|MN
Ploutonion at Hierapolis|37.9267|29.1261|81|35|TR
Swan Islands, Honduras|17.411|-83.922|100|35|HN|1400
Toverland|51.3958|5.9858|23|35
Zlatni Rat|43.2558|16.6339|55|35|HR|700
Nea Moni of Chios|38.3739|26.0556|7|35|GR
Läckö Castle|58.675|13.22|18|35|SE
Al-Nabi Yunus Mosque|36.348|43.1595|2|35|IQ
Willow Springs International Motorsports Park|34.875|-118.264|31|35|US
Biebrza National Park|53.467|22.661|65|35|PL|19000
Kirishima Shrine|31.8586|130.8713|6|35|JP
Ōzu Castle|33.5094|132.541|18|35|JP
LUMA Arles|43.6733|4.6369|35|35|FR
Churches of Moldavia|47.733|25.933|106|35|RO
Nagore Dargah|10.818|79.858|2|35|IN
Euxinograd|43.2192|27.9947|19|35|BG
Old Grodno Castle|53.677|23.823|18|35|BY
Cumorah|42.994|-77.22|66|35|US
Thabana Ntlenyana|-29.467|29.267|66|35|LS
Miho no Matsubara|34.995|138.5228|55|35|JP|1300
Château de Loches|47.1248|0.9969|18|35|FR
Haedong Yonggungsa|35.1883|129.2233|9|35|KR
Trizonia island|38.367|22.073|69|34|GR|1200
Zacatón|22.9933|-98.1613|46|34|MX|320
Tomb of Aaron|30.3189|35.4073|13|34|JO
Eger Castle|47.9039|20.3794|18|34|HU
Rocas Atoll|-3.866|-33.802|69|34|BR|2200
Mount Siple|-73.433|-126.667|66|34
Ko Lanta|7.608|99.067|100|34|TH
Haeundae Beach|35.1586|129.1605|55|34|KR|700
Lake Senftenberg|51.5|14.017|68|34|DE|2900
Celilo Falls|45.6494|-120.9779|48|34|US|340
Water Island, U.S. Virgin Islands|18.321|-64.951|69|34|US|1100
Portland International Raceway|45.5969|-122.6958|31|34|US
Kotilingeshwara|12.9952|78.2948|9|34|IN
Al-Abbas Shrine|32.6172|44.0362|2|34|IQ
Ilha do Mel|-25.512|-48.339|69|34|BR
Buir Lake|47.807|117.692|68|34|CN MN|20000
Mount Kirishima|31.917|130.867|51|34|JP
La Fortaleza|18.4641|-66.1192|19|34|US
Southern Thule|-59.421|-27.23|100|34|GB
Vavaʻu|-18.651|-173.984|100|34|TO|9400
Keban Dam|38.8069|38.7569|38|34|TR
Saint Hripsime Church|40.167|44.3096|8|34|AM
Dolní Věstonice|48.8833|16.65|81|34|CZ
Jai Vilas Mahal|26.2047|78.1686|33|34|IN
Jeita Grotto|33.9439|35.6406|46|34|LB|320
Wahnfried|49.9409|11.5821|33|34|DE
Bunratty Castle|52.6967|-8.8118|18|34|IE
Heavenly Lake of Tian Shan|43.886|88.132|68|34|CN|1800
Id Kah Mosque|39.4723|75.9841|2|34|CN
Killarney National Park|52.021|-9.507|65|34|IE|8100
Aucanquilcha|-21.221|-68.468|51|34|CL
San Luis Valley|37.2|-105.42|97|34|US
Ribe Cathedral|55.328|8.7615|1|34|DK
Karakoram Pass|35.513|77.823|67|34
César E. Chávez National Monument|35.2273|-118.561|88|34|US
Qal'at Ja'bar|35.8975|38.4808|18|34|SY
Parco Nazionale del Cilento, Vallo di Diano e Alburni|40.2|15.2|65|34|IT|34000
Christ of Vũng Tàu|10.3264|107.0844|44|34|VN
Lake Clark National Park and Preserve|60.967|-153.417|65|34|US|100000
Quake Lake|44.853|-111.392|68|34|US|3200
Pylons of Messina|38.2458|15.6325|41|34|IT
Mount Ossa|39.8|22.7|66|34|GR
Goat Canyon Trestle|32.7292|-116.1833|37|34|US
Komine Castle|37.1326|140.2136|18|34|JP
Puncak|-6.704|106.994|67|34|ID
Gibson Desert|-23.73|127.997|70|34|AU|310000
Axel Heiberg Island|79.75|-91|69|34|CA|170000
Blue Mountains National Park|-33.797|150.445|65|34|AU|42000
Irazú Volcano|9.979|-83.853|51|34|CR
Gondwana Rainforests|-29.6|149.6|106|34|AU
Locmariaquer megaliths|47.5713|-2.9502|60|34|FR
Arch of Trajan|41.1325|14.7792|11|34|IT
Zemplínska šírava|48.783|22.037|68|34|SK|4600
Old Faithful Inn|44.4597|-110.8311|92|34|US
Brennender Berg|49.289|7.054|66|34|DE
Myrtos Beach|38.3436|20.5361|55|34|GR|700
Mount Le Conte|35.654|-83.437|66|34|US
Castle of Gibralfaro|36.7232|-4.4116|18|34|ES
Zwischenahner Meer|53.198|8.016|68|34|DE|1900
Wolong National Nature Reserve|30.85|102.89|98|34|CN|360
Acropolis of Rhodes|36.4402|28.2109|17|34|GR
Isla Barú|10.144|-75.683|69|34|CO
Rakata|-6.152|105.444|51|34|ID
Pan-STARRS|20.7073|-156.2559|34|34|US
Ilulissat Icefjord|69.15|-49.55|54|34|DK GL|51000
Monhegan, Maine|43.762|-69.32|69|34|US|2700
Borsippa|32.392|44.3417|81|34|IQ
North Iwo Jima|25.433|141.282|69|34|JP|1900
Hellfire Pass|14.3553|98.9525|33|34|TH
Zubarah|25.9834|51.0272|81|34|QA
Majdanpek|44.4167|21.9333|96|34|RS|24000
Church of Saint Sophia, Ohrid|41.1119|20.7939|8|34|MK
Avachinsky|53.255|158.833|51|34|RU
Oeno Island|-23.927|-130.737|69|34|GB|3600
Schaalsee|53.59|10.914|68|34|DE|3900
Gonbo Rangjon|32.959|77.249|66|34
Mallos de Riglos|42.351|-0.724|66|34|ES
Trim Castle|53.5543|-6.7898|18|34|IE
Our Lady of Tinos|37.5426|25.1627|8|34|GR
Athamanika|39.483|21.2|66|34|GR
Artaxata|39.8866|44.5794|81|34|AM
Pyramid of the Magician|20.3608|-89.7696|12|34|MX
Our Lady of the Rockies|46.0005|-112.446|89|34|US
Gallos|50.6671|-4.7594|44|34|GB
Shirayama Hime Shrine|36.4349|136.6358|6|34|JP
Koyna Dam|17.4017|73.7522|38|34|IN
Karpaka Vinayakar Temple|10.1189|78.6681|9|34|IN
Key Tower|41.5011|-81.6936|40|34|US|370
Chimgi-Tura|57.1533|65.5156|81|34|RU
Iberá Wetlands|-28.6|-57.817|98|34|AR
Château de Bity|45.4169|1.9211|18|34|FR
Willow Creek Community Church|42.0915|-88.1343|8|34|US
Grafeneck killing centre|48.3925|9.4292|20|34|DE
Victoria Island, Lagos|6.431|3.416|69|34|NG
Omar Ali Saifuddien Mosque|4.8896|114.9391|2|34|BN
Smolikas|40.09|20.926|66|34|GR
Fort Roupel|41.3455|23.3725|33|34|GR
Cadillac Mountain|44.353|-68.224|66|34|US
California Aqueduct|37.8297|-121.557|36|34|US
Erzberg mine|47.525|14.912|66|34|AT
Manakamana Temple|27.9|84.5833|9|34|NP
Guishan Guanyin|28.185|111.9633|44|34|CN
Simlipal National Park|21.75|86.33|65|34|IN|42000
Temple of Awwam|15.4044|45.3558|9|34|YE
Dino, Calabria|39.873|15.775|69|34|IT|570
Old Dongola|18.2231|30.7439|81|34|SD
Joya de Cerén|13.8275|-89.3562|81|34|SV
Srivilliputhur Andal Temple|9.5089|77.6322|9|34|IN
Lampsacus|40.3439|26.6836|81|34|TR
Marburger Schloss|50.8102|8.767|18|34|DE
Lake Mungo|-33.75|143.083|68|34|AU|9100
Borgholm Castle|56.8706|16.6433|18|34|SE
Grande-Terre, Guadeloupe|16.317|-61.429|69|34|FR|20000
Bang Saen Beach|13.2667|100.9333|55|34|TH|700
Highlands of Iceland|64.84|-18.11|70|34|IS|40000
Schlossberg|47.0761|15.4372|77|34|AT
Thousand Pillar Temple|18.0038|79.5747|9|34|IN
Bannack, Montana|45.1613|-112.9964|96|34|US
Mudumalai National Park|11.6|76.5|65|34|IN|14000
Yaganti temple|15.3508|78.1394|9|34|IN
Houat|47.39|-2.97|69|34|FR|1400
Tokushima Castle|34.0752|134.5553|18|34|JP
Siq|30.323|35.456|53|34|JO|3000
Cape Floristic Region|-34.167|18.375|106|34|ZA
Efate|-17.667|168.417|69|34|VU|24000
Tauresium|41.9001|21.6134|81|34
Puffing Billy Railway|-37.9075|145.3567|33|34|AU
Spaceport America|32.9895|-106.9694|79|34|US
Great Mosque of Sanaa|15.3531|44.2149|2|34|YE
Lake Hartwell|34.465|-82.845|68|34|US|3200
Pico Almanzor|40.247|-5.298|66|34|ES
Calgary Tower|51.0444|-114.0636|41|34|CA
Mohawk Valley|42.761|-73.687|97|34|US
Tarout Island|26.567|50.067|69|34|SA|4500
Athabasca Glacier|52.191|-117.255|52|34|CA|3000
Atauro|-8.24|125.58|69|34|TL|9500
Kitt Peak National Observatory|31.9583|-111.5967|34|34|US
Colossus of Barletta|41.3193|16.2815|44|34|IT
Thiên Đường Cave|17.5195|106.223|46|34|VN|320
Qaryat al-Faw|19.7833|45.15|81|34|SA
Lake Elgygytgyn|67.489|172.09|68|34|RU|8700
Actun Tunichil Muknal|17.1141|-88.8624|46|34|BZ|1100
Amir Kabir Dam|35.957|51.0908|38|34|IR
Hulao Pass|34.847|113.199|67|34|CN
Chitgar Lake|35.745|51.213|68|34|IR|3200
Lake Rożnów|49.732|20.714|68|34|PL|3200
Love Land|33.4517|126.4897|33|34|KR
Anacapa Island|34.004|-119.4|100|34|US|1300
Lake Beyşehir|37.782|31.508|68|34|TR|20000
Fort Worth Water Gardens|32.7478|-97.3267|76|34|US
Magura Cave|43.7183|22.6003|46|34|BG|320
Berzdorfer See|51.083|14.95|68|34|DE|3200
Belogradchik Rocks|43.621|22.685|66|34|BG
Palazzo dei Diamanti|44.8416|11.6211|19|34|IT
Bahrain World Trade Center|26.2392|50.5814|40|34|BH|310
La Mota Castle|41.3089|-4.9083|18|34|ES
Tjolöholm Castle|57.3986|12.1031|18|34|SE
Roque de los Muchachos Observatory|28.7636|-17.8947|34|34|ES
Mikura-jima|33.875|139.6|69|34|JP|3600
Benxihu Colliery|41.3278|123.7736|96|34|CN
Grand Jamia Mosque, Karachi|25.0479|67.3232|2|33|PK
Tsuyama Castle|35.0628|134.005|18|33|JP
Mantinea|37.6167|22.3833|81|33|GR
Nine Arch Bridge|6.8767|81.0611|37|33|LK
Rubjerg Knude Lighthouse|57.449|9.7755|0|33|DK
Lake Edward|-0.333|29.6|68|33|CD UG|37000
Eise Eisinga Planetarium|53.1874|5.5438|33|33
Socotra Rock|32.123|125.182|69|33|KR
Borgata|39.3775|-74.4351|92|33|US
Xochicalco|18.8043|-99.2966|81|33|MX
Portico of Glory|42.8806|-8.5451|89|33|ES
La Silla Observatory|-29.2575|-70.7375|34|33|CL
Kai Islands|-5.75|132.733|100|33|ID|30000
Torghatten|65.398|12.09|66|33|NO
Newport Tower|41.4858|-71.3099|41|33|US
Mount Terror|-77.517|168.533|51|33
First Thai–Lao Friendship Bridge|17.8783|102.7156|37|33|LA TH
Pulpí Geode|37.3817|-1.702|60|33|ES
Issus|36.8383|36.1644|81|33|TR
Bayonnaise Rocks|31.887|139.918|69|33|JP|320
Pulau Tekong|1.408|104.056|69|33|SG|4000
Diamond Rock|14.443|-61.039|69|33|FR|320
Columbus Lighthouse|18.4786|-69.8682|13|33|DO
Fleury Abbey|47.8095|2.3059|7|33|FR
Valdichiana|43.25|11.817|97|33|IT
Ilısu Dam|37.5311|41.8493|38|33|TR
Nā Pali Coast State Park|22.1833|-159.6417|77|33|US|4000
Takada Castle|37.11|138.2558|18|33|JP
Morrocoy National Park|10.856|-68.306|65|33|VE|14000
Church of the Holy Apostles Peter and Paul, Ras|43.1576|20.5295|8|33
Stavanger Cathedral|58.9698|5.7332|1|33|NO
Chara Sands|56.837|118.13|70|33|RU|40000
Naryn-Kala|42.053|48.2741|17|33|RU
Rice Terraces of the Philippine Cordilleras|16.934|121.137|106|33|PH
Krušedol Monastery|45.1194|19.9453|7|33|RS
Cayuga Lake|42.688|-76.702|68|33|US|10000
Zemlya Georga|80.487|49.329|69|33|RU|42000
Three Towers of San Marino|43.935|12.45|18|33|SM
Flüela Pass|46.752|9.949|67|33|CH
Guishan Island|24.842|121.952|69|33|TW|1300
Shipka Pass|42.767|25.317|67|33|BG
Norman Rockwell Museum|42.2879|-73.3359|33|33|US
Mangi-Tungi|20.58|74.22|9|33|IN
Tulagi|-9.103|160.151|69|33|SB|1200
Kataragama Temple|6.4167|81.3333|9|33|LK
Boughton House|52.4245|-0.6778|33|33|GB
Kluane National Park and Reserve|60.454|-137.829|65|33|CA|120000
Mount Fairweather|58.906|-137.527|66|33|CA US
Pip Ivan|48.047|24.627|66|33|UA
Hukou Waterfalls|36.1472|110.4439|48|33|CN|340
Perur Pateeswarar Temple, Coimbatore|10.9758|76.9147|9|33|IN
Quttinirpaaq National Park|82.217|-72.217|65|33|CA|160000
A Toxa Island|42.489|-8.849|69|33|ES|840
Rongelap Atoll|11.317|166.783|69|33|MH|2300
Flooded Belfry|57.2439|37.8569|41|33|RU|130
Hagia Sophia, İznik|40.4292|29.7202|2|33|TR
Kadisha Valley|34.254|35.954|97|33|LB|3300
Queen Emma Bridge|12.1061|-68.9353|37|33|CW
Näsinneula|61.5048|23.7427|41|33|FI|220
Tong Pass|34.606|110.286|18|33|CN
Tara|43.848|19.459|66|33|RS
Castle of Xavier|42.594|-1.2158|18|33|ES
Monte Hacho|35.897|-5.287|66|33|ES
Santo Stefano Island|40.789|13.454|69|33|IT|420
Monte Toc|46.233|12.333|66|33|IT
Mount Papandayan|-7.329|107.716|51|33|ID
Meadowcroft Rockshelter|40.2864|-80.4917|81|33|US
Pidurutalagala|7.001|80.774|66|33|LK
Kanas Lake|48.815|87.04|68|33|CN|5400
Carlisle Castle|54.8972|-2.9417|18|33|GB
Valle de la Luna|-22.911|-68.323|97|33|CL
Battleship Cove|41.7062|-71.1633|33|33|US
Oregon Caves National Monument and Preserve|42.0956|-123.4058|46|33|US|3400
Basilica of Santa Rita of Cascia|42.7189|13.0126|8|33|IT
Kodachadri|13.861|74.875|66|33|IN
Marundeeswarar Temple|12.9856|80.2614|9|33|IN
Hòa Bình Dam|20.8111|105.325|38|33|VN
Temple of Augustus, Pula|44.8702|13.8419|9|33|HR
Shahba|32.8539|36.6294|81|33|SY
Abbey of Our Lady of Gethsemani|37.6642|-85.5294|7|33|US
Fukuchiyama Castle|35.2968|135.1296|18|33|JP
Novosibirsk Reservoir|54.757|82.893|68|33|RU|26000
Snetterton Circuit|52.4665|0.9482|31|33|GB
Smiling Angel|49.2536|4.0329|89|33|FR
Castle of Óbidos|39.3642|-9.1576|18|33|PT
Christ the Redeemer of the Andes|-32.8253|-70.0708|44|33|CL
Roman Temple of Évora|38.5726|-7.9073|9|33|PT
Lake Nakuru|-0.367|36.083|68|33|KE|11000
Hazarduari Palace|24.1869|88.2688|19|33|IN
Columbus Zoo and Aquarium|40.1563|-83.1184|21|33|US
Walygator Grand-Est|49.227|6.156|23|33|FR
Las Palmas Cathedral|28.1008|-15.4147|1|33|ES
HNLMS Abraham Crijnssen|52.9639|4.7708|33|33
Fukutoku-Okanoba|24.28|141.485|51|33|JP
Kuntillet Ajrud|30.1864|34.4281|81|33|EG
Udachnaya pipe|66.4342|112.3175|96|33|RU
Suðuroy|61.533|-6.85|69|33|FO|10000
Veeraraghava Swamy Temple|13.1431|79.9069|9|33|IN
Col de Tende|44.15|7.562|67|33|FR IT
Rock Islands|7.25|134.35|100|33|PW|5100
Mount Hakodate|41.759|140.704|66|33|JP
Lac des Settons|47.181|4.064|68|33|FR|1500
Orval Abbey|49.6397|5.3489|7|33|BE
Skopje Fortress|42|21.4344|15|33
Skye Bridge|57.2796|-5.7385|37|33|GB
Mahasthangarh|24.9611|89.3428|81|33|BD
Robert E. Lee Monument|37.5538|-77.4601|88|33|US
Óc Eo|10.2329|105.163|81|33|VN
Gopło|52.586|18.354|68|33|PL|3700
Greifswalder Oie|54.247|13.918|69|33|DE|590
Ziklag|31.39|34.68|81|33
Sutter Buttes|39.226|-121.811|51|33|US
Aigüestortes i Estany de Sant Maurici National Park|42.577|0.948|65|33|ES|16000
Monument to the laboratory mouse|54.849|83.1061|88|33|RU
Tomb of Marquis Yi of Zeng|31.7309|113.3449|81|33|CN
Tsumago-juku|35.5753|137.5951|92|33|JP
The Wrekin|52.669|-2.551|66|33|GB
Villa Mairea|61.5975|21.8745|33|33|FI
Agastya Mala|8.616|77.246|66|33|IN
Southwell Minster|53.0767|-0.9539|1|33|GB
Tam Cốc – Bích Động|20.2185|105.916|46|33|VN|320
Lago di Piediluco|42.531|12.758|68|33|IT|1000
Temple of Hera, Olympia|37.6388|21.6297|9|33|GR
Shinkolobwe|-11.055|26.5473|96|33|CD
Döda fallet|63.0531|16.5178|48|33|SE|430
Lake İznik|40.444|29.508|68|33|TR|14000
Sup'ung Dam|40.4611|124.9619|38|33|CN
Dry Falls|47.6057|-119.3536|48|33|US|340
Mount Redoubt|60.485|-152.743|51|33|US
Caldey Island|51.637|-4.686|69|33|GB|1200
Ujelang Atoll|9.822|160.9|69|33|MH|1100
Semuc Champey|15.533|-89.961|65|33|GT|3400
Basilica del Santo Niño|10.294|123.9015|8|33|PH
Jinping-I Dam|28.1825|101.6311|38|33|CN
Three Pagodas|25.7085|100.1459|4|33|CN
Saint-Mandrier-sur-Mer|43.076|5.928|98|33|FR|2500
Mor Hananyo Monastery|37.2994|40.7926|7|33|TR
Grímsvötn|64.42|-17.33|51|33|IS
Ertholmene|55.322|15.186|100|33|DK|500
Cabo Polonio|-34.399|-53.788|64|33|UY|970
Hằng Nga Guesthouse|11.9347|108.4306|92|33|VN
Santa Lucía Hill|-33.44|-70.644|66|33|CL
Janaki Mandir|26.7304|85.9257|9|33|NP
Virginia International Raceway|36.5617|-79.2047|31|33|US
Monastery of the Holy Cross|40.2109|-8.4288|7|33|PT
Le Pal|46.5073|3.6305|21|33|FR
Kinabalu Park|6.15|116.65|65|33||22000
Mount Longhu|28.114|116.958|66|33|CN
Hazratbal Shrine|34.1292|74.8422|2|33
Sonnenstein killing centre|50.9615|13.9509|33|33|DE
Nieborów Palace|52.0666|20.0702|19|33|PL
Đurđevi stupovi|43.1656|20.4939|7|32
Justiniana Prima|42.952|21.67|81|32
Hehuanshan|24.181|121.281|66|32|TW
Cozia Monastery|45.2716|24.3155|7|32|RO
Yandang Mountains|28.37|121.06|104|32|CN|17000
Stora Sundby Castle|59.2703|16.1264|18|32|SE
Fortress of Krujë|41.507|19.7941|15|32|AL
Church of Saint Francis of Assisi|-20.3867|-43.5028|8|32|BR
SeaWorld San Antonio|29.4584|-98.6998|21|32|US
Malham Cove|54.071|-2.159|97|32|GB
Cape Nordkinn|71.131|27.65|64|32|NO
Mount Asgard|66.672|-65.274|66|32|CA
Lake Managua|12.333|-86.417|68|32|NI|26000
Iya Valley|33.875|133.835|97|32|JP
Royal Monastery of Brou|46.198|5.2362|7|32|FR
Wank|47.509|11.143|66|32|DE
Golden Mountains of Altai|50.467|86|98|32|RU|100000
Ross Castle|52.041|-9.531|18|32|IE
Messina Cathedral|38.1922|15.5554|1|32|IT
Admiralty Islands|-2.1|146.95|100|32|PG|37000
Dian Lake|24.801|102.671|68|32|CN|14000
Neeltje Jans|51.6269|3.7003|21|32||1400
Lake Trichonida|38.572|21.552|68|32|GR|7900
Kalamos|38.628|20.909|69|32|GR|4000
Waterton Lakes National Park|49.05|-113.933|65|32|CA|18000
Oga Peninsula|39.917|139.783|69|32|JP
Tharros|39.8734|8.441|81|32|IT
New Athos Cave|43.0906|40.81|46|32||320
Madonna Inn|35.2675|-120.6747|92|32|US
Mount Rogers|36.66|-81.545|66|32|US
Château de Fougères|48.3536|-1.2094|18|32|FR
El Santuario de Chimayo|35.9892|-105.9317|8|32|US
Aukštojas Hill|54.529|25.634|66|32|LT
Mount Oeta|38.817|22.283|66|32|GR
Baba Budangiri|13.52|75.75|66|32|IN
Arch of Augustus|44.0569|12.5711|11|32|IT
Navarino Island|-55.083|-67.667|69|32|CL|40000
Lake Vidraru|45.383|24.633|68|32|RO|3200
Melissani Cave|38.257|20.6236|46|32|GR|320
Madrid Deep Space Communications Complex|40.4314|-4.2481|95|32|ES
New Europe Bridge|44.005|22.9475|37|32|BG RO
Ta' Pinu|36.0618|14.2148|8|32|MT
Mount Davis|39.786|-79.176|66|32|US
Texas State Cemetery|30.2652|-97.7264|45|32|US
North Rona|59.122|-5.825|69|32|GB|840
El-Gölü|38.0253|46.3656|76|32|IR|670
Cape Maleas|36.438|23.199|64|32|GR
Mount Cilo|37.486|44.004|66|32|TR
Sabancı Central mosque|36.9914|35.3342|2|32|TR
Story Bridge|-27.4638|153.0357|37|32|AU
Nation's Library|39.9244|32.8008|32|32|TR
Vormsi|59|23.25|69|32|EE|7600
Alnwick Garden|55.414|-1.7|77|32|GB
Coron Island|11.92|120.24|69|32|PH|6800
Borah Peak|44.137|-113.781|66|32|US
Shimabara Castle|32.7892|130.3672|18|32|JP
Cévennes National Park|44.2|3.4|65|32|FR|24000
Eve Cone|57.813|-130.676|66|32|CA
Zolotoy Bridge|43.1086|131.8961|37|32|RU
Palacio de los López|-25.2776|-57.6376|19|32|PY
Quimper Cathedral|47.9956|-4.1022|1|32|FR
Mount Charleston|36.273|-115.696|66|32|US
Holy Island, Anglesey|53.283|-4.617|69|32|GB|5000
Edakkal caves|11.6315|76.2305|46|32|IN|320
Tubuai|-23.37|-149.48|69|32|FR|5400
Plomb du Cantal|45.059|2.762|66|32|FR
Mount Kibo|-3.065|37.359|51|32|TZ
Peyto Lake|51.725|-116.522|68|32|CA|1800
Anazarbus|37.2564|35.8985|81|32|TR
Cerro del Cubilete|21.012|-101.369|66|32|MX
Riau Archipelago|0.45|104.167|100|32|ID
Izrael Poznański Palace|51.7791|19.4508|19|32|PL
Tsingy de Bemaraha Strict Nature Reserve|-18.667|44.75|98|32|MG|31000
Makri|38.362|21.034|69|32|GR|790
Alto Douro|41.166|-7.518|106|32|PT
Pulicat Lake|13.566|80.175|68|32|IN|17000
Bekal Fort|12.3929|75.0336|16|32|IN
Bluejohn Canyon|38.378|-110.278|53|32|US|3000
Warkworth Castle|55.3452|-1.6118|18|32|GB
Ōuchi-juku|37.3342|139.8608|92|32|JP
Fortifications of Derbent|42.044|48.2588|103|32|RU
Mount Arayat|15.2|120.742|51|32|PH
Ajloun|32.3325|35.7517|81|32
Kaffa genoese fortress|45.022|35.4001|15|32
Mirador de la Flor|27.7966|-97.391|89|32|US
Acacus Mountains|24.8334|10.3333|81|32|LY
Kawah Putih|-7.166|107.402|68|32|ID|400
Teppe Hasanlu|37.0048|45.4589|81|32|IR
Kilimanjaro National Park|-3.067|37.367|65|32|TZ|22000
Phú Quý|10.516|108.933|69|32|VN|3400
Salomon Islands|-5.317|72.26|100|32|IO
Aniva Lighthouse|46.0189|143.4141|0|32|RU|130
Castillo de Coca|41.2153|-4.5256|18|32|ES
Kali Gandaki Gorge|28.707|83.645|53|32|NP|3000
Bonampak|16.704|-91.065|81|32|MX
Beshtau|44.098|43.022|66|32|RU
Kłodzko Valley|50.25|16.667|97|32|CZ PL
Slieve Donard|54.18|-5.921|66|32|GB
São Nicolau, Cape Verde|16.615|-24.271|69|32|CV|15000
Unimak Island|54.768|-164.187|69|32|US|51000
Ipf|48.871|10.356|66|32|DE
Free Derry Corner|54.9958|-7.3268|88|32|GB
Moosehead Lake|45.633|-69.65|68|32|US|14000
Cần Thơ Bridge|10.035|105.8125|37|32|VN
Höga Kusten Bridge|62.7978|17.9386|37|32|SE
Camano Island|48.182|-122.504|69|32|US|13000
Sary Shagan|46.3833|72.8667|79|32|KZ SU
SaxaVord Spaceport|60.8175|-0.7736|79|32|GB
Île aux Cochons|-46.102|50.232|69|32|FR|6500
Lago di Pilato|42.826|13.265|68|32|IT|3200
Ponte di Tiberio|44.0637|12.5638|37|32|IT
Nissi Beach|34.988|33.969|55|32||700
Taylor Glacier|-77.733|162.167|52|32||3000
Wakhjir Pass|37.087|74.484|67|32
Torre della Ghirlandina|44.6463|10.9259|41|32|IT|130
Zagan Pasha Mosque|39.6486|27.8797|2|32|TR
Scotts Bluff National Monument|41.8347|-103.707|88|32|US
Key Monastery|32.2978|78.0119|7|32|IN
Naneghat|19.292|73.676|67|32|IN
Muckross House|52.0178|-9.5017|33|32|IE
Ávila Cathedral|40.6558|-4.6972|1|32|ES
Kujūkuri Beach|35.4969|140.4283|55|32|JP|700
Fangataufa|-22.25|-138.75|69|32|FR|1800
Großer Alpsee|47.572|10.175|68|32|DE|1300
Piprahwa|27.443|83.1261|81|32|IN
Jabal Al Harim|25.976|56.233|66|32|OM
Chandelier Tree|39.8586|-123.719|59|32|US
Majnoon Island|31.084|47.454|69|32|IQ
Vale of Tempe|39.873|22.547|97|32|GR
Sukhna Lake|30.74|76.819|68|32|IN|3200
Anand Bhavan|25.4594|81.86|33|32|IN
Culebra Cut|9.0772|-79.6753|88|32|PA
Lake Muskoka|45.033|-79.456|68|32|CA|8800
Patal Bhuvaneshwar|29.9076|79.6099|46|32|IN|320
Derawar Fort|28.7673|71.3339|16|32|PK
Mount Tongariro|-39.13|175.636|51|32|NZ
Zhamanshin crater|48.4|60.9667|58|32|KZ SU
Fort Peck Dam|48.0028|-106.416|38|32|US
Laguna del Carbón|-49.576|-68.351|68|32|AR|2400
Abisko National Park|68.324|18.681|65|32|SE|7000
Erawan Museum|13.6283|100.5889|33|31|TH
Statue of Minerva, Guadalajara|20.6744|-103.3874|44|31|MX
Tanera Mòr|58.009|-5.409|69|31|GB
Trollfjord|68.364|14.977|54|31|NO|5000
Mjøstårnet|60.8773|10.9309|40|31|NO|130
Ramsko lake|43.803|17.518|68|31|BA|3100
Hitler birthplace memorial stone|48.2564|13.0361|88|31|AT
Blythe Intaglios|33.8003|-114.5383|81|31|US
Kings Park, Western Australia|-31.9621|115.8317|24|31|AU|1600
Monteverde Cloud Forest Reserve|10.303|-84.788|98|31|CR|8200
Blue Water Bridge|42.9986|-82.4236|37|31|CA US
Reading Abbey|51.4563|-0.9651|7|31|GB
Abbey Church of Saint-Savin-sur-Gartempe|46.5648|0.866|8|31|FR
Hangzhou Olympic Expo Center|30.2317|120.2244|95|31|CN
Jasmund National Park|54.55|13.65|65|31|DE|4400
Hagi Castle|34.4176|131.3825|18|31|JP
Ivolginsky Datsan|51.7591|107.2032|7|31|RU
Gramos|40.333|20.75|66|31|AL GR
Orchomenus|38.4933|22.9749|81|31|GR
Horton Plains National Park|6.8|80.8|65|31|LK|4500
St. Michael's Church, Cluj-Napoca|46.77|23.5897|8|31|RO
Sesklo|39.3557|22.8412|81|31|GR
Mahadev Temple, Tambdi Surla|15.4391|74.2526|9|31|IN
Yamdrok Lake|28.978|90.746|68|31|CN|20000
Nea Paphos|34.7557|32.4042|33|31|CY
Cape Palos|37.632|-0.7|64|31|ES
Turracher Höhe Pass|46.914|13.875|67|31|AT
Plauer See|53.466|12.307|68|31|DE|5000
Fontgombault Abbey|46.6769|0.9786|7|31|FR
Alba Iulia Fortress|46.0671|23.5743|15|31|RO
Bhirrana|29.5542|75.5653|81|31|IN
Kono Shrine|35.583|135.1967|6|31|JP
Himera|37.9667|13.8167|33|31|IT
Mount Edgecumbe|57.05|-135.75|51|31|US
Malaita|-9|161|69|31|SB|53000
Southern Fuegian Railway|-54.8332|-68.424|33|31|AR
Kasubi Tombs|0.3292|32.5533|87|31|UG
Nürburg Castle|50.3465|6.9541|18|31|DE
Kotai jingu|34.455|136.7252|6|31|JP
Lake Predil|46.417|13.567|68|31|IT|800
Tropaeum Traiani|44.1019|27.9551|13|31|RO
Bobbejaanland|51.2011|4.905|23|31|BE|440
Miquelon|46.966|-56.328|69|31|FR|11000
Sahand|37.73|46.5|66|31|IR
Sapporo Clock Tower|43.0626|141.3537|41|31|JP
Valladolid Cathedral|41.6527|-4.7234|1|31|ES
Neuzelle Abbey|52.0906|14.6522|7|31|DE
Kunsthaus Graz|47.0714|15.434|33|31|AT
Spitzkoppe|-21.826|15.195|66|31|NA
Kaiyuan Temple|24.9172|118.581|9|31|CN
Table Mountain National Park|-34.15|18.378|65|31|ZA|12000
Meoto Iwa|34.5094|136.7883|60|31|JP
Osea Island|51.722|0.771|69|31|GB|980
Valaam|61.374|30.961|100|31|RU|4800
Mangart|46.44|13.654|66|31|IT SI
Foguang Temple|38.8692|113.3878|9|31|CN
JW Marriott Panama|8.9756|-79.5072|40|31|PA
Pumori|28.016|86.828|66|31|CN NP
Adhai Din Ka Jhonpra|26.4552|74.625|2|31|IN
Nora, Italy|38.9857|9.016|81|31|IT
Rumi Darwaza|26.8711|80.9122|89|31|IN
Dayr-e Gachin|35.0583|51.4201|92|31|IR
Incheon Bridge|37.4139|126.5667|37|31|KR
Tomb of Askia|16.2897|-0.0444|12|31|ML
Glacier Peak|48.112|-121.114|66|31|US
Butterfly Valley, Fethiye|36.497|29.127|97|31|TR
Prehistoric Rock Art Sites in the Côa Valley and Siega Verde|41.0333|-7.1167|81|31|ES PT
Fort of São João Baptista de Ajudá|6.3589|2.09|16|31|BJ
Buto|31.1964|30.7447|81|31|EG
Argyle diamond mine|-16.7122|128.3975|96|31|AU
Jiaohe ruins|42.9505|89.0639|81|31|CN
Gabčíkovo Dam|47.8802|17.5385|38|31|SK
Elis|37.8918|21.3751|81|31|GR
Zhao Mausoleum|34.6317|108.4834|45|31|CN
Calydon|38.3725|21.5333|81|31|GR
St. Mary's Islands|13.3795|74.673|60|31|IN
Millennium Cross|41.965|21.3944|88|31
Pyramid of Djedefre|30.0322|31.0747|12|31|EG
Sea World|-27.9559|153.4257|21|31|AU
Mount Timpanogos|40.391|-111.646|66|31|US
New Athos Monastery|43.0881|40.8212|7|31
Buton|-5.014|122.888|69|31|ID|53000
George Eastman Museum|43.1528|-77.5803|33|31|US
Château de Lunéville|48.5947|6.4925|18|31|FR
Fatu-Hiva|-10.486|-138.65|69|31|FR|7300
Qift|26|32.8167|81|31|EG
Canoa Quebrada|-4.5283|-37.6928|55|31|BR|700
Moscow Raceway|55.9965|36.2679|31|31|RU
Barossa Valley|-34.533|138.95|97|31|AU
Diavik Diamond Mine|64.4961|-110.273|96|31|CA
Cetinje Monastery|42.3878|18.9217|7|31|ME
Preševo Valley|42.3|21.633|97|31||28000
Tsimlyansk Reservoir|47.833|42.833|68|31|RU|42000
Aarhus Cathedral|56.1569|10.2106|1|31|DK
Tsubaki Grand Shrine|34.9643|136.452|6|31|JP
Pont Valentré|44.4451|1.4318|37|31|FR
Upstalsboom|53.4539|7.4311|81|31|DE
Kerið|64.041|-20.885|68|31|IS|320
Nereid Monument|36.3547|29.3202|88|31|GB
Laguna Miscanti|-23.725|-67.765|68|31|CL|2900
Monticello Dam|38.5134|-122.1047|38|31|US
Dunstanburgh Castle|55.4885|-1.5935|18|31|GB
Guelta d'Archei|16.904|21.774|97|31|TD
Monumento a la Virgen de la Paz|9.3481|-70.4639|44|31|VE
Montebello Islands|-20.467|115.517|100|31|AU
Colca Canyon|-15.665|-72.177|53|31|PE|3000
Attukal Temple|8.47|76.96|9|31|IN
Tighina Fortress|46.8376|29.4851|15|31|MD
Ganden Monastery|29.7585|91.4763|7|31|CN
Saint Wenceslas Cathedral|49.5978|17.2625|1|31|CZ
Junagarh Fort|28.022|73.3177|16|31|IN
Sarakiniko Beach|36.7427|24.4583|55|31|GR|700
Battle of Torgau|51.5733|12.9146|81|31|DE
King Clone|34.4205|-116.705|59|31|US
Mount Warning|-28.397|153.271|51|31|AU
Takashima Castle|36.0398|138.112|18|31|JP
Kielder Water|55.183|-2.5|68|31|GB|2600
Gigha|55.683|-5.75|69|31|GB|3000
Fo Guang Shan Buddha Museum|22.7571|120.4413|33|31|TW
Campbell Hill|40.37|-83.721|66|31|US
Moshchny Island|60.01|27.849|69|31|RU|3000
Tizi n'Tichka|31.286|-7.381|67|31|MA
Zavodovski Island|-56.3|-27.58|51|31|GB
Storseisundet Bridge|63.0167|7.3543|37|31|NO
Palitana temples|21.483|71.794|9|31|IN
Spruce Mountain|38.75|-79.48|66|31|US
Arignar Anna Zoological Park|12.885|80.0953|21|31|IN
Montreal Museum of Fine Arts|45.4991|-73.5798|33|31|CA
Villa Manin|45.9474|13.0117|33|31|IT
Moldovița Monastery|47.657|25.5711|7|31|RO
Caesarea in Mauretania|36.6073|2.1868|81|31|DZ
Kibale National Park|0.433|30.383|65|31|UG|22000
Ashuradeh|36.75|53.583|69|31|IR|2300
Toronto Zoo|43.8203|-79.1822|21|31|CA
Holmenkollen Chapel|59.9657|10.6723|8|31|NO
Judge C. R. Magney State Park|47.8514|-90.0583|77|31|US|3500
Gyachung Kang|28.098|86.742|66|31|CN NP
Medracen|35.7073|6.4345|81|31|DZ
Puente del Inca|-32.8266|-69.9111|57|31|AR
Bolan Pass|29.453|67.494|67|31|PK
Snoqualmie Pass|47.423|-121.411|67|31|US
Olympic Dam mine|-30.4444|136.867|96|31|AU
Euphrates Lake|36|38.171|68|31|SY|21000
Guri Reservoir|7.34|-62.806|68|31|VE|48000
Mito Castle|36.3728|140.4783|18|31|JP
Siula Grande|-10.293|-76.893|66|31|PE
Maratha Military Landscapes of India|20.723|73.942|106|31|IN
Gangotri Glacier|30.983|78.983|52|31|IN|3000
Oyu Tolgoi mine|43.0086|106.8433|96|31|MN
Roden Crater|35.424|-111.26|51|31|US
Cradle Mountain|-41.685|145.951|66|31|AU
Popham Colony|43.7532|-69.7884|81|31|US
Schönborn Palace|48.525|22.8747|19|31|UA
Simien Mountains National Park|13.183|38.067|65|31|ET|16000
Torneträsk|68.367|19.1|68|31|SE|15000
Alhóndiga de Granaditas|21.0189|-101.2581|33|31|MX
West Somerset Railway|51.2053|-3.466|33|31|GB
Nubian Desert|20.5|33|70|31|SD|400000
West Estonian archipelago|58.5|23|100|31|EE|50000
Lublin Castle|51.2005|22.5717|18|31|PL
Ourika Valley|31.344|-7.751|97|31|MA
Jinshanling|40.6788|117.2508|84|31|CN
Mismi|-15.525|-71.691|51|31|PE
Treetops Hotel|-0.3598|36.9004|92|31|KE
Briksdalsbreen|61.666|6.89|52|31|NO|3000
Thule Island|-59.44|-27.38|69|31|GB|3000
Wasit|32.1891|46.2817|81|31|IQ
Malden Island|-4.017|-154.933|69|31|KI|5000
Šumava National Park|49.061|13.482|65|31|CZ|21000
Iximche|14.7358|-90.9962|81|31|GT
Cave of El Castillo|43.2923|-3.9655|46|31|ES|660
Takht-i-Bahi|34.3208|71.9458|81|31|PK
Mount Makiling|14.13|121.2|51|31|PH
Cuba|22|-79|69|31|CU|260000
Rose Island, Bahamas|25.106|-77.152|69|31|BS
Fuxian Lake|24.502|102.889|68|31|CN|12000
Krakatoa archipelago|-6.102|105.423|100|31|ID
Kelimutu|-8.77|121.82|51|31|ID
Olympic Bridge|37.534|127.1039|37|31|KR
Thracian Tomb of Sveshtari|43.745|26.7663|87|31|BG
Bribie Island|-26.965|153.125|69|30|AU|9700
Aguada Fénix|17.8|-91.15|81|30|MX
Macizo de Anaga|28.537|-16.269|98|30|ES|9600
Nasik Caves|19.9417|73.7486|7|30|IN
Pico da Bandeira|-20.435|-41.796|66|30|BR
Wooden churches of Maramureș|47.819|24.056|106|30|RO
Agrihan|18.767|145.667|69|30|US|5300
Jayakwadi Dam|19.4857|75.37|38|30|IN
Grimming|47.521|14.017|66|30|AT
Errigal|55.033|-8.112|66|30|IE
Hardknott Pass|54.403|-3.197|67|30|GB
Lake Biel|47.086|7.174|68|30|CH|5000
Olynthus|40.2926|23.3427|81|30|GR
Chêne chapelle|49.5964|0.6765|8|30|FR
Ripon Cathedral|54.1347|-1.52|1|30|GB
Lanín|-39.637|-71.503|51|30|AR CL
Archaeological ruins of Liangzhu City|30.3967|119.9853|81|30|CN
Vijaya Stambha|24.8879|74.6451|41|30|IN|130
Ruskeala Mountain Park|61.945|30.58|68|30|RU|3200
Solang Valley|32.315|77.155|97|30|IN
Setesdal|58.92|7.721|97|30|NO
Col de la Croix de Fer|45.228|6.203|67|30|FR
Bantayan Island|11.2|123.733|69|30|PH|8300
Col de la Traversette|44.711|7.066|67|30|FR IT
Church of St. John at Kaneo|41.1111|20.7887|8|30|MK
Bhalka|20.888|70.4014|9|30|IN
Denver Art Museum|39.7372|-104.9893|33|30|US
Aoraki / Mount Cook National Park|-43.733|170.1|65|30|NZ|21000
Nea Kameni|36.4|25.4|51|30|GR
Bala Hissar, Kabul|34.5056|69.1917|15|30|AF
Bellapais Abbey|35.3074|33.3554|7|30
Tatihou|49.589|-1.243|69|30|FR|430
Fais Island|9.76|140.521|69|30|FM|1300
Sado mine|38.0416|138.256|96|30|JP
Taman Sari|-7.8102|110.3589|76|30|ID
Plaza de Armas|-13.5167|-71.9788|71|30|PE
Balchik Palace|43.4044|28.1469|19|30|BG
Blå Jungfrun|57.252|16.794|66|30|SE
Star of Nanchang|28.6592|115.8458|39|30|CN|210
Sanctuary of Bom Jesus de Matosinhos|-20.5078|-43.8607|8|30|BR
Krásna Hôrka Castle|48.6582|20.6003|18|30|SK
Friesenbrücke|53.1614|7.3725|37|30|DE
Sanctuary of Loyola|43.1744|-2.2824|8|30|ES
Professional Wrestling Hall of Fame and Museum|33.9121|-98.492|33|30|US
Ontario Motor Speedway|34.0722|-117.5672|31|30|US
Selous Game Reserve|-9|37.4|106|30|TZ
Prüm Abbey|50.2064|6.4258|7|30|DE
Palakkad Gap|10.719|76.882|67|30|IN
Saudi–Egypt Causeway|28.1|34.5|37|30|EG SA
Broch of Mousa|59.9953|-1.1821|41|30|GB
Sistema Sac Actun|20.2466|-87.4641|46|30|MX|320
Hill Top, Cumbria|54.3517|-2.9705|33|30|GB
Stiftung Louisenlund|54.493|9.685|77|30|DE
Wistman's Wood|50.578|-3.961|98|30|GB
Shiretoko National Park|44.162|145.236|65|30|JP|16000
Stobi|41.5314|21.9777|81|30|MK
Rominta Forest|54.372|22.521|98|30|PL RU|15000
Jeju Volcanic Island and Lava Tubes|33.361|126.532|106|30|KR
Cheaha Mountain|33.486|-85.809|66|30|US
Prohodna|43.1758|24.0731|46|30|BG|320
Daniel-Johnson dam|50.6469|-68.7242|38|30|CA
Abramtsevo Colony|56.2341|37.9686|33|30|RU
Bois du Cazier|50.3806|4.4428|96|30|BE|2400
Dadiani Palace|42.5122|41.8742|19|30
Pamban Island|9.25|79.3|69|30|IN|7800
Żywiec Lake|49.721|19.204|68|30|PL|2500
Tampere Cathedral|61.5025|23.7697|1|30|FI
Cave of Niaux|42.8208|1.5936|46|30|FR|320
Sariska Tiger Reserve|27.317|76.437|65|30|IN|12000
Simushir|46.967|152|69|30|RU|15000
Sasayama Castle|35.0732|135.2177|18|30|JP
Palace of the Governors|35.6878|-105.9382|19|30|US
Old Cathedral of Salamanca|40.9605|-5.6665|8|30|ES
Nukus Museum of Art|42.4656|59.6136|33|30|UZ
San Fruttuoso Abbey|44.3165|9.1751|7|30|IT
Rhynie chert|57.3367|-2.8414|60|30|GB
Bilbao Cathedral|43.2569|-2.9239|1|30|ES
Langenberg|51.276|8.558|66|30|DE
Kyiv Hydroelectric Power Plant|50.5888|30.5119|38|30|UA
Gadisar Lake|26.908|70.921|68|30|IN|3200
Fox Islands|53.783|-166.583|100|30|US|77000
Fort Michilimackinac|45.7867|-84.736|16|30|US
Lake Beloye|60.167|37.633|68|30|RU|27000
Triple Divide Peak|48.573|-113.517|66|30|US
Lake Schwerin|53.717|11.467|68|30|DE|6300
Dark Hedges|55.1344|-6.3806|76|30|GB
Kamyana Mohyla|46.9497|35.4694|81|30
Ba Bể Lake|22.405|105.615|68|30|VN|2000
Ganden Sumtseling Monastery|27.8636|99.7043|7|30|CN
Girsu|31.5653|46.1896|81|30|IQ
Taosi|35.8929|111.4901|81|30|CN
Dyavolski most|41.6206|25.1142|37|30|BG
Grandfather Mountain|36.111|-81.811|66|30|US
Cape Reinga|-34.421|172.68|64|30|NZ
Tell es-Sakan|31.4758|34.4047|81|30
Bungsberg|54.211|10.724|66|30|DE
Durgiana Temple|31.6272|74.8674|9|30|IN
Ivittuut|61.2083|-48.1694|96|30|GL|20000
Sand-Covered Church|57.7136|10.5505|8|30|DK
Meizhou Tianhou Palace|25.0937|119.143|19|30|CN
Ranikot Fort|25.8831|67.9322|16|30|PK
Coma Pedrosa|42.592|1.444|66|30|AD
Segobriga|39.8859|-2.8105|81|30|ES
Pskov Krom|57.8214|28.3294|15|30|RU
Bouillon Castle|49.7932|5.0662|18|30|BE
Bridge of National Unity|48.3901|21.6397|37|30|HU
Jinsha site|30.6834|104.0109|81|30|CN
National Theatre|47.4708|19.0708|28|30|HU
Sofala|-20.15|34.7167|81|30|MZ
Ylläs|67.566|24.233|66|30|FI
Svyatogorsky Monastery|57.0222|28.9197|7|30|RU
Cheow Lan Lake|9|98.767|68|30|TH|3200
Nallur Kandaswamy temple|9.6747|80.0297|9|30|LK
Peros Banhos|-5.333|71.85|100|30|IO
Cox's Bazar Beach|21.43|91.96|55|30|BD|700
Tennessee Valley|35.959|-83.85|97|30|US
Casas Grandes|30.3758|-107.9556|81|30|MX
Nyamata Genocide Memorial Centre|-2.1491|30.0937|88|30|RW
Mount Heng|39.672|113.726|66|30|CN
Saemangeum|35.8167|126.6222|38|30|KR
Dogpatch USA|36.1068|-93.1322|23|30|US
Pica d'Estats|42.667|1.398|66|30|ES FR
Royal Tomb of Akhenaten|27.6262|30.9852|81|30|EG
Lahemaa National Park|59.571|25.8|65|30|EE|22000
Sant Climent, Taüll|42.5172|0.8483|8|30|ES
Pedra Furada|-8.8333|-42.5533|46|30|BR|320
Fort Aguada|15.4923|73.7736|16|30|IN
Palace of Cortés, Cuernavaca|18.9213|-99.2334|19|30|MX
Escondida|-24.27|-69.07|96|30|CL
Autodrom Most|50.5181|13.59|31|30|CZ
Namdroling Monastery|12.4305|75.9674|7|30|IN
Monument to Salavat Yulaev|54.7184|55.9258|88|30|RU
Almatti Dam|16.331|75.888|38|30|IN
Udo Jingū|31.6503|131.4667|6|30|JP
Monte Pissis|-27.755|-68.799|51|30|AR
Devil's Throat, Iguazu Falls|-25.6957|-54.4361|48|30|AR BR|340
Simeulue|2.612|96.096|69|30|ID|34000
Goblin Valley State Park|38.5667|-110.71|77|30|US
Ure Dam|35.0092|137.6486|38|30|JP
Paso de Cortés|19.087|-98.647|67|30|MX
Van Fortress|38.5025|43.34|15|30|TR
Tree That Owns Itself|33.955|-83.3824|59|30|US
Morioka Castle|39.6999|141.1501|18|30|JP
Venus of Moravany|48.6019|17.8708|44|30
Alexandra Land|80.644|46.831|69|30|RU|26000
Arctic National Wildlife Refuge|68.584|-144.252|98|30|US|220000
Rostov Kremlin|57.1848|39.4166|15|30|RU
Mount Gede|-6.788|106.982|51|30|ID
Mount Ciremai|-6.892|108.4|51|30|ID
Capulin Volcano National Monument|36.7828|-103.97|88|30|US
Chęciny Castle|50.7972|20.4603|18|30|PL
Sengan-en|31.6172|130.5769|76|30|JP|260
El Tatio|-22.3314|-68.0103|50|30|CL|320
Mandalay Palace|21.9929|96.0959|19|30|MM
Marlik|36.8306|49.4592|81|30|IR
Ambalappuzha Sree Krishna Swamy Temple|9.3836|76.3695|9|30|IN
Yalu River Broken Bridge|40.1162|124.3893|37|30|CN
Chak Chak, Yazd|32.3481|54.4086|46|30|IR|320
Coiba|7.48|-81.79|65|30|PA|42000
Mount Stuart House|55.7916|-5.0187|33|30|GB
Yazılıkaya|40.025|34.6328|81|30|TR
Therasia|36.433|25.333|69|30|GR|2400
Toniná|16.9012|-92.0097|81|30|MX
Manchac Swamp Bridge|30.3029|-90.4058|37|30|US
Zhiguli Hydroelectric Station|53.4267|49.4789|38|30|RU
St. Michael's Cave|36.1259|-5.3465|46|30|GB|320
Lake Valdayskoye|57.987|33.295|68|30|RU|3600
Leaning Tower of Nevyansk|57.49|60.2233|41|30|RU|130
Margat|35.1511|35.9492|18|30|SY
Lake Crescent|48.06|-123.829|68|29|US|3700
Hachigata Castle|36.1092|139.196|18|29|JP
Kuang Si Falls|19.7492|101.9917|48|29|LA|340
Tyana|37.8481|34.6111|81|29|TR
Miracle Pine Tree|39.0033|141.625|59|29|JP
Cerro Tres Kandú|-25.902|-56.16|66|29|PY
Ayu-Dag|44.561|34.327|64|29
Lake Taymyr|74.533|101.633|68|29|RU|54000
Phewa Lake|28.214|83.947|68|29|NP|1700
Zmievskaya Balka|47.2456|39.6517|88|29
Chitrakote Falls|19.2065|81.7|48|29|IN|340
Big Bear Lake|34.242|-116.977|68|29|US|3200
Mogoșoaia Palace|44.5278|25.9928|19|29|RO
Issyk kurgan|43.33|77.6186|81|29|KZ
Citadel of Namur|50.4606|4.8653|17|29|BE
Mount Adatara|37.633|140.283|51|29|JP
San Salvador|13.734|-89.294|66|29|SV
Mount Stromboli|38.79|15.21|51|29|IT
Arizona Biltmore Hotel|33.5224|-112.0245|92|29|US
Borovsko Bridge|49.6993|15.1017|37|29|CZ
Sichuan Giant Panda Sanctuaries|30.833|103|98|29|CN|77000
Holašovice|48.969|14.273|106|29|CZ
Addo Elephant National Park|-33.446|25.746|65|29|ZA|32000
Château de Montaigne|44.8783|0.03|18|29|FR
Mandø|55.283|8.55|69|29|DK|2300
Tirunallar Dharbaranyeswarar Temple|10.9167|79.7833|9|29|IN
Church of La Compañía, Quito|-0.2208|-78.5139|8|29|EC
Mount Moriah Cemetery|44.376|-103.725|45|29|US
Lake Texoma|33.832|-96.571|68|29|US|15000
McDonald Islands|-53.042|72.599|100|29|AU
National Kaohsiung Center for the Arts|22.6211|120.3394|35|29|TW
Lac de Saint-Point|46.815|6.314|68|29|FR|1800
Basilica and Convent of San Francisco, Quito|-0.2203|-78.5156|8|29|EC
Roman-Kosh|44.613|34.242|66|29
Clark Art Institute|42.7078|-73.2136|33|29|US
Rock art of the Iberian Mediterranean Basin|39.79|-1.033|106|29|ES
Blagoveshchensk–Heihe Bridge|50.2011|127.6005|37|29|CN RU
Santa Luzia, Cape Verde|16.761|-24.744|69|29|CV|4700
Cape Leeuwin|-34.376|115.136|64|29|AU
Lizard Point, Cornwall|49.966|-5.202|64|29|GB
Senegambian stone circles|13.6911|-15.5225|81|29|GM SN
Nakatsu Castle|33.6066|131.1864|18|29|JP
Bogibeel Bridge|27.4086|94.7603|37|29
Gaurishankar|27.953|86.336|66|29|CN NP
Jaén Cathedral|37.765|-3.7899|1|29|ES
Snagov Monastery|44.7294|26.1756|7|29|RO
Lambert Glacier|-71|70|52|29||3000
Lake Tota|5.55|-72.917|68|29|CO|6200
Cao'an|24.7736|118.5297|9|29|CN
Uppsala Castle|59.8536|17.6354|18|29|SE
Hill 262|48.842|0.158|66|29|FR
Alexander Nevsky Cathedral, Nizhny Novgorod|56.3338|43.9713|1|29|RU
Munroe Island|9|76.617|69|29|IN|2900
Vimala Temple|19.8047|85.8183|9|29|IN
Saint Peter's Church, Leuven|50.8794|4.7011|8|29|BE
Angikuni Lake|62.333|-100|68|29|CA|17000
Spotted Lake|49.078|-119.567|68|29|CA|3200
Urkesh|37.0569|40.9972|81|29|SY
Cyme|38.7592|26.9364|81|29|TR
Ravna Gora|44.109|20.156|66|29|RS
Xcaret Park|20.5781|-87.1192|21|29|MX
Glenstone|39.0618|-77.2531|33|29|US
Old Cathedral of Coimbra|40.2086|-8.4269|1|29|PT
Zakros|35.0981|26.2614|81|29|GR
Guangji Bridge|23.6652|116.6515|37|29|CN
Visby City Wall|57.6403|18.2944|84|29|SE
Effigy Mounds National Monument|43.0886|-91.1856|88|29|US
Banana Island, Lagos|6.467|3.45|69|29|NG|1000
Sulejów Reservoir|51.438|19.936|68|29|PL|3200
Gezhouba Dam|30.7397|111.2722|38|29|CN
Huaqing Pool|34.365|109.2072|81|29|CN
Hejaz Mountains|23|41|66|29|SA
Temple of Anahita, Kangavar|34.5018|47.9596|19|29|IR
Kodumudi Magudeswarar Temple|11.0833|77.8667|9|29|IN
Thilafushi|4.183|73.433|69|29|MV|570
Butaritari|3.168|172.826|69|29|KI|2900
Mount Kaikoma|35.758|138.237|66|29|JP
Peniscola Castle|40.3588|0.4079|18|29|ES
Sebatik Island|4.143|117.787|69|29|ID MY|17000
Cap Corse|42.834|9.417|64|29|FR
Brandberg Mountain|-21.149|14.578|66|29|NA
Gila Cliff Dwellings National Monument|33.2272|-108.272|88|29|US
Teuri Island|44.417|141.3|69|29|JP|1900
Turuñuelo|38.9492|-6.0647|81|29|ES
Craighead Caverns|35.5356|-84.4311|46|29|US|320
Yonezawa Castle|37.9096|140.105|18|29|JP
Aso Shrine|32.9478|131.116|6|29|JP
Cathedral Basilica of St. Francis of Assisi|35.6865|-105.936|1|29|US
Fournoi Korseon|37.567|26.5|100|29|GR|5400
Caesarea|38.7225|35.4875|81|29|TR
La Mer de Sable|49.1454|2.6763|23|29|FR
Maligne Lake|52.662|-117.53|68|29|CA|3600
Kosciuszko National Park|-36.413|148.419|65|29|AU|66000
Takalik Abaj|14.646|-91.736|65|29|GT|320
Montacute House|50.9516|-2.7141|33|29|GB
Ermine Street|53.1515|-0.5345|81|29|GB
Casentino|43.7|11.817|97|29|IT
Satyanarayana Temple, Annavaram|17.2833|82.4026|9|29|IN
Mille Lacs Lake|46.238|-93.643|68|29|US|19000
Jacques Cartier Bridge|45.5208|-73.535|37|29|CA
Ala-Archa Nature Park|42.548|74.485|65|29|KG|11000
Żar|49.787|19.225|66|29|PL
Vlašić|44.292|17.636|66|29|BA
Grampians National Park|-37.208|142.4|65|29|AU|33000
Isla Canela|37.173|-7.378|69|29|ES|980
Sukhoy Nos|73.79|53.718|64|29|RU
Pirin National Park|41.672|23.488|65|29|BG|16000
Koumbi Saleh|15.7561|-7.9714|81|29|MR
Filchner–Ronne Ice Shelf|-77.859|-61.299|52|29||3000
British Columbia Parliament Buildings|48.4194|-123.3703|90|29|CA
Sintashta|52.4921|60.1779|81|29|RU
Sian Kaʼan Biosphere Reserve|19.383|-87.792|98|29|MX|58000
Lítla Dímun|61.633|-6.709|69|29|FO|720
Larkin Administration Building|42.8768|-78.8518|93|29|US
Little Ararat|39.648|44.414|66|29|IR TR
Green Bank Observatory|38.4379|-79.8362|34|29|US
Biogradska Gora|42.898|19.602|65|29|ME|6000
Gundicha Temple|19.8169|85.8404|9|29|IN
Jornada del Muerto|32.85|-106.9|70|29|US|40000
Lake Paranoá|-15.781|-47.822|68|29|BR|4900
Lake Marion|33.462|-80.251|68|29|US|17000
Letchworth State Park|42.6347|-77.9833|77|29|US|6100
7000 Oaks|51.3133|9.4972|89|29|DE
Eau d'Heure lakes|50.189|4.386|68|29|BE|2000
Sixty Dome Mosque|22.6745|89.7418|2|29|BD
Southampton Island|64.333|-84.667|69|29|CA|160000
Ternate island|0.809|127.341|69|29|ID|8100
Icehotel|67.8497|20.5944|92|29|SE
Playa de Las Canteras|28.14|-15.4361|55|29|ES|700
Gillette Castle State Park|41.4236|-72.4314|77|29|US|560
Gerdkuh|36.1619|54.1567|18|29|IR
Peyrepertuse|42.8708|2.5554|18|29|FR
Cape Wrath|58.625|-5.002|64|29|GB
Fort of Santa Cruz|35.707|-0.6654|16|29|DZ
Zama|36.115|9.2844|81|29
Isles of Shoals|42.986|-70.612|100|29|US
Rennes Cathedral|48.1117|-1.6833|1|29|FR
Château de Sully-sur-Loire|47.7677|2.3752|20|29|FR
Baijnath Temple|32.051|76.6455|9|29|IN
Penrhyn atoll|-9.006|-157.969|69|29|CK|2500
Long Island, Bahamas|23.25|-75.1|69|29|BS|20000
Posavina|45.167|17.333|97|29|BA HR RS
Mikhaylovskoye Museum Reserve|57.061|28.9194|33|29|RU
Mask of Sorrow|59.5917|150.8121|88|29|RU
Space Mirror Memorial|28.5253|-80.6817|88|29|US
Fort Union National Monument|35.9073|-105.012|88|29|US
Steamtown National Historic Site|41.4073|-75.6713|88|29|US
Avaricum|47.0844|2.3964|81|29|FR
Olana State Historic Site|42.2178|-73.8294|33|29|US
Cerros de Mavecure|3.466|-67.976|66|29|CO
Scotty's Castle|37.0322|-117.3415|18|29|US
Soldiers' and Sailors' Monument|39.7683|-86.1581|88|29|US
Poás Volcano|10.198|-84.23|51|29|CR
Saint Jovan Bigorski Monastery|41.6219|20.6117|7|29|MK
Spoleto Cathedral|42.7353|12.7406|1|29|IT
Yên Tử Mountain|21.166|106.715|66|29|VN
Sanctuary of Artemis Orthia|37.083|22.435|9|29|GR
Cardboard Cathedral|-43.5324|172.643|1|29|NZ
Tiger Cave Temple|8.124|98.9252|9|29|TH
Silver Pagoda|11.5625|104.9317|4|29|KH
Rudolf Island|81.789|58.666|69|29|RU|14000
Nazareth Speedway|40.7269|-75.3207|31|29|US
Natural Bridge|37.6275|-79.5453|57|29|US
Saint Helena Island|32.387|-80.561|69|29|US
Cathedral of the Nativity of Christ, Cairo|29.9812|31.7209|1|29|EG
Dormition Cathedral in Smolensk|54.7889|32.0544|1|29|RU
Mount Waiʻaleʻale|22.074|-159.499|66|29|US
Potidaea|40.1937|23.3278|81|29|GR
Jamuna Bridge|24.3991|89.7853|37|29|BD
Leofoo Village Theme Park|24.8211|121.1817|21|29|TW
Steamboat Geyser|44.7235|-110.703|49|29|US|320
Kaliningrad Zoo|54.7204|20.4874|21|29|RU|320
Gemini Observatory|-30.2407|-70.7367|34|29
Kummakivi|61.4933|28.4294|60|29|FI
Scythian Neapolis|44.9428|34.1206|81|29
Josselin Castle|47.9524|-2.5475|18|29|FR
Kaminaljuyu|14.6328|-90.5491|81|29|GT
Jeziorak|53.739|19.595|68|29|PL|4500
Nahuel Huapi National Park|-41.004|-71.501|65|29|AR|67000
Chaitén|-42.833|-72.646|51|29|CL
Hegau|47.795|8.75|66|29|DE
Kolmården Wildlife Park|58.6653|16.4664|21|29|SE|980
Cape Fligely|81.843|59.239|64|29|RU
Monfragüe|39.82|-5.97|65|29|ES|11000
Vlasina Lake|42.7|22.333|68|29|RS|3200
Epizephyrian Locris|38.2078|16.2368|81|29|IT
Mount Shirouma|36.759|137.758|66|29|JP
Antequera Dolmens Site|37.0233|-4.5481|81|29|ES
Inishbofin, County Galway|53.617|-10.2|69|29|IE|2500
Kong Family Mansion|35.5969|116.9861|95|29|CN
Teatro Petruzzelli|41.1235|16.8728|26|29|IT
Three Gorges Museum|29.5649|106.547|33|29|CN
Kesselaid|58.634|23.433|69|28|EE|1000
Wittelsbach Castle|48.4688|11.1759|18|28|DE
Fort Pickens|30.3269|-87.2906|16|28|US
Tilicho Lake|28.683|83.857|68|28|NP|1800
Darién National Park|7.736|-77.547|65|28|PA|62000
Heraclea Lyncestis|41.0111|21.3425|81|28|MK
Horezu Monastery|45.1686|24.0069|7|28|RO
Lake Çıldır|41.045|43.256|68|28|TR|8800
Great Sand Sea|26.9|26.033|70|28|EG LY|210000
Bhitarkanika National Park|20.663|86.934|65|28|IN|9600
Akusekijima|29.465|129.594|69|28|JP|2200
Dumas Beach|21.0792|72.7153|55|28|IN|700
Takht Sri Damdama Sahib|29.9869|75.0786|9|28|IN
Ripple Rock|50.1317|-125.3546|60|28|CA
Waimea Canyon State Park|22.056|-159.665|53|28|US|3000
Rock carvings at Alta|69.947|23.188|106|28|NO
Cape Fold Belt|-33.4|22|66|28|ZA
Sewell, Chile|-34.085|-70.382|106|28|CL
Tanot Mata Temple|27.7984|70.3545|9|28|IN
Loevestein Castle|51.8164|5.0214|18|28
Pink Lake|-33.845|121.828|68|28|AU|3200
National Naval Aviation Museum|30.3496|-87.3036|33|28|US
F&F Tower|8.983|-79.5185|40|28|PA
Antietam National Battlefield|39.47|-77.74|81|28|US
Ananthapuram Lake Temple|12.5842|74.9822|9|28|IN
Aksu-Zhabagly Nature Reserve|42.245|70.672|98|28|KZ SU|29000
Vanch-Yakh Glacier|38.767|72.283|52|28|TJ|3000
Rocket Lab Launch Complex 1|-39.2609|177.8658|79|28|NZ
Great Synagogue|49.7467|13.3728|3|28|CZ
Juscelino Kubitschek bridge|-15.8236|-47.8294|37|28|BR
Tikopia|-12.296|168.832|69|28|SB|1800
Har Ki Pauri|29.9567|78.1708|10|28|IN
Lecce Cathedral|40.3517|18.1694|1|28|IT
Hulun Lake|48.973|117.436|68|28|CN|39000
Yoshida-Kōriyama Castle|34.6743|132.7096|18|28|JP
Heraclea Sintica|41.4334|23.2501|81|28|BG
Tomb of Sher Shah Suri|24.9481|84.0092|87|28|IN
Jean-Drapeau Park|45.5093|-73.5291|77|28|CA|1200
Coll|56.629|-6.561|69|28|GB|7000
Hegurajima|37.85|136.917|69|28|JP|590
Nordaustlandet|79.8|22.4|69|28|NO|96000
Kelaniya Raja Maha Vihara|6.9531|79.9185|9|28|LK
Kakanmath|26.5849|78.2486|9|28|IN
Cristo Rey|3.4408|-76.5542|44|28|CO
Noto Cathedral|36.8914|15.0708|1|28|IT
Garuda Palace|-0.9606|116.6937|19|28|ID
Mount Magazine|35.167|-93.645|66|28|US
Adulis|15.2636|39.6606|81|28|ER
Plum Village Monastery|44.7436|0.3434|7|28|FR
Kráľova hoľa|48.883|20.139|66|28|SK
Rochers de Naye|46.432|6.976|66|28|CH
Church of Saint Martin of Tours, Frómista|42.2667|-4.4069|8|28|ES
Ubaye Valley|44.434|6.656|97|28|FR
Lac de Madine|48.917|5.733|68|28|FR|2700
Laccadive Islands|10.926|72.288|100|28|IN|3300
Home Island|-12.118|96.897|69|28|AU|780
Steinheim crater|48.6867|10.065|58|28|DE
Kremenchuk Reservoir|49.267|32.633|68|28||38000
Laas Geel|9.7803|44.4433|46|28||320
Graham Island|53.455|-132.239|69|28|CA|64000
Buka Island|-5.25|154.633|69|28|PG|21000
Calanques de Piana|42.3252|8.6288|55|28|FR|700
Jalan Malioboro|-7.7934|110.3657|75|28|ID
Fox Glacier|-43.502|170.081|52|28|NZ|3000
Zubizuri|43.2664|-2.9281|37|28|ES
Twyfelfontein|-20.5956|14.3726|81|28|NA
Krka monastery|43.9622|15.99|7|28|HR
Grand Strand|33.68|-78.88|55|28|US|700
Third Thai–Lao Friendship Bridge|17.4925|104.7283|37|28|LA TH
Bara-lacha la|32.757|77.414|67|28
Lindau|47.546|9.683|69|28|DE|660
Malin Head|55.381|-7.37|64|28|IE
Serabit el-Khadim|29.0367|33.4594|9|28|EG
Paso Internacional Los Libertadores|-32.827|-70.092|67|28|AR CL
Church of Saint Nicholas, Trzęsacz|54.0777|14.9928|8|28|PL
Abd al Kuri|12.183|52.233|69|28|YE|54000
Mount Karisimbi|-1.5|29.45|51|28|CD RW
Monastery of the Holy Archangels|42.2003|20.7625|7|28
Mahatma Gandhi Setu|25.6219|85.2071|37|28|IN
Scărișoara Cave|46.4897|22.8097|46|28|RO|320
Cathedral of Ani|40.5061|43.5728|1|28|TR
Sechura Desert|-5.833|-80.667|70|28|PE|40000
Cinque Terre National Park|44.1|9.75|65|28|IT|5000
Timișoara Orthodox Cathedral|45.7506|21.2242|1|28|RO
Île Madame|45.957|-1.114|69|28|FR|710
Noyon Cathedral|49.5821|3.0006|1|28|FR
Itaparica Island|-12.997|-38.668|69|28|BR|9700
Mount Laojun|33.721|111.644|66|28|CN
Paraggi Castle|44.3106|9.213|18|28|IT
Kobuk Valley National Park|67.353|-159.199|65|28|US|67000
Königsstuhl|54.573|13.662|66|28|DE
Tobolsk Kremlin|58.1989|68.2528|15|28|RU
Fin Garden|33.9463|51.3726|76|28|IR|1100
San Juan Reservoir|40.384|-4.34|68|28|ES|2000
Mount Arvon|46.756|-88.155|66|28|US
Usoi Dam|38.281|72.6134|38|28|TJ
Stevns Klint|55.2822|12.45|63|28|DK
Landsat Island|60.161|-64.033|69|28|CA|320
Azykh Cave|39.6192|46.9886|46|28|AZ|320
Cēsis Castle|57.3133|25.27|18|28|LV
Melville Island|75.501|-113.505|69|28|CA|160000
ISimangaliso Wetland Park|-28|32.5|98|28|MZ ZA|92000
Muncaster Castle|54.3547|-3.3809|18|28|GB
Hoher Meißner|51.208|9.847|66|28|DE
Parinacota|-18.163|-69.146|51|28|BO CL
Shimen Reservoir|24.814|121.284|68|28|TW|3200
Lisianski Island|26.064|-173.966|69|28|US|1000
Basilica of Saint-Julian, Brioude|45.2936|3.3844|8|28|FR
Sedan Castle|49.7019|4.9494|18|28|FR
Tahquamenon Falls|46.574|-85.256|48|28|US|340
Tillya Tepe|36.7|65.787|81|28|AF
Galite Islands|37.527|8.929|98|28|TN|2300
Vihren|41.766|23.399|66|28|BG
Philadelphia|38.3466|28.5114|81|28|TR
Gonio|41.5731|41.5736|81|28|GE
Residence of Bukovinian and Dalmatian Metropolitans|48.297|25.925|106|28|UA
Katas Raj Temples|32.7236|72.9517|95|28
Lewotobi|-8.533|122.767|51|28|ID
Ménez Hom|48.22|-4.234|66|28|FR
Inierie|-8.875|120.95|51|28|ID
Al-Qalis Church|15.354|44.2181|8|28|YE
Baraque de Fraiture|50.249|5.739|66|28|BE
Imagine Peace Tower|64.1632|-21.8595|41|28|IS
Ganga Talao|-20.418|57.492|68|28|MU|3200
Veretskyi Pass|48.814|23.17|67|28|UA
Lake Masazir|40.508|49.771|68|28|AZ|3200
San Domino Island|42.117|15.483|69|28|IT|1200
Walibi Rhône-Alpes|45.6214|5.5703|23|28|FR
Sheikh Jaber Al-Ahmad Al-Sabah Causeway|29.3712|47.9102|37|28|KW
Petralona Cave|40.3697|23.1592|46|28|GR|320
Wat Phra That Phanom|16.9428|104.7242|7|28|TH
Atatürk Reservoir|37.574|38.591|68|28|TR|23000
Nanao Castle|37.009|136.9839|18|28|JP
Taveuni|-16.9|-180|69|28|FJ|17000
Yale University Art Gallery|41.3084|-72.931|33|28|US
Jersey Zoo|49.2292|-2.0736|21|28|JE
Lucas Oil Indianapolis Raceway Park|39.8128|-86.3408|31|28|US
Gavarres|41.916|2.979|98|28|ES|15000
The President|36.5625|-118.7514|59|28|US
Bolton Castle|54.3221|-1.9499|18|28|GB
Hopen|76.55|25.117|69|28|NO|5500
Temple of Baalshamin|34.5534|38.2699|9|28|SY
Citadel of Besançon|47.2314|6.0325|17|28|FR
Baranof Island|56.951|-134.948|69|28|US|51000
Labrang Monastery|35.1941|102.5049|7|28|CN
Bogor Botanical Gardens|-6.5979|106.7991|24|28|ID|750
Karatsu Castle|33.4535|129.9782|18|28|JP
Churches of Peace|51.054|16.189|106|28|PL
Château de La Rochefoucauld|45.7417|0.3804|20|28|FR
Hiền Lương Bridge|17.0044|107.0517|37|28|VN
Wabar craters|21.5053|50.4742|58|28|SA
Chiapa de Corzo|16.7|-93|81|28|MX
Mosque of Al-Ghamama|24.4658|39.6069|2|28|SA
Kultaranta|60.4676|21.9991|20|28|FI
Kriebstein Castle|51.0424|13.0176|18|28|DE
Great Temple of Abu Simbel|22.3369|31.6255|9|28|EG
Mammoth Hot Springs|44.9706|-110.7056|50|28|US|320
Grand'Maison Dam|45.2028|6.1167|38|28|FR
Abbey of Saint Wandrille|49.5296|0.7665|7|28|FR
Mount Caubvick|58.888|-63.71|66|28|CA
Zapovednik Wrangel Island|71.233|179.4|98|28|RU|150000
Goshavank|40.7299|44.9977|7|28|AM
Osun-Osogbo|7.7549|4.5506|88|28|NG
Shizugatake|35.506|136.193|66|28|JP
Pilsko|49.527|19.318|66|28|PL SK
Basilica of the Sacred Heart of Paray-le-Monial|46.4498|4.1218|8|28|FR
Mannarasala Temple|9.2897|76.4457|9|28|IN
Rajjaprabha Dam|8.9727|98.8068|38|28|TH
Ordos Desert|39|108|70|28|CN|40000
Lapporten|68.268|18.977|97|28|SE
Sino-Nepal Friendship Bridge|27.9734|85.9638|37|28|CN NP
Sistema Ox Bel Ha|20.1603|-87.4875|46|28|MX|320
Fort Robinson|42.6689|-103.4672|16|28|US
Washinomiya Shrine|36.0999|139.6549|6|28|JP
Archipel des Sanguinaires|41.883|8.6|100|28|FR
Jethou|49.458|-2.462|69|28|GB|340
Serrana Bank|14.333|-80.333|69|28|CO
St Colman's Cathedral, Cobh|51.8514|-8.2935|1|28|IE
Sultan Salahuddin Abdul Aziz Mosque|3.0786|101.5206|2|28|MY
Historic centre of Córdoba|37.879|-4.78|106|28|ES
Shinku La|32.909|77.2|67|28
Mount Kaçkar|40.835|41.161|66|28|TR
Yazd Tower of Silence|31.8239|54.3566|41|28|IR
Navan Fort|54.3453|-6.7186|16|28|GB
Wharram Percy|54.0675|-0.6897|81|28|GB
Eagle Mountain|47.897|-90.56|66|28|US
Church of Notre-Dame la Grande, Poitiers|46.5833|0.3439|8|28|FR
Barrage de Serre-Ponçon|44.4717|6.2708|38|27|FR
Fundidora Park|25.6781|-100.2833|77|27|MX
Trondheim Fjord|63.5|10.467|54|27|NO|5000
Fort Mose|29.9278|-81.3253|16|27|US
Castellana Caves|40.8756|17.1486|46|27|IT|320
Fuvahmulah|-0.293|73.424|69|27|MV|1800
Aṉangu Pitjantjatjara Yankunytjatjara|-26.5|132|98|27|AU
Köktöbe|43.233|76.976|66|27|KZ
Casablanca Cathedral|33.5911|-7.6244|1|27|MA
Cape Nosappu|43.385|145.818|64|27
Bahla Fort|22.9644|57.3007|16|27|OM
Vardøhus Fortress|70.3721|31.0953|15|27|NO
Subi Reef|10.913|114.062|69|27||3200
Bhuleshwar Temple|18.436|74.2411|9|27|IN
Honghe Hani Rice Terraces|23.117|102.738|106|27|CN
Kakeromajima|28.125|129.245|69|27|JP|7000
Turda Gorge|46.564|23.679|97|27|RO
Great Mosque of Herat|34.3431|62.1958|2|27|AF
Lake Tsomgo|27.375|88.764|68|27|IN|390
Vinayaka Temple, Kanipakam|13.2769|79.0353|9|27|IN
Rumkale|37.2708|37.8379|18|27|TR
Lida Castle|53.8872|25.3028|18|27|BY
Tash Rabat|40.8231|75.2889|81|27|KG
Ausangate|-13.789|-71.231|66|27|PE
Rogers Pass|51.301|-117.52|67|27|CA
Gardner Pinnacles|24.999|-167.999|69|27|US|320
The King's Grave|55.6825|14.2339|45|27|SE
Banashankari Amma Temple|15.8872|75.705|9|27|IN
Erbeskopf|49.73|7.091|66|27|DE
Pašman|43.949|15.352|69|27|HR|6200
Aizanoi|39.2043|29.6105|81|27|TR
Schloss Oldenburg|53.1378|8.2167|20|27|DE
Huascarán National Park|-9.4|-77.4|65|27|PE|47000
TauTona Mine|-26.4217|27.4033|96|27|ZA
Cagsawa Ruins|13.1661|123.7011|81|27|PH
New Valamo|62.5631|28.7906|7|27|FI
Cristo del Otero|42.0283|-4.5294|44|27|ES
Admont Abbey Library|47.5758|14.4606|32|27|AT
Devil's Throat Cave|41.6151|24.3795|46|27|BG|320
Oodaaq|83.667|-30.667|69|27|GL
St. Michael's Cathedral, Alba Iulia|46.0676|23.5699|1|27|RO
Swaminarayan Akshardham|23.2292|72.6742|9|27|IN
Lake Vyrnwy|52.78|-3.5|68|27|GB|3200
Kuressaare Castle|58.2469|22.4793|18|27|EE
Narta Lagoon|40.535|19.425|68|27|AL|3200
Kaunas Castle|54.8989|23.885|18|27|LT
Monk's House|50.8387|0.0165|33|27|GB
Humberstone and Santa Laura Saltpeter Works|-20.208|-69.794|106|27|CL
Smoo Cave|58.5631|-4.72|46|27|GB|320
Kızkalesi|36.4568|34.1481|15|27|TR
Living Faith Church Worldwide|6.71|3.2356|8|27|NG
Cagliari Cathedral|39.2188|9.117|1|27|IT
Ujjani Dam|18.0739|75.12|38|27|IN
Cathedral Basilica of St. Augustine|29.8928|-81.3125|1|27|US
Viamala|46.662|9.449|53|27|CH|3000
Gramvousa|35.611|23.579|100|27|GR
Stadthuys|2.1941|102.2492|80|27|MY
Truro Cathedral|50.2642|-5.0511|1|27|GB
Phillips Exeter Academy Library|42.9789|-70.9494|32|27|US
Tamatsukuri Onsen|35.4163|133.01|50|27|JP|320
Volcán Tacaná|15.133|-92.106|51|27|GT
Cape Farewell, Greenland|59.773|-43.922|64|27|GL
Malapascua|11.333|124.117|69|27|PH|2500
Dez Dam|32.605|48.4633|38|27|IR
Villingili|-0.679|73.194|66|27|MV
Bełchatów Coal Mine|51.2629|19.3137|96|27|PL
St. Emmeram's Palace|49.0149|12.0928|19|27|DE
Champaner-Pavagadh Archaeological Park|22.4833|73.5333|77|27|IN|4300
Saint Mary Lake|48.683|-113.546|68|27|US|3200
The Omni Homestead Resort|37.9955|-79.8296|92|27|US
Mount Kyllini|37.939|22.397|66|27|GR
North Carolina Zoo|35.6295|-79.7645|21|27|US
Little Cayman|19.683|-80.05|69|27|GB|4300
National Taichung Theater|24.1628|120.641|28|27|TW
Mount Conner|-25.493|131.898|66|27|AU
Bolshevik Island|78.609|102.928|69|27|RU|85000
St. Michael's Cathedral, Qingdao|36.0678|120.3154|1|27|CN
Olympic Coast National Marine Sanctuary|48|-124.8|98|27|US|73000
Deomali|18.676|82.982|66|27|IN
Alor Island|-8.277|124.739|69|27|ID|110000
Capelinhos|38.601|-28.832|51|27|PT
Altinum|45.5464|12.3989|81|27|IT
Ancona Cathedral|43.6252|13.5099|1|27|IT
Camelback Mountain|33.514|-111.962|66|27|US
Castillo San Cristóbal|18.4672|-66.1111|16|27|US
Teatro del Silenzio|43.4689|10.7385|28|27|IT
Bras d'Or Lake|45.86|-60.779|68|27|CA|27000
Lady Elliot Island|-24.117|152.717|69|27|AU|540
Milešovka|50.555|13.931|51|27|CZ
Fort de Salses|42.8397|2.9183|16|27|FR
Se Cathedral|15.5038|73.9123|1|27|IN
Cooch Behar Palace|26.3269|89.4386|19|27|IN
Attabad Lake|36.337|74.868|68|27||3200
Ōsumi Islands|30.609|130.183|100|27|JP|26000
Mont Donon|48.513|7.165|66|27|FR
Sri Ksetra kingdom|18.8167|95.3167|81|27|MM
Lake Fundudzi|-22.855|30.306|68|27|ZA|3200
Fredriksten|59.1198|11.3972|18|27|NO
Mount Assiniboine|50.87|-115.651|66|27|CA
Sucevița Monastery|47.7781|25.7112|7|27|RO
Agriates Desert|42.667|9.167|98|27|FR|6100
Grand Erg Oriental|30|6|70|27|DZ LY TN|340000
Lake Svetloyar|56.819|45.092|68|27|RU|3200
Varda Viaduct|37.2434|34.9768|37|27|TR
Staffelter Hof|49.9766|7.0796|92|27|DE
Historic Centre of Sighișoara|46.218|24.792|106|27|RO
Byllis|40.55|19.7334|81|27|AL
Tomb of the Red Queen|17.4837|-92.0473|87|27|MX
Kodak fortress|48.3814|35.1367|15|27
Tomorr|40.709|20.142|66|27|AL
Rainbow Bridge National Monument|37.0772|-110.9642|88|27|US
Langtang National Park|28.174|85.553|65|27|NP|33000
Naminoue Shrine|26.2206|127.6714|6|27|JP
Tanimbar Islands|-7.5|131.5|100|27|ID|59000
Cedros Island|28.183|-115.218|69|27|MX|15000
Ak-Saray Palace|39.0608|66.8295|19|27|UZ
Glen Canyon|36.864|-111.588|53|27|US|3000
Ischigualasto Provincial Park|-30.1168|-67.9118|60|27|AR|42000
Bridge of Arta|39.1517|20.9747|37|27|GR
Vila Franca Islet|37.706|-25.444|69|27|PT|320
Qatna|34.835|36.8658|81|27|SY
Taymouth Castle|56.5896|-3.9953|18|27|GB
Maria Island|-42.633|148.083|69|27|AU|8600
O'Higgins/San Martín Lake|-48.833|-72.6|68|27|AR CL|26000
Thumba Equatorial Rocket Launching Station|8.5428|76.8589|79|27|IN
Pench National Park|21.672|79.303|65|27|IN|6000
Dalhalla|60.9485|15.1043|28|27|SE
Aflaj Irrigation Systems of Oman|22.999|57.536|106|27|OM
Tarkhany|52.9918|43.6738|33|27|RU
Tyrifjorden|60.033|10.133|68|27|NO|9400
Alþingishúsið|64.1467|-21.9403|90|27|IS
Bujang Valley|5.7373|100.4143|81|27|MY
Festetics Palace|46.7706|17.2417|19|27|HU
Barrow Island|-20.8|115.383|69|27|AU|11000
Cerro El Pital|14.383|-89.117|66|27|SV
Shah Jahan Mosque, Thatta|24.7472|67.9281|2|27|PK
Bank of America Plaza|32.7799|-96.8038|40|27|US|370
Ballestas Islands|-13.736|-76.396|100|27|PE
Zaisan Memorial|47.8842|106.9158|88|27|MN
Beuron Archabbey|48.0507|8.9693|7|27|DE
Yabakei|33.417|131.117|97|27|JP
Grand Canyon|79|-46|53|27|GL|3000
16th Street Baptist Church|33.5167|-86.815|8|27|US
Lake Manitoba|50.996|-98.762|68|27|CA|54000
Stelmužė Oak|55.8298|26.2174|59|27|LT
Deep Underground Neutrino Experiment|44.352|-103.751|34|27|US
Zuqar Island|14.013|42.742|51|27|YE
Celle Castle|52.6239|10.0775|18|27|DE
Barca|32.4945|20.8745|81|27|LY
Newberry Volcano|43.689|-121.255|51|27|US
Chiribiquete National Park|0.701|-72.805|65|27|CO|160000
Kost Castle|50.4903|15.135|18|27|CZ
Wadi al-Nasara|34.75|36.317|97|27|SY
Santa Ifigenia Cemetery|20.0359|-75.8407|45|27|CU
Church of the Transfiguration on Ilyina Street|58.5174|31.2955|8|27|RU
Orava|49.382|19.558|68|27|SK|4700
Castle of Almourol|39.4619|-8.3838|18|27|PT
Iron Gate II Hydroelectric Power Station|44.3044|22.565|37|27|RO RS
Cathedral Basilica of St. John the Baptist|32.0733|-81.0914|1|27|US
Chincha Islands|-13.64|-76.4|100|27|PE|770
Pontigny Abbey|47.91|3.7138|7|27|FR
Herbert Hoover Presidential Library and Museum|41.669|-91.348|33|27|US
Mark Twain House|41.7671|-72.7005|33|27|US
Palace of Culture and Sports|43.2109|27.9318|19|27|BG
Limoges Cathedral|45.8289|1.2667|1|27|FR
Eşrefoğlu Mosque|37.6832|31.7197|2|27|TR
Roseman Covered Bridge|41.2928|-94.1497|37|27|US
Denman Glacier|-66.75|99.5|52|27||3000
Stone Bridge|36.9863|35.3351|37|27|TR
Lake Pukaki|-44.117|170.167|68|27|NZ|10000
Maupiti|-16.417|-152.25|69|27|FR|2700
Low-Frequency Array|52.9089|6.8689|34|27
Doric temple of Segesta|37.9414|12.8331|9|27|IT
Gungnae|41.1208|126.1786|81|27|CN
Votive Church, Szeged|46.249|20.1492|1|27|HU
Fukuroda Falls|36.7642|140.4074|48|27|JP|340
Arranmore|54.99|-8.531|69|27|IE|3800
Belum Caves|15.1023|78.1115|46|27|IN|320
Pacific Rim National Park Reserve|48.983|-125.667|65|27|CA|18000
Lake Cerknica|45.752|14.385|68|27|SI|4900
Sabancaya|-15.787|-71.858|51|27|PE
Lake Sakakawea|47.498|-101.413|68|27|US|3200
Dundurn Castle|43.2695|-79.8847|18|27|CA
Wolin National Park|53.943|14.508|65|27|PL|8400
Dwarka Sharada Peetham|22.2376|68.9674|7|27|IN
Castle of Silves|37.191|-8.4379|18|27|PT
Arjuno-Welirang|-7.765|112.59|51|27|ID
Nong Nooch Tropical Garden|12.7667|100.9333|24|27|TH
Donghai Bridge|30.7572|121.9688|37|26|CN
Tiger Hill, Darjeeling|26.995|88.285|66|26|IN
Bratsk Reservoir|56.25|101.75|68|26|RU|59000
Xcaret|20.5781|-87.1192|81|26|MX
Ambohimanga|-18.7592|47.5628|81|26|MG
Williston Lake|56|-124|68|26|CA|34000
Alâeddin Mosque|37.8735|32.4928|2|26|TR
Starbuck Island|-5.642|-155.878|69|26|KI|3200
Volvo Island|41.355|-88.798|69|26|US
Lake Cumberland|36.889|-85.05|68|26|US|3200
Kaeng Krachan National Park|12.799|99.453|65|26|TH|43000
Kiruna Church|67.8501|20.2903|8|26|SE
Bowes Museum|54.5417|-1.9157|33|26|GB
Moreton Island|-27.167|153.4|69|26|AU|10000
Dragon's Breath Cave|-19.4681|17.7856|46|26|NA|320
Lake Palić|46.07|19.747|68|26|RS|1600
Den Gamle By|56.1589|10.1917|33|26|DK
Gocta Cataracts|-6.0231|-77.8872|48|26|PE|340
Lake Nemrut|38.619|42.222|68|26|TR|2800
Qinnasrin|35.9986|36.9981|81|26|SY
Mount Myōkō|36.891|138.113|51|26|JP
Kastelholm Castle|60.2329|20.0807|18|26|FI
Charles Mound|42.504|-90.24|66|26|US
Adina Mosque|25.1526|88.1642|2|26|IN
Azov Fortress|47.116|39.4216|15|26
San Juanico Bridge|11.3028|124.9719|37|26|PH
Cabo de Gata|36.722|-2.193|64|26|ES
Buško Lake|43.661|17.024|68|26|BA|6000
Bhaja Caves|18.7278|73.4819|46|26|IN|320
Royal Palaces of Abomey|7.1856|1.9881|19|26|BJ
Cathedral of St. Bartholomew, Plzeň|49.7476|13.3776|1|26|CZ
Gargano National Park|41.806|15.925|65|26|IT|27000
Westray|59.3|-3|69|26|GB|5500
St. Anastasia Island|42.468|27.553|69|26|BG|320
Toledo Museum of Art|41.6583|-83.5594|33|26|US
Band-e Kaisar|32.0537|48.8487|37|26|IR
Berezan Island|46.598|31.412|69|26|UA|360
Isla Incahuasi|-20.243|-67.625|66|26|BO
Bajreshwari Mata Temple, Kangra|32.1018|76.2699|9|26|IN
The Don CeSar|27.7093|-82.7371|92|26|US
Aramu Muru|-16.1707|-69.5411|89|26|PE
Maromokotro|-14.023|48.966|66|26|MG
New Hebrides|-17|168|100|26|VU|89000
Xerxes I inscription at Van|38.5032|43.3391|89|26|TR
Snares Islands|-48.03|166.55|69|26|NZ|1500
Levashovo Memorial Cemetery|60.0939|30.1906|45|26|RU
Klimahaus Bremerhaven|53.5434|8.5744|33|26|DE
Szczecin Cathedral|53.4247|14.5553|1|26|PL
Replot Bridge|63.2067|21.4715|37|26|FI
Mount Garibaldi|49.851|-123.005|51|26|CA
National Monument to the Forefathers|41.96|-70.6761|88|26|US
Grave with the Hands|51.1811|6.0001|88|26
Pentecost|-15.75|168.183|69|26|VU|18000
Praia do Abricó|-23.0481|-43.5131|55|26|BR|700
Mount Salak|-6.716|106.734|51|26|ID
El Palo Alto|37.4472|-122.17|59|26|US
Svobodny Cosmodrome|51.7608|128.1225|79|26|RU
Wadsworth Atheneum|41.7637|-72.6731|33|26|US
Laguna Colorada|-22.199|-67.781|68|26|BO|6200
La Rábida Friary|37.2076|-6.9262|7|26|ES
Famen Temple|34.4399|107.905|9|26|CN
Gusuku Sites and Related Properties of the Kingdom of Ryukyu|26.2086|127.683|18|26|JP
Dōjō-ji|33.9145|135.1745|9|26|JP
Undavalli Caves|16.4967|80.5817|46|26|IN|320
Cerrejón|11.0894|-72.6753|96|26|CO|21000
Pingelap|6.218|160.703|69|26|FM|1100
Tavan Bogd|49.146|87.819|66|26|RU
Ocmulgee Mounds National Historical Park|32.8411|-83.6051|77|26|US|2100
Grosse Isle|47.028|-70.672|69|26|CA|2200
Prasat Ta Muen Thom|14.3492|103.2666|81|26|TH
Frying Pan Lake|-38.284|176.395|68|26|NZ|320
Basilica of San Francesco, Arezzo|43.4645|11.8809|8|26|IT
Ross Island, South Andaman district|11.675|92.763|69|26|IN|450
Fortress of Sagres|37.0009|-8.9484|15|26|PT
Mönkh Saridag|51.719|100.597|66|26|RU
Glacier National Park|51.3|-117.519|65|26|CA|29000
Abu Mena|30.841|29.6635|7|26|EG
Santiago Bahá'í Temple|-33.4722|-70.5092|9|26|CL
Mōtsū-ji|38.9878|141.108|9|26|JP
Sarazm|39.5167|67.5667|81|26|TJ
Mount Sumbing|-7.385|110.073|51|26|ID
Tolantongo|20.6503|-98.9995|46|26|MX|320
Smygehuk|55.3369|13.3594|81|26|SE
Ironbridge Gorge|52.626|-2.473|53|26|GB|3000
Kakum National Park|5.354|-1.383|65|26|GH|15000
Hornos Island|-55.947|-67.271|69|26|CL|4300
Valdemar's Castle|55.0224|10.6532|18|26|DK
Dakshinkali Temple|27.5833|85.25|9|26|NP
Jiahu|33.6144|113.6614|81|26|CN
Mergui Archipelago|12|98|100|26|MM|47000
Schesaplana|47.054|9.707|66|26|AT CH
Diu Island|20.71|70.98|69|26|IN|5000
Rosh HaNikra grottoes|33.0931|35.1048|46|26||11000
Indianapolis Museum of Art|39.826|-86.1857|33|26|US
Mount Banahaw|14.067|121.483|66|26|PH
Utsunomiya Castle|36.5544|139.8858|18|26|JP
Lake Yalpuh|45.417|28.617|68|26|UA|9800
Red Lake|43.455|17.198|68|26|HR|3200
Black Lake of Urbión|41.999|-2.847|68|26|ES|3200
Panglao Island|9.6|123.817|69|26|PH|7600
Mount Richard-Molard|7.623|-8.408|66|26|CI GN
Royal Castle of Ciergnon|50.1661|5.1081|20|26|BE
Labynkyr|62.505|143.601|68|26|RU|6200
Cerro de las Campanas|20.593|-100.41|65|26|MX|610
Santa Maria de Ripoll|42.2015|2.1911|7|26|ES
Annapurna II|28.535|84.122|66|26|NP
Fairview Lawn Cemetery|44.66|-63.6223|45|26|CA
Ben Lomond Mountain|41.363|-111.961|66|26|US
Yell, Shetland|60.623|-1.1|69|26|GB|12000
San Ignacio Miní|-27.2553|-55.5317|81|26|AR
Bolesław I the Brave Embankment|53.4299|14.5653|75|26|PL
Ten Thousand Islands|25.85|-81.5|100|26|US|9500
Axial Seamount|45.95|-130|51|26
Thimmamma Marrimanu|14.028|78.3251|59|26|IN
Kreuzberg|50.37|9.98|66|26|DE
Soroca Fort|48.1612|28.3055|16|26|MD
Kabul synagogue|34.5315|69.1729|3|26|AF
Mount Amagi|34.863|139.002|51|26|JP
Medieval City of Rhodes|36.443|28.227|106|26|GR
Chongqing International Trade and Commerce Center|29.5531|106.5137|40|26|CN|600
Upopoy|42.5603|141.3655|33|26|JP
Cofre de Perote|19.492|-97.15|51|26|MX
Wat Xieng Thong|19.8975|102.1431|7|26|LA
Schloss Frohsdorf|47.7448|16.2556|20|26|AT
Mount Capanne|42.771|10.167|66|26|IT
Ezekiel's Tomb|32.2269|44.3672|87|26|IQ
Bentheim Castle|52.3022|7.1572|18|26|DE
Agathla Peak|36.827|-110.226|66|26|US
Kwidzyn Castle|53.7362|18.9211|18|26|PL
Luce Memorial Chapel|24.1788|120.6005|8|26|TW
Krafla|65.733|-16.783|51|26|IS
Tromsø Cathedral|69.6488|18.9568|1|26|NO
Minquiers|48.971|-2.062|69|26|JE
Gołuchów Castle|51.8526|17.9333|18|26|PL
Mu Us Desert|38.75|109.166|70|26|CN|40000
Auyuittuq National Park|67.5|-66|65|26|CA|110000
Taquile Island|-15.777|-69.684|69|26|PE|1900
Deosai National Park|35.019|75.414|65|26||47000
Old Cathedral of Lleida|41.6178|0.6267|8|26|ES
Linköping Cathedral|58.4111|15.6167|1|26|SE
Habima Theatre|32.0727|34.779|28|26|IL
Elizabeth Islands|41.479|-70.812|100|26|US|4700
Kankaria Lake|23.006|72.601|68|26|IN|3200
Our Lady of the Immaculate Conception Church, Goa|15.4983|73.8294|8|26|IN
Rajwada|22.7184|75.8552|19|26|IN
King John's Castle|52.6697|-8.6256|18|26|IE
Gorkhi-Terelj National Park|48.15|107.576|65|26|MN|43000
Komsomolets Island|80.484|94.996|69|26|RU|76000
Besseggen|61.5|8.7|66|26|NO
Point Pelee National Park|41.967|-82.517|65|26|CA|3100
Antipolo Cathedral|14.5875|121.177|1|26|PH
Mid-Atlantic Regional Spaceport|37.8333|-75.4894|79|26|US
Cape Prince of Wales|65.64|-168.12|64|26|US
Mount Ossa|-41.871|146.033|66|26|AU
Beverley Minster|53.8392|-0.4247|8|26|GB
Moncayo|41.788|-1.838|66|26|ES
Gjirokastër Fortress|40.074|20.141|15|26|AL
Royal Gorge|38.431|-105.269|53|26|US|3000
Niokolo-Koba National Park|13.074|-12.722|65|26|SN|76000
Vishnupad Temple|24.6103|85.0092|9|26|IN
Calbuco|-41.33|-72.608|51|26|CL
Gorongosa National Park|-18.69|34.314|65|26|MZ|51000
Meissen Cathedral|51.1662|13.4715|1|26|DE
Fort Zachary Taylor|24.5478|-81.8097|16|26|US
Lough Erne|54.483|-7.806|68|26|GB|8200
Padar, Indonesia|-8.656|119.572|69|26|ID|3600
Mount Hiko|33.48|130.932|66|26|JP
Mount Lao|36.192|120.592|66|26|CN
Tarakaniv fortress|50.3631|25.7161|15|26|UA
Queshuachaca|-14.3813|-71.484|37|26|PE
Optymistychna Cave|48.7349|25.9737|46|26|PL UA|320
Lake Memphremagog|45.108|-72.276|68|26|CA US|8100
Bezymianny|55.967|160.6|66|26|RU
Spaso-Preobrazhensky Cathedral in Pereslavl-Zalessky|56.7367|38.8524|8|26|RU
Vøringsfossen|60.4269|7.2511|48|26|NO|340
Munkholmen|63.451|10.383|69|26|NO|320
Vardousia|38.68|22.143|66|26|GR
Khuriya Muriya Islands|17.5|56|100|26|OM|6800
Ochsenkopf|50.031|11.81|66|26|DE
Carrickfergus Castle|54.7133|-5.8064|18|26|GB
Dhola–Sadiya Bridge|27.7986|95.6761|37|26
El Teniente|-34.0943|-70.3509|96|26|CL
Ad-Dahna Desert|24.1|45.433|70|26|SA|40000
San Agustín Archaeological Park|1.8844|-76.2961|77|26|CO
Ganjnameh|34.7624|48.4372|89|26|IR
Adur Gushnasp|36.6052|47.2347|9|26|IR
Vulcania|45.8136|2.9403|22|26|FR
Saint-Michel tumulus|47.5881|-3.0736|45|26|FR
Babadağ|36.53|29.181|66|26|TR
Roxy Ann Peak|42.355|-122.785|66|26|US
Pakistan Monument|33.6933|73.0683|88|26
Nanpō Islands|30|140|100|26|JP
Cave of Altamira and Paleolithic Cave Art of Northern Spain|43.3825|-4.1161|46|26|ES|320
Monument to the Revolution of the people of Moslavina|45.6408|16.7779|89|26|HR YU
International Motorsports Hall of Fame|33.578|-86.072|33|26|US
Lyngen Alps|69.512|19.893|66|26|NO
Ancient Capua|41.0833|14.25|81|26|IT
San Miguel Island|34.033|-120.383|69|26|US|4900
Anbar|33.375|43.7167|81|26|IQ
Boulby Mine|54.5534|-0.8245|96|26|GB
Paracas National Reserve|-14.1|-76.2|98|25|PE|46000
Tsau ǁKhaeb Sperrgebiet National Park|-26.675|15.09|65|25|NA|130000
Wolfe Island|44.17|-76.408|69|25|CA|8900
Black Forest National Park|48.561|8.221|65|25|DE|8000
Bolmen|56.917|13.667|68|25|SE|11000
Charax Spasinu|30.8979|47.5675|81|25|IQ
Royal National Park|-34.132|151.051|65|25|AU|9900
Kórnik Castle|52.2439|17.0908|18|25|PL
ARoS Aarhus Kunstmuseum|56.1539|10.1996|33|25|DK
Heraclea Minoa|37.394|13.2807|81|25|IT
Wensleydale|54.306|-2.167|97|25|GB
Mount Tarumae|42.69|141.378|51|25|JP
Kungur Ice Cave|57.4403|57.0072|46|25|RU|320
Maglič|43.6133|20.5378|18|25|RS
Natuna Islands|4.667|108|100|25|ID
Türkmenbaşy Ruhy Mosque|38.0178|58.2528|2|25|TM
Motorsports Hall of Fame of America|29.1856|-81.0694|33|25|US
Neptune's Grotto|40.5648|8.1601|46|25|IT|320
Medny Island|54.707|167.717|69|25|RU|11000
Madayi Kavu|12.0347|75.2614|9|25|IN
Cheekha Dar|36.775|44.919|66|25|IQ
Lake Eğirdir|37.994|30.888|68|25|TR|18000
Weltvogelpark Walsrode|52.8817|9.5983|21|25|DE|390
Rock-hewn Churches of Ivanovo|43.6956|25.9881|33|25|BG
Bhumibol Dam|17.2428|98.9722|38|25|TH
Afghanistan–Uzbekistan Friendship Bridge|37.2278|67.4282|37|25|AF UZ
Por-Bazhyn|50.615|97.3847|15|25|RU
Ulagalantha Perumal Temple, Tirukoyilur|11.95|79.2|9|25|IN
Ninety Mile Beach, New Zealand|-34.7798|172.982|55|25|NZ|700
Otgontenger|47.637|97.502|66|25|MN
Om Parvat|30.199|81.035|66|25|IN
Eran|24.0915|78.1649|81|25|IN
Changhua–Kaohsiung Viaduct|23.8645|120.5593|37|25|TW
Calchaquí Valley|-26.449|-65.976|97|25|AR
Basilica of Saints Nazarius and Celsus|43.2053|2.3628|8|25|FR
Mount Shishaldin|54.75|-163.967|51|25|US
Roman Theatre|37.5995|-0.9841|28|25|ES
Taigan|45.036|34.5637|77|25||450
Aghmat|31.4225|-7.8011|81|25|MA
Resafa|35.6278|38.7564|81|25|SY
New Moor|21.617|89.142|69|25|BD IN
Methoni Castle|36.8154|21.7045|18|25|GR
Mount Fumaiolo|43.788|12.076|66|25|IT
Sofiero Palace|56.0839|12.6597|19|25|SE
Toro|34.9561|138.4081|81|25|JP
Baba Vida|43.9932|22.8868|15|25|BG
Okutadami Dam|37.1536|139.2497|38|25|JP
Kootenay National Park|50.883|-116.049|65|25|CA|30000
Namak Lake|34.492|51.881|68|25|IR|34000
Tsu Castle|34.7177|136.5085|18|25|JP
Qasr-e-Fatima|24.86|67.01|19|25|PK
Cathedral of Our Lady Assumed into Heaven and St Nicholas, Galway|53.2753|-9.0575|1|25|IE
Seoraksan National Park|38.125|128.416|65|25|KR|160000
Lava Creek Tuff|44.4|-110.7|60|25|US
Kuchinoerabu-jima|30.44|130.219|69|25|JP|4900
Castle of Gormaz|41.4937|-3.008|18|25|ES
Chacaltaya|-16.353|-68.131|66|25|BO
Dzharylhach|46.03|32.78|55|25||6000
The Flatirons|39.988|-105.293|66|25|US
Driskill Mountain|32.424|-92.897|66|25|US
Kubota Castle|39.7235|140.1232|18|25|JP
Cahora Bassa Dam|-15.5858|32.7047|38|25|MZ
Tucuruí Dam|-3.8325|-49.6491|38|25|BR
Pingtan Island|25.547|119.777|69|25|CN|14000
Saint-Nazaire pocket|47.2806|-2.2086|15|25|FR
Palolem Beach|15.0089|74.0228|55|25|IN|700
Jarmo|35.5558|44.9303|81|25|IQ
Dadivank|40.1614|46.288|7|25|AZ
Mausoleum of the Yellow Emperor|35.5851|109.2698|13|25|CN
Mor Mattai Monastery|36.49|43.4428|7|25|IQ
Mendes|30.9563|31.5172|81|25|EG
St Mary Magdalene Church, Sandringham|52.8282|0.5089|8|25|GB
Shag Rocks|-53.547|-42.02|100|25|GB GS|360
Snežnik|45.589|14.447|66|25|SI
Molokini|20.631|-156.495|69|25|US|320
Lý Sơn|15.381|109.118|100|25|VN|2600
Askja|65.03|-16.75|51|25|IS
Mount Lico|-15.791|37.363|66|25|MZ
Boden Fortress|65.7911|21.6572|15|25|SE
Lake Pátzcuaro|19.615|-101.65|68|25|MX|13000
Church of San Juan Bautista, Baños de Cerrato|41.9208|-4.4724|8|25|ES
Prehistoric Sites and Decorated Caves of the Vézère Valley|45.0575|1.17|46|25|FR|320
West Antarctic Ice Sheet|-80|-120|52|25||3000
Black Mountain|36.914|-82.894|66|25|US
Catedral de Mármol|-46.646|-72.609|69|25|CL
Suwanosejima|29.611|129.703|69|25|JP|4200
Peak Ozodi|39.056|72.012|66|25|TJ
French Island|-38.35|145.367|69|25|AU|10000
South Andaman Island|11.783|92.65|69|25|IN|28000
Freedom Square|50.0044|36.2342|71|25|UA
Purnululu National Park|-17.449|128.546|65|25|AU|40000
Dighton Rock|41.8128|-71.1106|88|25|US
Ria Formosa|36.983|-7.917|68|25|PT|3200
Bárðarbunga|64.641|-17.528|51|25|IS
Gettysburg National Cemetery|39.8203|-77.2314|45|25|US
Samuel's Fortress, Ohrid|41.115|20.791|15|25|MK
Middle Island|41.683|-82.683|69|25|CA|340
Cathedral of Mérida, Yucatán|20.9671|-89.6226|1|25|MX
Lake Minnewanka|51.264|-115.375|68|25|CA|3200
Kentucky Lake|37.013|-88.27|68|25|US|3200
Rongerik Atoll|11.333|167.45|69|25|MH|1000
Ysselsteyn German war cemetery|51.4696|5.8963|45|25
Aqueduct of Querétaro|20.5955|-100.3741|36|25|MX
Cahir Castle|52.3745|-7.9272|18|25|IE
Church of Saint Francis of Assisi, Pampulha|-19.8584|-43.979|8|25|BR
Butrint National Park|39.746|20.02|65|25|AL|7800
Tainan Confucian Temple|22.9903|120.204|9|25|TW
Bulla Regia|36.5589|8.757|81|25|TN
Castle Sinclair Girnigoe|58.478|-3.0681|18|25|GB
Kirana Hills Site|31.95|72.7|66|25|PK
Makin|3.371|172.986|69|25|KI|2200
Arizona State Capitol|33.4481|-112.0964|33|25|US
Thổ Châu Island|9.3|103.483|69|25|VN|3000
Chàm Islands|15.952|108.52|69|25|VN|3100
Taiyuan Satellite Launch Center|38.8491|111.608|79|25|CN
Ruins of Gedi|-3.3092|40.0167|81|25|KE
Makli Necropolis|24.7611|67.9|45|25|PK
Saepinum|41.4333|14.6167|81|25|IT
Rajrappa|23.632|85.711|48|25|IN|340
Lake Stechlin|53.151|13.026|68|25|DE|1600
Eravikulam National Park|10.2|77.083|65|25|IN|9000
Uchinoura Space Center|31.2519|131.0819|79|25|JP
Zard-Kuh|32.364|50.078|66|25|IR
Pikes Peak International Raceway|38.5916|-104.6762|31|25|US
Cape Erimo|41.924|143.248|64|25|JP
Three Natural Bridges|29.4339|107.8013|57|25|CN
Paoay Church|18.0615|120.5216|8|25|PH
Schwarzwaldhochstraße|48.6534|8.2327|75|25|DE
Nanda Devi National Park|30.419|79.85|65|25|IN|20000
Fort San Pedro|10.2925|123.9059|16|25|PH
Kaiping Diaolou and Villages|22.2618|112.5208|104|25|CN|4200
Taum Sauk Mountain|37.57|-90.728|66|25|US
Mengshan Giant Buddha|37.7817|112.4381|89|25|CN
Novosibirsk Zoo|55.0566|82.8879|21|25|RU
Al Jahili Fort|24.2161|55.7525|16|25|AE
Grand Canyon Railway|35.7063|-112.2456|33|25|US
Church of Peace in Jawor|51.054|16.189|8|25|PL
Lake Oahe|44.451|-100.402|68|25|US|3200
Baťa's Skyscraper|49.2232|17.6583|93|25|CZ
Tashichho Dzong|27.4894|89.635|7|25|BT
Cape Race|46.659|-53.073|64|25|CA
Khabarovsk Bridge|48.5363|135.001|37|25|RU
Al-Saleh Mosque|15.3258|44.2077|2|25|YE
Kolomna Kremlin|55.1034|38.7526|15|25|RU
Chrysi|34.872|25.708|69|25|GR|1700
Nilgiri Biosphere Reserve|11.67|76.54|98|25|IN|59000
Sir Abu Nu'ayr|25.232|54.222|69|25|AE|2900
Ducal Palace of Vila Viçosa|38.7824|-7.4219|19|25|PT
Daytona Beach and Road Course|29.0847|-80.9256|31|25|US
Šarena Mosque|42.0058|20.9667|2|25
Murchison Falls National Park|2.246|31.907|65|25|UG|50000
Titchwell Marsh|52.963|0.604|98|25|GB|1000
Stolobny Island|57.2347|33.0613|7|25|RU
Dead Horse Point State Park|38.5058|-109.7332|77|25|US|3700
Montagne de Lure|44.123|5.803|66|25|FR
Iowa State Capitol|41.5912|-93.6038|33|25|US
Lake Sapanca|40.717|30.25|68|25|TR|9600
Caucasus Nature Reserve|43.67|39.95|98|25|RU|43000
Knivskjelodden|71.183|25.674|64|25|NO
Karkheh Dam|32.4892|48.1267|38|25|IR
Parker Dam|34.2964|-114.1397|38|25|US
Karun-3 Dam|31.8022|50.095|38|25|IR
Malwiya|34.2072|43.88|41|25|IQ
Gavrinis|47.573|-2.898|69|25|FR|440
Balleny Islands|-66.917|163.75|100|25||23000
Cape Ashizuri|32.723|133.02|64|25|JP
Fort Morgan|30.2281|-88.0231|16|25|US
Arikamedu|11.9027|79.8199|81|25|IN
Conejo Island|13.348|-87.743|69|25|HN SV|320
Lagunas de Ruidera Natural Park|38.959|-2.9|98|25|ES|4900
Sahabi Tree|32.0661|37.1478|59|25|JO
Louhisaari manor|60.5709|21.8309|20|25|FI
Kartchner Caverns State Park|31.8375|-110.3472|46|25|US|320
Tidö Castle|59.5056|16.4783|18|25|SE
Trajan's Wall|44.1925|28.4442|81|25
Sheshan Basilica|31.095|121.1916|8|25|CN
New Pamban Bridge|9.2826|79.2016|37|25|IN
Yugyd Va National Park|64.463|59.012|65|25|RU|110000
Hinnøya|68.533|15.833|69|25|NO|38000
Altyn-Emel National Park|44|78.8|65|25|KZ|44000
Annapolis Valley|44.979|-64.892|97|25|CA
Ligurian Sea Cetacean Sanctuary|43|9|98|25|FR IT MC|130000
Mount Li|34.359|109.21|66|25|CN
Lake Charvak|41.638|70.033|68|25|SU UZ|3200
Mateus Palace|41.2969|-7.7125|19|25|PT
Kraton of Surakarta|-7.5775|110.828|19|25|ID
Helan Mountains|38.833|105.95|98|25|CN|320
Chichagof Island|57.874|-135.776|69|25|US|59000
Mount Paget|-54.441|-36.555|66|25|AR
The Three Sisters|51.014|-115.35|66|25|CA
Punakha Dzong|27.5819|89.8631|7|25|BT
Amberd|40.3887|44.2265|15|25|AM
Jinci|37.7083|112.4358|9|25|CN
El Argar|37.2521|-1.9175|81|25|ES
Lake Guerlédan|48.204|-3.05|68|25|FR|1400
Matera Cathedral|40.6668|16.6113|1|25|IT
Fort Orange|42.6448|-73.7503|81|25|US
Katschberg Pass|47.059|13.616|67|25|AT
Lamanai|17.7643|-88.6525|81|25|BZ
Niah National Park|3.814|113.781|65|25|MY|4500
Larung Gar Buddhist Academy|32.1533|100.467|7|25|CN
Spiro Mounds|35.3119|-94.5686|81|25|US
Vallée des merveilles|44.0761|7.4383|81|25|FR
Shibata Castle|37.9555|139.3254|18|25|JP
Brăila Bridge|45.315|28.0022|37|25|RO
Château de Gisors|49.2808|1.7745|18|25|FR
Amazon Monument|6.349|2.4075|88|25|BJ
Walfisch|53.94|11.427|69|25|DE|320
Independence Temple|39.0908|-94.4264|9|25|US
Cayo Coco|22.515|-78.511|69|25|CU|15000
Kazantyp|45.467|35.867|64|25||1700
Prohor Pčinjski Monastery|42.3298|21.8961|7|25|RS
Viking Ship Museum|55.6501|12.0789|33|25|DK
Bhoramdeo Temple|22.116|81.148|9|25|IN
Biraja Temple|20.8338|86.3381|9|25|IN
Llanquihue Lake|-41.132|-72.81|68|25|CL|23000
Mount Meakan|43.386|144.009|51|25|JP
Lesvos Petrified Forest|39.2036|25.8744|60|25|GR|9800
Nunivak Island|60.095|-166.211|69|25|US|52000
Forchtenstein Castle|47.7097|16.3317|18|25|AT
Nuns' Island|45.461|-73.547|69|25|CA|1500
Saemangeum Seawall|35.8202|126.4828|38|25|KR
Mount Mogan|30.633|119.833|66|25|CN
Bobovac|44.1367|18.238|15|24|BA
Oinousses|38.517|26.217|69|24|GR|3000
Old Westbury Gardens|40.7739|-73.5964|76|24|US|510
Vella Lavella|-7.733|156.633|69|24|SB|20000
Citadel Hill|44.6475|-63.5803|17|24|CA
Safari Park Dvůr Králové|50.4303|15.8014|21|24|CZ|770
Great Blasket Island|52.093|-10.543|69|24|IE|1700
Gomel Palace|52.4223|31.0166|19|24|BY
Ko Phayam|9.737|98.402|69|24|TH
Stetinden|68.165|16.593|66|24|NO
Great Basilica, Plovdiv|42.1441|24.7527|8|24|BG
Valdres|60.917|9.167|97|24|NO|59000
Matobo National Park|-20.55|28.508|65|24|ZW|6000
Ghazanchetsots Cathedral|39.7589|46.7474|1|24|AZ
Farallón de Pájaros|20.538|144.898|69|24|US|1200
Loyalty Islands|-21|167|100|24|FR|36000
Kas Plateau Reserved Forest|17.72|73.823|106|24|IN
Church of Santa Prisca de Taxco|18.5563|-99.6046|8|24|MX
Mount Rishiri|45.179|141.242|51|24|JP
Himmerod Abbey|50.0279|6.7567|7|24|DE
Nuvvuagittuq Greenstone Belt|58.29|-77.73|60|24|CA|3600
Banc d'Arguin National Park|20.235|-16.109|65|24|MR|88000
Aztec Ruins National Monument|36.8368|-107.9998|88|24|US
Cemetery in Komarovo|60.2047|29.7992|45|24|RU
Baliem Valley|-4.022|138.896|97|24|ID
Bronze Head from Ife|7.4722|4.5556|89|24|NG
Willis Island|-16.288|149.964|69|24|AU|320
Raoul Island|-29.272|-177.922|69|24|NZ|4300
Adikesava Perumal Temple, Thiruvattar|8.3297|77.2658|9|24|IN
Belovezhskaya Pushcha National Park|52.44|23.82|65|24|BY|31000
Pendennis Castle|50.1467|-5.0471|18|24|GB
Tianyi Ge|29.8736|121.5358|32|24|CN
National Museum of Cambodia|11.5658|104.929|33|24|KH
Thirunavaya Navamukunda Temple|10.8639|75.9822|9|24|IN
United States Army Ordnance Training Support Facility|37.244|-77.3486|33|24|US
Helenopolis|40.72|29.5|81|24|TR
Lorentz National Park|-4.75|137.833|65|24|ID|120000
Aisha Bibi|42.8338|71.2105|13|24|KZ SU
Kennecott, Alaska|61.4861|-142.889|96|24|US
Prometheus Cave Natural Monument|42.3769|42.6005|46|24||320
Magerøya|71.038|25.595|69|24|NO|17000
Castle of Belmonte|39.5581|-2.6969|18|24|ES
Taï National Park|5.75|-7.12|65|24|CI|46000
Ostrów Lednicki|52.527|17.378|69|24|PL
Church of St. Euphemia, Rovinj|45.0832|13.6311|1|24|HR
La Constitución de 1812 Bridge|36.5242|-6.2597|37|24|ES
Arzhan culture|52.0805|93.6638|81|24|RU
University City of Caracas|10.491|-66.891|106|24|VE
Sagala|32.5053|74.5342|81|24
Mopsuestia|36.9578|35.6195|81|24|TR
United States Space Surveillance Network|20.7084|-156.2576|34|24|US
Afontova Gora|56.026|92.736|66|24|RU
Dirk Hartog Island|-25.8|113.05|69|24|AU|20000
Queen Elizabeth National Park|-0.137|30.041|65|24|UG|36000
Danjo Islands|32.024|128.376|100|24|JP
Ōeyama|35.453|135.107|66|24|JP
Corpus Christi Church, Nyasvizh|53.2206|26.6838|8|24|BY
Oneida Lake|43.2|-75.9|68|24|US|12000
Château de Chavaniac|45.1572|3.5792|20|24|FR
Baroque Churches of the Philippines|10.642|122.235|106|24|PH
Luding Bridge|29.9145|102.2302|37|24|CN
Church of the Transfiguration, Kizhi|62.0678|35.2236|8|24|RU
Denman Island|49.546|-124.792|69|24|CA|5800
Kugelbake|53.8918|8.6872|103|24|DE
83-42|83.701|-30.647|69|24|GL|320
Les Eclaireurs Lighthouse|-54.8715|-68.0833|0|24|AR|130
Guiana Amazonian Park|2.838|-53.772|65|24|FR|150000
Helfštýn Castle|49.5181|17.6286|18|24|CZ
Fort Clatsop|46.1336|-123.8803|16|24|US
Llaima|-38.697|-71.73|51|24|CL
Kunchikal Falls|13.6947|75.0181|48|24|IN|340
Monte Vulture|40.948|15.636|66|24|IT
Las Pozas|21.397|-98.997|33|24|MX
Chautauqua Lake|42.156|-79.396|68|24|US|5800
North Stradbroke Island|-27.5833|153.4667|55|24|AU|13000
Drummond Township, Michigan|46|-83.667|69|24|US|20000
Praia da Rocha|37.1167|-8.5333|55|24|PT|700
Santa Luzia Sanctuary|41.7014|-8.8347|8|24|PT
Drakolimni|39.994|20.787|68|24|GR|3200
Ōtaki Castle|35.2859|140.239|18|24|JP
Santes Creus|41.3472|1.3628|7|24|ES
Ituango Dam|7.1344|-75.6619|38|24|CO
Cape Adare|-71.283|170.233|64|24
Rihand Dam|24.2027|83.0083|38|24|IN
Swallow Reef|7.5|113.75|69|24||470
Mine Circuit|34.1431|131.1033|31|24|JP
Tum Collegiate Church|52.0558|19.2328|8|24|PL
Chinese gunboat Zhongshan|30.3483|114.1294|33|24
Nihonmatsu Castle|37.5996|140.428|18|24|JP
Château de Tonquédec|48.6767|-3.4117|18|24|FR
Sơn Mỹ Memorial|15.18|108.8864|88|24|VN
Pitt Island|-44.281|-176.216|69|24|NZ|6300
Płock Door|58.5217|31.2761|89|24|RU
Salinas Grandes|-23.633|-65.894|68|24|AR|3200
Lake Nero|57.165|39.437|68|24|RU|5900
Jhansi Fort|25.4581|78.5754|16|24|IN
Ćelije Monastery|44.2355|19.8678|7|24|RS
Broglio Space Centre|-2.9957|40.1949|79|24|KE
Chicamocha Canyon|6.816|-73.01|53|24|CO|26000
Burkhan Bakshin Altan Sume|46.3093|44.2715|7|24|RU
Central Arizona Project|34.2861|-114.1036|36|24|US
Garamba National Park|4|29.25|65|24|CD|57000
Janitzio|19.574|-101.652|69|24|MX|360
Eldey|63.741|-22.958|69|24|IS|320
Cadaver Tomb of René of Chalon|48.7681|5.1594|44|24|FR
Colossal statue of Shapur I|29.8081|51.6119|44|24|IR
Cubagua Island|10.812|-64.193|69|24|VE|3800
Cuenca Cathedral|40.0785|-2.129|1|24|ES
Lake Bacalar|18.75|-88.315|68|24|MX|3200
Kurile Lake|51.457|157.099|68|24|RU|7000
Svartisen|66.633|14|52|24|NO|3000
Toki Messe|37.9262|139.06|40|24|JP
Green Tomb|40.1814|29.0747|13|24|TR
Cayos Cochinos|15.974|-86.479|100|24|HN|1100
Poitiers Cathedral|46.5805|0.3493|1|24|FR
Takachihokyo|32.701|131.301|97|24|JP
Lake Chany|54.833|77.667|68|24|RU|36000
Barlavento Islands|16.583|-24.333|100|24|CV
Ampera Bridge|-2.9917|104.763|37|24|ID
Victoria Falls Bridge|-17.9283|25.8572|37|24|ZM ZW
Ingapirca|-2.5397|-78.875|81|24|EC
Victoria Bridge|45.4916|-73.5291|37|24|CA
Coronado Islands|32.426|-117.271|100|24|MX
Cheonmachong|35.8378|129.2125|45|24
Cerro Catedral|-41.183|-71.45|66|24|AR
Sleeping Giant|48.337|-88.904|66|24|CA
Cape Guardafui|11.817|51.283|64|24
Tollensesee|53.507|13.211|68|24|DE|3400
Sanremo Casino|43.8153|7.7717|28|24|IT
Bum La Pass|27.724|91.892|67|24
Khazret Sultan|38.948|68.172|66|24|TJ UZ
Neamț Monastery|47.2696|26.2014|7|24|RO
Tula Kremlin|54.1954|37.6201|15|24|RU
Mount Popa|20.92|95.254|66|24|MM
Sangiran|-7.45|110.85|81|24|ID
Geschriebenstein|47.353|16.434|66|24|AT HU
Memphis Suspension Railway|35.1503|-90.0559|37|24|US
The Minute Man|42.4689|-71.3513|89|24|US
Podrinje|44.267|19.333|97|24|BA RS
Mount Jefferson|44.674|-121.8|66|24|US
Ferhat Pasha Mosque|44.7674|17.1873|2|24|BA
Grabarka Holy Mount|52.4169|23.0067|7|24|PL
Storsjön|63.217|14.317|68|24|SE|17000
Gammelstad Church Town|65.646|22.029|106|24|SE
Zamora Cathedral|41.4989|-5.7544|1|24|ES
Hohenbaden Castle|48.7767|8.2444|18|24|DE
Barguzinsky Nature Reserve|54.2|109.45|98|24|RU|48000
Museo Nazionale della Magna Grecia|38.1147|15.6511|33|24|IT
Kussara|39.385|37.502|81|24|TR
Fort Astoria|46.1882|-123.827|73|24|US
Anastasian Wall|41.2|28.3333|81|24|TR
Astrakhan Kremlin|46.3495|48.0309|15|24|RU
Caves in the Maros-Pangkep karst|-4.9126|119.7458|81|24|ID
Viraat Ramayan Mandir|26.365|84.873|9|24|IN
Geneva Lake|42.565|-88.504|68|24|US|3700
Phoenix Street Circuit|33.4479|-112.075|31|24|US
Lower Germanic Limes|51.6622|6.4539|81|24|DE
Valley of Death|53.156|18.135|97|24|PL
Etowah Indian Mounds|34.128|-84.8071|81|24|US
Mount Iide|37.855|139.707|66|24|JP
Lincoln Home National Historic Site|39.7972|-89.645|33|24|US
Mount Tyree|-78.412|-85.862|66|24
Friedrichstein Palace|54.645|20.7326|19|24|RU
Cerro de Punta|18.172|-66.592|66|24|US
Wulong Karst|29.3|108|104|24|CN
Lost Tree|20.645|11.249|59|24|NE
Tanjung Piai|1.266|103.511|64|24|MY
Lagoa do Fogo|37.763|-25.471|68|24|PT|930
Zafar, Yemen|14.2139|44.4029|81|24|YE
Busan–Geoje Bridge|35.0142|128.7539|37|24|KR
Mount Graham|32.702|-109.871|66|24|US
Ko Lanta Yai|7.583|99.05|69|24|TH|7200
Bogdanka Coal Mine|51.3289|23.0047|96|24|PL
Williams Cone|57.78|-130.599|66|24|CA
Fort Fisher|33.9717|-77.9194|16|24|US
Luoyang Bridge|24.9532|118.6752|37|24|CN
Dhauli|20.1833|85.8333|81|24|IN
Cape Clear Island|51.433|-9.5|69|24|IE|1900
Grand Mesa|39.133|-107.933|66|24|US
Nelson's Dockyard|17.0083|-61.7644|33|24|AG
Briare aqueduct|47.6319|2.7369|36|24|FR
Rudston Monolith|54.0939|-0.3226|60|24|GB
Benten-jima|45.526|141.919|69|24|JP|320
Ingá Stone|-7.3251|-35.5852|81|24|BR
Iceland|65.029|-18.237|69|24|IS|260000
Aso Rock|9.083|7.536|66|24|NG
Palasip Qaqqaa|66.965|-53.722|66|24|GL
Reed Flute Cave|25.3044|110.2756|46|24|CN|320
Norfolk Scope|36.8533|-76.2867|29|24|US
Legoland Shanghai|30.8869|121.0942|22|24|CN|450
Düne|54.185|7.912|69|24|DE|670
Autódromo de Sitges-Terramar|41.2383|1.7806|31|24|ES
Salme ships|58.1675|22.2506|81|24|EE
Gothenburg archipelago|57.617|11.783|100|24|SE
Little Andaman|10.75|92.5|69|24|IN|21000
Hao|-18.137|-140.964|69|24|FR|21000
Mata no Madh|23.5423|68.9498|96|24|IN
Plum Island|42.813|-70.813|69|24|US
Bluefish Caves|64.1353|-140.5186|81|24|CA
Turaida Castle|57.1822|24.8503|18|24|LV
Lake Bangweulu|-11.083|29.75|68|24|ZM|79000
Great American Desert|30|-107|70|24|MX|40000
El Mechouar Palace|34.8809|-1.3086|19|24|DZ
Ticketlink Live Arena|37.5173|127.1263|29|24|KR
Lake Voulismeni|35.191|25.717|68|24|GR|3200
Corning Museum of Glass|42.1498|-77.0543|33|24|US
Lake Nipissing|46.283|-80|68|24|CA|24000
Kheer Bhawani Temple|34.2208|74.7303|9|24
Boll Weevil Monument|31.3144|-85.854|88|24|US
Texada Island|49.653|-124.391|69|24|CA
Rurikō-ji|34.1898|131.4718|9|24|JP
Das Island|25.15|52.867|69|24|AE|1400
Lake Yojoa|14.877|-87.981|66|24|HN
Lake Cheko|60.964|101.86|68|24|RU|400
Bomarsund|60.2122|20.2383|15|24|FI
Tiger Temple|14.1158|99.2314|9|24|TH
Eta Funayama Kofun|32.9713|130.6|45|24|JP
Pender Island|48.78|-123.283|69|24|CA|4700
Izmail Fortress|45.34|28.8102|15|24|UA
Faror Island|26.288|54.516|69|24|IR|4300
Kroměříž Castle|49.3003|17.3931|18|24|CZ
Legislative Palace of Uruguay|-34.8911|-56.1873|19|24|UY
Putorana Nature Reserve|68.876|94.81|98|24|RU|110000
Hocking Hills State Park|39.4306|-82.5389|77|24|US
Transfiguration Cathedral, Chernihiv|51.489|31.3078|1|24|UA
Temple of Olympian Zeus, Agrigento|37.2908|13.5844|9|24|IT
Obi Castle|31.6291|131.35|18|24|JP
Playa de la Barrosa|36.3686|-6.1819|55|24|ES|700
Süderoog|54.463|8.553|69|23|DE|630
Basilica of the Sacred Heart|41.7023|-86.2397|8|23|US
Strombolicchio|38.817|15.252|69|23|IT|320
Tishrin Dam|36.3814|38.1833|38|23|SY
Sierra Nevada del Cocuy|6.494|-72.298|52|23|CO|3000
Shasta Lake|40.76|-122.372|68|23|US|3200
Großer Inselsberg|50.851|10.466|66|23|DE
Little San Salvador Island|24.574|-75.952|69|23|BS
Centurion|-43.0773|146.769|59|23|AU
Tlacotalpan|18.613|-95.656|106|23|MX
Palace of Ardashir|28.8981|52.5392|19|23|IR
Etosha Pan|-18.785|16.264|68|23|NA|62000
Automotodrom Grobnik|45.3826|14.5087|31|23|HR
Allahabad Fort|25.43|81.8767|16|23|IN
Khosrov Forest State Reserve|39.817|44.833|98|23|AM|12000
Mount Taibai|33.9567|107.765|104|23|CN
Mashuk|44.05|43.088|66|23|RU
Langjökull|64.692|-20.197|52|23|IS|3000
Reindeer Lake|57.25|-102.25|68|23|CA|64000
National Museum of Afghanistan|34.4675|69.12|33|23|AF
Almendra Dam|41.2715|-6.3202|38|23|ES
Lagoa das Sete Cidades|37.855|-25.786|68|23|PT|1700
Thác Bà Reservoir|21.728|105.021|68|23|VN|3200
Guoqing Temple|29.1734|121.043|9|23|CN
Tel Be'er Sheva|31.245|34.84|65|23|IL|830
Somosierra|41.13|-3.584|67|23|ES
Bois Blanc Island|45.775|-84.479|69|23|US|7600
Lake Lemuria|46.241|33.736|68|23||3200
Pharaoh's Island|29.4628|34.8601|17|23|EG
Santa Cristina nuragic site|40.0611|8.731|81|23|IT
Oscar Niemeyer International Cultural Centre|43.5574|-5.9177|33|23|ES
Nightingale Islands|-37.421|-12.481|100|23|GB
Gosforth Cross|54.4193|-3.4316|88|23|GB
Madeline Island|46.816|-90.689|69|23|US
Monastery of Saint Macarius the Great|30.2914|30.4761|7|23|EG
Kachanivka|50.8367|32.6556|20|23|UA
Lake Izvorul Muntelui|47.02|26.054|68|23|RO|3200
Biskupia Kopa|50.257|17.429|66|23|CZ PL
Pessinus|39.3317|31.5809|81|23|TR
Kinzua Dam|41.8378|-79.003|38|23|US
Rocky Mountain Trench|54.5|-122.5|97|23|CA US
Shri Naimishnath Vishnu Temple|27.4333|80.5833|9|23|IN
Camí de Cavalls|39.8975|4.2575|88|23|ES
Olsztyn Castle|50.7497|19.2741|18|23|PL
Baiturrahman Grand Mosque|5.5536|95.3172|2|23|ID
Elgin Cathedral|57.6506|-3.3056|1|23|GB
Yagishiri Island|44.433|141.4|69|23|JP|1800
Kodandarama Temple, Vontimitta|14.3937|79.0271|9|23|IN
Kasi Viswanathar Temple, Tenkasi|8.9567|77.3075|9|23|IN
Little Belt Bridge|55.5177|9.7097|37|23|DK
Wright Brothers National Memorial|36.0143|-75.6679|88|23|US
Prasonisi|35.883|27.761|69|23|GR
Serengeti Park|52.7456|9.6167|21|23|DE
Cape Spear|47.524|-52.619|64|23|CA
Russia–Georgia Friendship Monument|42.4923|44.4529|88|23
Pundarikakshan Perumal Temple|10.49|78.41|9|23|IN
Coyote Buttes|36.968|-112.011|66|23|US
Wooden Tserkvas of the Carpathian Region in Poland and Ukraine|49.534|21.032|106|23|PL UA
Tsūjun Bridge|32.6817|130.9936|37|23|JP
Myōjin-shō|31.883|139.917|51|23|JP
Fernandina Island|-0.37|-91.55|69|23|EC|20000
Turpan water system|42.873|89.398|98|23|CN
Agatti Island|10.867|72.197|69|23|IN|1400
Khustup|39.136|46.331|66|23|AM
Ganj Dareh|34.2721|47.4758|81|23|IR
Big Merino|-34.7726|149.691|89|23|AU
Raseborg Castle|59.9917|23.6511|18|23|FI
Umm ar-Rasas|31.4997|35.9197|81|23
Buddha of Ibiraçu|-19.8904|-40.3778|44|23|BR
Uxellodunum|44.95|1.6972|81|23|FR
Giraffe Manor|-1.3756|36.7447|92|23|KE
Miller House|39.2272|-85.9231|33|23|US
Jōmon Prehistoric Sites in Northern Japan|41.066|140.552|106|23|JP
Gili Air|-8.357|116.081|69|23|ID|1100
Indirasagar Dam|22.2839|76.4714|38|23|IN
Nokalakevi|42.3572|42.1939|81|23
Kärnan|56.0483|12.6975|33|23|SE
Lake Ikeda|31.233|130.567|68|23|JP|2700
Dombarovsky|50.8|59.5167|79|23|RU
Chitradurga Fort|14.2152|76.3953|16|23|IN
Hwange National Park|-18.735|26.955|65|23|ZW|97000
Biligiriranga Hills|11.994|77.141|98|23|IN
Southern Branch of the National Palace Museum|23.4728|120.2928|33|23|TW
John Horgan Dam|56.195|-120.914|38|23|CA
Scarborough Bluffs|43.702|-79.242|63|23|CA
Jack London Lake|62.08|149.529|68|23|RU|3200
Tismana Monastery|45.0806|22.927|7|23|RO
Ranu Kumbolo|-8.05|112.917|68|23|ID|3200
Khudafarin Bridges|39.1506|46.9401|37|23|AZ IR
Tanami Desert|-20|129.995|70|23|AU|340000
Forever Marilyn|33.8233|-116.547|89|23|US
Paravani Lake|41.444|43.812|68|23|GE|4900
Legoland New York|41.3781|-74.3133|22|23|US|1200
Heart Mountain|44.666|-109.119|66|23|US
Mount Katmai|58.279|-154.953|51|23|US
Walker Lake|38.7|-118.717|68|23|US|13000
Koror–Babeldaob Bridge|7.362|134.5042|37|23|PW
Lop Desert|40.167|90.583|70|23|CN|40000
Third Mainland Bridge|6.5|3.4014|37|23|NG
Nordhordland Bridge|60.5244|5.2639|37|23|NO
Pavuvu|-9.067|159.1|69|23|SB|8800
Temple of Ellesyia|22.6226|31.9627|9|23|EG
Near Islands|52.801|173.132|100|23|US|27000
Chhinnamasta Temple, Rajrappa|23.6322|85.7106|9|23|IN
Sanctuary of Torreciudad|42.1701|0.2348|8|23|ES
Algodones Dunes|32.958|-115.084|70|23|US|40000
Ahe|-14.483|-146.317|69|23|FR|9800
Nanchan Temple|38.7013|113.1138|9|23|CN
Maya Devi Temple, Lumbini|27.4696|83.2758|9|23|NP
Puente Romano, Mérida|38.9131|-6.3508|37|23|ES
Prashar Lake|31.754|77.101|68|23|IN|3200
Bolaven Plateau|15.11|106.44|66|23|LA
Ustica Island|38.705|13.175|69|23|IT
Gniew Castle|53.8343|18.828|18|23|PL
Kent Island|38.949|-76.315|69|23|US
Krasiczyn Castle|49.7764|22.6494|18|23|PL
Lopez Island|48.479|-122.893|69|23|US|7000
Samʾal|37.1036|36.6786|81|23|TR
Mespelbrunn Castle|49.9054|9.3074|18|23|DE
Hallingdal|60.633|9.05|97|23|NO|61000
Kazungula Bridge|-17.7911|25.2625|37|23|BW ZM
Fur|56.832|9.024|69|23|DK|3700
Großer Beerberg|50.659|10.746|66|23|DE
Old Katholikon of the Trinity Lavra|56.3097|38.1294|1|23|RU
Mangaladevi Temple|12.8491|74.8432|9|23|IN
Kerkouane|36.9464|11.0992|81|23|TN
Carlton Centre|-26.2056|28.0467|40|23|ZA|290
Sparrenberg Castle|52.0149|8.5268|18|23|DE
Abuja National Mosque|9.0608|7.4925|2|23|NG
Château de la Rochepot|46.9592|4.6811|18|23|FR
Mount Marapi|-0.381|100.473|51|23|ID
Tihany Abbey|46.9139|17.8894|7|23|HU
St. Canute's Cathedral|55.3954|10.389|1|23|DK
Mayaguana|22.376|-72.908|69|23|BS|13000
Basilica of the Nativity of the Virgin Mary in Gietrzwałd|53.7481|20.2358|8|23|PL
Conguillío National Park|-38.667|-71.65|65|23|CL|20000
Parola Tank Museum|61.0419|24.3442|33|23|FI
Valli di Comacchio|44.615|12.167|68|23|IT|9100
Palace of the Kings of Majorca|42.6939|2.8956|19|23|FR
Mas d'Azil Cave|43.0694|1.3547|46|23|FR|320
Mizen Head|51.45|-9.819|64|23|IE
Barbeau Peak|81.915|-75.009|66|23|CA
Lake Saiful Muluk|34.877|73.694|68|23||1300
Kinkasan|38.285|141.575|66|23|JP
Buhen|21.9167|31.2833|15|23|SD
Olympic Green|40.003|116.3867|76|23|CN|2700
Lake Argyle|-16.335|128.744|68|23|AU|21000
Calf of Man|54.053|-4.82|69|23|IM|1300
Studley Royal Park|54.1161|-1.5731|76|23|GB|1400
Jaluit Atoll|6|169.567|69|23|MH|2700
Monastery of Santa Catalina de Siena, Arequipa|-16.395|-71.5367|7|23|PE
Foresthill Bridge|38.9225|-121.0389|37|23|US
Černé jezero|49.179|13.182|68|23|CZ|350
Evoluon|51.4436|5.4469|33|23
Malyovitsa|42.174|23.363|66|23|BG
Roztocze National Park|50.617|22.967|65|23|PL|74000
Lom Stave Church|61.8398|8.5661|8|23|NO
Waipiʻo Valley|20.12|-155.593|97|23|US
Harburg Castle|48.785|10.687|18|23|DE
Carcross Desert|60.187|-134.695|70|23|CA|1300
Admiralty Island|57.667|-134.333|69|23|US|53000
Castle of La Roche-Guyon|49.0811|1.6281|18|23|FR
Sanmenxia Dam|34.8294|111.3447|38|23|CN
Soissons Cathedral|49.3808|3.3252|1|23|FR
Boltysh crater|48.75|32.1667|58|23|UA
Kremasta|38.94|21.5|68|23|GR|7200
Lesser Tunb|26.24|55.15|69|23|IR|930
Qilakitsoq|70.6086|-52.1819|81|23|GL
Boundary Peak|37.846|-118.351|66|23|US
Lago di Varano|41.879|15.746|68|23|IT|6400
Wet Tropics of Queensland|-17.2|145.8|106|23|AU
South Putuo Temple|24.4431|118.0916|9|23|CN
Cathedral of Maringá|-23.4263|-51.9382|1|23|BR
Ebeye Island|8.78|167.737|69|23|MH|480
Cathedral of the Resurrection of Christ, Podgorica|42.4457|19.2482|1|23|ME
Mausoleum of Poets|38.0837|46.3035|13|23|IR
Beckov Castle|48.7908|17.8981|18|23|SK
Miharu Takizakura|37.4078|140.5003|59|23|JP
Ivankovo Reservoir|56.798|36.896|68|23|RU|14000
Prokoško Lake|43.957|17.755|68|23|BA|3200
Château Montebello|45.645|-74.95|92|23|CA
Mansa Devi Temple, Haridwar|29.9581|78.1647|9|23|IN
Cahuachi|-14.8186|-75.1167|81|23|PE
Lac de Saint-Cassien|43.583|6.8|68|23|FR|1500
Asirgarh Fort|21.4711|76.2938|16|23|IN
Wigry Lake|54.037|23.098|68|23|PL|3700
Quadra Island|50.181|-125.253|69|23|CA|14000
Rinca|-8.697|119.692|69|23|ID|11000
Monterozzi necropolis|42.2501|11.7679|33|23|IT
Sankissa|27.3339|79.2711|81|23|IN
Penguin Islands|-26.617|15.321|100|23|NA
Galaxyland|53.5236|-113.621|23|23|CA|260
Mount Vottovaara|63.072|32.62|66|23|RU
Keibul Lamjao National Park|24.486|93.84|65|23|IN|5100
Shahi Island|37.85|45.5|69|23|IR|12000
Sebesi|-5.947|105.488|69|23|ID|3900
Capital Cities and Tombs of the Ancient Koguryo Kingdom|41.1569|126.1872|81|23|CN
Jakhu Temple|31.1012|77.1818|9|23|IN
Gate of Trajan|42.356|23.918|67|23|BG
Guru Shikhar|24.665|72.782|66|23|IN
Yuriev Monastery|58.4864|31.2847|7|23|RU
Le Barroux Abbey|44.1518|5.0985|7|23|FR
Uaxactun|17.3936|-89.6345|81|23|GT
Premier Mine|-25.6753|28.5139|96|23|ZA
Wanshan Archipelago|21.995|113.765|100|22|CN|7400
Donuzlav|45.34|33.01|68|22||5600
Al-Qarawiyyin Mosque|34.065|-4.9736|2|22|MA
Seven Brothers Islands|12.464|43.411|100|22|DJ
Shimoji-shima|24.816|125.157|69|22|JP|2500
Hadar, Ethiopia|11.1932|40.5999|81|22|ET
Koster Islands|58.9|11.033|100|22|SE
Arch of the Sergii|44.8683|13.8469|11|22|HR
Batumi Botanical Garden|41.6927|41.7198|24|22|GE|830
Kalam Valley|35.48|72.587|97|22
Dinara|44.062|16.383|66|22|HR
Semisopochnoi Island|51.93|179.674|69|22|US|12000
Maha Mrityunjay Temple|26.3431|92.7761|9|22|IN
San Pedro de la Nave|41.5832|-5.9641|8|22|ES
Lake Koman|42.219|19.899|68|22|AL|2100
Berel kurgan|49.34|86.3747|81|22|KZ
Manimahesh Kailash Peak|32.402|76.669|66|22
Pilot Mountain|36.34|-80.474|66|22|US
Whistler Mountain|50.059|-122.957|66|22|CA
Awa Shrine|34.9222|139.8366|6|22|JP
Berneray, North Uist|57.719|-7.186|69|22|GB|2500
Kislovodsk National Park|43.895|42.726|65|22|RU|2500
Lal Masjid, Islamabad|33.7129|73.087|2|22
Dầu Tiếng Reservoir|11.384|106.364|68|22|VN|13000
Cayo Largo del Sur|21.606|-81.517|69|22|CU|4900
McWay Falls|36.1586|-121.6717|48|22|US|340
Nagarjunakonda|16.5203|79.2393|81|22|IN
Tomb of Amyntas|36.6183|29.1178|81|22|TR
Cape Greco|35|34.017|64|22||16000
Mount Bachelor|43.979|-121.688|51|22|US
Mili Atoll|6.126|171.98|69|22|MH|3100
Brig o' Doon|55.426|-4.6367|37|22|GB
Carhenge|42.1422|-102.858|89|22|US
Abel Tasman National Park|-40.9|172.971|65|22|NZ|12000
Beng Mealea|13.4764|104.2383|81|22|KH
Kanishka Stupa|33.9992|71.5919|5|22|PK
Herat Citadel|34.3458|62.1886|17|22|AF
Võrtsjärv|58.267|26.033|68|22|EE|13000
High Point|41.321|-74.662|66|22|US
Cape Inubō|35.708|140.87|64|22|JP
Al-Ukhaidir Fortress|32.4406|43.6022|15|22|IQ
Mount Vinson|-78.525|-85.617|66|22
Abbey of Sant'Antimo|42.9996|11.5156|7|22|IT
Udo|33.505|126.955|69|22|KR|2000
Areni-1 winery|39.7313|45.2036|81|22|AM
Khvostof Island|51.981|178.277|69|22|US
Trinity Church|-62.1964|-58.9598|8|22
Phong Nha Cave|17.5824|106.2824|46|22|VN|320
Yijiangshan Islands|28.61|121.82|100|22|CN
Vercingetorix Monument|47.5386|4.4906|88|22|FR
Church of the Assumption of Our Lady and Saint John the Baptist|49.9598|15.2899|8|22|CZ
Berca Mud Volcanoes|45.359|26.712|98|22|RO|320
Jodensavanne|5.431|-54.982|106|22|SR
Farewell Spit|-40.517|172.867|98|22|NZ
Pakleni Islands|43.158|16.411|100|22|HR|2100
Kaghan Valley|34.833|73.517|97|22
Jugurtha Tableland|35.744|8.379|66|22|TN
Koporin|44.3156|21.0009|7|22|RS
Kahuzi-Biéga National Park|-2.315|28.759|65|22|CD|62000
Phou Bia|18.983|103.133|66|22|LA
Blue Grotto|42.9804|16.0215|46|22|HR|320
Jebel ech Chambi|35.207|8.683|66|22|TN
Waterton-Glacier International Peace Park|48.9961|-113.9042|77|22|CA US|54000
Villa Majorelle|48.6855|6.1639|91|22|FR
Sarcophagi of Carajía|-6.1619|-78.0214|81|22|PE
Surin Islands|9.4167|97.8667|77|22|TH|9300
Al-Qadisiyyah|31.583|44.433|81|22|IQ
Avdat|30.795|34.775|81|22|IL
Phra Prang Sam Yot|14.8028|100.6139|41|22|TH
Long Sơn Temple|12.2516|109.1808|9|22|VN
Hot Water Beach|-36.8798|175.8189|50|22|NZ|320
Beglik Tash|42.3117|27.7669|81|22|BG
Stawamus Chief|49.687|-123.135|66|22|CA
Abraham Lincoln Presidential Library and Museum|39.8032|-89.6473|33|22|US
Schneeberg|50.052|11.853|66|22|DE
Kronotsky|54.75|160.517|51|22|RU
Maafushi|1.792|73.334|69|22|MV
Hell's Gate National Park|-0.875|36.319|65|22|KE|6000
Union Island|12.6|-61.433|69|22|VC|2300
Echinades|38.304|21.111|100|22|GR
Tule Lake|41.909|-121.533|68|22|US|1800
Byurakan Observatory|40.3303|44.2733|34|22|AM
Bunaken National Park|1.667|124.65|65|22|ID|22000
Yser Towers|51.0316|2.8521|33|22|BE
Arch of Cabo San Lucas|22.876|-109.8945|60|22|MX
Kaaterskill Falls|42.1932|-74.063|48|22|US|340
Badlands Guardian|50.011|-110.113|97|22|CA
Pacific Spaceport Complex – Alaska|57.4353|-152.34|79|22|US
Kʼicheʼ kingdom of Qʼumarkaj|15.0233|-91.1719|81|22|GT
Dolmen of Guadalperal|39.8357|-5.4045|81|22|ES
Yumthang Valley of Flowers|27.827|88.696|97|22|IN
Chumbi Valley|27.489|88.905|97|22|CN
Martinitoren|53.2192|6.5681|41|22||130
Nicopolis ad Istrum|43.2172|25.6111|81|22|BG
St Canice's Cathedral|52.6568|-7.2571|1|22|IE
Nizwa Fort|22.9333|57.5303|16|22|OM
Darwin's Arch|1.672|-91.9907|57|22|EC
Poon Hill|28.4|83.69|66|22|NP
Mellum|53.721|8.149|69|22|DE|1400
Castro of Santa Trega|41.8927|-8.8698|81|22|ES
Togian Islands|-0.333|122|100|22|ID
Kaieteur National Park|5.217|-59.417|65|22|GY|20000
Mound of Glory|54.0186|27.8983|81|22|BY
Bab Mansur al-'Alj|33.8926|-5.5646|42|22|MA
Monte Cassino Polish war cemetery|41.4938|13.8059|45|22|IT
Ganesha Temple, Morgaon|18.2761|74.3214|9|22|IN
Ua Pou|-9.4|-140.067|69|22|FR|8200
Calar Alto Observatory|37.2236|-2.5461|34|22|ES
Zamami Island|26.234|127.308|69|22|JP|2100
Circuit Paul Armagnac|43.7703|-0.0397|31|22|FR
Kapıdağ Peninsula|40.459|27.852|69|22|TR
Mount Sindoro|-7.301|109.997|51|22|ID
Cerro Sarisariñama|4.55|-64.233|66|22|VE
Falasarna|35.5114|23.5698|81|22|GR
Sanafir Island|27.93|34.71|69|22|SA|4600
Leaning Tower of Teluk Intan|4.0252|101.0193|41|22|MY|130
Mount Sneffels|38.004|-107.792|66|22|US
Kerr Lake|36.571|-78.326|68|22|US|11000
Otsego Lake|42.756|-74.896|68|22|US|2300
Laxey Wheel|54.2385|-4.4074|33|22|GB
Zuidwal volcano|53.213|5.178|51|22
Sinuessa|41.1539|13.8476|81|22|IT
Tejon Pass|34.803|-118.877|67|22|US
Trausnitz Castle|48.5317|12.1521|18|22|DE
Mini Hollywood|37.0204|-2.4322|22|22|ES
Kapchagay Reservoir|43.817|77.483|68|22|KZ|3200
Puka-Puka|-14.82|-138.82|69|22|FR|1100
Thousand Islands Bridge|44.3474|-75.9835|37|22|CA US
Caves and Ice Age Art in the Swabian Jura|48.388|9.766|106|22|DE
Yesa Reservoir|42.615|-1.171|68|22|ES|3700
Osamu Dazai Memorial Museum|40.9027|140.4555|33|22|JP
Potosi Mountain|35.966|-115.502|66|22|US
Akimiski Island|53.008|-81.275|69|22|CA|44000
Urho Kekkonen National Park|68.339|28.345|65|22|FI|40000
Ptolemais, Cyrenaica|32.7069|20.9529|81|22|LY
Somerset Island|73.25|-93.5|69|22|CA|130000
Matua|48.09|153.2|69|22|RU|5800
Orange Isle|28.179|112.956|69|22|CN
Gabriola Island|49.16|-123.789|69|22|CA|6100
Jameh Mosque of Yazd|31.9014|54.3686|2|22|IR
Castle Fraser|57.203|-2.4606|18|22|GB
Hemis National Park|33.983|77.433|65|22||51000
Angoulême Cathedral|45.6489|0.1517|1|22|FR
Mahamuni Buddha Temple|21.9519|96.0786|9|22|MM
Cremona Circuit|45.0854|10.312|31|22|IT
Wadi Hammamat|25.982|33.5644|81|22|EG
Sanfang Qixiang|26.0857|119.292|104|22|CN
Chasseral|47.133|7.059|66|22|CH
Dinosaur Valley State Park|32.2533|-97.8186|77|22|US|2000
Chandraketugarh|22.6812|88.6899|81|22|IN
Berry Islands|25.567|-77.75|100|22|BS|4500
Zapata Swamp|22.333|-81.617|98|22|CU|52000
Maa Tarini Temple, Ghatgaon|21.3833|85.8833|9|22|IN
Haʻapai|-19.783|-174.45|100|22|TO|8400
Fort de Mutzig|48.5587|7.4572|16|22|FR
Lac des Brenets|47.069|6.698|68|22|CH FR|720
Bilär|54.972|50.4035|81|22|RU
Cape Breton Highlands National Park|46.717|-60.66|65|22|CA|25000
Okapi Wildlife Reserve|2|28.5|106|22|CD
Litomyšl Castle|49.8734|16.3126|18|22|CZ
Autodromo di Pergusa|37.5144|14.3064|31|22|IT
Silhouette Island|-4.487|55.23|69|22|SC|3600
Mount Karthala|-11.76|43.353|51|22|KM
Weh Island|5.835|95.313|69|22|ID|10000
Smith Island|31.437|140.047|69|22|JP|320
Tikehau|-14.983|-148.15|69|22|FR|17000
Volkhov Hydroelectric Station|59.9129|32.3402|38|22|RU
Maui Nui|21.137|-157.214|69|22|US
Ambrym|-16.25|168.117|66|22|VU
Bayonet Trench|49.2139|5.4253|88|22|FR
Svartifoss|64.0277|-16.9752|48|22|IS|340
Sâmbăta de Sus Monastery|45.6901|24.7947|7|22|RO
Ponta do Seixas|-7.155|-34.793|64|22|BR
Münsterschwarzach Abbey|49.8053|10.2317|7|22|DE
Folgefonna|60|6.333|52|22|NO|3000
Mýrdalsjökull|63.666|-19.129|52|22|IS|3000
Satsunan Islands|29|130|100|22|JP
Alexander-Svirsky Monastery|60.7796|33.3141|7|22|RU
Snaefell|54.263|-4.462|66|22|IM
Ying|30.4228|112.1733|81|22|CN
Meymand, Kerman|30.168|55.376|106|22|IR
Yerupajá|-10.269|-76.905|66|22|PE
Tasman Glacier|-43.617|170.2|52|22|NZ|3000
Muckle Flugga|60.855|-0.885|69|22|GB|320
Grande-Terre|-49.3|69.133|69|22|FR|65000
Toledo Bend Reservoir|31.197|-93.572|68|22|US|3200
Hjälmaren|59.25|15.75|68|22|SE|18000
Gabal El Uweinat|21.919|24.922|66|22|EG LY SD
Momine Khatun Mausoleum|39.205|45.4062|13|22|AZ
Ras Hafun|10.419|51.275|64|22|SO
Campbell Islands|-52.549|169.15|100|22|NZ|8500
Hotel Neptun|54.179|12.0776|92|22|DE
Mount Massive|39.188|-106.476|66|22|US
McDonald Observatory|30.6714|-104.022|34|22|US
Weizhou Island|21.05|109.117|69|22|CN|4000
Bohol Island|9.833|124.167|69|22|PH|49000
Nativity Cathedral, Chișinău|47.0261|28.8345|1|22|MD
Kolsay Lakes National Park|42.964|77.582|65|22|KZ|32000
Örebro Castle|59.2739|15.2153|18|22|SE
León Cathedral, Nicaragua|12.435|-86.8781|1|22|NI
Gremi|42.0136|45.6703|17|22|GE
Wilsons Promontory|-39.099|146.387|64|22|AU
Panna National Park|24.73|80.01|65|22|IN|6000
Mount Hachimantai|39.958|140.854|51|22|JP
Grand Canyon of the Yellowstone|44.717|-110.497|53|22|US|3000
Mystery Castle|33.3566|-112.062|18|22|US
Diocesan Sanctuary of Our Lady of Guadalupe|19.9836|-102.2808|1|22|MX
Whitehall|26.7142|-80.0417|33|22|US
Dajti|41.366|19.926|66|22|AL
Queen Louise Bridge|55.0836|21.9056|37|22|LT RU
Ponferrada Castle|42.5442|-6.5936|18|22|ES
Panorama Point|41.011|-104.03|66|22|US
Hubei Provincial Museum|30.5639|114.3589|33|22|CN
Agios Achillios|40.783|21.084|69|22|GR|720
Downtown Candlemas Church of the Blessed Virgin Mary|46.0769|18.2281|2|22|HU
Râșnov Fortress|45.5906|25.4689|15|22|RO
El Fuerte de Samaipata|-18.1784|-63.819|81|22|BO
Karaca Dağ|37.711|39.829|51|22|TR
Distaghil Sar|36.326|75.188|66|22
Sơn Trà Mountain|16.124|108.279|66|22|VN
Zhoushan Island|30.058|122.138|69|22|CN|18000
Bent's Old Fort National Historic Site|38.0428|-103.4292|16|22|US
Samosata|37.5645|38.4713|81|22|TR
Łebsko Lake|54.714|17.409|68|22|PL|6900
Palencia Cathedral|42.0111|-4.5369|1|22|ES
Mã Pí Lèng Pass|23.24|105.4|67|22|VN
Slovak Paradise National Park|48.908|20.4|65|22|SK|11000
Trei Ierarhi Monastery|47.1597|27.5847|7|22|RO
Monasteries of San Millán de la Cogolla|42.3258|-2.8651|7|22|ES
Playa Girón|22.0667|-81.0333|55|22|CU|700
Jamno|54.273|16.151|68|22|PL|3800
Kolkheti National Park|42.111|41.696|65|22|GE|14000
Meizhou Island|25.076|119.122|69|22|CN|3200
Almus Dam|40.408|36.9035|38|22|TR
Hirado Island|33.368|129.554|69|22|JP|10000
Cathedral Rock|34.82|-111.793|66|22|US
Jaldapara National Park|26.629|89.377|65|22|IN|6000
Dancing Satyr of Mazara del Vallo|37.6519|12.5883|44|22
Leh Palace|34.1663|77.5864|19|22
Yucca Mountain|36.94|-116.485|66|22|US
Wheeler Peak|38.986|-114.313|66|22|US
Cape Caphereus|38.159|24.587|64|22|GR
Rudnik|44.131|20.54|66|22|RS
Barkerville|53.0658|-121.5172|33|22|CA
Thikse Monastery|34.0564|77.6667|7|22
Magura National Park|49.517|21.517|65|22|PL|11000
Kruszyniany Mosque|53.1777|23.8138|2|22|PL
Müritz National Park|53.436|12.837|65|22|DE|14000
Basse-Terre Island|16.15|-61.667|69|22|FR|24000
Forest of Tronçais|46.641|2.721|98|22|FR|8200
Pielinen|63.251|29.699|68|22|FI|24000
Langfossen|59.8444|6.3389|48|22|NO|340
Smith Rock State Park|44.3693|-121.138|77|22|US
Mount Okmok|53.43|-168.13|51|22|US
Toruń Cathedral|53.0093|18.6061|1|22|PL
Isle of Aix|46.013|-1.173|69|22|FR|880
Gauja National Park|57.417|25.417|65|22|LV|24000
Gänseliesel|51.5327|9.9351|43|22|DE
Charlevoix impact structure|47.5333|-70.3|58|22|CA
Tsodilo|-18.7717|21.7542|81|22|BW
Col du Grand Colombier|45.903|5.762|67|22|FR
Turnberry Castle|55.3261|-4.8441|18|22|GB
Cosmosphere|38.0653|-97.9213|33|22|US
Garrison Dam|47.4986|-101.412|38|22|US
Ilha de Boipeba|-13.623|-38.906|69|22|BR
Thiruvallam Sree Parasurama Temple|8.4416|76.9549|9|22|IN
Zvíkov Castle|49.4389|14.1924|18|22|CZ
Sirsi Marikamba Temple|14.6123|74.8396|9|22|IN
Bin Tepe|38.5769|27.9933|45|22|TR
Isua Greenstone Belt|65.09|-50.04|60|22|GL
Uzhhorod Castle|48.6217|22.3067|18|21|UA
Rochefort-Martrou Transporter Bridge|45.9163|-0.9607|37|21|FR
Médanos de Coro National Park|11.606|-69.738|65|21|VE|76000
Malekula|-16.25|167.5|69|21|VU|36000
Blue Lagoon|36.014|14.323|68|21|MT|3200
Isle de Jean Charles, Louisiana|29.395|-90.488|69|21|US
Queen Margrethe II's Bridge|54.9741|11.8678|37|21|DK
Dorylaeum|39.7749|30.5168|81|21|TR
Colorado National Monument|39.0425|-108.686|88|21|US
Płock Cathedral|52.5411|19.6898|1|21|PL
Château de Combourg|48.4078|-1.7539|18|21|FR
Islas Marietas National Park|20.699|-105.585|65|21|MX|6000
Faras|22.2|31.46|81|21|EG SD
Aldeadávila Dam|41.2118|-6.6858|38|21|ES
Austrått Fort|63.7083|9.722|16|21|NO
Tso Moriri|32.9|78.3|68|21||9600
Gochang, Hwasun and Ganghwa Dolmen Sites|34.9667|126.9292|81|21|KR
Aeroscopia|43.6599|1.3605|33|21|FR
Fort Stanwix|43.2106|-75.4553|16|21|US
Venus figurines of Mal'ta|52.8333|103.5167|89|21|RU
Ängelholm UFO memorial|56.2319|12.8208|88|21|SE
Tanbaly|43.8033|75.535|81|21|KZ
Matthew Island and Hunter Island|-22.347|171.341|100|21|FR VU
Lakshman Jhula|30.1264|78.3299|37|21|IN
Panchachuli|30.214|80.427|66|21|IN
Wat Phra That Lampang Luang|18.2172|99.3889|7|21|TH
Þingvallavatn|64.189|-21.157|68|21|IS|7300
Šumarice Memorial Park|44.0233|20.9007|77|21|RS
Kolleru Lake|16.65|81.217|68|21|IN|3200
Barouk|33.7|35.683|66|21|LB
Balzi Rossi|43.7833|7.5356|46|21|IT|320
La Seu d'Urgell Cathedral|42.3579|1.4619|1|21|ES
Trossachs|56.231|-4.421|97|21|GB
Särkänniemi|61.5053|23.7439|23|21|FI
Raung|-8.125|114.042|51|21|ID
Playa El Tarajal|35.8718|-5.3435|55|21|ES|700
Dunn's River Falls|18.4158|-77.1381|48|21|JM|340
Elk Island National Park|53.614|-112.866|65|21|CA|11000
Gurbantünggüt Desert|45.133|87.333|70|21|CN|180000
Kigali Genocide Memorial|-1.9309|30.0607|88|21|RW
Ciudad Encantada|40.206|-2.007|98|21|ES
Songgwangsa|35.0022|127.2761|9|21|KR
Fort Rotterdam|-5.1344|119.4057|16|21|ID
Alvord Desert|42.535|-118.456|68|21|US|12000
Darwin Island|1.667|-91.999|69|21|EC|820
Al-Maashiq Palace|12.7644|45.0542|19|21|YE
Tylihul Estuary|46.856|31.099|68|21|UA|9300
Daming Lake|36.674|117.018|68|21|CN|610
Correnti|36.646|15.078|69|21|IT|320
Lake Khasan|42.451|130.607|68|21|RU|1200
Beni Haroun Dam|36.5667|6.275|38|21|DZ
Toul Cathedral|48.6753|5.8944|1|21|FR
Gurdwara Janam Asthan|31.4475|73.6972|9|21|PK
Huayan Temple|40.0914|113.2881|9|21|CN
Cempoala|19.4471|-96.4041|81|21|MX
Nyungwe Forest|-2.528|29.276|65|21|RW|25000
Balga|54.5525|19.9694|18|21|RU
Kerimäki Church|61.9126|29.2851|8|21|FI
International Swimming Hall of Fame|26.1163|-80.1076|33|21|US
Rumtek Monastery|27.2886|88.5614|7|21|IN
Devetashka Cave|43.2329|24.8869|46|21|BG|320
Ananda Temple|21.1709|94.8677|9|21|MM
Gaziantep Castle|37.0664|37.3833|18|21|TR
Xanten Cathedral|51.6623|6.4533|1|21|DE
Basilica di Saccargia|40.6713|8.6891|8|21|IT
Scheyern Abbey|48.5023|11.4531|7|21|DE
Kapingamarangi|1.067|154.761|69|21|FM|840
Wettin Castle|51.5831|11.8106|18|21|DE
Salto di Quirra|39.5272|9.6328|79|21|IT
Ben-Gurion's hut|30.8742|34.7892|33|21|IL
Volcán Wolf|0.033|-91.333|51|21|EC
Lake Mistassini|51.002|-73.617|68|21|CA|39000
Racetrack Playa|36.681|-117.563|68|21|US|3200
Bathurst Island|-11.583|130.3|69|21|AU|41000
Visby Cathedral|57.6417|18.2978|1|21|SE
Church of Saint Paul, Malacca|2.1928|102.249|8|21|MY
Glittertind|61.652|8.554|66|21|NO
Great Karimun|1.055|103.358|69|21|ID|9000
Great Wall of Qi|35.9701|120.0761|84|21|CN
Suwarrow|-13.25|-163.083|69|21|CK|9800
Saibai Island|-9.4|142.683|69|21|AU|8300
Yasawa Islands|-16.917|177.333|100|21|FJ|9300
Srebarna Nature Reserve|44.111|27.072|98|21|BG|2100
Hundred Islands National Park|16.2|120.033|65|21|PH|6000
Lake Mendota|43.107|-89.425|68|21|US|5000
Suilven|58.115|-5.137|66|21|GB
Texas World Speedway|30.5376|-96.2206|31|21|US
Ambae|-15.4|167.833|66|21|VU
Batura Sar|36.51|74.522|66|21
Saint Croix Island, Maine|45.128|-67.133|69|21|US|320
Chirkey Dam|42.9772|46.8714|38|21|RU
Mnemba Island|-5.821|39.384|69|21|TZ|320
Nuraghe Santu Antine|40.4865|8.7699|81|21|IT
Manawatāwhi / Three Kings Islands|-34.158|172.092|100|21|NZ|1800
Auxerre Cathedral|47.7979|3.5729|1|21|FR
Fort Capuzzo|31.5808|25.0522|16|21|LY
Borra Caves|18.1667|83|46|21|IN|320
Neil Island|11.823|93.058|69|21|IN|3000
Door of No Return, Ouidah|6.324|2.0894|88|21|BJ
Abdul Kalam Island|20.756|87.083|69|21|IN|1000
Zuojiang Huashan Rock Art|22.2483|107.0423|46|21|CN|8800
Olsztyn Castle|53.7777|20.4744|18|21|PL
Buffalo Bill Dam|44.5017|-109.1842|38|21|US
Mogador Island|31.496|-9.786|69|21|MA|440
Murambi Genocide Memorial Centre|-2.4544|29.5684|88|21|RW
Kangla Fort|24.808|93.94|16|21|IN
Kneiff|50.1573|6.0369|103|21|LU
Kavachi|-8.994|157.972|51|21|SB
Autódromo Termas de Río Hondo|-27.5059|-64.9145|31|21|AR
Cathedral of Our Lady of the Assumption, Port-au-Prince|18.5489|-72.3386|1|21|HT
Lake Lanao|7.88|124.252|68|21|PH|15000
Persian Gates|30.708|51.599|67|21|IR
Arkansas Post|34.0167|-91.3453|73|21|US
Madidi National Park|-14.333|-68.333|65|21|BO|110000
Happy Valley Shanghai|31.0983|121.2138|23|21|CN
Mên-an-Tol|50.1586|-5.6045|60|21|GB
White Mountain Peak|37.634|-118.256|66|21|US
Cerro Negro|12.508|-86.703|51|21|NI
Gonur Depe|38.2133|62.0375|81|21|TM
Rurutu|-22.45|-151.333|69|21|FR|4600
Gurdwara Panja Sahib|33.8194|72.6889|9|21
Tidore Island|0.686|127.411|69|21|ID|8700
Mount Saint Helena|38.669|-122.634|66|21|US
Tyatya|44.354|146.251|51|21
Aoshima, Miyazaki|31.805|131.476|69|21|JP|320
National Radio Astronomy Observatory|38.0368|-78.5181|34|21|US
Niuafoʻou|-15.604|-175.639|69|21|TO|5800
Kolbeinsey|67.1506|-18.6835|60|21|IS|320
Cathedral of Santa María de Vitoria|42.8508|-2.6725|1|21|ES
Talasari Beach|21.623|87.4059|55|21|IN|700
Viñales Valley|22.617|-83.717|97|21|CU
Ain-Diab Circuit|33.5788|-7.6877|31|21|MA
Troy Museum|39.9553|26.2492|33|21|TR
Memmert|53.638|6.884|69|21|DE|1200
Mal di Ventre|39.99|8.309|69|21|IT|720
Co-Cathedral of Logroño|42.4665|-2.4455|1|21|ES
Iron Pagoda|34.8167|114.3649|4|21|CN
Lake Arenal|10.533|-84.933|68|21|CR|7400
Port Lockroy|-64.8253|-63.4944|33|21|GB
Achilleion|39.915|26.1525|81|21|TR
Mỹ Thuận Bridge|10.2776|105.9098|37|21|VN
Lake Barrea|41.763|13.967|68|21|IT|1200
Mount Hotham|-36.983|147.133|66|21|AU
Monopoli Cathedral|40.9508|17.3036|1|21|IT
Lesnovo Monastery|42.0133|22.2283|7|21|MK
Rose Atoll|-14.547|-168.152|69|21|US|370
Gradac Monastery|43.3689|20.5478|7|21|RS
Teraina|4.683|-160.378|69|21|KI|3000
Silk Roads: Zarafshan-Karakum Corridor|39.441|69.686|106|21|TJ TM UZ
Shuswap Lake|51.001|-119.013|68|21|CA|14000
Bugøynes|69.9729|29.6423|81|21|NO
Watkins Glen State Park|42.3771|-76.8717|77|21|US|1400
Mount Bogong|-36.733|147.306|66|21|AU
New Georgia|-8.25|157.5|69|21|SB|36000
Temple of Esna|25.2934|32.5562|9|21|EG
South Luangwa National Park|-13|31.5|65|21|ZM|76000
Petäjävesi Old Church|62.2501|25.1839|8|21|FI
Grūtas Park|54.0208|24.0797|77|21|LT
Île Vierge|48.639|-4.569|69|21|FR|320
Mikumi National Park|-7.35|37.15|65|21|TZ|45000
Marion Island|-46.906|37.737|51|21|ZA
Salonga National Park|-2|21|65|21|CD|150000
Zhongsha Islands|15.743|114.523|100|21
Hoosier Hill|40|-84.851|66|21|US
Capela dos Ossos|37.0204|-7.9348|8|21|PT
Zbarazh Castle|49.6634|25.7854|18|21|UA
Varkala Beach|8.7337|76.7048|55|21|IN|700
Lichades|38.821|22.818|100|21|GR
Deo Surya Mandir|24.6588|84.437|9|21|IN
Coutances Cathedral|49.0475|-1.4442|1|21|FR
Attractiepark Slagharen|52.6244|6.5619|23|21
Sanjiangyuan|34.009|96.207|98|21|CN|400000
Kosmaj|44.466|20.566|66|21|RS
Ukerewe Island|-2.033|33.008|69|21|TZ|18000
Triumphal Arch, Chișinău|47.0247|28.8325|11|21|MD
Kyrgyz Ala-Too Range|42.917|71.499|66|21|KG KZ
Larnach Castle|-45.8617|170.6272|18|21|NZ
Christoffelberg|12.337|-69.123|66|21|CW
Blanca Peak|37.577|-105.486|66|21|US
Royal Botanic Gardens, Peradeniya|7.2711|80.5956|24|21|LK|650
Gorce National Park|49.558|20.163|65|21|PL|6700
Valley of Ten Thousand Smokes|58.394|-155.385|97|21|US
Kyffhausen Castle|51.4128|11.1083|18|21|DE
Mount Behistun|34.39|47.427|66|21|IR
Stone Flower|45.2804|16.9284|89|21|HR
Registan Desert|30.453|65.407|70|21|AF|40000
Peak Pobeda|65.177|146.009|66|21|RU
Sea Towers|54.5217|18.5489|40|21|PL
Jemdet Nasr|32.7178|44.7794|81|21|IQ
Diamer-Bhasha Dam|35.5194|73.7392|38|21
Yaxha|17.0722|-89.4|81|21|GT
Vrelo Bune|43.257|17.904|98|21|BA
Fasta Åland|60.148|19.788|69|21|FI|21000
Cathedral Basilica of the Assumption, Pelplin|53.9275|18.6943|1|21|PL
Mulanje Massif|-15.9|35.65|106|21|MW
Washington Island|45.377|-86.896|69|21|US|6200
Three Pagodas Pass|15.302|98.402|67|21|MM TH
Heraclea|40.2195|16.6704|81|21|IT
Dobšiná Ice Cave|48.8683|20.3044|46|21|SK|320
Elvis Presley Birthplace|34.26|-88.68|33|21|US
Roman Theatre at Bosra|32.5177|36.4816|28|21|SY
Fécamp Abbey|49.7553|0.3817|7|21|FR
Monastery of Leyre|42.6353|-1.1717|7|21|ES
Soli|36.7419|34.54|81|21|TR
Grand-Pré, Nova Scotia|45.109|-64.309|106|21|CA
Uros floating islands|-15.819|-69.97|69|21|PE
Cofete|28.1021|-14.3892|55|21|ES|700
Djenné-Djenno|13.89|-4.5403|81|21|ML
Church of St. Philibert, Tournus|46.5656|4.9091|8|21|FR
Qutang Gorge|31.043|109.562|53|21|CN|3000
Altun Ha|17.7646|-88.3475|81|21|BZ
Amne Machin|34.798|99.463|66|21|CN
Parvati Valley|31.992|77.482|97|21|IN
Mingan Archipelago National Park Reserve|50.2|-63.829|65|21|CA|9800
Red Desert|41.825|-108.287|70|21|US|40000
Lake Valencia|10.183|-67.733|68|21|VE|15000
Larabanga Mosque|9.2166|-1.8666|2|21|GH
Musée Toulouse-Lautrec|43.9292|2.1431|33|21|FR
Nainital Lake|29.387|79.457|68|21|IN|3200
Krzemionki|50.9728|21.4942|96|21|PL|2900
Kubuqi Desert|40.633|108.2|70|21|CN|40000
Abbey of Our Lady of Atlas|36.2956|2.7155|7|21|DZ
Aşıklı Höyük|38.349|34.23|81|21|TR
Sagar Island|21.727|88.11|69|21|IN
Lake Timsah|30.578|32.289|68|21|EG|3000
Convict Lake|37.589|-118.858|68|21|US|730
Niya ruins|37.8227|82.7719|81|21|CN
Sørøya|70.493|22.327|69|21|NO|23000
Ramsar Palace|36.9036|50.6542|19|21|IR
Lake Pepin|44.498|-92.301|68|21|US|8100
Qila Mubarak, Bathinda|30.208|74.9372|16|21|IN
Española Island|-1.367|-89.683|51|21|EC
Ďumbier|48.937|19.64|66|21|SK
Chanquillo|-9.5567|-78.2358|34|21|PE
Manti Utah Temple|39.2731|-111.6331|9|21|US
Sint-Petrus-en-Pauluskerk|51.2297|2.9217|8|21|BE
Ebenezer Place, Wick|58.4412|-3.0941|75|21|GB
The Strong National Museum of Play|43.1525|-77.6017|33|21|US
Karlu Karlu / Devils Marbles Conservation Reserve|-20.567|134.267|66|21|AU
Abbey of Kells|53.7262|-6.8791|7|21|IE
Strofades|37.255|21.009|100|21|GR|1800
Zhostovo painting|56.0069|37.6448|88|21|RU
Nanhua Temple|24.6492|113.6314|9|21|CN
Rodez Cathedral|44.3508|2.5741|1|21|FR
Strömsund Bridge|63.85|15.5472|37|21|SE
Umananda Temple|26.1966|91.7454|9|21|IN
Glimmingehus|55.5008|14.2308|18|21|SE
Kutha|32.76|44.6129|81|21|IQ
National Mint of Bolivia|-19.5886|-65.7542|33|21|BO
Grand Coulee|47.392|-119.491|97|21|US
Drawa National Park|53.1|15.933|65|21|PL|8600
Clearwater Lakes|56.112|-74.434|68|21|CA|28000
Papuk|45.533|17.65|66|21|HR
Aydingkol|42.657|89.271|68|21|CN|9900
Tasmanian Wilderness World Heritage Area|-42.596|146.173|106|21|AU
Fortress of St. Elizabeth|48.498|32.254|15|21|UA
Montseny Massif|41.793|2.403|98|21|ES|14000
St. George Utah Temple|37.1006|-113.5781|9|21|US
Jardines Del Humaya|24.7572|-107.3603|45|21|MX
Boyen Fortress|54.0333|21.7456|15|21|PL
Surajkund|28.484|77.283|68|21|IN|3200
Cerro Machín|4.483|-75.392|51|21|CO
Fort Hays|38.8617|-99.3422|16|21|US
Chuvash State Opera and Ballet Theater|56.1446|47.237|26|21|RU
Irkutsk Hydroelectric Power Station|52.2428|104.3286|38|21|RU
Canada Olympic Park|51.0797|-114.2158|77|21|CA
Lanzón|-9.5937|-77.1783|89|21|PE
Baptistère Saint-Jean|46.5794|0.3486|8|21|FR
He zun|34.363|107.238|89|20|CN
Underground Project 131|29.847|114.4762|33|20|CN
Noor Mahal|29.3794|71.6681|19|20|PK
Saratov Bridge|51.5172|46.0706|37|20|RU
Blue Mountain Peak|18.047|-76.579|66|20|JM
Monterey Canyon|36.783|-121.833|53|20|US|3000
K12|35.321|76.985|66|20
Nukunonu|-9.168|-171.81|69|20|NZ|1700
Warangal Fort|17.9572|79.6144|16|20|IN
Ik Kil|20.661|-88.5505|104|20|MX
Červený Kameň Castle|48.3917|17.3356|18|20|SK
Serra dos Órgãos National Park|-22.482|-43.057|65|20|BR|11000
Kronotsky Nature Reserve|54.58|160.72|98|20|RU|86000
Iōtorishima|27.874|128.226|69|20|JP|1300
Canasvieiras|-27.4269|-48.4555|55|20|BR|700
Monument to the Lion of Judah|9.0109|38.7531|44|20|ET
Hasselwood Rock|57.5978|-13.6875|60|20|GB|320
Malé Friday Mosque|4.1781|73.5125|2|20|MV
Po Klong Garai Temple|11.6018|108.9465|9|20|VN
Saltoro Kangri|35.4|76.848|66|20
Rondane National Park|61.833|9.833|65|20|NO|25000
Sudbury Neutrino Observatory|46.4667|-81.1728|34|20|CA
Picton, Lennox and Nueva|-55.033|-66.95|100|20|CL
Ice Age Trail|43.434|-89.722|98|20|US
Farasan Island|16.706|41.983|69|20|SA|21000
Sringeri Sharadamba Temple|13.418|75.252|9|20|IN
A Lanzada Beach|42.4494|-8.8771|55|20|ES|700
Harike Wetland|31.15|74.967|68|20|IN|5100
Annapoorneshwari Temple|13.2705|75.3414|9|20|IN
Sierra Negra|18.983|-97.317|66|20|MX
Royal Monastery of Santa María de Sigena|41.7094|-0.0194|7|20|ES
Dadan Island|24.39|118.166|69|20|TW|790
Puquios|-14.8289|-74.9436|36|20|PE
Peñafiel Castle|41.5967|-4.1143|18|20|ES
Abrolhos Archipelago|-17.971|-38.7|100|20|BR|5700
Béziers Cathedral|43.3414|3.21|1|20|FR
Atka Island|52.138|-174.445|69|20|US|26000
Krasnoyarsk Reservoir|55.883|92.25|68|20|RU|3200
Betpak-Dala|46.033|70.2|70|20|KZ|220000
Bandar Abbas Vishnu Temple|27.1809|56.279|9|20|IR
Gyali|36.662|27.115|69|20|GR|1700
Torugart Pass|40.583|75.417|67|20|CN KG
National Pantheon of the Heroes|-25.2822|-57.6352|8|20|PY
St Patrick's Cathedral, Armagh|54.3479|-6.6562|1|20|GB
Lake Ray Hubbard|32.799|-96.495|68|20|US|3200
Turawskie Lake|50.722|18.124|68|20|PL|3900
Veste Oberhaus|48.5775|13.4711|15|20|DE
Blue Nile Falls|11.4905|37.5878|48|20|ET|340
Peachoid|35.0953|-81.6858|41|20|US
New Caledonian barrier reef|-20.412|164.566|106|20|FR
Phoenix Island|18.242|109.489|69|20|CN|1600
Janardanaswamy Temple|8.7318|76.7099|9|20|IN
Xiluodu Dam|28.2593|103.6496|38|20|CN
Beardmore Glacier|-83.75|171|52|20||3000
Gatteville Lighthouse|49.6964|-1.2659|0|20|FR|130
Christ the Protector|-29.2353|-51.9121|44|20|BR
Moidam|26.9436|94.875|45|20
El Toro|39.985|4.114|66|20|ES
Pushkar Lake|26.487|74.554|68|20|IN|360
Teresa Carreño Cultural Complex|10.4988|-66.898|26|20|VE
Morimond Abbey|48.0572|5.6728|7|20|FR
Tanjung Puting|-2.88|111.88|65|20|ID|52000
Craigievar Castle|57.1742|-2.7181|18|20|GB
Nuuk Cathedral|64.1797|-51.7442|1|20|GL
Battleship Memorial Park|30.6819|-88.0153|77|20|US
Conowingo Dam|39.66|-76.1739|38|20|US
Point Mugu|34.086|-119.06|64|20|US
Lake Monona|43.066|-89.362|68|20|US|2900
Bateshwar Hindu temples, Madhya Pradesh|26.4257|78.1963|9|20|IN
Rumskulla oak|57.7347|15.6289|59|20|SE
Rupea Fortress|46.0381|25.2126|15|20|RO
Udawalawe National Park|6.438|80.888|65|20|LK|14000
Iremel|54.515|58.84|66|20|RU
Cattolica di Stilo|38.4802|16.4683|8|20|IT
Mount McLoughlin|42.444|-122.316|66|20|US
Noboribetsu Onsen|42.4951|141.1441|50|20|JP|320
Valday Iversky Monastery|57.9893|33.3042|7|20|RU
Likoma Island|-12.067|34.733|69|20|MW|3400
Mavrovo National Park|41.637|20.667|65|20|MK|21000
Franchthi Cave|37.4224|23.1313|46|20|GR|320
Kalaram Temple|20.0069|73.7956|9|20|IN
Muaro Jambi Temple Compounds|-1.4769|103.6342|9|20|ID
Historical Technical Museum, Peenemünde|54.1378|13.7689|33|20|DE
Doberan Minster|54.1078|11.9098|8|20|DE
Isla de Isabel II|35.182|-2.43|69|20|ES|320
North Dakota State Capitol|46.8208|-100.783|40|20|US
Taforalt|34.8106|-2.4083|46|20|MA|320
Illa de Tagomago|39.033|1.65|69|20|ES|510
Corisco|0.917|9.333|69|20|GQ|3000
Gettysburg National Military Park|39.8154|-77.2325|77|20|US|32000
Iskanderkul|39.074|68.368|68|20|TJ|1500
Lake Petén Itzá|16.983|-89.8|68|20|GT|8000
Valmiki National Park|27.065|84.179|65|20|IN|6000
Boncuklu Tarla|37.5294|41.8324|81|20|TR
Kumrat Valley|35.517|72.233|97|20|PK
Pandora Island|72.8|-96.8|69|20|CA|9500
Anboto|43.089|-2.595|66|20|ES
Mount Columbia|52.148|-117.441|66|20|CA
Cerro Tololo Inter-American Observatory|-30.1697|-70.8065|34|20|CL
Basilica of Saint-Quentin|49.8478|3.29|8|20|FR
Bennett Island|76.7|149|69|20|RU|9800
Princeton University Art Museum|40.3472|-74.6578|33|20|US
Erythrae|38.3819|26.479|81|20|TR
Pulau Ketam|3.033|101.25|69|20|MY|3800
Mission San Luis Obispo de Tolosa|35.2807|-120.665|33|20|US
Church of Saint John the Baptist, Kerch|45.3514|36.4758|8|20
Río Plátano Biosphere Reserve|15.25|-84.73|98|20|HN|58000
Namdapha National Park|27.65|96.11|65|20||36000
Basilica of Notre-Dame du Port|45.7807|3.0894|8|20|FR
Bad-tibira|31.3828|46.0044|81|20|IQ
Santa Sofia, Benevento|41.1306|14.7813|8|20|IT
First Temple of Hera|40.4193|15.0053|9|20|IT
Rottumerplaat|53.542|6.481|69|20||2200
Sierra Nevada National Park|37.1|-3.09|65|20|ES|33000
Bears' Cave|46.5539|22.5693|46|20|RO|320
Baltra Island|-0.45|-90.267|69|20|EC|4000
Pagaruyung Palace|-0.4714|100.6214|19|20|ID
Bardiya National Park|28.47|81.47|65|20|NP|25000
Prophetstown State Park|40.5|-86.8333|77|20|US
Lifou Island|-20.967|167.233|69|20|FR|27000
Canadian Museum for Human Rights|49.8906|-97.1311|33|20|CA
Jingpo Lake|43.88|128.94|68|20|CN|7800
Scandola Nature Reserve|42.357|8.567|98|20|FR|3300
Stratosphere Giant|40.3125|-123.9667|59|20|US
Ko Mak|11.819|102.479|69|20|TH|3200
Granitz Hunting Lodge|54.3806|13.6272|20|20|DE
Solnitsata|43.1284|27.4725|81|20|BG
Tvrdoš Monastery|42.7176|18.2929|7|20|BA
Mälaren Valley|59.5|16.75|97|20|SE
Lake Mamry|54.172|21.689|68|20|PL|8200
Bridge Pavilion|41.6664|-0.9044|37|20|ES
Red River Floodway|50.09|-96.9341|36|20|CA
Chacchoben|19.0008|-88.2325|81|20|MX
Rara Lake|29.526|82.09|68|20|NP|2600
Öræfajökull|64.025|-16.642|51|20|IS
Oulujärvi|64.309|27.268|68|20|FI|24000
Jalakandeswarar Temple, Vellore|12.9206|79.1279|9|20|IN
W National Park|12.35|2.355|65|20|BF BJ NE|81000
Pengjia Islet|25.629|122.071|69|20|TW|850
Lough Derg|52.983|-8.317|68|20|IE|8700
Zhongzhou Reef|10.386|114.414|69|20
Thirunelli Temple|11.9117|75.9958|9|20|IN
Kamaran|15.35|42.59|69|20|YE|8300
Camotes Islands|10.667|124.4|100|20|PH|12000
Kwame Nkrumah Memorial Park|5.5444|-0.2028|77|20|GH
Oaxaca Valley|17.045|-96.767|97|20|MX
Jentilez|48.883|-3.467|100|20|FR
Red Flag Canal|36.3524|113.7595|36|20|CN
Tarḫuntašša|36.8667|33.1667|81|20|TR
Île-à-Vache|18.071|-73.63|69|20|HT|5800
Anamalai Tiger Reserve|10.367|77.125|65|20|IN|31000
Dragsholm Castle|55.7711|11.391|18|20|DK
Üç Şerefeli Mosque|41.6781|26.5535|2|20|TR
Carquinez Bridge|38.0608|-122.2258|37|20|US
Pico do Jaraguá|-23.459|-46.767|66|20|BR
Areni-1 cave|39.7314|45.2036|46|20|AM|320
Argentine Military Cemetery|-51.7966|-58.9404|45|20|AR GB
Santuario del Cristo Roto, San José de Gracia, Aguascalientes|22.139|-102.4313|44|20|MX
Aven Armand|44.2208|3.3571|46|20|FR|320
Tullgarn Palace|58.9503|17.5844|19|20|SE
Usuki Castle|33.1218|131.804|18|20|JP
Pico Basilé|3.583|8.767|51|20|GQ
Si Phan Don|14.05|105.84|100|20|LA
Gwaii Haanas National Park Reserve and Haida Heritage Site|52.389|-131.471|65|20|CA|31000
Summer Isles|58.02|-5.44|100|20|GB
Fort Zeelandia|5.8253|-55.15|16|20|SR
Polesian National Park|51.416|23.173|65|20|PL|7900
Selinus|36.2611|32.2847|81|20|TR
Barsa-Kelmes|46.3|60.3|69|20|KZ
Khust Castle|48.1681|23.3014|18|20|UA
Monastery of Saint Pishoy|30.3103|30.3553|7|20|EG
Eltz Manor|45.3575|18.995|20|20|HR
Wooden churches of Southern Lesser Poland|49.631|21.186|106|20|PL
Phasis|42.1359|41.6923|81|20|GE
Hemis Monastery|33.9125|77.7028|7|20
Hardangerjøkulen|60.533|7.417|52|20|NO|3000
Jam Gadang|-0.3052|100.3696|88|20|ID
Delta de l'Ebre Natural Park|40.703|0.809|98|20|ES|14000
London Bridge|-38.6219|142.9325|57|20|AU
Triberg Waterfalls|48.1261|8.2275|48|20|DE|340
Izushi Castle|35.4606|134.8742|18|20|JP
Janfusun Fancyworld|23.6201|120.5779|23|20|TW
Îles de Los|9.463|-13.795|100|20|GN|7200
Maimun Palace|3.5752|98.6838|19|20|ID
Hluhluwe–Imfolozi Park|-28.249|31.989|98|20|ZA
Royal Pantheon|42.6006|-5.5712|13|20|ES
Dhuandhar Falls|23.125|79.813|48|20|IN|340
Kalandula Falls|-9.0758|16.0033|48|20|AO|340
Tomb of Ahmad Sanjar|37.659|62.1532|13|20|TM
Chott Melrhir|34.238|6.257|68|20|DZ|59000
Château de Lusignan|46.4372|0.1278|18|20|FR
Merimde culture|30.3208|30.8489|81|20|EG
Kremsmünster Abbey|48.0545|14.129|7|20|AT
Huai Kha Khaeng Wildlife Sanctuary|15.333|98.917|98|20|TH|41000
Snow Hill Island|-64.467|-57.2|69|20||15000
Al Marjan Island|25.672|55.741|69|20|AE|1300
Phnom Kulen|13.613|104.112|66|20|KH
Gatineau Park|45.5833|-76|77|20|CA|15000
Corycus|36.4653|34.1542|81|20|TR
Lake Tengiz|50.44|68.9|68|20|KZ|32000
Mafadi|-29.203|29.358|66|20|LS ZA
Bokak Atoll|14.533|169|69|20|MH|7200
Crocodilopolis|29.1166|30.75|81|20|EG
La Caleta, Spain|36.5303|-6.3058|55|20|ES|700
Yachthouse Residence Club|-27.0075|-48.6071|95|20|BR
Cape Sata|30.995|130.661|64|20|JP
Polenovo|54.748|37.235|33|20|RU
Agadir Oufla|30.4294|-9.6242|15|20|MA
Woodall Mountain|34.788|-88.242|66|20|US
Mureybet|36.0434|38.1287|81|20|SY
Curaçao Synagogue|12.105|-68.9325|3|20|CW
Mesembria|42.6604|27.7181|81|20|BG
Old North Bridge|42.469|-71.3506|37|20|US
Boat Lifts on the Canal du Centre|50.471|4.095|106|20|BE
Cennet and Cehennem|36.4525|34.1056|81|20|TR
Barisha, Harem District|36.1661|36.6361|81|20|SY
Blue Lake / Warwar|-37.847|140.778|68|20|AU|3200
Emperors Yan and Huang|34.9512|113.5113|88|20|CN
Tongwancheng|37.9988|108.8472|81|20|CN
Longxing Temple|38.1442|114.5764|9|20|CN
Bingling Temple|35.8055|103.0444|9|20|CN
PowerPark|63.2283|22.8597|23|20|FI
Beinn Bhreagh|46.104|-60.718|66|20|CA
Sedir Island|36.993|28.206|69|20|TR
Adichanallur|8.73|77.7|81|20|IN
Hingol National Park|25.6|65.667|65|20|PK|62000
Wadi al-Rummah|25.806|42.873|97|20|SA
Aranmula Parthasarathy Temple|9.3278|76.6883|9|20|IN
Kajaani Castle|64.2291|27.7329|18|20|FI
Sharqiya Sands|22|58.833|70|20|OM|40000
Chase Vault|13.0653|-59.5382|87|20|BB
Sanctuary of Atotonilco|21.005|-100.7946|8|20|MX
Great Himalayan National Park|31.804|77.951|65|20|IN|24000
Edward Elliot's Beach|12.9995|80.2724|55|20|IN|700
Navajo Sandstone|36.7|-110.8|60|20|US
Talampaya National Park|-29.796|-67.811|65|20|AR|37000
Al-Jabbar Grand Mosque|-6.9481|107.7036|2|20|ID
Castillo de La Calahorra|37.1833|-3.0654|18|20|ES
Bar'an Temple|15.4032|45.3431|9|20|YE
Cabo de la Vela|12.22|-72.15|64|20|CO
Shasta Dam|40.7186|-122.419|38|20|US
Armona Island|37.025|-7.78|69|20|PT
Lake Kyoga|1.5|33|68|20|UG|33000
Aggtelek National Park|48.467|20.483|65|20|HU|11000
Wadi al-Jarf|28.8888|32.6815|81|20|EG
Harshnath Temple|27.4996|75.1722|9|20|IN
Heron Island|-23.442|151.914|69|20|AU|430
Corbie Abbey|49.909|2.5101|7|20|FR
Kahal Zur Israel Synagogue|-8.0613|-34.8713|3|20|BR
Fort Dansborg|11.0246|79.8558|16|20|IN
Andreanof Islands|51.873|-176.196|100|20|US|50000
San Baudelio de Berlanga|41.4183|-2.7903|8|20|ES
Karakaya Dam|38.2265|39.1357|38|20|TR
Texas Hollywood|37.0487|-2.4213|22|20|ES
Silmido|37.402|126.392|69|20|KR|400
Nevado del Tolima|4.667|-75.333|52|20|CO|3000
Isla Ángel de la Guarda|29.26|-113.37|69|20|MX|25000
Mount Cangyan|37.829|114.137|66|20|CN
Bosten Lake|42|87|68|20|CN|25000
Księży Młyn|51.7558|19.4819|95|20|PL
Irabu Island|24.832|125.191|69|20|JP|4300
Medzhybizh Fortress|49.4365|27.4121|15|20|UA
Kholeno|36.066|51.551|66|20|IR
Babuyan Islands|19.1|121.6|100|20|PH|20000
Tablas de Daimiel National Park|39.145|-3.702|65|20|ES|4400
Slovakia Ring|48.0539|17.5708|31|20|SK
Kukenán-tepui|5.202|-60.828|66|20|VE
Rabban Hormizd Monastery|36.7492|43.1144|7|20|IQ
Novogrudok Castle|53.6015|25.8277|18|20|BY
Desert of Maine|43.858|-70.156|70|20|US|40000
Dynjandi|65.7328|-23.1993|48|20|IS|340
Abu Rawash|30.0322|31.0747|45|20|EG
Kili Island|5.617|169.117|69|20|MH|770
Lokka Reservoir|67.917|27.576|68|20|FI|14000
Wilsons Promontory National Park|-39.013|146.394|65|20|AU|18000
Kings Canyon|-24.258|131.563|53|20|AU|3000
Aavasaksa|66.398|23.725|66|20|FI
Mount Kurikoma|38.961|140.789|51|20|JP
Cape Tappi|41.26|140.343|64|20|JP
Guachimontones|20.6951|-103.8357|81|20|MX
Krue Se Mosque|6.873|101.303|2|20|TH
Lake Hopatcong|40.95|-74.633|68|20|US|3200
Changsha IFS Tower|28.1954|112.9734|40|20|CN|590
Podyjí National Park|48.848|15.897|65|20|CZ|6300
Frangokastello|35.1822|24.2339|15|20|GR
Lubang Jeriji Saléh|1.2415|117.3291|46|19|ID|320
Cerro El Plomo|-33.233|-70.212|66|19|CL
Rozhen Monastery|41.5303|23.4264|7|19|BG
Ras Sedr|29.592|32.717|69|19|EG
Yana Rhinoceros Horn Site|70.7236|135.4297|81|19|RU
Amarbayasgalant Monastery|49.48|105.085|7|19|MN
Staniel Cay|24.171|-76.439|69|19|BS|940
Semmering Pass|47.633|15.83|67|19|AT
Khao Kheow Open Zoo|13.2165|101.0564|21|19|TH
Arystan Bab Mausoleum|42.851|68.268|13|19|KZ
Kaneda Castle|34.2964|129.2722|18|19|JP
Battle of Batina|45.8506|18.8612|88|19|RS
Ľubovňa Castle|49.3152|20.6994|18|19|SK
Fontana Delle Tette|45.6663|12.245|43|19|IT
Glenveagh|55.017|-8.05|65|19|IE|32000
Acueducto de los Milagros|38.9244|-6.3481|36|19|ES
Vayalur Murugan Temple|10.8289|78.6232|9|19|IN
Calatrava la Vieja|39.0743|-3.8325|18|19|ES
Kozłówka Palace|51.4596|22.4894|19|19|PL
Rohtas Fort, India|24.6233|83.9177|16|19|IN
Piscinas|39.5403|8.4506|55|19|IT|700
Archaeological site of Shisr|18.2551|53.6489|81|19|OM
Yinlong Island|48.38|134.523|69|19|CN|5300
Kareng Ghar|26.9364|94.7452|19|19
City of Culture of Galicia|42.8702|-8.5257|95|19|ES
Roman Theatre of Aspendos|36.9389|31.1722|28|19|TR
Los Alerces National Park|-42.807|-71.899|65|19|AR|36000
Pikui|48.829|23.001|66|19|UA
Karain Cave|37.0778|30.5708|46|19|TR|320
Trièves|44.8|5.667|97|19|FR
Vyšší Brod Monastery|48.6206|14.3067|7|19|CZ
Schleswig-Holstein Wadden Sea National Park|54.456|8.646|65|19|DE|53000
Reversing Falls|45.2603|-66.09|48|19|CA|340
Supraśl Orthodox Monastery|53.211|23.3371|7|19|PL
Kerinci Seblat National Park|-2.417|101.483|65|19|ID|94000
Mount Giona|38.614|22.253|66|19|GR
Thi Lo Su Waterfall|15.9272|98.7533|48|19|TH|340
W. A. C. Bennett Dam|56.0167|-122.201|38|19|CA
Lake Vegoritida|40.761|21.789|68|19|GR|5900
Alamagan|17.602|145.838|69|19|US|2900
Tendra Spit|46.24|31.63|55|19|UA|2900
Kula Kangri|28.227|90.616|66|19|BT CN
Champlain Bridge|45.4681|-73.5135|37|19|CA
Yang Pass|39.9273|94.059|41|19|CN
Hopewell Culture National Historical Park|39.3758|-83.0064|77|19|US
Zannone|40.967|13.05|69|19|IT|760
Cartagena Cathedral, Colombia|10.4236|-75.551|1|19|CO
Melikhovo|55.1154|37.6485|33|19|RU
Île-Grande|48.801|-3.575|69|19|FR|1400
Groninger Museum|53.2119|6.5656|33|19
Dnieper–Bug estuary|46.617|31.95|68|19|UA|23000
Kenyir Lake|5|102.8|68|19|MY|3200
Nettilling Lake|66.483|-70.333|68|19|CA|57000
Housesteads Roman Fort|55.013|-2.331|16|19|GB
Oak Ridge Cemetery|39.8236|-89.6578|45|19|US
Baltic Ice Lake|58|20|68|19|RU|3200
Garðar, Greenland|60.9871|-45.4229|81|19|GL
Castello di Otranto|40.1445|18.4927|18|19|IT
Wollaston Lake|58.25|-103.3|68|19|CA|38000
Crathes Castle|57.0615|-2.4399|18|19|GB
Boguchany Dam|58.7|99.1583|38|19|RU
Seven Mile Beach, Grand Cayman|19.35|-81.3833|55|19|GB|700
Nggela Islands|-9.083|160.255|100|19|SB|16000
Royal Opera House Muscat|23.6141|58.4687|26|19|OM
Golem Grad|40.869|20.989|69|19|MK|360
Casa de Campo, Dominican Republic|18.4|-68.9167|92|19|DO
Slapy Reservoir|49.824|14.434|68|19|CZ|2900
Nuzi|35.3025|44.2476|81|19|IQ
Citadel of Tripoli|34.4334|35.8445|17|19|LB
Aguinaldo Shrine|14.445|120.9069|33|19|PH
Jabuka|43.092|15.46|51|19|HR
Sri Ramana Ashram|12.2236|79.0567|8|19|IN
Tokashiki Island|26.198|127.364|69|19|JP|3100
National Library of Wales|52.4144|-4.0685|32|19|GB
Church of the Life-Giving Trinity|38.9818|125.7457|8|19|KP
Old Rauma|61.128|21.513|106|19|FI
Rohan Castle|48.7422|7.3633|18|19|FR
Jesuit Missions of Chiquitos|-16.275|-62.507|106|19|BO
Pažaislis Monastery|54.876|24.022|7|19|LT
Hemse Stave Church|57.2328|18.3731|8|19|SE
Senggigi|-8.4997|116.0475|55|19|ID|700
Yushan National Park|23.47|120.957|65|19|TW|26000
Huckleberry Ridge Tuff|44.33|-111.33|60|19|US
Sviciaź Lake|53.433|25.917|68|19|BY|1200
Kumtor Gold Mine|41.8667|78.2|96|19|KG
Jenolan Caves|-33.8206|150.0214|46|19|AU|320
Greek Islands|38|25|100|19|GR
Paisley Caves|42.7613|-120.551|46|19|US|320
Daorson|43.1041|17.9268|15|19|BA
Jaburu Palace|-15.7962|-47.8329|19|19|BR
Snøhetta|62.32|9.268|66|19|NO
Zirku Island|24.884|53.072|69|19|AE|2200
Umnak|53.224|-168.432|69|19|US|34000
Isla Apipé|-27.5|-56.9|69|19|AR
Agia Triada Monastery|35.5606|24.1351|7|19|GR
Nuri|18.5667|31.9167|81|19|SD
Utroba Cave|41.705|25.2478|46|19|BG|320
Saunders Island, Falkland Islands|-51.343|-60.181|69|19|GB|9200
The Temple of the Oracle|29.1866|25.5475|9|19|EG
Anguilla|18.217|-63.05|69|19|GB|7600
Royal Palace, Tonga|-21.1314|-175.2006|19|19|TO
Ain Dara|36.4594|36.8521|81|19|SY
Tengger Desert|38.7|104.7|70|19|CN|150000
Motiongate Dubai|24.9214|55.0029|23|19|AE
Egmont Islands|-6.667|71.35|69|19|GB MU
National Library of El Salvador|13.6967|-89.1913|32|19|SV
Kadri Manjunath Temple|12.8858|74.8556|9|19|IN
Villa Schminke|51.1004|14.6594|33|19|DE
Sinchon Museum of American War Atrocities|38.3547|125.4875|33|19|KP
Naqa|16.2694|33.275|81|19|SD
Tequendama Falls|4.5749|-74.2934|48|19|CO|340
McKinley National Memorial|40.8067|-81.3925|88|19|US
Chorin Abbey|52.8928|13.8836|7|19|DE
Chachani|-16.194|-71.532|51|19|PE
Prince Patrick Island|76.751|-119.503|69|19|CA|100000
Liugong Island|37.506|122.185|69|19|CN|1400
Kildin Island|69.35|34.067|69|19|RU
Biševo|42.975|16.011|69|19|HR|1900
Okō Castle|33.595|133.6225|18|19|JP
Koutammakou|10.1|1.0667|88|19|BJ TG
Grozny-City|43.3156|45.6978|95|19|RU
Carlsten|57.8861|11.5783|15|19|SE
Biertan fortified church|46.1352|24.5213|8|19|RO
Akan Mashu National Park|43.517|144.267|65|19|JP|24000
Mansouria, Tunisia|35.6581|10.1139|81|19|TN
El Baúl|14.3583|-91.0222|81|19|GT
Sandwip Island|22.491|91.421|69|19|BD|13000
Błędne Skały|50.4787|16.29|60|19|PL
Sibuyan Island|12.417|122.583|69|19|PH|17000
Niangzi Pass|37.967|113.878|67|19|CN
Lange Anna|54.1881|7.8694|60|19|DE
Tern Island|23.87|-166.284|69|19|US|320
Signal Hill, St. John's|47.5697|-52.6819|33|19|CA
Golestan National Park|37.23|55.81|65|19|IR|24000
Demirkazık Peak|37.836|35.15|66|19|TR
Písek Stone Bridge|49.3099|14.1458|37|19|CZ
Roi-Namur|9.396|167.476|69|19|MH
Karatepe|37.2956|36.2536|81|19|TR
Enggano Island|-5.4|102.25|69|19|ID|16000
Alexandria Arachosia|31.6022|65.6589|81|19|AF
Palgongsan|36.017|128.695|66|19|KR
Morelia Cathedral|19.7024|-101.1924|1|19|MX
Ashtamudi Lake|8.961|76.582|68|19|IN|3200
Kenozero National Park|62.05|38.1|65|19|RU|30000
Furneaux Group|-40.167|148.083|100|19|AU|36000
Vijaydurg Fort|16.5608|73.3333|16|19|IN
Northern Velebit National Park|44.693|15.007|65|19|HR|36000
Taijiang National Park|23.063|120.055|65|19|TW|6000
Gavkhouni|32.149|52.854|68|19|IR|3200
Glens of Antrim|55.16|-6.1|97|19|GB
Car Nicobar|9.167|92.75|69|19|IN|9000
Forillon National Park|48.9|-64.35|65|19|CA|12000
Göygöl|40.41|46.327|68|19|AZ|710
Leviathan of Parsonstown|53.0968|-7.9176|34|19|IE
Shaki Waterfall|39.5522|45.9939|48|19|AM|340
Slender West Lake|32.404|119.421|68|19|CN|10000
Wallops Island|37.853|-75.474|69|19|US|3100
Treasure Island|45.764|-82.177|69|19|CA|530
San José Mine|-27.1602|-70.4968|96|19|CL
Duke Chapel|36.0017|-78.9398|8|19|US
Pointe des Almadies|14.741|-17.53|64|19|SN
Kohama Island|24.341|123.978|69|19|JP|2200
Sōunkyō|43.728|142.95|53|19|JP|3000
Zvërnec Island|40.517|19.402|69|19|AL|320
Lake McDonald|48.569|-113.935|68|19|US|4200
Zrće|44.5387|14.915|55|19|HR|700
Tupungatito|-33.39|-69.82|51|19|CL
Pushkalavati|34.168|71.736|81|19|PK
Knocknarea|54.259|-8.575|66|19|IE
Eldora Speedway|40.3186|-84.6339|31|19|US
Los Haitises National Park|19.026|-69.63|65|19|DO|20000
Prizren Fortress|42.2094|20.7456|15|19
Riserva naturale dello Zingaro|38.104|12.791|98|19|IT|3200
Amboli, Sindhudurg|15.9625|73.9978|48|19|IN|340
Metropolitan Cathedral, Iași|47.1615|27.5821|1|19|RO
Lake Vanda|-77.53|161.576|68|19||1800
Chilov|40.333|50.583|69|19|AZ|2700
Niš Fortress|43.3259|21.8954|15|19|RS
Sassafras Mountain|35.065|-82.777|66|19|US
Mount Khomiak|48.368|24.499|66|19|UA
Pilibhit Tiger Reserve|28.719|80.072|98|19|IN|22000
Oshki|40.6137|41.5421|7|19|TR
Vazelon Monastery|40.7598|39.53|7|19|TR
Haji Bektash Veli Complex|38.9428|34.5622|13|19|TR
Lofotr Viking Museum|68.244|13.7566|33|19|NO
Sarov Monastery|54.9254|43.3276|7|19|RU
Telegraph Island|26.195|56.343|69|19|OM|320
Edzna|19.5968|-90.2291|81|19|MX
Popovo Polje|42.75|18.213|97|19|BA
Burabay National Park|53.083|70.3|65|19|KZ|29000
Chapada Diamantina National Park|-12.88|-41.372|65|19|BR|31000
Rano Kau|-27.186|-109.435|51|19|CL
Serra da Canastra National Park|-20.25|-46.5|65|19|BR|36000
Orlík Castle|49.513|14.1705|18|19|CZ
Kymi Ring|60.8794|26.4809|31|19|FI
Malleco Viaduct|-37.9631|-72.4389|37|19|CL
Langkawi Sky Bridge|6.3864|99.6624|37|19|MY
Salto Grande Dam|-31.2749|-57.9386|38|19|AR UY
Nevado del Huila|2.933|-76.033|52|19|CO|3000
Replot|63.25|21.4|69|19|FI|9800
Palomar Mountain|33.363|-116.836|66|19|MX US
Châteaux de Lastours|43.3364|2.3783|18|19|FR
Forêts National Park|47.9|4.83|65|19|FR|19000
Sveti Grgur|44.868|14.759|69|19|HR|2000
Yuling Mausoleum (Qing dynasty)|40.1858|117.6469|13|19|CN
Coropuna|-15.52|-72.657|51|19|PE
Aguni Island|26.582|127.227|69|19|JP|2200
Peuce Island|45.067|28.75|69|19|RO
High Island Reservoir|22.375|114.351|68|19|CN|2100
Sultan Han|38.2479|33.5467|92|19|TR
Santa Cruz de la Mar Pequeña|28.038|-12.2238|16|19|MA
Norton Sound|63.849|-164.269|54|19|US|5000
Emir Abdelkader Mosque|36.3471|6.6033|2|19|DZ
Balabac Island|7.95|117.02|69|19
Muruntau mine|41.4958|64.5775|96|19|UZ
Astana Giribangun|-7.6519|111.0708|13|19|ID
Shusha fortress|39.7661|46.7511|15|19|AZ
Ryn Desert|47.333|48.833|70|19|KZ RU SU|40000
Kaʻula|21.655|-160.542|69|19|US|640
Lake Imandra|67.554|33.048|68|19|RU|24000
Guaíba|-30.156|-51.276|68|19|BR|3200
Ona, Møre og Romsdal|62.86|6.554|100|19|NO|1500
Mornington Island|-16.5|139.5|69|19|AU|25000
Ssese Islands|-0.433|32.25|100|19|UG
Tomb of Milan Rastislav Štefánik|48.6794|17.5637|45|19|SK
Mount Shuksan|48.832|-121.603|66|19|US
Oloʻupena Falls|21.1558|-156.8567|48|19|US|340
Shypit|48.6544|23.2711|48|19|UA|320
Liang Bua|-8.5342|120.4603|46|19|ID|320
Afrikaans Language Monument|-33.7656|18.9425|88|19|ZA
Elkab|25.1167|32.8|81|19|EG
Lugnaquilla|52.966|-6.463|66|19|IE
Hovenweep National Monument|37.3836|-109.0683|88|19|US
Tower of Kamyenyets|52.4048|23.8195|41|19|BY|130
The Battlefield of Grunwald 1410|53.4875|20.1219|88|19|PL
Gallarus Oratory|52.1725|-10.3494|8|19|IE
Tarama Island|24.658|124.7|69|19|JP|3600
Mojave National Preserve|34.883|-115.717|98|19|US|64000
Tropical Rainforest Heritage of Sumatra|-2.5|101.5|106|19|ID
Augustusburg Hunting Lodge|50.8132|13.0992|18|19|DE
Akhmat Tower|43.3137|45.6952|40|19|RU|570
Sam Rayburn Reservoir|31.061|-94.106|68|19|US|3200
Ram in a Thicket|30.9615|46.1061|89|19|IQ
Upano Valley sites|-2.13|-78.09|81|19|EC
Lake Kezenoyam|42.777|46.153|68|19|RU|1100
Pécs Cathedral|46.0786|18.2236|1|19|HU
Barbarossa Cave|51.3756|11.0364|33|19|DE
Iskar Reservoir|42.471|23.573|68|19|BG|4400
Lake Mweru|-9.167|28.5|68|19|CD ZM|55000
Nilamadhav Temple|20.3646|85.1951|9|19|IN
Cibyra|37.1601|29.4892|81|19|TR
Castulo|38.0362|-3.6239|81|19|ES
Nui|-7.217|177.15|69|19|TV|1500
Gobustan Rock Art Cultural Landscape|40.125|49.375|81|19|AZ
Mariana Trench Marine National Monument|15.175|147.505|98|19|US
Cueva del Guácharo National Park|10.172|-63.554|65|19|VE|20000
Siponto|41.6069|15.8958|81|19|IT
Amba Aradam|13.333|39.517|66|19|ET
Polyaigos|36.767|24.633|69|19|GR|3400
Zhoushan Archipelago|30.027|122.123|100|19|CN
New Echota|34.5404|-84.91|77|19|US
Ekati Diamond Mine|64.6983|-110.6475|96|19|CA
Yabroud|33.9672|36.6572|81|19|SY
Tell al-'Ubaid|30.9722|46.0306|81|19|IQ
Xixi National Wetland Park|30.271|120.062|98|19|CN
Lehua|22.02|-160.097|69|19|US|810
Niulakita|-10.75|179.5|69|19|TV|520
Imamzadeh Hossein, Qazvin|36.2572|50.0006|13|19|IR
Sila National Park|39.376|16.592|65|19|IT|22000
Céide Fields|54.3072|-9.4578|81|19|IE
Church of the Saintes Maries de la Mer|43.4516|4.4277|8|19|FR
Pik Talgar|43.118|77.341|66|19|KZ
Lakes of Ounianga|18.983|20.667|106|19|TD
Nyskie Lake|50.446|17.259|68|19|PL|3600
Churches of Chiloé|-42.5|-73.767|106|19|CL
Osmussaar|59.292|23.392|69|19|EE|1700
Ishpatina Ridge|47.317|-80.75|66|19|CA
Mandar Hill|24.841|87.035|66|19|IN
West and East Mitten Buttes|36.99|-110.083|66|19|US
Mirjan Fort|14.4888|74.4175|16|19|IN
Netrani Island|14.017|74.327|69|19|IN
Qatar–Bahrain Causeway|26.0228|50.8022|37|19|BH QA
Villa of Tiberius|41.2507|13.4498|81|19|IT
Gök Medrese, Sivas|39.7443|37.0167|2|19|TR
Centre de la mémoire d'Oradour|45.9292|1.0353|33|19|FR
Culatra Island|36.988|-7.838|69|19|PT
Rouge National Urban Park|43.808|-79.15|65|19|CA|3500
Monumento al Divino Salvador del Mundo|13.7013|-89.2245|89|19|SV
Sillustani|-15.7211|-70.1583|81|19|PE
Bonțida Bánffy Castle|46.91|23.81|18|19|RO
Hornavan|66.233|17.5|68|19|SE|13000
Pühtitsa Convent|59.1992|27.535|7|19|EE
Aerial Lift Bridge|46.779|-92.0927|37|19|US
Fleesensee|53.502|12.475|68|19|DE|2600
Warta Mouth National Park|52.577|14.726|65|19|PL|7200
Château de Courances|48.441|2.4691|20|19|FR
Katuaq|64.1775|-51.7392|27|19|GL
Cloak of Muhammad|31.6196|65.708|2|18|AF
Gothenburg Cathedral|57.7044|11.9653|1|18|SE
Zhokhov Island|76.14|152.71|69|18|RU|7000
Moses-Saunders Power Dam|45.0064|-74.795|38|18|CA US
Ilinden|41.3773|21.2483|88|18|MK
Tarass Shevtchenko Tomb|49.7323|31.5118|87|18|UA
Old Mosque, Edirne|41.6767|26.5557|2|18|TR
Căpriana monastery|47.1166|28.5106|7|18|MD
Bonaventure Island|48.495|-64.16|69|18|CA|1600
Lehnin Abbey|52.3203|12.7433|7|18|DE
Pierre Laporte Bridge|46.745|-71.2908|37|18|CA
Baluran National Park|-7.833|114.367|65|18|ID|13000
Tavarua|-17.858|177.202|69|18|FJ
Stora Hammars stones|57.7333|18.8333|88|18|SE
Spišská Kapitula|49.001|20.741|106|18|SK
San Miguel|13.434|-88.269|66|18|SV
Big Pineapple|-26.6727|152.991|89|18|AU
Tokachi International Speedway|42.63|143.2917|31|18|JP
Mu Ko Ang Thong National Park|9.623|99.675|65|18|TH|8100
Maharloo Lake|29.467|52.8|68|18|IR|13000
Adab|31.95|45.9667|81|18|IQ
Desecheo Island|18.384|-67.481|69|18|US|980
Los Alcornocales Natural Park|36.348|-5.604|98|18|ES|33000
Dillenburg Castle|50.7383|8.2853|18|18|DE
Lommel German war cemetery|51.1889|5.3061|45|18|BE
St. James's Church, Rothenburg ob der Tauber|49.3779|10.1777|8|18|DE
Beshbalik|44.0963|89.2041|81|18|CN
Lake Changjin|40.498|127.202|68|18|KP|3200
Island of San Simón|42.307|-8.629|69|18|ES
Rottumeroog|53.54|6.582|69|18||1300
Kajaki Dam|32.3228|65.1185|38|18|AF
Signalny|43.395|145.859|69|18||320
Águila Islet|-56.538|-68.719|69|18|CL
Bob Marley Museum|18.0196|-76.7798|33|18|JM
Ile-Balkhash State Nature Reserve|46.216|75.13|98|18|KZ|54000
Mount Longonot|-0.915|36.457|51|18|KE
La Santísima Trinidad de Paraná|-27.132|-55.702|81|18|PY
Rincón de la Vieja Volcano|10.83|-85.324|51|18|CR
Indiana Beach|40.79|-86.77|23|18|US
Kuk Swamp|-5.7825|144.33|81|18|PG
Petra, Lazica|41.7683|41.7533|81|18|GE
Tatamailau|-8.907|125.493|66|18|TL
Te Wahipounamu|-45.036|167.32|106|18|NZ
Baotu Spring|36.6607|117.0094|104|18|CN
Ainola|60.4545|25.0864|33|18|FI
Schöntal Abbey|49.3281|9.5047|7|18|DE
Yuntai Mountain|35.4326|113.356|48|18|CN|340
Ringkøbing Fjord|56|8.25|54|18|DK|13000
Morgan House, Kalimpong|27.0454|88.4609|92|18|IN
Milltown Cemetery|54.5825|-5.9736|45|18|GB
Budj Bim|-38.067|141.917|66|18|AU
Elbasan Castle|41.113|20.08|18|18|AL
Varberg Fortress|57.1043|12.2416|15|18|SE
Fungus Rock|36.047|14.189|69|18|MT|320
Naveta d'Es Tudons|40.0031|3.8916|87|18|ES
Ezana Stone|14.1379|38.7229|88|18|ET
Monastery of Saint Moses the Abyssinian|34.0217|36.8423|7|18|SY
Poetto|39.2017|9.1608|55|18|IT|2300
Forest Cemetery, Riga|56.9872|24.1494|45|18|LV
Mingachevir reservoir|40.919|46.804|68|18|AZ|20000
Jaswant Thada|26.3039|73.0253|87|18|IN
Cathedral of Córdoba, Argentina|-31.4167|-64.1847|1|18|AR
Saser Kangri|34.833|77.733|66|18
Lake Manyara National Park|-3.5|35.833|65|18|TZ|20000
Wunü Mountain|41.327|125.412|66|18|CN
Russian Arctic islands|74.776|57.563|100|18|RU
Rab'-e Rashidi|38.0792|46.3294|95|18|IR
Barra Lighthouse|-13.0103|-38.5329|0|18|BR|130
The White Lady|-21.1106|14.6627|46|18|NA|320
Cabañeros National Park|39.396|-4.487|65|18|ES|16000
Castle Ward|54.3675|-5.5806|33|18|GB
Zolochiv Castle|49.802|24.9062|18|18|UA
Lac de Naussac|44.747|3.799|68|18|FR|2600
Victoria Island|80.146|36.718|69|18|RU|2600
Palakkad Fort|10.7637|76.6567|16|18|IN
Arboretum Oleksandriya|49.8122|30.0672|24|18|UA|14000
Lake Kubenskoye|59.64|39.447|68|18|RU|16000
Cold Mountain|35.409|-82.856|66|18|US
Cerro Tláloc|19.412|-98.713|66|18|MX
Cederberg|-32.333|19.083|98|18|ZA|21000
Songkhla Lake|7.2|100.467|68|18|TH|26000
Fulufjället National Park|61.546|12.739|65|18|SE|16000
Harras of Dhamar|14.55|44.402|51|18|YE
Mount Penanggungan|-7.62|112.63|51|18|ID
Zhengzhou Shang City|34.7453|113.6831|81|18|CN
Lake Manyara|-3.583|35.833|68|18|TZ|12000
Mezine|51.8158|33.07|81|18|UA
Bükk National Park|48.04|20.53|65|18|HU|17000
Xuân Hương Lake|11.942|108.447|68|18|VN|400
Nevado de Colima|19.564|-103.608|66|18|MX
Jubail Church|26.9374|49.6565|8|18|SA
Lascar|-23.367|-67.737|51|18|CL
House of Wonders|-6.1609|39.1896|103|18
Los Nevados National Natural Park|4.8|-75.367|65|18|CO|20000
New Siberia|75.087|148.458|69|18|RU|63000
Aoudaghost|17.4244|-10.4104|81|18|MR
Basilica-Cathedral of Our Lady of Altagracia|18.6161|-68.7169|1|18|DO
Menucihr Mosque|40.5052|43.5701|2|18|TR
Sagunto Castle|39.6758|-0.2775|18|18|ES
Bakun Dam|2.7605|114.0563|38|18|MY
Montagu Island|-58.45|-26.36|69|18|GB|8400
Itatiaia National Park|-22.496|-44.563|65|18|BR|13000
Pallastunturi|68.075|24.054|66|18|FI
Yuantong Temple|25.055|102.7103|9|18|CN
Monte Pascoal|-16.917|-39.267|66|18|BR
Dowlatabad Garden|31.9028|54.3525|76|18|IR|680
Mount Miyanoura|30.333|130.517|66|18|JP
Piedras Negras|17.1667|-91.2625|81|18|GT
Svinesund Bridge|59.0943|11.2518|37|18|NO SE
White Sands Space Harbor|32.9432|-106.42|79|18|US
Lake Magadi|-1.867|36.267|68|18|KE|11000
Maug Islands|20.02|145.222|69|18|US|1200
Shangjing Longquanfu|44.1306|129.1417|81|18|CN
Telescope Peak|36.17|-117.089|66|18|US
Norwegian Anglican Church, Grytviken|-54.28|-36.5103|8|18|GB
Tzintzuntzan|19.6236|-101.574|81|18|MX
Chandi Devi Temple, Haridwar|29.9342|78.1794|9|18|IN
Kokino|42.2636|21.9536|81|18|MK
Gorky Reservoir|57.483|42.1|68|18|RU|32000
Metten Abbey|48.8556|12.9181|7|18|DE
Arch of Trajan|43.6253|13.5065|11|18|IT
Karlsborg Fortress|58.5319|14.5306|15|18|SE
Cape Shionomisaki|33.438|135.754|64|18|JP
Kohala|20.086|-155.717|51|18|US
Mount Taylor|35.239|-107.609|51|18|US
Maher Island|-73.083|-125.133|69|18
Southwest Cay|11.433|114.333|69|18||320
Laucala|-16.75|-179.683|69|18|FJ|2800
Papakōlea Beach|18.9364|-155.6464|55|18|US|700
The Narrows|37.307|-112.948|53|18|US|3000
Our Lady of Saidnaya Monastery|33.6994|36.375|7|18|SY
Waldsassen Abbey|50.0041|12.3093|7|18|DE
Wangdue Phodrang Dzong|27.475|89.8972|7|18|BT
Embalse del Peñol|6.261|-75.19|68|18|CO|6900
Jakobshavn Glacier|69.167|-49.917|52|18|GL|3000
Xidi|29.9044|117.9875|104|18|CN|1600
Lake Ouachita|34.6|-93.333|68|18|US|10000
Lough Derg, County Donegal|54.614|-7.872|68|18|IE|2400
Queen Juliana Bridge|12.1111|-68.9317|37|18|CW
Isandlwana|-28.359|30.651|66|18|ZA
Hesselberg|49.069|10.526|66|18|DE
Wheeling Suspension Bridge|40.0702|-80.7273|37|18|US
Dormition Monastery, Tikhvin|59.6529|33.5207|7|18|RU
Sangay|-2.002|-78.341|51|18|EC
Magnetic Mountain|53.436|59.142|66|18|RU
Koyna Wildlife Sanctuary|17.549|73.753|98|18|IN|160000
Cần Giờ Mangrove Forest|10.31|106.74|98|18|VN
El Cajas National Park|-2.846|-79.22|65|18|EC|14000
Salinas Grandes|-30|-65|68|18|AR|3200
Telmessos|36.6183|29.1178|81|18|TR
Kuranda Scenic Railway|-16.8849|145.702|33|18|AU
Russian Arctic National Park|75.7|60.9|65|18|RU|96000`, homes: `Tour Eiffel|48.85826|2.2945|9|5|4138
Basilica di San Pietro|41.90216|12.45371|4|5|1981
White House|38.89764|-77.03655|100|16|1869
Musée du Louvre|48.86115|2.33586|873|3|1483
France Télévisions|48.83881|2.27158|6||1215
Buckingham Palace|51.50083|-0.14266|7|5|1207
Panthéon|48.84619|2.34607|23|5|914
Sydney Opera House|-33.85712|151.21516|25|5|825
Palace of Westminster|51.49939|-0.12457|325|5|816
British Museum|51.51931|-0.12688|26|3|732
Obama Presidential Center Museum|41.78626|-87.58588|19|3|673
Château de Chambord|47.61607|1.51721|37|5|528
Grande Arche de la Défense|48.89256|2.23587|17|5|526
Grand Central Terminal|40.75265|-73.97727|47|5|429
Palatium Apostolicum|41.90325|12.45531|17|5|399
La Brea Tar Pits and Museum|34.06369|-118.35678|14|3|395
Centre Georges Pompidou|48.86052|2.35244|23|3|391
Saint George's Chapel|51.48365|-0.60679|14|6|364
Palais du Louvre|48.86148|2.33517|873|5|341
Château de Chenonceau|47.32463|1.07042|26|5|340
Bletchley Park|51.99753|-0.74157|18|3|322
Stansted Airport|51.89006|0.26161|15|15|314
Musei Vaticani|41.90493|12.45462|13|3|307
Mall of America|44.8548|-93.24217|7|14|307
Château de Vaux-le-Vicomte|48.56587|2.71414|37|5|260
Mole Antonelliana|45.06899|7.69324|89|5|253
Arcada del Acueducto de Segovia|40.94665|-4.11475|7|5|252
TD Garden|42.3663|-71.0621|11||246
St Pancras International Station|51.53198|-0.12659|9|13|239
Pergamonmuseum|52.52091|13.39647|9|3|236
Aeroportul Internațional Henri Coandă|44.57032|26.07947|41|13|222
Église Saint-Sulpice|48.85098|2.33487|26|6|212
Château de Chantilly|49.19383|2.48545|47|5|208
MetLife Building|40.75352|-73.97663|22||189
Berlin Hauptbahnhof|52.52501|13.36945|80|13|180
Mandalay Bay|36.09234|-115.17553|19||174
The Art Institute of Chicago|41.87956|-87.62257|10|3|174
Église abbatiale|48.63602|-1.51145|19|6|173
The Haunted Mansion|28.42085|-81.5829|14|5|172
Catedral Metropolitana de la Ciudad de México|19.43439|-99.13309|110||170
Catedral Metropolitana de la Ciudad de México|19.43439|-99.13309|110|7|170
The O2|51.50294|0.0032|112||165
Bodleian Library|51.75406|-1.25436|9|5|155
Basilica di San Pietro in Vincoli|41.89386|12.49316|13|5|152
LULU MALL|11.24054|75.80302|38|14|145
Residenz Würzburg|49.7928|9.93876|92|5|144
Palais Bourbon|48.86161|2.31825|13|8|136
Gare de Lyon|48.84438|2.37479|166|13|134
Petit Palais, Musée des beaux-arts de la Ville de Paris|48.86604|2.31497|40|3|128
Museo archeologico nazionale di Napoli|40.85361|14.25046|53|3|127
The West Wing|38.89751|-77.03756|74|16|125
Field Museum|41.86621|-87.6169|6|3|123
Gare Montparnasse 2 - Hall Pasteur|48.83923|2.31824|25|13|121
Museo Nacional de Antropología|19.4261|-99.18664|18|3|118
Hard Rock Las Vegas|36.12175|-115.17608|41||116
Sé de Lisboa|38.70982|-9.13259|47|7|116
Centraal Station|51.21636|4.42109|52|13|113
Neues Museum|52.52018|13.39774|18|3|113
Basilique Sainte-Marie-Madeleine|47.46633|3.74852|9|5|113
The Getty Villa|34.04498|-118.56409|63|3|111
Hospices de Beaune|47.02215|4.83662|11|3|103
Horseshoe Las Vegas Hotel & Casino - A Caesars Rewards Destination|36.11348|-115.16891|4|10|103
Paleis het Loo|52.23379|5.94646|158|8|102
O2 arena|50.10476|14.49362|9||101
Jewel Changi Airport|1.36022|103.98968|335||101
Neues Rathaus|48.13779|11.57597|4|5|100
Los Angeles County Museum of Art|34.06369|-118.35883|14|3|99
Griffin Museum of Science and Industry|41.79076|-87.58294|25|3|98
Centraal Station|52.37904|4.90056|35|13|97
Union Station|34.05609|-118.23586|25||96
Préfecture de police|48.85436|2.34674|6||94
Gare Saint-Lazare|48.87703|2.32503|194|13|94
Four Seasons Hotel Moscow|55.75734|37.61726|17|10|94
Stockholms stadshus|59.32749|18.05488|17||91
Palais de justice - Justitiepaleis|50.83667|4.35162|23|5|91
Lambeth Palace|51.49553|-0.11973|17|8|91
Sé do Porto|41.1428|-8.61121|11|5|90
Rathaus|48.21084|16.35732|11|5|90
Tour First|48.8888|2.25165|4||89
Washington Union Station|38.89759|-77.00616|55|5|87
Hamburg Hauptbahnhof|53.55298|10.00682|92||87
Informatikgebäude (M2)|49.78116|9.97341|126|0|87
Église Saint-Étienne-du-Mont|48.84655|2.34806|21|6|87
Aeroporto internazionale Galileo Galilei|43.69837|10.39939|18||87
Musée Rodin|48.85465|2.31592|29|3|85
Palais de Justice de Paris|48.85565|2.34461|7|5|85
Chicago Union Station|41.8787|-87.6392|54|13|84
Chicago Union Station|41.87867|-87.64041|40||84
Westminster Hall|51.49989|-0.12536|8|5|84
Hlavní nádraží|50.08345|14.43438|41|13|84
Grand Hyatt New York|40.75205|-73.97634|5|10|84
Cathédrale Notre-Dame-de-l'Assomption|49.27559|-0.70352|43|7|82
Gare d'Austerlitz|48.84177|2.36599|53|13|82
SAP Garden|48.16989|11.54099|57||78
Glasgow Central|55.85846|-4.25831|7|13|78
Helsingin päärautatieasema|60.17154|24.94142|6|13|78
Cathédrale Saint-Jean|45.76071|4.82743|10|5|77
Albuquerque International Sunport|35.04835|-106.61648|53|13|75
Bell Works|40.36509|-74.16749|4||74
Harry S Truman Presidential Library & Museum|39.10342|-94.42122|37|3|73
Estação de São Bento|41.14548|-8.60952|4|5|71
Michelob Ultra Arena|36.09061|-115.17899|131||71
Radcliffe Camera|51.75344|-1.25399|10|5|69
Westfield|51.5075|-0.22132|4|14|69
Wellcome Trust|51.52555|-0.13489|4||68
Exeter College|51.75389|-1.2555|5|5|66
Times Square–42nd Street/Port Authority Bus Terminal|40.75629|-73.98851|13|13|66
Catedral de Girona|41.98751|2.82634|6|7|60
Excel|51.50813|0.02971|4||59
Cattedrale di Sant'Agata|37.50252|15.08824|11|7|58
Winstar World Casino|33.75809|-97.13053|13||57
Stazione di Santa Maria Novella|43.77674|11.24748|28|13|56
St. Petri-Dom|53.07548|8.8091|33|5|55
Olympiahalle|48.17491|11.55003|58||55
London Bridge|51.50412|-0.08433|4|13|54
Musée de l'Air et de l'Espace|48.9472|2.43379|13|3|54
Helmsley Building|40.75439|-73.9761|9||54
Westfield Centro|51.49038|6.87894|12|14|53
Terminal 3|50.02957|8.58142|102|13|52
Hôtel de Soubise|48.86035|2.3576|15||52
David N. Dinkins Manhattan Municipal Building|40.71303|-74.00375|4||52
Stift Heiligenkreuz|48.05503|16.13133|17|5|52
Edificio E|40.44074|-3.72402|24|0|51
Schloss Mannheim|49.48368|8.46276|275|5|50
Heathrow Terminal 5|51.4717|-0.48771|73|15|49
Shedd Aquarium|41.86762|-87.61368|35||48
LBBW Landesbank Baden-Württemberg|48.78622|9.18172|5||47
Southern Cross|-37.81838|144.95237|12|13|47
Museu Paulista|-23.58558|-46.60972|121|3|46
Universität Bielefeld|52.03786|8.49346|31|0|46
Gare do Oriente|38.76782|-9.09991|95|13|46
KFC Yum! Center|38.25767|-85.75384|154||46
Monasterio de Santa María la Real de las Huelgas|42.33629|-3.72045|8|22|46
South Station|42.35075|-71.05553|6||45
St Pancras Renaissance London Hotel|51.52988|-0.1255|6|10|45
Palau Nacional|41.36839|2.15348|70||44
Cité des Sciences et de l'Industrie|48.89569|2.38797|6||43
Fontego dei Tedeschi|45.43826|12.33669|19|14|43
SMK - Statens Museum for Kunst|55.68875|12.57837|153|3|43
Hoboken Terminal|40.73516|-74.02814|6|13|42
Rathaus|53.07606|8.80799|23|5|41
Union Station|39.75323|-105.00028|36|5|40
Dworzec Wrocław Główny|51.09884|17.03655|61|13|40
Musée des Beaux-Arts de Lyon|45.76671|4.83362|4|3|40
adesso|51.50432|7.52657|37||39
Wisconsin State Capitol|43.07469|-89.38417|797|16|39
Vokzal 1853|59.90698|30.30737|35||39
Utrecht Centraal|52.0894|5.10978|20|13|38
Strasbourg|48.58509|7.73435|84|13|38
Palais des Congrès|48.87922|2.28322|10||37
Gare de Paris-Bercy-Bourgogne-Pays d'Auvergne|48.8384|2.38434|22|13|37
Dresden Hauptbahnhof|51.04039|13.73147|23|13|36
Gare de Metz|49.10953|6.17695|60|13|35
Parc des Ateliers|43.67299|4.6373|9|5|35
Hirshhorn Museum|38.88818|-77.02295|4|3|34
San Francisco Ferry Building|37.79554|-122.39343|58|5|33
Grand Hôtel-Dieu|45.7587|4.83646|12||33
Anaheim Convention Center|33.80058|-117.92031|163||32
Cathédrale Saint-Corentin|47.99562|-4.10212|19|5|32
MuseumsQuartier|48.20319|16.3586|9|16|32
Schloss Braunschweig|52.26331|10.52771|35|8|32
Basilica di Sant'Eustorgio|45.45397|9.1815|18|5|32
Kansas City Union Station|39.08527|-94.58552|51|13|31
Terminal 4|51.46008|-0.44586|7|15|31
Ogilvie Transportation Center|41.8825|-87.64049|13|13|31
Verwaltungsstelle Weihenstephan|48.39517|11.72895|142|0|30
Salesforce Transit Center|37.78912|-122.39687|75|13|30
Secaucus Junction|40.76168|-74.07474|9|13|30
Gara de Nord|44.44661|26.07442|30|13|30
Tysons Corner Center|38.9171|-77.22129|47|14|29
Université Gustave Eiffel - Bâtiment Copernic|48.83925|2.5875|134|0|29
CNIT|48.89279|2.23913|149||29
Catedral Primada de Bogotá|4.5978|-74.07507|38|7|28
Carrousel du Louvre|48.86172|2.33425|44||28
Bahnhof Alexanderplatz|52.5215|13.41123|13|13|28
Złote Tarasy|52.23006|21.00247|30|14|28
Tāmaki Paenga Hira / Auckland War Memorial Museum|-36.86075|174.77781|12|3|28
Lyon-Saint-Exupéry TGV|45.72101|5.07604|30|13|27
Estació del Nord|39.46612|-0.37745|30||26
North Station|42.3663|-71.0621|11|13|26
Meadowhall|53.41383|-1.41141|284||25
Sheraton Kansas City Hotel at Crown Center|39.0853|-94.57978|27|10|25
The Squaire|50.05269|8.56859|383||25
Sé do Funchal|32.64822|-16.90823|21|7|24
Cœur Défense|48.89082|2.24427|11||24
Victoria Tower|51.49833|-0.12536|5||24
Lulu Mall|8.51524|76.89778|4||24
Westfield Mall of Scandinavia|59.37043|18.00349|10|14|24
Oakridge Park|49.23171|-123.11867|129||23
Muhammad Ali Center|38.25832|-85.75999|103|3|23
Bikini Berlin|52.50572|13.33604|54|14|23
Museo Nacional de Bellas Artes|-34.58393|-58.39288|81|3|23
Museu de Belles Arts de València|39.47928|-0.37086|16|3|23
State Capitol Building|39.73924|-104.98485|39|16|23
State Farm Center|40.09629|-88.2359|92||22
Rīgas Centrālā stacija|56.94684|24.12011|91|13|22
西九龍中心 Dragon Centre|22.33109|114.15976|85|14|21
Universitätshauptgebäude|50.73375|7.10385|4|8|21
一號客運大樓 Terminal 1|22.31386|113.92978|37|13|21
Arenas de Barcelona|41.3763|2.1493|24||20
Back Bay Station|42.34742|-71.07531|12|13|20
22 Vanderbilt|40.7536|-73.97809|5||20
Bảo tàng Hồ Chí Minh|21.03562|105.83262|48|3|20
Bremen Hauptbahnhof|53.08313|8.81352|60|13|20
Ministère des Sports|48.82919|2.37722|24||20
No 1 Poultry|51.51332|-0.09075|5||19
Villa Volta|51.65317|5.04732|14||19
Lystslottet Oscarshall|59.91027|10.69226|19|3|19
Groninger Museum|53.21228|6.56601|15|3|19
Bahntower|52.50967|13.37502|21||19
James-Simon-Galerie|52.51993|13.39701|4|3|19
Mall of Tripla|60.19839|24.93131|18|14|19
HMS Småland|57.70943|11.95972|6|5|19
Estação Ferroviária de Porto - Campanhã|41.14878|-8.58543|4|13|19
Park Inn by Radisson Kuwait|29.13861|48.12923|7|10|19
Area15|36.13236|-115.18155|15||19
Museu de Arte, Arquitetura e Tecnologia (MAAT)|38.69594|-9.19362|28|3|18
Westfield La Part-Dieu|45.76133|4.85568|310|14|18
Portland Union Station|45.52901|-122.67677|12||18
Südbahnhof|50.09964|8.68589|9|13|18
Opry Mills|36.20319|-86.69257|21|14|18
海天中轉大樓 SkyPier Terminal|22.31761|113.944|31|13|18
École Centrale de Lille|50.60658|3.13659|11||18
Orange County Convention Center North|28.42882|-81.46198|4||17
Musée de Grenoble|45.19498|5.73261|33|3|17
Versailles-Chantiers|48.79532|2.13524|40|13|17
Abando Indalecio Prieto|43.25998|-2.92846|4|13|17
Glorietta|14.55122|121.02533|5|14|17
LAX Rental Car Center|33.95009|-118.37374|14||17
Augsburg Hauptbahnhof|48.36559|10.88633|10|13|17
Chapel of the Snows|-77.8472|166.6617|11||17
Hôtel Biron|48.8553|2.31586|29||17
Sylvia Park|-36.91596|174.84117|27|14|17
Passage Pommeraye|47.21346|-1.55964|50|5|17
Baltimore Museum of Art|39.32582|-76.61975|77|3|17
Haas-Haus|48.20836|16.37153|5|5|17
Metropolis at Metrotown|49.22643|-122.99925|114|14|17
Sankt Petri|51.18245|14.42376|19|5|17
Bundesministerium für europäische und internationale Angelegenheiten|48.20952|16.36514|4|16|17
Westfield Century City|34.05891|-118.41904|6|14|16
Les 4 Temps|48.89065|2.23784|257||16
Prudential Center|42.3471|-71.08165|13|14|16
Centre Commercial Val d'Europe|48.85554|2.77991|58|14|16
Fashion Show Mall|36.12724|-115.1716|233|14|16
Mercato di San Lorenzo|43.7766|11.2532|158|5|16
Hoofdstation|53.21094|6.56408|16|13|16
Dolphin Mall|25.78775|-80.38067|4|14|16
Schloss Wackerbarth|51.11434|13.61819|26|8|16
Monastero di San Nicolò l'Arena|37.50426|15.07934|9|22|16
Volandia|45.63046|8.70715|5|3|16
Goodman Theatre Center|41.88511|-87.62993|4||16
Boise Towne Square|43.60866|-116.27811|142||16
Alabang Town Center|14.42347|121.02979|31|14|15
Graz Hauptbahnhof|47.07223|15.41718|23|13|15
Glenbrook South High School|42.08915|-87.85133|9|2|15
Pacific Mall|43.82619|-79.30628|284|14|15
Centro Comercial Colombo|38.75476|-9.18867|394|14|15
Olympia-Einkaufszentrum (OEZ)|48.18329|11.53412|21|14|15
Graybar Building|40.7527|-73.97585|10||15
Louisville Slugger Museum & Factory|38.25686|-85.76406|26|3|15
The Forum Shops at Caesars|36.11892|-115.17582|36||14
Mainz Hbf|50.00141|8.25877|51|13|14
Château de Sceaux|48.77437|2.30011|36|8|14
Palais de Justice|49.44231|1.0924|5|16|14
Chinook Centre|50.99798|-114.07386|290||14
rise: town front|35.61223|139.62849|5||14
Manhattan Mall|40.74915|-73.98928|30||14
Rideau Centre|45.42533|-75.69126|204|14|13
The National Museum of Computing (Block H)|51.99847|-0.74368|18||13
The National Museum of Computing|51.9984|-0.74378|18|3|13
Gare de Montpellier Saint-Roch|43.60448|3.88043|46|13|13
Old College|55.94742|-3.18726|6|5|13
Gare de Rouen Rive-Droite|49.44914|1.09425|40|13|13
Szczecin Główny|53.41924|14.55202|25|13|13
Plantentuin Meise|50.9285|4.32665|9|3|13
Bahnhof Dresden-Neustadt|51.06558|13.74113|40|13|12
Louisville Slugger Field|38.25645|-85.74453|35||12
Musée des Beaux-Arts et d'Archéologie|47.24021|6.02317|69|3|12
Synchrotron Soleil|48.70921|2.145|6||12
Aubette|48.58386|7.74581|26|14|12
Estació de València - Joaquín Sorolla|39.45966|-0.38122|35|13|12
Museo Nazionale Ferroviario di Pietrarsa|40.82197|14.3202|8|3|12
Warszawa Centralna|52.22882|21.00318|152||12
Palazzo di Brera|45.47188|9.18861|137|5|12
Walter E. Washington Convention Center|38.90514|-77.02294|200||12
Braunschweig Hauptbahnhof|52.25283|10.54008|42|13|12
Alexa|52.51906|13.41579|80|14|12
Basilica de Sant Feliu|41.98798|2.82489|4|6|12
North Carolina Museum of Art|35.81052|-78.70231|14|3|12
Gare de Mulhouse-Ville|47.74234|7.34275|46|13|12
Gare de Colmar|48.07247|7.34689|14|13|12
Central High School|38.24946|-85.77041|84|2|12
The Mall in Columbia|39.21581|-76.86082|179||11
Gurnee Mills|42.38928|-87.95761|185|14|11
Bahnhof Hamm (Westfalen)|51.67835|7.80897|10|13|11
Peppermill Reno|39.49732|-119.80139|62|10|11
The Land|28.37389|-81.55255|4||11
MAR.TA Museo Archeologico Nazionale di Taranto|40.47366|17.23842|9|3|11
Universidade da Madeira|32.65891|-16.92432|451|0|11
Islamisches Zentrum Wien|48.24515|16.39775|4||11
Musée Ingres|44.01689|1.35165|47|3|11
Catedral de San José|14.55673|-90.73266|26|7|11
Westfield Southcenter|47.45889|-122.25842|204||11
Palais de Rumine|46.52354|6.63387|12|3|11
Darmstadt Hauptbahnhof|49.87263|8.63069|12|5|11
Station Leuven|50.88136|4.71569|4|13|11
CF Fairview Mall|43.77772|-79.34444|97|14|11
Mikiki|22.33358|114.19684|89|14|11
Chiesa di San Sepolcro|45.46315|9.18539|13|6|11
Tsawwassen Mills|49.0376|-123.08524|8||11
Hagen Hauptbahnhof|51.3626|7.46169|10||10
Bergen|60.39017|5.33356|7|13|10
Woodbine Mall|43.72048|-79.60008|4|14|10
Unser Lieben Frauen|53.0765|8.8077|14|6|10
Jockey Plaza Shopping Center|-12.08604|-76.97626|409|14|10
Ratskeller|53.07615|8.80735|16||10
Potomac Mills|38.64354|-77.29585|18|14|10
Galeria Krakowska|50.0676|19.94615|260|14|10
Silesia City Center|50.27073|19.00518|192|14|10
Stift Altenburg|48.64328|15.59455|14|5|10
Twelve Oaks Mall|42.49209|-83.46967|20||10
Gare ferroviaire de Chambéry - Challes les Eaux|45.57106|5.91978|13|13|10
Brickell City Centre|25.76739|-80.19357|16||10
Estación de Vigo-Urzáiz|42.23498|-8.7117|40|13|10
Bellevue Square Mall|47.61564|-122.2036|5|14|10
Göteborgs Naturhistoriska museum|57.68989|11.94943|29|3|9
CF Markville|43.86897|-79.28886|5|14|9
San Jose McEnery Convention Center|37.32896|-121.88877|299|16|9
Edmonton Expo Centre|53.56871|-113.45735|10||9
Gare de Versailles Château Rive Gauche|48.80029|2.12902|11|13|9
Dokk1|56.1535|10.21417|57||9
Gare de La Rochelle|46.15275|-1.14559|15|13|9
National Automobile Museum|39.52583|-119.80886|29|3|9
Musée de l'Arles antique|43.67272|4.61634|11|3|9
Skywalk|43.64435|-79.38361|4|16|9
Castello di Barletta|41.32115|16.28866|7|5|9
Waterfront Bremen|53.11121|8.74823|133|14|9
La Boverie|50.62747|5.5775|41|3|9
Westfield Vélizy 2|48.78118|2.22038|90|14|9
Westfield Vélizy 2|48.78263|2.22017|10|14|9
Nordstan|57.70863|11.96911|15|14|9
Die Glocke|53.07506|8.80921|93||9
Westfield Wroclavia|51.0964|17.03483|142|14|9
Westfield Sydney|-33.87011|151.20893|4|14|8
San Filippo Neri|45.06831|7.6848|25||8
Iso Omena|60.16128|24.7383|210|14|8
Centre Commercial Belle Épine|48.75659|2.37214|210||8
Národní technická knihovna|50.10393|14.39065|32|16|8
Mosquée Sidi Boumediene مسجد سيدي بومدين ⵜⴰⵎⵣⴳⵉⴷⴰ ⵏ ⵙⵉⴷⵉ ⴱⵓⵎⴷⵢⴻⵏ|34.87783|-1.28956|5||8
Gare de Brest|48.38776|-4.47957|14|13|8
Bellegarde|46.1109|5.82595|13|13|8
Oregon Convention Center|45.52828|-122.66323|102||8
Congress Center Hamburg|53.56219|9.98521|14|16|8
Swindon Designer Outlet|51.56246|-1.7974|124|14|8
Newport Mall|40.72699|-74.0376|57|14|8
Stralsund Hauptbahnhof|54.3089|13.07752|7|13|8
Bilbao La Concordia|43.25992|-2.92644|22|13|8
İTÜ Mimarlık Fakültesi|41.0411|28.98982|190|0|8
Noisebridge|37.76243|-122.41866|8||8
Brea Mall|33.91569|-117.8864|4|14|8
Caesars Forum|36.11894|-115.16619|58||8
Le Petit Trianon|48.81559|2.1096|22|3|7
Blue City|52.21288|20.95549|33|14|7
Green Park Station|51.38152|-2.36665|12|13|7
Garfield Park Conservatory|41.88684|-87.71791|11|18|7
Międzynarodowe Centrum Kongresowe|50.26614|19.02759|7||7
Saint-Gervais-les-Bains - Le Fayet|45.90644|6.70149|5|13|7
Oberstdorf|47.41083|10.27764|5|13|7
Brentwood Town Centre|49.26815|-123.00015|9||7
Gare ferroviaire de Cannes|43.55414|7.0202|25|13|7
Aberdeen Centre|49.18382|-123.13359|169||7
Gare de Saint-Denis - L'Île-Saint-Denis|48.93523|2.3459|6|13|7
Mannheim Business School Study & Conference Center (SCC)|49.48396|8.46146|20|0|7
Monastero di Santa Giulia|45.53966|10.22899|19|22|7
University of Washington|47.64981|-122.30386|6|13|7
Prefeitura Municipal de Conceição dos Ouros|-22.4123|-45.79686|19|16|7
Grand Central|52.47784|-1.89876|88|14|7
Manchester Grand Hyatt San Diego|32.70992|-117.16789|99|10|7
Praha hlavní nádraží|50.08317|14.43533|29|13|7
Gropius Passagen|52.43013|13.4552|13|14|7
Charles/MGH|42.36114|-71.07107|4|13|7
Voco Grand Central Hotel|55.85989|-4.25821|6|10|7
Amerika-Gedenkbibliothek (AGB)|52.49659|13.39251|14|16|7
Europa Passage|53.55148|9.99615|115||7
Plaza Norte|-12.00626|-77.05879|7|14|7
Kentucky Exposition Center|38.19889|-85.74175|593||7
Allan Gardens Conservatory|43.66166|-79.37508|5|5|7
Galleria d'arte moderna Ricci Oddi|45.04843|9.69204|65|3|7
Westfield Carré Sénart|48.61469|2.54784|12|14|7
Ilani|45.85338|-122.70711|34||6
Southwest High School|44.91877|-93.3241|250|2|6
Annecy|45.90204|6.12165|12|13|6
黃大仙中心南館 Temple Mall South|22.34138|114.19426|121|14|6
Riem-Arcaden|48.13229|11.69129|112|14|6
Hanes Mall|36.06944|-80.30048|26|14|6
Keystone Centre|49.83255|-99.95996|4||6
Schloss Bad Pyrmont|51.98391|9.24826|10|8|6
Mall of New Hampshire|42.95541|-71.43276|114||6
Caserne Vérines|48.86847|2.36424|10||6
Železničná stanica Košice|48.72284|21.26773|55|13|6
Briarwood Mall|42.24035|-83.74668|104|14|6
Hochschule für Musik und Theater|54.09165|12.14449|225|22|6
Melun|48.52759|2.65552|6|13|6
Viviana Mall|19.20873|72.9716|244||6
Woodlands Integrated Transport Hub|1.43681|103.78609|14||6
Italie Deux|48.8288|2.35512|66|14|6
Italie Deux|48.83022|2.35522|19|14|6
Halifax Shopping Centre|44.64923|-63.61898|119|14|6
Rogers Centre|45.42425|-75.6912|15||6
Plzeň hlavní nádraží|49.74333|13.38827|17|13|6
J B Speed Art Museum|38.21785|-85.76086|83|3|6
Santa Engracia|41.64879|-0.88284|6|6|6
Château d'Asnières|48.91052|2.29353|36|3|6
Coolsprings Galleria|35.95729|-86.81398|28||6
Mandalay Bay Convention Center|36.08895|-115.17638|357||6
Findlay Market|39.11531|-84.51906|33||6
CF Richmond Centre|49.16725|-123.13826|197|14|6
Gare de Namur|50.46905|4.86246|7|13|6
Hilton Paris Opera|48.87572|2.32548|6|10|6
Rathaus St. Johann|49.23443|6.99606|9||6
Posnania|52.39651|16.95612|150|14|6
Weinhaus Huth|52.50834|13.37486|4|14|6
Penang Sentral|5.39484|100.36536|20|13|6
Tour de Lille|50.63881|3.0759|8||6
Atlantis|47.22442|-1.63229|68|14|6
Bentall Centre|51.41182|-0.3046|35|16|6
Zuse-Institut Berlin (ZIB)|52.45574|13.29772|119||6
Ocean Plaza|50.412|30.52246|198||6
Mosteiro de Leça do Balio|41.20993|-8.62343|7|22|6
Westfield Meriden|41.55088|-72.80784|105||6
Filharmonia Pomorska im. Ignacego Jana Paderewskiego|53.12897|18.01083|6||6
Saint David's Centre|51.48005|-3.17537|60||5
Cathédrale Notre-Dame|44.13805|4.80739|30|5|5
Galerija Belgrade|44.80296|20.44533|414|14|5
Sunway Carnival Mall|5.39921|100.39825|374|14|5
Central|51.4545|-2.58441|16|6|5
Bayshore Shopping Centre|45.34732|-75.80641|145|14|5
Bremerhaven Hauptbahnhof|53.53496|8.59892|6|13|5
Tivoli Student Union|39.74524|-105.00581|714|0|5
Halles de Lyon Paul Bocuse|45.76283|4.85056|49||5
Therme Euskirchen|50.66688|6.80252|11||5
Cotswold Motoring Museum & Toy Collection|51.88478|-1.75918|7|3|5
The Kentucky Center|38.25738|-85.75904|44||5
Odysseum|43.60441|3.92091|4|14|5
NorteShopping|41.18044|-8.65603|358||5
TEG - Tirana East Gate|41.28316|19.8572|31|14|5
Oshawa Centre|43.88994|-78.87955|6|14|5
Actors Theatre of Louisville|38.25606|-85.7555|39||5
Theater und Orchester Heidelberg|49.4105|8.7034|398|16|5
Officine Grandi Riparazioni|45.06655|7.65983|16||5
Tower One & Exchange Plaza|14.55655|121.02246|9||5
Edmonton City Centre|53.54372|-113.4941|60|14|5
Columbia River Maritime Museum|46.18994|-123.82312|22|3|5
Spotsylvania Towne Centre|38.29134|-77.51387|46|14|5
Gare de Trouville - Deauville|49.35991|0.08433|14|13|5
Vancouver Mall|45.65827|-122.58369|11|14|5
Bakı Konqres Mərkəzi|40.39747|49.86541|59||5
Perry-Castañeda Library|30.28276|-97.73821|42|0|5
Normandale Community College|44.83007|-93.33173|282||5
Liffey Valley Shopping Centre|53.35306|-6.39094|5|14|5
Allee-Center|52.12999|11.63778|206||5
Polytech Paris-Saclay - Bâtiment 620|48.70891|2.17108|22|0|5
Boulainvilliers|48.85655|2.27515|10|13|5
Menlyn Park Shopping Centre|-25.78268|28.27506|27|14|5
Centro Comercial Vasco da Gama|38.76766|-9.09683|225|14|5
Paunsdorf Center|51.34862|12.47629|16|14|5
Bahnhof Jenbach|47.38857|11.77806|6|13|5
Musée de Bretagne|48.10513|-1.67468|22|3|5
Bahnhof Potsdam Griebnitzsee|52.39487|13.12836|4||5
Galeria Katowicka|50.25888|19.01689|137|14|5
hamburger meile|53.57345|10.03147|187||5
Tour Dexia|48.8912|2.24678|6||5
Chiltern Court|51.52279|-0.15691|7||5
Tourcoing|50.71677|3.16809|8|13|5
Doctor Martin Luther King Junior Library|37.33551|-121.88501|95|16|5
The Playce|52.50741|13.37412|25|14|5
Cherbourg-en-Cotentin|49.63335|-1.62107|8|13|5
Euralille|50.63732|3.07437|13|14|4
Corbeil-Essonnes|48.6141|2.47391|4|13|4
Berlin Congress Center|52.52068|13.41645|11||4
Causeway Point|1.43605|103.78601|178|14|4
Hauptbahnhof|49.94957|11.57948|6|13|4
Viva City|35.2438|136.25021|15|14|4
Les Champs Libres|48.10513|-1.67472|22|16|4
Summit Mall|41.13381|-81.61789|106||4
Ülemiste keskus|59.42159|24.79431|254|14|4
Woodland Hills Mall|36.06321|-95.88154|145|14|4
White Oaks Mall|42.93131|-81.22469|164|14|4
The Outlet Collection Seattle|47.29919|-122.24591|30||4
Dworzec PKP Zgorzelec|51.14014|15.00422|6|13|4
Palais Des Congrès de Tours|47.39165|0.69325|41||4
Uptown Theater|39.06091|-94.59106|11||4
Linda Hall Library|39.03313|-94.57928|21||4
Genting Grand|3.42329|101.79244|5|10|4
Southcentre Mall|50.95261|-114.06621|221||4
Guildhall|51.3821|-2.35869|4||4
Pforzheim Hauptbahnhof|48.89368|8.70304|5|13|4
Minto|51.19483|6.43843|15||4
Centre Alma|48.08321|-1.67961|142|14|4
Harold B. Lee Library|40.24913|-111.64924|42||4
TUM School of Engineering and Design|48.26573|11.66927|3246|0|4
Merrion Centre|53.80181|-1.5439|89||4
Staatliches Naturhistorisches Museum Braunschweig|52.27524|10.52946|43|3|4
Frazier History Museum|38.25789|-85.76446|51|3|4
Meadowood Mall|39.47424|-119.78253|110||4
Seawolf Sports Complex|61.19002|-149.82794|77|0|4
Palais Saint-Pierre|45.76683|4.83362|4||4
Avenue Foch|48.87087|2.27554|6|13|4
Pasing Arcaden|48.14781|11.46388|154|14|4
Ospedale dell'Angelo|45.51341|12.22302|29|11|4
St. Laurent Shopping Centre|45.42201|-75.63931|199|14|4
Parkway Parade|1.30138|103.90529|280|14|4
Kemper Museum of Contemporary Art|39.04633|-94.58504|18|3|4
EineWeltHaus|48.13793|11.55294|60|16|4
Pereire - Levallois|48.88543|2.29806|9|13|4
Place d'Orléans|45.47836|-75.51636|153|14|4
Hyatt Regency San Francisco Airport|37.5938|-122.36537|71|10|4
Limbecker Platz|51.4583|7.00598|25|14|4
Edmonds Station|47.81106|-122.38433|8|13|4
Rosengårdcentret|55.38374|10.42641|129|14|4
Harlem-Irving Plaza|41.95516|-87.80849|8|14|4
Grand'Place|45.15768|5.73138|180|14|4
Grand'Place|45.15801|5.72674|110|14|4
Gare de Vierzon-Ville|47.22657|2.05992|5|13|4
Florey Building|51.75083|-1.2431|6||4
Runcorn Shopping City|53.32762|-2.69791|87|14|4
Bellis Fair Mall|48.78602|-122.49066|10|14|4
Meadows Mall|36.17226|-115.19663|76|14|4
Åbo Svenska Teater|60.45072|22.26596|4|21|4
LOOP5|49.89214|8.60666|177|14|4
Kauppakeskus Zeppelin|64.90213|25.53809|88|14|4
LeRoy & Lucile Melcher Hall|29.721|-95.33943|91||4
Europark|47.81565|13.0073|65||4
Cloverdale Mall|43.63169|-79.55514|32|14|4
Mairie de Paris Centre|48.86388|2.36177|12|16|4
Kouvolan matkakeskus|60.86632|26.70493|11|13|4
Z-Bau|49.43012|11.0942|7||4
Oslo Østbanestasjon (Oslo Ø)|59.91073|10.75146|11|13|4
Magnolia Park|51.11913|16.98955|159|14|4
Polygone|43.60831|3.88485|77|14|4
Diocesan Shrine of Nuestra Señora dela Soledad de Porta Vaga|14.48006|120.90112|8|6|4
Queensgate Shopping Centre|52.574|-0.24472|150||4
Gare d'Avenue Henri-Martin|48.86439|2.27213|9|13|4
Allee|47.47508|19.04919|110|14|4
The Pen Centre|43.13595|-79.22442|9|14|4
Mid City Mall|38.23479|-85.7177|4||4
Nový Smíchov|50.07315|14.40216|212|14|4
Southland Center|42.20032|-83.25444|94||3
Shoppers World Brampton|43.66618|-79.73758|7|14|3
State Library of Western Australia|-31.94897|115.86057|8|16|3
Centre del Carme de Cultura Contemporània|39.47992|-0.37887|16||3
Hakaniemen kauppahalli|60.18007|24.95134|5|5|3
Westgate Center|37.29226|-121.98854|19|14|3
Galeria Bałtycka|54.3826|18.60081|222|14|3
West Valley Mall|37.75957|-121.45798|100||3
Devonshire Mall|42.27468|-83.00193|4|14|3
Le Phare|45.58368|5.89975|4||3
KÖKI Bevásárlóközpont|47.46284|19.14675|50|14|3
East Towne Mall|43.12521|-89.30533|88||3
İzmir Optimum|38.33785|27.13474|88||3
Ambérieu-en-Bugey|45.95398|5.34234|5|13|3
Carl Benz Center|48.79296|9.22999|4|5|3
Festival Place|51.2653|-1.08622|55||3
Euroma2|41.81709|12.45942|389||3
Galaxy|53.43384|14.55636|7|14|3
BMO Nesbitt Burns Wealth Management|45.50253|-73.57129|33||3
Gyle Shopping Centre|55.93875|-3.31397|56|14|3
Palais Vest|51.61312|7.19986|167|14|3
Louisville Free Public Library|38.24477|-85.75779|79||3
Lewisham Shopping Centre|51.46172|-0.01175|8|14|3
Rhein-Center Köln-Weiden|50.93721|6.83533|179|14|3
Biblioteca Pública de València. Pilar Faus|39.47037|-0.38176|12||3
The Empire Mall|43.51057|-96.77575|7|14|3
Kista Galleria|59.40317|17.94452|71||3
Stratford Centre|51.54172|-0.00009|55|14|3
Vlakové nádraží České Budějovice|48.97431|14.48812|6|13|3
Lansdowne Centre|49.17557|-123.13257|133||3
Luma Arles|43.67421|4.63682|9||3
Andrés Pico Adobe|34.26861|-118.46549|29|3|3
Galeria Kazimierz|50.05349|19.95548|70|14|3
People's Palace|51.5231|-0.04101|6|0|3
Adelaide Arcade|-34.92346|138.60386|79|14|3
Gay's Arcade|-34.92344|138.60414|24|14|3
Hôtel de Coulanges|48.8577|2.36024|4||3
Les Promenades Gatineau|45.47585|-75.69702|147|14|3
East Side Mall|52.50616|13.44664|6|14|3
Dworzec PKP Dąbrowa Górnicza|50.33006|19.18529|6|13|3
Vintage Faire Mall|37.68874|-121.05413|66|14|3
Ernst-August-Galerie|52.37784|9.73801|141|14|3
Westfield|-35.23844|149.0651|21|14|3
NorthTown Mall|47.70243|-117.40896|98|14|3
Qwartz|48.92563|2.32902|87|14|3
Marché Couvert Saint-Quentin|48.87692|2.35504|39|14|3
The Forge Shopping Centre|55.85354|-4.20025|109||3
Complejo Museográfico Provincial Enrique Udaondo|-34.56308|-59.12202|47|3|3
Löhr-Center|50.35857|7.59106|147|5|3
Ettlinger Tor|49.00661|8.40215|140|14|3
Ostschweizer Fachhochschule, Campus St. Gallen|47.42296|9.36742|387|0|3
Sihlpost|47.3773|8.53526|100||3
Kentucky Science Center|38.25765|-85.76256|67|3|3
Fort Wola|52.22387|20.92644|69|14|3
Nicosia Mall|35.13417|33.279|138|14|3
Neue Universität|49.41019|8.7067|240|0|3
Emser Therme|50.33251|7.71322|83||2
Tour Bell Média|45.50223|-73.57266|48||2
Grand Arcade|52.20413|0.12164|61|14|2
Almada Forum|38.66|-9.17521|227|14|2
Vaňkovka|49.18783|16.61478|124|14|2
Cataraqui Centre|44.25634|-76.57182|112|14|2
Hallen am Borsigturm|52.58465|13.28613|112|14|2
Carlingwood Shopping Centre|45.3731|-75.76902|119|14|2
INESC TEC (S)|41.17943|-8.59525|116|16|2
Centrum Serenada|50.08804|19.98577|45||2
Dwinelle Hall|37.87072|-122.26063|20|0|2
Hospital de Santa Caterina|41.96957|2.79707|48|11|2
Europa-Galerie|49.23965|6.98928|54|14|2
Lion Yard|52.20484|0.12089|57|14|2
Köln Arcaden|50.93838|6.99737|51|14|2
Westfield Albany|-36.72862|174.7088|89|14|2
Centre Jaude|45.77501|3.08298|79|14|2
Diagonal Mar|41.4097|2.21658|104|14|2
Grand Portet|43.5335|1.40372|90||2
Polytech Lyon|45.77937|4.86816|113|0|2
Kentucky International Convention Center|38.25435|-85.75532|124||2
FORUM Duisburg|51.43201|6.76888|82|14|2
Mānawa Bay|-36.99666|174.80308|121|14|2
Museo de artes plásticas 'Eduardo Sívori'|-34.56892|-58.41787|26|3|2
Thrill house family entertainment center|37.7483|-88.97776|23||2
Shopping Splau|41.34743|2.07792|135|14|2
Kauppakeskus Veturi|60.8767|26.65199|85|14|2
Billings Bridge Shopping Centre|45.38578|-75.67783|90|14|2
Palazzo dell'Accademia delle Scienze|45.06849|7.68417|98||2
The Icon|48.18626|16.3768|39||2
Castle Court Shopping Centre|54.60085|-5.93254|21|14|2
Rocca al Mare kaubanduskeskus|59.42665|24.65159|137|14|2
OC Flora|50.07878|14.46111|152||2
Mosteiro de San Clodio|42.36735|-8.11499|49|10|2
J. Wayne Reitz Union|29.64622|-82.34788|44||2
Quadrant Shopping Centre|51.61818|-3.94505|25||2
Docks Vauban|49.49018|0.13005|61||2
Lurdy Ház|47.47093|19.08417|93|14|2
Shopmark|47.4631|19.12912|86|14|2
Haymarket Centre|52.63672|-1.13158|77||2
TU Wien, Hauptgebäude|48.19854|16.36982|1080|0|2
Spokane Valley Mall|47.67354|-117.2069|102|14|2
Louisville Metro Hall|38.25456|-85.75943|75||2
Nakupovalni center Citypark|46.06768|14.54607|254|14|2
Corvin Plaza|47.48596|19.07329|37||2
Museu Valencià de la Il·lustració i de la Modernitat|39.46959|-0.38123|22|3|2
Centre commercial Place des Halles|48.58661|7.74151|125|14|2
Rákóczi téri Vásárcsarnok|47.49298|19.07325|78|14|2
Schloss Lieberose|51.98799|14.30304|33|8|2
Glacis-Galerie|48.39323|10.00388|102|14|2
Marché Beauvau|48.84904|2.37775|36||2
Edificio A|40.4406|-3.72495|332|0|2
La Plateforme - Centre d'information sur les projets urbains|45.18958|5.73328|53|3|2
KIT-Bibliothek|49.01116|8.41674|108|0|2
Duale Hochschule Baden-Württemberg Karlsruhe|49.02621|8.38522|52|1|2
Kauppakeskus Willa|60.6318|24.86439|124|14|2
Luisencenter|49.8718|8.65157|58|14|2
Domina Shopping|56.96644|24.16281|180|14|2
Riverside Market|-43.53391|172.634|45|14|2
Boone Mall|36.20156|-81.66815|31|14|2
Louisville City Hall|38.25462|-85.76058|33||2
Convento|34.27294|-118.46214|56|5|2
Palazzo dell'Ambrosiana|45.46338|9.1857|21||2
Port Łódź|51.70334|19.41437|171||2
Kristiine keskus|59.42662|24.72414|173|14|2
Beffroi|48.81945|2.31983|30|16|2
Facoltà di Ingegneria|44.48762|11.32968|62|0|2
Westfield Manukau City|-36.99128|174.88141|150|14|2
Forum Mittelrhein|50.35793|7.59626|86|5|2
Ohio Union|39.99767|-83.00865|32|0|2
Altice Forum|41.54058|-8.4233|242|16|2
CH Rondo|53.12405|17.98473|58||2
Escuela de Ingeniería y Arquitectura|41.68361|-0.88736|138|0|2
Carré Jaude 2|45.77478|3.08085|65|14|2
Länsiterminaali 2|60.14964|24.91433|20||2
ParkShopping|-15.8336|-47.95539|127||2
Meridian Mall|-45.87001|170.50503|35|14|2
Edifício Cental|41.14549|-8.6008|37||2
Facultad de Matemática, Astronomía, Física y Computación (FaMAF)|-31.43813|-64.19354|76||2
Entresse|60.20336|24.65876|31||2
Faculdade de Engenharia|-21.77788|-43.37293|77|0|2
Summit Middle School|49.2955|-122.80645|24|2|2
Place d'Arc|47.90813|1.90551|73|14|2
Libero Katowice|50.22419|18.98698|96||2
Centre Saint-Sever|49.43083|1.08372|108|14|2
Herman Teirlinckgebouw|50.86622|4.35012|46|16|2
The Palms Shopping Centre|-43.50657|172.66437|74|14|2
Daniels College of Business|39.67752|-104.9599|156|0|1
Yaohan Centre|49.18631|-123.13345|94|14|1
ČVUT budova T9|50.1051|14.38975|69|0|1
Terminal de Ómnibus Córdoba|-31.42257|-64.17526|48|13|1
Châteaufarine|47.21492|5.94663|118|14|1
Docks 76|49.44601|1.06552|79|14|1
Bayfair Shopping Centre|-37.67455|176.22335|119|14|1
J. Martin Klotsche Center|43.07942|-87.8795|168|0|1
Rhein-Neckar-Zentrum|49.5264|8.56413|56|14|1
Centre commercial Beaulieu|47.20532|-1.53506|134|14|1
Bruuns Galleri|56.1491|10.20491|68|14|1
Origo One|56.94736|24.12227|50|14|1
Aupark|48.71783|21.26304|191|14|1
University of Colorado Denver Business School|39.74754|-104.99837|346|0|1
Rathaus Galerie Essen|51.45732|7.01551|62|14|1
Bytový dům Arnika|50.05717|14.4962|22||1
Northlands Mall|-43.49276|172.60975|122|14|1
Chirnside Park Shopping Centre|-37.75697|145.31285|41|14|1
DEZ|47.26258|11.43087|93|14|1
Nordkraft|57.04651|9.93228|30||1
Galeria Copernicus|53.02484|18.63875|127|14|1
Forum City Mülheim|51.42911|6.88632|115||1
Hazeldean Mall|45.30236|-75.87793|35|14|1
Hörsaalzentrum|51.02879|13.73004|179|0|1
Shopping Cidade do Porto|41.15488|-8.62974|39||1
Optima|48.69508|21.23868|192|14|1
ArrábidaShopping|41.1414|-8.63677|204|14|1
National Charkha Museum|28.6313|77.21789|99|3|1
Les Halles|47.39185|0.68081|45|14|1
MadeiraShopping|32.65937|-16.95059|110|14|1
El Boulevard|42.86206|-2.66817|26|14|1
VIVO!|50.05315|14.51748|22|14|1
Sirkus Shopping|63.43617|10.45567|109||1
University of Strathclyde Library|55.86351|-4.24039|204||1
Swansea Market|51.61935|-3.94488|106||1
Palais des Congrès|50.63013|5.57455|38||1
Rotmain-Center|49.94581|11.56972|83|14|1
Priory Meadow Shopping Centre|50.85735|0.58062|40|14|1
palác Alfa|49.19464|16.61005|25||1
Atrium Saldanha|38.73284|-9.14469|107||1
Branford Price Millar Library|45.51154|-122.68612|163|0|1
Centrum Handlowe Plaza Sosnowiec|50.27507|19.12789|22||1
Fraunhofer-Institut für digitale Medientechnologie|50.68361|10.93221|26|0|1
Schwarzwald-Baar-Center|48.0817|8.49964|27|14|1
Nakupovalno središče Europark Maribor|46.55347|15.65265|58|14|1
Business Instructional Facility|40.10358|-88.23096|82|0|1
Royal Priors|52.29123|-1.53459|39|14|1
Altes Stadion|49.01117|8.41461|62||1
Arkaden|57.70629|11.96933|30|14|1
Halle Sainte-Claire|45.1908|5.73084|26|5|1
Kennedy Arkaden|57.04196|9.91888|27|14|1
Urząd Miasta Chorzów|50.29764|18.953|99||1
The Malls|51.26692|-1.08782|29||1
Alte Mensa|51.02673|13.72664|150|1|1
Facultad de Informática|40.4528|-3.7335|70|0|1
Istituto Tecnico Commerciale "Paolo Sarpi"|45.4389|12.3463|58|2|1
Cassovia|48.69605|21.25151|79||1
Nowa Stacja|52.16533|20.79289|112|14|1
Obchodní Centrum Zahradní Město|50.05696|14.50779|45|16|1
École publique d’ingénieurs de la santé et du numérique|48.79496|2.44368|31|2|1
Aleja|46.07824|14.48365|151|14|1
Iso-Myy|62.60197|29.76313|24|14|1
Galleria|53.55254|9.98967|25||1
Església Arxiprestal de Sant Joan Baptista|41.28407|1.24702|24|6|1
Château du Charmois|48.66823|6.1742|44|8|1
CH Platan|50.31175|18.78869|83||1
J Erik Jonsson Engineering Center|42.72957|-73.68029|155|0|1
Ekstrom Library|38.21687|-85.7604|127||1
Technologie für Brauerei 2|48.39494|11.72813|36|0|1
Pestalozzianum|47.37766|8.53443|121|2|1
Galerie Opéra|50.64299|5.57131|49|14|1
Katholische Akademie Schwerte|51.45784|7.55159|94||1
Åbybadet|57.64658|11.99582|22||1
Solsiden|63.43483|10.41208|45|14|1
Plaza Madeira|32.64772|-16.91403|83|14|1
UAA/APU Consortium Library|61.19076|-149.81807|226||1
Marktplatz-Center|52.53796|13.60548|142|14|1
Storcenter Nord|56.17046|10.18847|62|14|1
Centro Comercial El Ferial|40.24164|-3.75626|58|14|1
Maunula-talo|60.23111|24.9332|57||1
Centre Point Sabah|5.97829|116.07183|183|14|1
Fórum Madeira|32.63653|-16.94343|75|14|1
Palazzo Martinengo da Barco|45.53464|10.22603|48|16|1
Obchodní centrum Krakov|50.12766|14.41839|110||1
Palazzo Fibbioni|42.3507|13.40028|72|8|1
Tarup Center|55.40912|10.33835|41|14
Vancouver Community Library|45.62849|-122.66883|139
Jussintori|60.63091|24.8611|36|14
Neutor Galerie|51.5617|6.74007|122|14
K' Store|45.1883|5.72037|57|14
Bazar Vest|56.16354|10.13356|113|14
Elins Esplanad|58.40517|13.85602|41|14
Krona|59.66465|9.64402|184|0
Trefftz-Bau|51.02829|13.73537|99|0
Godsbanen|56.15365|10.19412|28
Crescent Hill Branch Library Louisville Free Public Library|38.25448|-85.69115|22
Alandica|60.10088|19.94414|39
Smith Memorial Student Union|45.51182|-122.6843|185|0
Neue Mitte|50.9288|11.58458|36
Plaza Centrum|62.60334|29.76215|32|14
Veri Center|56.1889|10.21534|21|14
Halles Laissac|43.6061|3.87662|24
GaiaShopping|41.11799|-8.62117|93|14
Sanct Mathias Centret|56.44871|9.40487|41
Rancho de San Rafael headquarters|35.26726|-105.9697|20
Sædding Centret|55.49752|8.40513|29|14
Viby Centret|56.12998|10.16137|31|14
CITY Shopping Center|50.27918|57.19574|32|14
Marktkarree|51.11067|6.95015|29
Biblioteca comunale Giulio Einaudi|44.7688|10.7798|22|16
Changi Airport Terminal 1|1.36271|103.99108|597
Cour Puget|48.86173|2.33683|41
International Terminal Main Hall|37.61568|-122.38905|258|13
Nürnberg Hauptbahnhof|49.44619|11.08187|63|13
MITCOE|18.51937|73.81493|33|0
MITCOE|18.51937|73.81493|33|0
Westbahnhof|48.1968|16.33768|56
Terminal 1|41.97884|-87.90648|170|15
CascaiShopping|38.738|-9.39962|93|14
Millenia Walk|1.29264|103.85932|61
Karlsruhe Hauptbahnhof|48.99397|8.40052|33|13
Sittkoff|60.09904|19.94311|20
K épület|47.48146|19.05553|1046|0
Harvey Milk Terminal 1|37.61309|-122.38489|204|13
Terminal 3|37.61907|-122.3871|216|13
Terminal 1|48.68985|9.19282|22|13
Hauptgebäude|49.00942|8.41217|199|0
Terminal 2|37.61696|-122.38265|115|13
Cour Visconti|48.86|2.33586|32
Deerfield Hall|43.55043|-79.6663|48|0
Terminal 3 (Building #8)|41.9768|-87.90091|178|15
Marktplatz Galerie Bramfeld|53.61229|10.07599|71|14
San José State University Main Campus|37.33513|-121.88122|103
Terminal 2 (Building #4)|41.97653|-87.90506|86
Hansee Hall|47.66078|-122.30653|32
Shopping Recife|-8.11903|-34.90489|494
Médiathèque Jules Verne|48.66313|6.17288|51|16
Bernie Wolfe Community School|49.89037|-97.04337|125
Denver Tramway Building|39.74568|-104.99902|102
Motel One Wien Westbahnhof|48.19753|16.33763|25|10
Lurup Center|53.5919|9.87406|50|14
Palác Pardubice|50.03714|15.76862|22|14
Le Cardo|48.57719|7.74713|432|0
Galerie Roter Turm|50.83378|12.92102|76|14
Országos Műszaki Információs Központ és Könyvtár|47.4809|19.05441|85|0
Azoka plaza|42.84435|-2.66705|39|14
Wolf-Ferrari-Haus|48.06497|11.66554|35
Zentrales Hörsaal- und Seminargebäude|50.81352|12.9292|67|0
Centre commercial Aushopping Avignon|43.98249|4.88064|107|14
TiBARG Center|53.62264|9.95249|52|14
Wolkenspange|48.19602|16.33818|20
Greenbriar Middle School|41.39606|-81.77387|56|2
Schloss-Arkaden|52.26386|10.52867|191|14
LloydMall|53.27674|-110.01273|49|14
Domino's Farms Office Park|42.31787|-83.68277|33
Architektur|49.01115|8.41107|277|0
F épület|47.47989|19.05432|106|0
Eidelstedt Center|53.60722|9.90509|31|14
Toppen Shopping Centre|1.55294|103.79781|31|14
Luchtvaart- en Ruimtevaarttechniek|51.99022|4.37545|84|0
Ermafa Passage|50.83839|12.90781|29|14
Aushopping Val de Fontenay|48.85419|2.48481|36|14
Broen Shopping|55.46574|8.45822|232
Stuttgart Marriott Hotel Sindelfingen|48.70668|9.02158|92|10
Blue Mountains Cultural Centre|-33.71397|150.31041|57|16
Søauditorierne|56.16686|10.20546|28|0
Adolf-Ferdinand-Weinhold-Bau|50.81393|12.92842|26|0
Saint Andrews|52.14652|-0.4565|28|6
Stadthalle|48.57182|7.81129|21|16
Le Coudoulet|44.12107|4.83895|61|14
CoLab Apartments|39.73927|-105.00585|3930
TUM Department Chemie|48.26881|11.66969|1433|0
Università Sapienza di Roma - Facoltà di Ingegneria|41.89349|12.4935|1214|0
Hauptgebäude|48.14885|11.56793|800|0
North Classroom|39.74517|-105.00227|736|0
TUM Physik I|48.26713|11.67591|731|0
Palash Nivas (Old Boys Hostel)|17.445|78.34596|721
Rosenhill|59.61894|16.54064|714
Science Building|39.74424|-105.00162|670|0
CU Denver City Heights Residence Hall and Learning Commons|39.74602|-105.00352|644
Thierschbau|48.14847|11.5663|578|0
U-Trakt|48.15029|11.5683|536|0
Wienandsbau|48.1493|11.56694|534|0
Facoltà di Lettere e Filosofia|41.90235|12.51575|521
Q épület|47.4734|19.05991|519|0
Engeineering and Science Building|25.31236|55.49021|508|0
Wirtschaftswissenschaften|48.14987|11.56691|506|0
Denver Health Main Hospital (Pavilion A)|39.72815|-104.99095|495|11
I épület|47.47263|19.06006|494|0
Museo dell’Arte Classica - Gipsoteca|41.90241|12.51575|490|3
Health, Science, and Technology Building (HST)|40.60959|-75.37656|469|0
CU Anschutz Health Sciences Building|39.74512|-104.84149|453
Willers-Bau|51.02886|13.73368|451|0
Van DoorenVeste|53.24121|6.53256|448|0
Andreas-Pfitzmann-Bau|51.02546|13.72293|445|0
Administration Building|39.74178|-105.0092|434|0
CU Denver Student Commons Building|39.74658|-105.00227|417|0
Plaza Building|39.74404|-105.005|408|0
Aulas (B)|41.17755|-8.59628|407|0
Informatikbau|49.01412|8.41983|401|0
FB Physik|52.45602|13.29516|397|0
Piedmont Triad International Airport|36.10471|-79.93573|396
Hyatt Regency Minneapolis|44.97068|-93.27831|389|10
Discovery Park|33.25394|-97.15276|381|0
Arts Classroom|39.74272|-105.00393|379|0
Mälardalens universitet|59.61753|16.54198|375
MSU Jordan Student Success Building|39.74573|-105.00773|375|0
Computer Science & Engineering|32.88184|-117.23371|372|0
King Center|39.7437|-105.00613|372|0
Faculté de médecine Rockefeller|45.74123|4.88116|363|0
Mälardalens Universitet|59.37361|16.51007|361|0
Haus Bauwesen (D)|52.54513|13.35527|359|0
Jewel Changi Basement|1.36027|103.98977|357
Lynx Crossing|39.74221|-105.01233|353
JCTC Vocational Technology Institute|38.24808|-85.75383|347|0
Elektro- und Informationstechnik|48.2657|11.66262|340|0
Kollegiengebäude Mathematik|49.01108|8.40913|339|0
Bâtiment D|48.39844|-4.49707|331|0
Forschungszentrum Umwelt|49.0155|8.42036|327|0
Kollegiengebäude am Ehrenhof|49.01023|8.41181|325|0
Sportinstitut 40.40|49.01588|8.41613|325|0
Central Classroom|39.7422|-105.00232|323|0
CCD Cherry Creek Building|39.74115|-105.00132|323|0
Hubbard Hall|37.72056|-97.29339|309
Recknagel-Bau|51.02799|13.73401|307|0
SpringHill Suites by Marriott Denver Downtown|39.74723|-105.00419|303|10
UMK Wydział Fizyki, Astronomii i Informatyki Stosowanej|53.01731|18.603|299|0
Molinaro Hall|42.64695|-87.85596|297
Kollegiengebäude am Zirkel|49.01229|8.40804|296|0
UGA Main Library|33.95404|-83.37375|293
Pavilón G|48.14928|17.06951|290|0
Tarrant County College Southeast Campus|32.63924|-97.07177|290|1
Centro Comercial da Portela|38.78242|-9.1112|287
Concourse B|41.97938|-87.90597|284|15
Physik-Hochhaus|49.01295|8.4111|283|0
American Printing House for the Blind|38.25763|-85.71416|279
Indooroopilly Shopping Centre|-27.49959|152.97295|272|14
Lindquist Hall|37.71984|-97.29286|271|0
JCTC Allied Health Building|38.24787|-85.75395|267|0
Electrotecnia & Informática (I)|41.17819|-8.59521|265|0
Aulario|42.80044|-1.63665|265|0
Civil (G)|41.17823|-8.59599|264|0
AdventHealth Castle Rock Hospital|39.40533|-104.88439|263|11
Bâtiment C|48.39867|-4.49646|262|0
Chemie-Turm III|49.01144|8.4139|261|0
Community Commons|39.67889|-104.9633|261|0
Rhatigan Student Center|37.71797|-97.29445|261|0
Materialprüfamt|48.15016|11.56928|257|0
Maison du don – Strasbourg|48.57592|7.75105|253|16
Kollegiengebäude Bauingenieurwesen III|49.01412|8.42083|253|0
Southwest High School|44.91877|-93.3241|250|2
Ahlberg Hall|37.71685|-97.29279|247
The Moor Market|53.37533|-1.47297|246
Pantanal Shopping|-15.57657|-56.07216|244
Westfield Kotara|-32.94235|151.71113|244|14
West Classroom|39.74208|-105.00313|243|0
Chemie-Turm II|49.01192|8.41435|242|0
von-Gerber-Bau|51.0282|13.73192|242|0
Belknap Academic Classroom Building|38.21549|-85.7575|240|2
TAFE SA|-35.01119|138.571|238
CU Denver Building|39.74669|-104.99953|238|0
Бизнес-центр "AFI2B"|55.77493|37.58474|236
CCD Confluence Building|39.74137|-105.00513|235|0
Haus Z|53.5405|8.58357|233|0
OST RJ Gebäude 1|47.22333|8.81755|231|0
Akropole Alfa|56.98266|24.2037|231|14
Shopping RioMar|-8.08599|-34.89448|229
Verwaltungsgebäude|49.00947|8.41217|228|0
O27|48.42291|9.95723|228|0
Sąd Okręgowy w Poznaniu|52.41389|16.9278|227|16
Lavina Mall|50.49555|30.36049|227
Корпус «G»|55.7533|37.6485|227|0
Flinders University at Tonsley|-35.00796|138.57201|226
Boyd Graduate Research Center|33.94597|-83.37506|226|0
Altes Maschinenbaugebäude|49.00998|8.41324|225|0
City Mall|41.72388|44.73767|224|14
Academic Building|32.40865|-111.02051|223|2
Pavilion|43.08026|-87.87949|222
MSU Denver Aerospace and Engineering Sciences Building|39.74507|-105.00871|221|0
Shopping Guararapes|-8.16775|-34.91907|220
Mangabeira Shopping|-7.16205|-34.8305|220
FB Wirtschaftswissenschaft|52.44707|13.28088|218|0
Centrum Handlowo-Rozrywkowe Manufaktura|51.77903|19.44391|218|14
Gare Montparnasse - Hall 1|48.84088|2.32009|216|13
Paseo de las Flores|9.98497|-84.11153|215
Mercado "El Tepetate"|20.60291|-100.39664|214
La Plaza Mall|26.18572|-98.23652|214
North Shopping Fortaleza|-3.73494|-38.56623|213
Quicentro Shopping|-0.17628|-78.47927|213
Landwirtschaftsbau|48.14918|11.56626|212|0
E épület|47.47777|19.05746|212|0
314 New Technologies|-32.00729|115.8959|212|0
Maximo|41.80772|12.48579|211
Auraria Library & Media Center|39.74338|-105.00292|211
ТЦ «Hollywood»|51.51546|31.30626|210
Корпус «D»|55.75347|37.64831|209|0
Casuarina Square|-12.37505|130.88109|209
Dunwoody College of Technology|44.97288|-93.29012|209|1
Fachbereich Mathematik und Informatik|52.45598|13.29712|206|0
Ambience Mall|28.54117|77.15491|206|14
Il Globo|45.62184|9.47452|204|14
Megapolis Outlets|8.97644|-79.51794|204
Centre commercial Grand Littoral|43.3639|5.34951|203|14
KGS-Rastede|53.24412|8.19646|203|2
Altes Bauingenieurgebäude|49.01031|8.41555|202|0
SM City Batangas|13.75569|121.06896|195|14
Ezra Taft Benson Agriculture & Biological Science Building|43.81544|-111.78303|194|0
Good Shepherd Rehabilitation – Hyland Center|40.59265|-75.46377|194|11
Toepler-Bau|51.02746|13.72589|193|0
SPAR Central|-29.81996|30.86161|193
Uberlândia Shopping|-18.95748|-48.27774|190
HAW Kiel - C12|54.33054|10.17932|190|0
Gebäude N|48.33304|10.89778|190|0
Centrum Handlowe Janki|52.13532|20.89074|190|14
Alfred-Rühl-Haus|52.43231|13.5339|189|0
Civil Norte (H)|41.17884|-8.59579|188|0
Braconnier|45.78143|4.8672|188|0
Graham Student Union|35.91027|-79.04752|188
Frank Porter Graham Student Union|35.91027|-79.04752|188|0
Química (E)|41.1783|-8.59689|187|0
Centre Commercial Grand Quartier|48.13684|-1.69544|187|14
Haus Gauß (B)|52.54327|13.35069|187|0
IBM Technology Campus|48.65507|8.94918|186
Hinds University Center|35.31122|-83.18281|183|0
Alte Aktienspinnerei|50.84157|12.92698|181|0
Driftmier Engineering Center|33.93882|-83.37495|180|0
MarShopping|41.20889|-8.6872|179
Allgemeines Verfügungsgebäude|49.0157|8.41956|177|0
WF-EX-2 Fakultät Informatik|52.17897|10.55941|177|0
Villa Cristina|43.7983|11.25332|177|0
KazanMall|55.76887|49.14869|176|14
Institutsgebäude Nachrichtentechnik|49.01284|8.40949|175|0
R épület|47.47897|19.05896|175|0
J. Willard Marriott Library|40.76248|-111.84618|175|0
Centrum Geo-Info-Hydro|51.11376|17.06229|174|0
Tiare Shopping|45.8653|13.42965|173
AEON Mall Long Biên|21.02713|105.89938|173|14
Haus Beuth (A)|52.54518|13.35155|172|0
Monitoimitalo Jokisydän|67.33203|23.79533|172|2
FB Geowissenschaften|52.45781|13.3107|171|0
Departamento de Ciência de Computadores - FC6|41.15222|-8.64096|169|1
Vincom Mega Mall Smart City|21.00589|105.75439|169
Camará Shopping|-8.0163|-34.97764|168
Centrum Handlowe "Klif"|54.47471|18.55216|167|14
Dirac|45.78369|4.86726|166|0
Hochvolthaus|48.15055|11.5674|165
Administração (A)|41.17811|-8.59777|164|0
Bâtiment C|48.40044|-4.50158|164|0
Institut für Industrielle Informationstechnik (IIIT)|49.02184|8.36619|164|0
Chemie-Flachbau|49.0124|8.41382|164|0
FB Rechtswissenschaft|52.44781|13.28173|163|0
Mecânica (L)|41.17815|-8.59467|161|0
CU Denver Lawrence Street Center|39.74604|-104.99922|161|0
North Point High School|38.83071|-90.90254|161|2
FB Informatik|51.49386|7.42034|160|1
Paphos International Airport|34.71229|32.4888|159|13
Chemistry Building|43.07504|-87.8847|159|0
Hartford Building|38.24674|-85.75279|158|1
A22 - Licence Sciences et Technologies|44.80743|-0.59907|157|0
Cassiopeia|57.0123|9.99117|156|0
Heizkraftwerk|48.14855|11.56659|156|0
FB Biologie, Chemie, Pharmazie|52.45356|13.29429|156|0
Lot A|41.97826|-87.90339|156
Bâtiment A|48.40095|-4.50174|155|0
Physik-Flachbau|49.01258|8.41064|154|0
Gare du Nord|48.88093|2.35536|153|13
ParkShoppingSãoCaetano|-23.62593|-46.5801|152
CY Cergy Paris Université - Les Chênes|49.03882|2.07411|152
Robertson Library|46.25553|-63.13823|151
Verwaltungsbau|48.14873|11.56839|151|0
International Boarding Area G|37.61769|-122.39107|151|13
McKinley Hall|37.71768|-97.29589|151|0
Bloco A|-2.53124|-44.22524|150|0
Zuidplein|51.8867|4.48994|150
Kollegiengebäude 70.03|49.02239|8.434|150|0
Edificio 13 – Trifoglio|45.47998|9.22818|150|0
Humanities - H Building|33.79614|-117.76586|150|2
Niles Trammel L.R.C. Building (B)(2)|25.6745|-80.37294|150|1
Minas e Metalurgia (F)|41.17827|-8.59651|149|0
V01 - Verwaltung|53.14893|8.18213|149
Wien Hauptbahnhof|48.18506|16.3778|149|13
Park Shopping São Caetano|-23.62591|-46.5799|148
Haus K|53.54003|8.58309|147|0
Polo Fibonacci, edificio B|43.72084|10.40775|147|0
CH Jantar|54.45452|16.99|147
Hamilton Place Mall|35.03455|-85.15871|147|14
UFR Sciences et Techniques|49.3872|1.06864|146|0
PE/Events Center|39.7447|-105.00387|146|0
Lettres, Langues et Sciences Humaines, Sports|43.31621|-0.36544|145|0
Bauingenieurshochhaus|49.00962|8.41702|145|0
InformatiKOM 2|49.01058|8.41912|145|0
Centrum Wykładowe|52.40418|16.94967|145|0
Park Royal South|49.32509|-123.13762|145|14
Swain Student Activities Center|38.21762|-85.75568|145|0
Westhochschule - Bau 40|49.02168|8.36761|144|0
OC Laugaricio|48.86384|18.02426|144|14
Building 2|1.34101|103.96254|144|0
Shop Park Phare de l'Europe|48.40802|-4.46437|143
Gerard Decaestecker Building|16.41712|120.60873|143|2
Wallace Hall - Wichita State University|37.71806|-97.29177|143|0
Shopping Sinop|-11.86155|-55.48799|142
Aushopping Noyelles|50.41257|2.97708|142|14
Терминал C|55.97925|37.40969|142|16
Complexe les Ailes|45.50331|-73.57097|142|14
Strada Outlet|38.7823|-9.1925|141
IRCICA|50.60486|3.14623|141
CH épület|47.48279|19.05439|141|0
Wanneroo Civic Centre|-31.74972|115.80562|141|16
Rita Tallent Picken Regional Center for Arts and Humanities|42.64511|-87.85633|141
Biblioteca (C)|41.17744|-8.5947|140|0
L'Esplanade|50.67114|4.61705|140
Charles W. McDowell Center|38.27749|-85.59651|140
Organische Chemie|49.01298|8.41418|139|0
Haus S|53.53969|8.58204|139|0
Sea-Tac Airport Main Terminal|47.4425|-122.3008|139|13
Classroom and Business Building|29.72158|-95.34052|139
Riedbergzentrum|50.17736|8.62876|138|14
Lapham Hall|43.07605|-87.88382|138|0
Centre Commercial Blagnac|43.64554|1.37208|137|14
Ampère|49.41567|2.81869|137|0
Günther-Landgraf-Bau|51.02674|13.72587|137|14
Centro commerciale Adigeo|45.40603|10.97703|136|14
Jardine Hall|37.71832|-97.29534|136|0
Gwinnett Place Mall|33.96082|-84.12583|136
Blumenau Norte Shopping|-26.86373|-49.09242|135|14
Gebäude B|47.86783|12.10753|135|1
The Social Hub|52.5168|13.41749|135|10
Galeria Trzy Korony|49.62386|20.70636|135|14
Centro Comercial Glicínias Plaza|40.62696|-8.64418|134|14
FB Mathematik und Informatik|52.45673|13.29753|134|0
Westminster Campus|39.90135|-105.03792|134|1
Bloco B|-2.53084|-44.2251|133|0
OST BU Haus 1|47.17282|9.47355|133|0
Parque Nascente|41.17475|-8.56519|132|14
Edificio C|40.44107|-3.72445|132|0
Centre Cultural Municipal de Valls|41.28622|1.2577|132|21
Grace Wilkie Hall|37.71948|-97.2921|131|0
CREATE|57.04819|9.92993|130|0
Haus D|52.42749|13.35901|130|0
Centro Sicilia|37.4778|15.00961|130|14
Social Sciences Building|61.19061|-149.81963|130|0
Wichita State University - Elliott Hall|37.71681|-97.29374|130|0
elliot hall|37.71681|-97.29376|130|1
William G. Davis Computer Research Centre|43.4725|-80.54224|130|0
Information Technology Building|43.25878|-79.92095|130|0
Bloco Zeta|-23.6778|-46.56579|129|0
Tarrant County College Southeast Campus Building SE06|32.63874|-97.07028|129|2
Wyllie Hall|42.64546|-87.85501|129|0
Bâtiment C|48.396|-4.48738|128|0
Haus B|48.21317|15.63181|128|0
Ehemalige Kinderklinik|49.01031|8.41868|127|0
OST BU Haus 3|47.17332|9.47298|127|0
Pavillon André-Aisenstadt|45.50105|-73.61578|127|0
Shopping Pátio Chapecó|-27.07021|-52.62611|126|14
Mayfair Shopping Centre|48.44664|-123.36979|126|14
Driscoll Center|39.67796|-104.96318|126|0
Studierendenzentrum|52.35314|9.72282|125
International Boarding Area A|37.6131|-122.38906|124|13
CU Denver Lola & Rob Salazar Student Wellness Center|39.74713|-105.00299|124|0
Edificio B|40.44042|-3.72402|123|0
Haus C|53.53881|8.58148|123|0
Gymnasium Salvatorkolleg|47.90979|9.89483|123|2
Mariebergs Köpcenter|59.21758|15.13836|123
Forum Koszalin|54.17755|16.20223|123|14
Jack Williamson Liberal Arts Building|34.17743|-103.34962|122|0
Kollegiengebäude Maschinenbau II|49.00946|8.41419|121|0
PHZH LAA|47.37756|8.53481|121
TUM Präventionszentrum|48.18067|11.54614|121|0
FB Mathematik und Informatik|52.45725|13.29704|121|0
Ikanohuset|62.44627|17.33617|121|14
Capital Mall - Westfield|47.04196|-122.93473|121
Engineering & Mathematical Sciences Building|43.07589|-87.88584|121|0
Lassonde Studios|40.76457|-111.84157|120|0
FB Rechtswissenschaft|52.44807|13.28057|119|0
M1 Kraków|50.06381|19.99959|119|14
Ramada By Wyndham|45.98517|-112.50605|119
N Building|45.34882|-75.7557|119|1
Crossgates Shopping Centre|53.80628|-1.45073|118
Terminal 2 West|32.73293|-117.20413|118
CCD Boulder Creek Building|39.74086|-105.00235|118|0
Mar Shopping Algarve|37.09859|-7.99763|117
Alojamiento del Templo|40.40061|-3.63097|117
Centre Commercial Régional Les Ulis 2|48.6768|2.17172|117
Factory Ursus|52.20171|20.89465|117|14
Centre Commercial Aushopping Bordeaux Le Lac|44.88021|-0.56588|116|14
Dipartimento di Ingegneria Civile, Edile e Ambientale|41.89341|12.49433|116|0
Haus Grashof (C)|52.54441|13.35261|116|0
Park Beach Plaza|-30.28319|153.13173|116|14
Jack Erskine|-43.52253|172.5812|116|0
UWM Student Union|43.07517|-87.88144|116|0
Centre commercial Carrefour Saint-Égrève|45.2395|5.66332|115|14
Facultad de Estadística e Informática|19.54124|-96.92732|115|2
Mecânica Norte (M)|41.17876|-8.5946|114|0
Uniwersytet Łódzki - Wydział Filologiczny|51.77604|19.49453|114
Louisville Terminal Building|38.18442|-85.74073|114|15
Louisville Muhammad Ali International Airport Terminal|38.18442|-85.74073|114
Institutsgebäude Boden- und Felsmechanik|49.01436|8.41591|113|0
Chemie-Turm I|49.01241|8.4144|113|0
Galeria Pomorska|53.12515|18.06725|113
ELTE Apáczai Csere János Gyakorló Gimnázium és Kollégium|47.49128|19.05713|113|2
Galeria Comercial Auchan Maia|41.24914|-8.62262|112
R (Ereve)|48.11894|-1.70177|112|0
Plesso Didattico Viale Morgagni|43.80078|11.24548|112|0
Università degli Studi di Udine - Polo Scientifico dei Rizzi|46.08076|13.21153|112|0
Strickler Hall|38.21821|-85.75948|112
West Geauga High School|41.50327|-81.33766|112|2
Nevada Shopping|37.14644|-3.61373|111
V02|53.14987|8.18051|111|0
Haus T|53.5395|8.58273|111|0
Kungsmässan|57.49267|12.07395|111
CH Galeria Twierdza|50.72642|23.26387|111|14
Denver Health Main Hospital (Pavilion B)|39.72833|-104.99172|111|11
Peabody Hall|33.95492|-83.37355|111|0
Biblioteka Techniczna|52.40352|16.94907|110|0
Designer Outlet Gdańsk|54.31963|18.55234|110|14
Village Hall 8|34.61456|-112.4529|110
Labège 2|43.55048|1.50774|109|14
Bâtiment B|50.62856|3.12803|109|0
Faculté d'Informatique|50.46578|4.8575|109|0
Hall of Justice|38.25392|-85.76125|109
Home2 Suites|38.06651|-85.69451|109|10
Centre Church|38.83278|-77.47049|109|6
Wilton Mall|43.10248|-73.73823|109
Jardim|-3.69398|-40.35439|108|0
The Beacon Shopping Centre|50.76924|0.28448|108|14
Centre Commercial E. Leclerc|46.91511|6.3213|108
Institutsgebäude MVM|49.01304|8.41703|108|0
Kant|49.40038|2.80032|107
Institutsgebäude Lichttechnik|49.01177|8.41298|107|0
nanos Kopernikusstraße|52.38826|9.72575|107
T Building|45.34829|-75.75535|107|1
Grand'Place Nord|45.15803|5.73207|106
Liceo Scientifico Statale "M. Fanti"|44.78293|10.87272|106|2
Univerzita Tomáše Bati ve Zlíně, Fakulta logistiky a krizového řízení|49.07032|17.47283|106|2
Building 1|1.34022|103.96242|106|0
Institutsgebäude Allgemeine Elektrotechnik|49.0123|8.41314|105|0
OST RJ Gebäude 2|47.22359|8.81805|105|0
Kerrisdale Community Centre|49.23314|-123.15679|105
Comfort Inn|45.98466|-112.51149|105|10
Stanley Marketplace|39.75301|-104.87747|105|14
DTCC Wynn Student Services Center|35.97323|-78.88124|105
Ptak Outlet|51.64648|19.48798|104
Bellaire Place|39.68463|-104.93705|104
Centro Comercial Condoplaza del Sol|20.65249|-103.40048|104
Centre Commercial les Nations|48.66242|6.17525|103
Gebäude 9|48.48306|9.18746|103|0
Hus G|58.39434|13.85537|103|0
Centrum Handlowe M1|50.31817|18.75268|103
Многофункциональный комплекс "Gardenmir"|55.78012|37.63397|103
Hilton Chicago O'Hare Airport|41.97743|-87.90421|103|10
Concourse C|41.97884|-87.91033|103
Bürogebäude 70.04|49.02283|8.43362|102|0
City Center Langenhagen|52.4399|9.73808|102|14
Erlangen Arcaden|49.59308|11.00442|102|14
FB Biologie, Chemie, Pharmazie|52.45475|13.29892|102|0
Les Grands Prés|50.45658|3.93311|101|14
OST BU Haus 2|47.1727|9.47279|101|0
T1航站楼|29.82101|121.46207|101
Garbera Zentro Komertziala|43.3088|-1.94526|100
Dalle de Beaugrenelle|48.85164|2.28662|100
Das Kulturhaus.|48.57484|7.81277|100|16
A12 SSC|53.1469|8.18316|100|0
A14|53.14764|8.18242|100|0
Urząd Miasta Kołobrzeg|54.17676|15.57628|100
Budynek A LO|52.01844|18.49797|100|2
Hansa-keskus|60.86916|26.70171|100|14
Hansa-keskus|60.86916|26.70173|100|14
Regina Public Library Central Branch|50.44848|-104.61434|100|16
Parc Central|41.11704|1.23838|99|14
Liertoppen|59.81043|10.30327|99|14
DLF Mall Of India|28.56744|77.32116|99
NOVA中壢店|24.95543|121.21534|99|14
STEM|35.65409|-97.47073|99
Collins Building|35.97553|-78.8803|99|1
Wien Mitte - The Mall|48.20687|16.38523|98|14
MEF Üniversitesi - C Blok|41.10754|29.00868|98|1
MEF Üniversitesi - A Blok|41.10858|29.00854|98
MEF Üniversitesi|41.10858|29.00854|98|0
Atrium|50.27703|57.15483|98|14
Caruaru Shopping|-8.29524|-35.95193|97
Centro Commerciale Metropoli|45.51975|9.14974|97|14
Designer Outlet Kraków|50.06012|20.00581|97|14
Espai Gironès|41.96674|2.78197|96|14
A 20|50.58719|8.68204|96|0
Galeria Ostrovia|51.65846|17.84723|96|14
Lydia A. Scoggan Classroom Building|38.25664|-85.71377|96
Carnot|48.84109|2.58794|95|0
Darwin|45.78074|4.86712|95|0
FB Mathematik und Informatik|52.45707|13.29654|95|0
Stockland Baldivis|-32.33279|115.81577|95
Learning Center|39.18903|-123.22883|95|2
Joseph A. Floreano Rochester Riverside Convention Center|43.15576|-77.60917|95
Centre commercial Carrefour|45.61261|5.22436|94|14
Academic Office One|39.74405|-104.84072|94|2
Student Center South|29.72016|-95.34059|94
Student Center South|29.72016|-95.34059|94
Bâtiment B|48.40041|-4.50315|93|0
Ostblock|52.0247|8.54653|93|3
dez|51.28762|9.47485|93
VIVO!|53.14493|16.74656|93
Mairie de Saint-Avé|47.6899|-2.73574|92|16
Westhochschule - Bau 41|49.02133|8.36815|92|0
Old College|33.9558|-83.37451|92|0
J Building|45.34827|-75.75625|92|1
City Center Langenhagen|52.43903|9.73914|91|14
Lerndock23 - HAW Kiel (C23)|54.33415|10.18126|91|0
Centro Commerciale Bariblu|41.08294|16.94709|91
Candler Hall|33.95608|-83.37614|91|0
Verkehrstechnisches Institut|49.00965|8.41548|90
Dress Smart Onehunga|-36.92172|174.78662|90
New College|33.95617|-83.37494|90|0
Institut für Technische Chemie und Polymerchemie|49.01078|8.41334|89|0
A12|50.58675|8.68261|89|0
Centro Commerciale Torri Bianche|45.60103|9.35885|89|14
Centro Commerciale GrandEmilia|44.64841|10.85419|89
Haus B|52.42758|13.35675|89|0
River Mall|50.40531|30.61195|89|14
T1 中場客運廊 T1 Midfield Concourse|22.31012|113.91775|89|13
STEM Education Center|34.61598|-112.45081|89|0
Centre Commercial Quai des Marques|48.98864|2.20616|88
Hoeve ter Hofstad|51.3806|5.69188|88
Westhochschule - Bau 33|49.02145|8.36682|88|0
Elektrotechnisches Institut|49.0108|8.41277|88|0
HSU Hamburg|53.56897|10.10952|88|0
Galeria Ptak|51.64594|19.48951|88
Downtown Mall Block B|22.5592|88.49514|88
Grand Central Terminal|40.75521|-73.97546|88|13
Biblioteca de la Universidad Pública de Navarra|42.79955|-1.63577|87|0
Terminaali|60.31639|24.96467|87|13
Faculty of Information and Communication Technology (FICT)|4.33874|101.13671|87|0
Hampton Inn Louisville I-65 @ Brooks Rd.|38.06282|-85.70401|87|10
Electrotecnia Norte (J)|41.17866|-8.59527|86|0
Gare de Bordeaux Saint-Jean|44.82583|-0.55593|86|13
Nuevo Centro|39.48057|-0.39056|86
Universität Augsburg Gebäude B (Geographie)|48.33591|10.89808|86|0
Centro Poseidon|38.17398|13.21855|86|14
VIVO!|51.24967|22.57628|86|14
Abanao Square|16.41408|120.59416|86
Domestic Garage|37.61635|-122.38615|86
Geology Buidling|37.71764|-97.29338|86|0
Belden Village Mall|40.85708|-81.42754|86
L'Heure Tranquille|47.36625|0.67831|85|14
Cour Marly|48.86202|2.33584|85
Physik-Werkstattgebäude|49.01319|8.41075|85|0
Servicehuset|57.72258|12.05174|85
Big Fashion|44.00847|20.89612|85
Durham Technical Community College Orange Campus|36.04108|-79.09283|85|0
Les Halles de la Cartoucherie|43.60093|1.40738|84
wbk Institut für Produktionstechnik|49.0149|8.41959|84|0
Supernova|46.02221|14.53734|84
Science - SC Building|33.79551|-117.76558|84|2
Student Union|32.98666|-96.74888|84|0
Centre Eaton|45.50269|-73.57096|84|14
Espace Gramont|43.6318|1.48474|83
OST RJ Gebäude 4|47.22311|8.8165|83|0
Zentrum Schöneweide|52.45706|13.50795|83|14
Korzo|48.78011|18.60823|83|14
Galeria Stara Ujeżdżalnia|50.01504|22.68095|83|14
Pôle Numérique Brest Bouguen|48.39971|-4.50109|82|0
Marché Saint-Flaive|48.98931|2.26152|82
Hörsaalgebäude am Forum - Audimax|49.01278|8.41563|82|0
Tech.Thermodyn.u.Kältetechn./ Mess-u.Regelungstechn., Institutsgeb.|49.01454|8.4171|82|0
Hochschule Biberach Haus B|48.09423|9.78794|82|0
Kuusaantori|60.90714|26.62619|82|14
Wichita State University - Fiske Hall|37.71697|-97.29602|82|0
Kentucky Science Center|38.25766|-85.76263|82|3
École normale supérieure|48.84196|2.34501|81|1
Shop Park - Cap Costières|43.81278|4.36196|81|14
INSPE - Institut national supérieur du professorat et de l'éducation|45.77402|4.82038|81|0
Nautibus|45.78219|4.86566|81|0
Val Vibrata|42.83669|13.89195|81
Galeria Wołomin|52.35659|21.25822|81|14
Electroputere Mall|44.31208|23.83229|81|14
Shopping Igarassu|-7.82743|-34.90896|80
Centro Comercial Europa|32.65069|-16.90754|80|14
Butler Building|51.89942|-8.48788|80|0
Atrium|45.77943|4.86577|80|0
IUT Lyon 1 - Département Génie Biologique - Bâtiment 5|45.78695|4.88348|80|0
Coursive-Escalier|45.55821|5.9132|80
KeruenCity|50.28905|57.19318|80
Wichita State University - Engineering Building|37.71762|-97.29243|80|0
McCormick Place West Building|41.85061|-87.62033|80
Duderstadt Center|42.29116|-83.71577|80|0
Centro Comercial Gran Turia|39.46455|-0.41347|79|14
Römerpassage|50.00128|8.26842|79|14
Universität Augsburg Gebäude L|48.33342|10.89695|79|0
Solaris|59.43324|24.75152|79|14
Richmond Mall|-41.33927|173.18628|79
Nittany Mall|40.83299|-77.80063|79
V04|53.15031|8.17933|78|1
Institut für Pathologie|48.4228|9.9531|78|11
Rindermarkthalle|53.55637|9.96628|78
Audimax|48.14947|11.56749|78|0
Galeria Sudecka|50.92214|15.76255|78|14
Wydział Architektury oraz Wydział Inżynierii Zarządzania|52.40629|16.95198|78|0
Terminal B Concourse|38.69539|-121.59301|78
Hazy Library|34.61624|-112.44879|78|0
Student Center South|29.72026|-95.34083|78
John T. Smith Library|38.24753|-85.75353|78
Bâtiment A|48.39927|-4.49783|77|0
Rennes|48.10308|-1.67228|77|13
Centre commercial Carrefour Rennes Cesson|48.1127|-1.59154|77|14
Carnot|49.41551|2.81805|77|0
IUT Lyon1 - Département Génie Civil Construction Durable|45.78669|4.88444|77|0
Studierendenservice|49.00964|8.41179|77|0
MZH|53.10668|8.85244|77|0
Mensa Arcisstraße|48.14737|11.56702|77
Väsby Centrum|59.51886|17.91182|77
Fine Arts Center|38.93486|-80.83471|77|1
Oméga|45.78054|4.87097|76|0
Nakupovalni center Desetka|46.06696|14.5451|76|14
Galeria Sandecja|49.58619|20.6723|76|14
Studenternas hus|65.6175|22.13431|76|2
Asia Mall|51.2484|51.4353|76|14
Sherwood Park Mall|53.53097|-113.29343|76|14
Frank Porter Graham Student Union|35.91|-79.04765|76
Edifício Presidente Itamar Franco|-21.77885|-43.37339|75|0
Bâtiment 24 - UMR Lisah|43.62021|3.85755|75
Haus M|53.53991|8.58373|75|0
Cartesium|53.1059|8.85503|75|0
Edificio 3 – Gino Cassinis|45.47742|9.22752|75|0
H24 Hotel Eberswalde|52.83355|13.81017|75|10
OC Dubeň|49.2112|18.75291|75|14
M1 Łódź|51.79375|19.50939|75
Centre commercial Aushopping Englos Les Géants|50.63188|2.96872|74|14
Hochschule Mainz|49.98835|8.22635|74|0
Geophysikalisches Institut|49.02059|8.36724|74|0
Edificio BL28|45.50305|9.15715|74|0
St. Louis Union Station|38.62813|-90.20804|74
Steenbock Memorial Library|43.07611|-89.41333|74|0
Hyatt Regency Louisville|38.25337|-85.75648|74|10
Edifício II|38.66106|-9.20348|73|0
Mira Maia Shopping|41.25572|-8.65347|73
Gymnase|48.39825|-4.50124|73|0
Nottingham Geospatial Building|52.9519|-1.18383|73
Joliot|49.40063|2.80053|73
Grand Sud|43.5829|3.92936|73|14
Méditerranée|43.57251|3.94125|73|14
Médiathèque intercommunale La Boussole|48.28684|6.94821|73
Hauptabteilung V - Gebäude und Technik|49.01063|8.41398|73|0
Costco|50.98964|-114.0463|73|14
Saint-Seb Boulevard|47.191|-1.49329|72
Fulton Building|50.86735|-0.08715|72|0
Centre commercial Carrefour Riom Sud|45.87654|3.11838|72|14
Aushopping Porte des Alpes|45.72259|4.9266|72|14
HFU: Building B|48.05184|8.20813|72|0
Tržnica Koseze|46.07384|14.47475|72|14
Shingle Creek Conference Centre|28.42447|-81.43633|72
Student Alumni Union (4)|43.08402|-77.6743|72|0
Bâtiment A|48.39951|-4.50561|71|0
Quai 43|45.78025|4.87159|71|0
Oberschule Wilsdruff|51.04993|13.53651|71|2
ČVUT budova A|50.10457|14.38907|71|0
Terminal B|37.36471|-121.92452|71
St. Albert Centre|53.64307|-113.62196|71
Saint Cajetan's Center|39.74291|-105.00534|71|0
Shop’in Houdemont|48.64053|6.18602|70|14
Labor- und Versuchsgebäude IFL|49.01498|8.421|70|0
CH Fala|53.43721|14.55527|70|14
IT kolledži õppehoone (ICO)|59.39549|24.66424|70|0
Rose City Shopping World|-28.21502|152.03162|70|14
Information Services Building|-45.86671|170.51218|70|0
Eagle Gymnasium|34.61479|-112.45427|70|0
Bâtiment 36 - Le Diapason|48.11829|-1.64411|69|0
C Block|51.31964|-0.72427|69|2
Vie étudiante|43.31425|-0.36512|69|0
Auraria Campus 7th Street Garage|39.74339|-105.00746|69
Synergy Park North|32.99394|-96.75224|69|0
Centre Commercial E.Leclerc|47.24895|-1.51485|68|14
Prozessrechentechnik und Robotik|49.01511|8.41593|68|0
Budynek B LO|52.01927|18.49749|68|2
GOBUDA Mall|47.5466|19.02787|68
Galeria Sanowa|49.79112|22.78301|68|14
Корпус «K»|55.75358|37.64887|68|0
Kendall County Office Building|41.6395|-88.44836|68
Sheraton Frankfurt Airport Hotel|50.05218|8.57313|67|10
Centro Commerciale I Petali|44.71458|10.65013|67|14
Università degli Studi di Udine - Polo Scientifico dei Rizzi|46.08027|13.21101|67|0
Poliklinika Zahradní město|50.05609|14.49692|67|16
Park Handlowy Zakopianka|50.01386|19.93261|67|14
Dworzec PKP Warszawa Zachodnia|52.22092|20.96439|67|13
Ormsby House|-32.52584|115.72033|67|16
Milford Shopping Centre|-36.77167|174.76583|67
Science Building|34.1773|-103.34738|67|0
South Block|50.79333|-0.65633|66|2
Mondeville 2|49.16542|-0.29272|66
Marques Avenue|48.92251|2.33031|66
Edificio 3A - Lerici|45.47731|9.22803|66|0
Hochschule Biberach Haus C|48.09438|9.78764|66|0
Корпус «L»|55.75392|37.6492|66|0
Сити Молл A|46.90025|142.74223|66
Physics Building|43.07519|-87.88596|66|0
The Shed|32.04864|-81.1085|66|1
Prédio A1|-29.78946|-55.76842|65
Market Village|51.54198|0.00134|65|14
Koningshoek|51.92811|4.23932|65|14
Julie-Victoire Daubié|45.78121|4.86916|65|0
B5b - Physique Travaux pratiques|50.58176|5.56566|65|0
Administration|48.57682|7.74826|65
Verbandsgemeindeverwaltung|49.09445|8.27398|65
Institut für Technische Chemie und Polymerchemie|49.01084|8.414|65|0
Haus L|53.54037|8.58274|65|0
Fachhochschule Wedel|53.57834|9.72854|65|0
HAW Kiel - C13|54.3305|10.18004|65|0
Millennium Center|45.86957|11.01484|65
CH Ferio|52.18352|18.23167|65
Eeden|58.37308|26.75019|65
ตึก ECC|13.72915|100.77566|65|0
Sea-Tac Airport North Satellite|47.44861|-122.30256|65
1401 Lawrence|39.74715|-104.99888|65
Frontier Mall|41.16242|-104.80511|65
560 Music Center|38.65576|-90.31056|65
Helen Kendall McDaniel Classroom Building|38.25629|-85.71397|65
Valdosta Mall|30.84365|-83.32062|65|14
Aéroport Charles de Gaulle 2 TGV|49.00401|2.57099|64|13
Bernoulli|49.41552|2.81838|64|0
Business Parc|46.52953|6.60109|64
Westhochschule - Bau 34|49.02109|8.36676|64|0
Fakulteta za matematiko in fiziko, Oddelek za fiziko|46.04272|14.48984|64|0
Auchan Korzó Soroksár|47.41922|19.15777|64|14
Building 33|44.01016|-123.02973|64|1
Terminal 2 East|32.7327|-117.20055|64
Art and Anthropology|34.17622|-103.35078|64|0
Centre Commercial Montesson|48.92814|2.14492|63|14
Orly 1 et 2|48.72885|2.3595|63
École d’architecture de la ville & des territoires Paris-Est|48.84117|2.59181|63|1
Centre Commercial Salanca|42.77577|2.9132|63|14
Shopping Cora La Louvière|50.48518|4.20343|63|14
Aushopping|45.93783|6.07527|63
Sprachenzentrum|49.00755|8.40443|63|0
Centrum Kultury i Sportu w Pruszkowie|52.16994|20.8126|63
Suwałki Plaza|54.10754|22.93378|63
Magistrali keskus|59.40139|24.69765|63|14
Getty Villa|34.04547|-118.56483|63
Centro Cultural Manuel Gomez Morin|20.58562|-100.38635|63
Greenquist Hall|42.64634|-87.85534|63|0
Bowman Hall|41.14845|-81.34647|63|0
Galerias São Lourenço|32.64706|-16.91097|62|14
Aeroporto de Francisco Sá Carneiro|41.2365|-8.67154|62
Croix Dampierre|48.94187|4.38585|62|14
OST RJ Gebäude 8|47.22324|8.81865|62|0
Edificio 25 – Emilio Massa|45.47749|9.23515|62|0
TUM 4107 Institutsgebäude 3|48.39572|11.72671|62|0
B19 Centrum Technologii Informatycznych|51.74702|19.45587|62|0
Building A (Clinic)|13.74567|100.55271|62|11
Armadale Central|-32.15049|116.01484|62
Kent Commons|47.38568|-122.23822|62
Denver Health Main Hospital (Pavilion C)|39.72829|-104.99236|62|11
Bloco Principal|-5.78948|-35.33806|61|1
B5 - Maternité|48.39543|-4.4872|61|11
Saint-Grégoire Le Centre|48.13921|-1.68329|61|14
University of Southampton Students' Union (SUSU)|50.93418|-1.39751|61|0
Berlin Ostbahnhof|52.5104|13.43454|61|13
Weißeritzpark|50.97651|13.62253|61
Jan Van Bauwel Building|16.41653|120.60878|61|2
Mitsubishi Administration Building|-35.0089|138.57465|61
Comfort Inn Humboldt Bay|40.76786|-124.19223|61|10
Broadway Building - JCTC Adminstration|38.24602|-85.75363|61|1
Walker Building|40.79325|-77.86688|61|0
Blocos A-G e P|-23.55942|-46.7343|60|0
Wavy Top|52.76557|-1.22837|60|0
Centre Commercial|48.59203|7.69502|60|14
Halle Center|51.51193|12.05057|60|14
Fakulteta za matematiko in fiziko, Oddelek za matematiko|46.04204|14.49031|60|0
Taideruukki|60.90328|26.65089|60
Fashion House Аутлет|59.79298|30.14409|60|14
Education Building|34.17613|-103.34978|60|0
UD4|19.23106|-98.23779|60|0
Florence Mall|34.83742|-87.63593|60|14
Altamonte Mall|28.66659|-81.37738|60
Embarque|-22.91293|-43.1666|59|13
Le Sillon Shopping|47.24575|-1.60719|59|14
Centre commercial Tourville-la-rivière|49.32911|1.0971|59|14
OST RJ Gebäude 3|47.22275|8.81785|59|0
SVHI|52.15555|9.93768|59
Humboldtbau|50.68291|10.93787|59|1
SuperNova Qlandia Nova Gorica|45.95394|13.65476|59|14
Engineering and Computer Science West|32.98611|-96.75173|59|0
Wyndham Grand Pittsburgh Downtown|40.44171|-80.00643|59|10
Cap Alpha|43.66079|3.90106|58|16
La Galerie - Espace Monthieu|45.44095|4.42132|58|14
Wakalase|47.79545|7.16312|58
A11|53.14687|8.18443|58|0
Haus V|53.53968|8.58324|58|0
GranGiussano|45.68968|9.21156|58
Lasnamäe Centrum|59.44027|24.86431|58|14
Katoomba Village|-33.71401|150.31039|58
Muth Electric Technology Center|43.68931|-98.00392|58|1
Pavillon Izarbel|43.44759|-1.55427|57
Espace Nelson Mandela|42.66965|2.94407|57
Pavillon Nétien|45.74172|4.8794|57|0
Gare de Marseille-Saint-Charles|43.3032|5.38066|57|13
Preston Palace|52.3518|6.67978|57|10
Service de Santé Universitaire|48.57679|7.76421|57
Regierungspräsidium Karlsruhe am Rondellplatz|49.0073|8.40424|57
Maremà|42.78856|11.11408|57|14
Wolfgang-Köhler-Haus|52.43204|13.53347|57|0
Dvorana A|46.06664|14.54278|57|14
Livli Linköping|58.43356|15.58587|57|14
Galeria nad Jeziorem|52.23885|18.26095|57|14
Wydział Architektury|50.28961|18.67873|57|0
Skende Shopping|51.28383|22.57076|57|14
Feltham Centre|53.56945|-113.5017|57|1
7th Street Classroom|39.74289|-105.00836|57|0
AMITA Center for Advanced Care|41.93399|-87.63864|57|11
Moore Hall|33.95652|-83.37581|57|0
Neuse Regional Library|35.26606|-77.58149|57
Lesley Abbeycentre|54.65595|-5.91835|56|14
Sport en Cultureel Centrum .K|50.91221|4.3733|56
B7a - Grands Amphithéâtres|50.58403|5.56935|56|0
Gare de Metz - Lafayette|49.10882|6.17695|56
Hochspannungstechnik|49.01177|8.41231|56|0
OST RJ Gebäude 6|47.22365|8.81596|56|0
Edificio 14 – Nave|45.47978|9.22923|56|0
Scuola Secondaria di primo grado "Salvo D'Acquisto"|45.49008|12.22792|56|2
ČVUT budova C|50.10438|14.38849|56|0
Galeria Glogovia|51.64951|16.05577|56
Centrum Handlowe Auchan Mikołów|50.1786|18.88665|56
Nautica|59.44131|24.76246|56|14
Warren M. Lee Center for the Fine Arts|42.78881|-96.92329|56|0
Kenwood Interdisciplinary Research Complex|43.07557|-87.88392|56|0
Saint Matthews Branch Public Library|38.2492|-85.64954|56
Galeries d'Aylmer|45.39716|-75.83576|56|14
Edificio Técnico|-34.57201|-58.43956|55|16
Wimbledon Quarter Shopping Centre|51.42151|-0.20449|55
Marché Couvert d'Albi|43.92899|2.1449|55
Maison de l'Université Domitien Debouzie|45.77962|4.86516|55|0
Grignard|45.78298|4.86945|55|0
Lippmann|45.78221|4.86806|55|0
Hoeve Nolleken|51.38116|5.69206|55
Forum Gummersbach|51.02466|7.56559|55|14
Einkaufszentrum Zugerland|47.19175|8.47777|55|14
Centro commerciale Ariosto|44.7159|10.63688|55|14
Aurelia Antica Shopping Center|42.74325|11.10781|55|14
Gummifabriken|57.18844|14.03702|55
Galeria Zielona|51.94979|15.49542|55|14
B15 Instytut Fizyki|51.74676|19.45512|55|0
International Village|49.28028|-123.10666|55|14
King Engineering and Technology Center|34.61447|-112.45103|55|0
Place Montréal Trust|45.50187|-73.5719|55|14
Terminal Aeropuerto Diego Aracena de Iquique|-20.54737|-70.17861|55|13
Regent Mall|45.93531|-66.66455|54|14
The Paisley Centre|55.84463|-4.42459|54|14
Centre Commercial Les Bouchardes|46.25289|4.79263|54|14
C.A.R.L. - Central Auditorium for Research and Learning|50.77982|6.07375|54|0
Rybners Spangsbjerg Møllevej|55.49289|8.45793|54|2
A Hauptgebäude|52.17646|10.54892|54|0
Hub di Ingegneria|45.41354|11.8904|54|0
National Book Store|16.41409|120.59412|54
Port Central Shopping Centre|-31.43013|152.90959|54|14
Terminal 3|36.08612|-115.13687|54|13
De Vargas Center|35.69263|-105.95052|54
Escuela de Ingeniería UCN|-29.96431|-71.34942|54|0
The Friary|51.23732|-0.57638|53|14
Centre Commercial Rives de l'Aa|50.736|2.27125|53|14
Haus G|52.42604|13.35769|53|0
Palazzo del Tosto|42.3562|13.38866|53|16
Auchan Komorniki|52.35458|16.83518|53
Ferio Gaj|51.07595|17.04197|53|14
OC Galéria Petržalka|48.10828|17.09712|53|14
Nerstranda senter|69.64662|18.95491|53|14
Dworzec kolejowy Olsztyn Główny im. Mikołaja Kopernika|53.78538|20.49803|53|13
M1 Radom|51.38212|21.17112|53|14
Galeria Ostrowiec|50.94044|21.37468|53|14
Mountain Ridge High School|40.49484|-111.99798|53|2
Walmart Supercentre|43.88121|-78.88184|53|14
Quartz|50.64493|3.07277|52
Gare Lyon Part Dieu|45.75985|4.85925|52|13
Déambulatoire|45.78068|4.87042|52|0
Center for Functional Nanotechnologies|49.01293|8.41159|52|0
Technische Thermodynamik und Kältetechnik, Versuchshalle|49.01409|8.41719|52|0
La Grande Mela|45.43951|10.86449|52|14
Haus C|52.42763|13.35793|52|0
Comune dell'Aquila Ricostruzione Beni Pubblici|42.35467|13.36734|52|16
Galeria Mozaika|51.23512|22.49305|52|14
Corp U - Universitatea „Dunărea de Jos”|45.43869|28.05593|52|0
Settlement City|-31.42681|152.89529|52|14
Washington Square Mall|45.45002|-122.78047|52
Caribe Royale Orlando Convention Center|28.36069|-81.4939|52|10
Cherryhill Village Mall|42.99041|-81.27516|52|14
Shopping Patagonia|-41.13742|-71.29819|52|14
Shop'in Pacé|48.13821|-1.76618|51|14
Clé de contacts|45.95462|2.16577|51
Window|48.89096|2.23812|51
Hörsaalzentrum Poppelsdorf|50.72659|7.08509|51|0
Centro Commerciale Porta Nuova|39.91574|8.58636|51
Centrum Handlowe Auchan Piaseczno|52.09575|21.02292|51|14
Armidale Plaza|-30.51216|151.66492|51|14
Stanislaus Hall|37.36412|-120.42874|51
Exploratory Hall|38.8299|-77.30556|51
Centro de Especialidades Médicas|-33.44268|-70.63966|51|11
Ards Shopping Centre|54.59334|-5.70983|50|14
Bâtiment B|48.39643|-4.48754|50|0
Cribbs Mall|51.52501|-2.59588|50|14
Art de Vivre|49.03154|2.10289|50
Bâtiment 7 - Administration|43.91865|2.13762|50|0
Centre Commercial Carrefour Salaise-sur-Sanne|45.34199|4.8066|50|14
Hôtel des Postes|48.58576|7.75671|50
Englervilla|49.01107|8.41214|50|0
Contipark Parkhaus Hamburger Meile|53.57254|10.02907|50
Centro commerciale "La Rotonda"|44.62038|10.92673|50
Bull Creek Central|-32.0643|115.85695|50|14
AJA Video Systems|39.23388|-121.05466|50
Interdisciplinary Center|34.40429|-119.70096|50|1
Walmart Supercenter|35.60663|-117.66698|50|14
GSIS|34.61615|-112.44994|50|0
Les Galeries de Hull|45.44149|-75.73187|50|14
Griffin Hospital|41.33529|-73.08919|50
The Piazza|55.8465|-4.42273|49
Centre commercial Auchan Biganos|44.63868|-0.96026|49|14
Centre Commercial Aushopping Blois Vineuil|47.57314|1.37496|49|14
Le Dôme|48.89059|2.23644|49
Elisen Park|54.07649|13.42975|49
Bolesławiec City Center|51.26295|15.56889|49
Galeria Victoria|50.76665|16.26628|49|14
Terminal Port lotniczy Warszawa-Modlin|52.44626|20.65133|49|13
Saulės miestas|55.92834|23.30757|49|14
Santa Rosa Plaza Shopping Center|38.43929|-122.71762|49
Butte Plaza Mall|45.9798|-112.50582|49
Bowen-Thompson Student Union|41.37745|-83.64079|49|0
St. Elli Shopping Centre|51.68177|-4.15963|48
Icare|49.40084|2.80073|48
B4 - Amphithéâtres de l'Europe|50.58469|5.56646|48|0
A13|53.14758|8.18349|48|0
Gebäude C|48.06636|8.44306|48
OST BU Haus 4|47.17344|9.47374|48|0
N26|48.42316|9.95597|48|0
O26|48.42261|9.95642|48|0
N25|48.42285|9.9553|48|0
Altbau - Ostfalia|52.89692|10.44747|48|2
Laborräume|52.89746|10.44446|48|1
TA2 (TAÖ)|57.72459|11.84222|48
Piazza Umbra|42.91|12.73116|48
Gran Shopping Belforte|45.81797|13.51217|48
Airporthotel Berlin - Adlershof|52.43257|13.53432|48|10
Ruda Śląska Plaza|50.27548|18.86588|48|14
Duna-ház|47.47861|19.06753|48
ATAC|45.40501|28.02064|48
Loring Parking Ramp|44.97026|-93.27874|48
St David's Multistorey Car Park|51.47925|-3.1743|47
Mezzanine|47.21683|-1.54245|47|13
Centre Commercial Tempo|43.31659|-0.35839|47|14
Thémis|45.78334|4.87159|47|0
Gare de Nancy-Ville|48.68953|6.17466|47|13
Hochspannungslabor|49.01206|8.41229|47|0
OST RJ Gebäude 5|47.22374|8.81675|47|0
Dipartimento di Fisica|45.47621|9.23112|47|0
Ratio Land|51.2285|9.4287|47
Centro Commerciale I Portali|44.64444|10.95711|47
Gera Arcaden|50.87587|12.07718|47|14
Commerce|58.39044|13.84499|47|14
Obchodní centrum Olympia Mladá Boleslav|50.40817|14.93965|47|14
Pinjarra Junction Shopping Centre|-32.62855|115.87334|47
A Bldg|14.82647|120.28228|47
Student Union|61.19014|-149.82618|47|0
Royal Randwick Shopping Centre|-33.915|151.24094|47|14
Bush Inn Shopping Centre|-43.53011|172.57515|47|14
Gymnasium|33.45092|-117.09322|47
Henderson Multigenerational Center|36.01917|-115.07885|47
Cohen Center for Athletics|39.73952|-105.00859|47|2
Rectory Office|39.74277|-105.00519|47|0
Region 4 Education Service Center|29.84944|-95.49854|47
Stearns Hall|45.55508|-94.15078|47|1
CICA (D)|41.1778|-8.59503|46|0
The Sovereign|51.34851|-2.9799|46|14
Centro Comercial El Saler|39.45282|-0.35546|46
Gare de Toulouse-Matabiau|43.61141|1.45359|46|13
Centre d'Innovation Daniel Thomas|49.40188|2.79566|46|0
Winkelcentrum Mariahoeve|52.09221|4.35771|46|14
Vliegtuighal|51.99049|4.37646|46|0
Flugsteig J|50.03115|8.57463|46
Galileo|48.2654|11.67227|46
Kauppakeskus Saari|60.17928|25.05161|46|14
Radiation Oncology|-35.34766|149.10083|46|11
Ward Parkway Shopping Center|38.97064|-94.60694|46
Pierpont Commons|42.29114|-83.71753|46|0
Mess- u. Regelungstechnik, Maschinenlaboratorium|49.01492|8.41714|45|0
Terminal 3|48.69029|9.19498|45|13
DAS ES|48.74006|9.30168|45|14
Opera Romani|45.92817|11.0772|45
FanoCenter|43.80004|13.01148|45
Wydział Automatyki Elektroniki i Informatyki|50.28861|18.67749|45|0
Hamnmagasinet|63.8251|20.25627|45|16
Galeria Chełm|51.14463|23.44436|45|14
Academic Block 1|33.65112|73.15631|45
Megablock 001|35.07923|-117.8224|45|16
Gateway Technical College IMET Center|42.70836|-87.91399|45|1
Bâtiment B|48.39892|-4.49738|44|0
Longs Champs|48.13015|-1.63258|44|14
Les Flâneries|46.6987|-1.43266|44|14
La Petite Arche|47.42754|0.69926|44|14
Bâtiment 5 - Maison Multimédia|43.91939|2.13853|44|0
Maison de la Santé Pluri-professionnelle|44.28985|2.5578|44
Centre Commercial Saint-Aunès|43.65168|3.9805|44
Centrale photovoltaïque de Saint-Aunès|43.65162|3.98011|44
Marquis|50.84714|4.3589|44
Centre commercial Aushopping Caluire|45.80366|4.85752|44|14
Haus B|53.53622|8.58152|44|0
Edificio B|44.63905|10.9012|44|2
Terminal 2|48.35421|11.79134|44|13
FB Mathematik und Informatik|52.4576|13.29701|44|0
Kultatalo|60.45114|22.26511|44|14
Kagukeskus|57.84613|27.00805|44|14
Fariborz Maseeh Hall|45.51116|-122.68466|44|0
Cramer Hall|45.51249|-122.68393|44|0
Terminal B|38.69204|-121.59147|44
Visually Impaired Preschool Services|38.20017|-85.68372|44|2
South Block|51.61805|-4.00584|43|2
Centre commercial E.Leclerc Grand Val|47.26253|-1.58936|43|14
Collège Jacques Brel|48.5861|-0.36279|43|2
Chambray 2|47.33925|0.69983|43|14
Auchan|50.73646|2.27048|43|14
Centre commercial du Val d'Oly|48.71524|2.43791|43|14
Centre commercial Courier|45.90407|6.12343|43|14
UMCG Centraal Medisch Complex|53.22212|6.57548|43|11
Münster (Westf) Hauptbahnhof|51.95691|7.63488|43|13
Westhochschule - Bau 36|49.02112|8.36596|43|0
Holbæk Sportsby|55.69792|11.68728|43
Forschungszentrum für Brau- u. Lebensmittelqualität|48.39503|11.72777|43|0
WS46a|47.45389|15.3317|43|0
FH JOANNEUM|47.45357|15.33189|43
Centrum Handlowe AKS|50.29087|18.96662|43|14
Engineering and Computation Building|61.1909|-149.82383|43|0
Market Central|-27.42222|153.03478|43|14
Merivale Mall|-43.51251|172.62122|43
Academic Complex|34.61533|-112.45113|43|0
Edgewater Public Market Building 01|39.74919|-105.05726|43|14
Edificio D|40.44085|-3.72498|42|0
Edificio F|40.44046|-3.72469|42|0
Terminal 4S|40.49451|-3.56719|42|13
Maison de la Recherche - Université Bordeaux Montaigne|44.79523|-0.61904|42
A21|44.80656|-0.59796|42|0
Espace Saint-Georges|43.60314|1.44948|42
Le Jeu de Paume|49.43295|2.08911|42
Parking de la Gare|50.6737|4.62075|42
Administration|45.70374|4.80918|42|0
Centre Commercial E.Leclerc|45.74626|5.18|42|14
Bâtiment 1|45.55841|5.91415|42|0
IKEA|47.73231|7.2829|42|14
Gebäude 1|49.95279|7.92586|42|0
Alte Mensa|48.18012|11.5528|42
Gebäude A|47.86774|12.10705|42|1
Luxor Chemnitz - Kongress- & Veranstaltungszentrum|50.83676|12.91593|42
Galeria Sieradzka|51.58671|18.72036|42
H Bldg|14.82675|120.28196|42
Canmore Main Street|51.08922|-115.36016|42
Holiday Inn Express & Suites|45.98606|-112.50977|42|10
Carding|39.1354|-76.82551|42
Avery Extension|40.80837|-73.96074|42|0
Avery Hall|40.80827|-73.96094|42|0
Faculdade de Ciências e Tecnologias|41.17341|-8.61086|41|0
Physical Sciences Building|52.41588|-4.06551|41|0
Auchan|47.19033|-1.49355|41|14
Edison|49.41533|2.81945|41
Résidence Valentine|50.66938|4.60953|41
Bâtiment 5|45.55803|5.91301|41|0
La Combe|46.38268|6.23487|41|14
Mensa am Adenauerring|49.01189|8.41638|41|0
Hannover Hauptbahnhof|52.37651|9.74104|41|13
Edificio A|44.63899|10.90179|41|2
Palazzo Martinengo|45.43754|12.34604|41|2
Dvorana 9|46.06626|14.54498|41|14
Hermes|51.11422|20.86137|41|14
W-Plaza 2|55.70398|37.62407|41
Main Building|14.30009|120.95361|41
Armidale Central|-30.51173|151.66262|41|14
Haney Place Mall|49.21833|-122.59852|41|14
CU Denver Building Annex|39.74689|-104.99999|41|0
Les Halles|48.0936|-4.3269|40
Bull Ring|52.47729|-1.89523|40|14
Groupe scolaire André Maurois|49.36375|0.07452|40|2
Maison de santé|44.36448|2.59847|40
Estació TAV Girona i Estació d'Autobusos|41.97904|2.81578|40|13
Auchan|50.37655|3.47929|40
Bâtiment Gris|47.22479|5.96316|40|11
La Galerie Albertville|45.65647|6.36676|40|14
Paris Store Wolfisheim|48.59134|7.66996|40|14
Match|48.61206|7.76523|40|14
A15|53.14579|8.18461|40|0
Kunsthalle|53.54047|8.58264|40|3
Museo delle Antichità Etrusche e Italiche|41.90252|12.51608|40|3
FB Mathematik und Informatik|52.45698|13.29798|40|0
Messehalle CMT|51.75021|14.34845|40|16
Galeria Słowiańska|51.15609|15.03116|40
Campus Square|49.17731|16.56598|40|16
Terminal 3 (check-in)|48.11955|16.56329|40|13
ABVS galvenā ēka|57.07645|24.32718|40|2
Ahmedabad One Mall|23.03975|72.53118|40|14
Nexus Ahmedabad One|23.03977|72.53119|40|14
ANSEP Academy Building|61.18955|-149.82507|40|0
Golden Student Success Center|34.17816|-103.34748|40|0
Old Forester's Paristown Theatre|38.24269|-85.73498|40
Trinity Lutheran Church|41.14805|-81.35861|40|6
Corporate Education Center|35.97568|-78.88159|40|1
Aushopping Marsac Sur l’Isle|45.19284|0.65828|39|14
Bâtiment A|48.99673|1.71041|39|0
Sportoase Philipssite|50.86778|4.71096|39
Comenius|50.87905|4.71483|39|2
Berthollet|45.78132|4.87106|39|0
IUT Lyon 1 - Département Chimie - Batiment 3|45.7865|4.88323|39|0
Bâtiment 4|45.55778|5.91337|39|0
Dollartcenter|53.36175|7.16982|39
Fakultät IV|52.35313|9.72442|39|1
Centro Commerciale 167 Ovest|42.93117|10.75695|39
Kavaliershaus|54.21924|10.83627|39
Oslo Airport|60.19492|11.10124|39
Giraffen Köpcentrum|56.67029|16.33689|39|14
Kauppakeskus Karuselli|60.40301|25.09949|39|14
Valkea|65.0112|25.47342|39
Tulipán|46.35977|25.8049|39
Смайл-City|56.46084|84.96558|39|14
龍輝樓 Lung Fai House|22.34139|114.19483|39
242 Exhibition Street|-37.80941|144.97007|39
Stockport Market|53.4115|-2.15663|38
Putney Exchange|51.46356|-0.21654|38
Chichester I|50.86581|-0.08709|38|0
Centre d'Atenció Primària Ramón Vinyes|41.95674|2.64074|38
Gymnase de la Milliaire|49.35716|6.14484|38
Stadtgalerie|52.10526|9.35483|38|14
Dieter-Thoma-Labor|48.14844|11.56698|38|0
Supernova Max|48.36964|17.5787|38
Elektrownia Powiśle|52.24077|21.02783|38
FairPrice|1.36044|103.98917|38|14
Westfield Chermside|-27.38305|153.03261|38|14
Great Wall Shopping Mall|47.43871|-122.22025|38
Warnock Engineering Building|40.76769|-111.84553|38|0
Tucson International Airport|32.12024|-110.93756|38
Saint Elizabeth of Hungary Catholic Church|39.74269|-105.00214|38|6
Muenster University Center|42.78594|-96.92529|38|0
University of Alabama Student Center|33.21441|-87.54568|38|0
Parque Alcorcón|40.34626|-3.85451|37|14
Bâtiment 2B - Le Bateau|48.11609|-1.63805|37
Eriol|47.2143|-1.52693|37
La Galerie|44.17749|0.63343|37
De Kluis Hoofdgebouw|50.7987|4.66633|37
IUT Lyon 1 - Département Informatique - Bâtiment 2|45.78617|4.88353|37|0
La Galerie Saint-Martin-d’Hères|45.18489|5.75864|37|14
Hall|47.22496|5.96211|37|11
City Center|51.53722|7.22477|37|14
Mensa|52.89787|10.44464|37|1
Bahnhofspassagen|52.39186|13.06623|37
Haus N|52.42674|13.35697|37|0
Prismakeskus|60.63026|24.86599|37|14
Promenada Center|50.47136|30.47734|37|14
UAH|10.84209|106.76447|37|0
Council Office|-32.52639|115.72111|37|16
Costco|33.52132|-117.15423|37
Admin Building|32.22757|-110.88878|37|2
21c Museum Hotel|38.2568|-85.76185|37|10
Auburn Career Center|41.64891|-81.24422|37|2
Lighthouse for the Blind of the Palm Beaches|26.75415|-80.08233|37
Derriford Hospital|50.41615|-4.11469|36|11
Mercado Sur|42.33794|-3.70042|36|14
Intermarché Côté Lac|43.72713|-1.0725|36|14
P3 Gare Saint-Jean|44.82419|-0.55512|36
Saumur Le Centre|47.26204|-0.09138|36|14
Centre Commercial Ermont|48.98828|2.24524|36|14
Gare de Lyon Perrache|45.74846|4.82583|36|13
Nautibus (extension)|45.78233|4.86637|36|0
Station Assen|52.99249|6.57077|36|13
Lernzentrum am Fasanenschlösschen|49.01278|8.41221|36|0
Ö-Center|49.20526|9.48799|36
Blocco F|44.83333|11.59951|36|0
Barnsjukhus|57.71968|12.05188|36|11
Växthuset|57.71905|12.0514|36|11
Centrum Handlowe Krokus|50.08746|19.98158|36|14
West Station I|52.21914|20.96664|36
UTS Building 5|-33.88008|151.20198|36|0
Thornton Shopping Centre|-32.77689|151.64017|36|14
Japan Center West|37.78515|-122.43056|36
Southwest Justice Center|33.58205|-117.12089|36|16
G. G. Brown Building|42.2933|-83.71399|36|0
Student Center|41.14756|-81.34313|36|0
J-Wing|43.46967|-79.69896|36|1
Edificio C|-33.03602|-71.5946|36|0
Edificio C|-33.03602|-71.5946|36|0
Eurostars Monte Real|40.47517|-3.74306|35|10
Lower School & Science Corridor|51.41602|-2.73839|35|2
(S)pace' Campus|44.79478|-0.61233|35|16
Centre Commercial Rouffiac|43.66669|1.5146|35|14
Massy TGV|48.72585|2.26138|35|13
Technicum (blok 2)|51.04596|3.72777|35|0
De Vaarsche Hoef|51.38081|5.69233|35
Altbau|51.56099|8.10397|35|2
Verwaltung|52.89741|10.44626|35|1
Centro Commerciale Mugnano|40.91069|14.22302|35|14
Galeria Corso|53.9098|14.24631|35|14
Galeria Pestka|52.43738|16.918|35|14
Astri keskus|59.38125|28.17594|35
7A棟|36.08652|140.10608|35|0
Fairfield Gardens|-27.50912|153.02589|35|14
Lincoln Square South|47.61476|-122.20083|35
5th Street Hub|39.74155|-105.01033|35|0
Soriana Súper|18.86214|-97.10751|35|14
Centennial Hall|45.55258|-94.15037|35|0
Building 1|44.98828|-93.21435|35
Building 7|44.98853|-93.21355|35
Building 2|44.98862|-93.21445|35
Building 8|44.98913|-93.21341|35
Rotunda (Building #6)|41.97562|-87.90323|35
Merivale Mall|45.34549|-75.73174|35|14
Jonsson-Rowland Science Center|42.72872|-73.68061|35|0
Gaia Jardim|41.13738|-8.63825|34
Associação de Estudantes (X)|41.17626|-8.59686|34|0
Le Carrousel|47.2164|-1.54036|34|13
Archéopôle|44.79343|-0.6192|34|0
Bâtiment C|48.99657|1.70976|34|0
Gare de Saint-Quentin-en-Yvelines - Montigny-le-Bretonneux|48.78688|2.04474|34|13
Marne-la-Vallee Chessy|48.87041|2.78283|34|13
BluePoint Antwerpen|51.1869|4.43596|34
Mind Mystery|51.47182|6.06261|34|3
Marie Kamphuisborg|53.24216|6.53646|34|0
ZentRo|49.37787|10.1901|34
Meitnerbau|50.68404|10.94068|34|0
Gebäude S|47.86665|12.10905|34|1
VoltAir|52.5174|13.41703|34
ČVUT budova D|50.10458|14.38767|34|0
Sąd Okręgowy w Koszalinie|54.19195|16.19998|34|16
S384|68.832|16.57564|34|19
S384|68.83015|16.57322|34|19
D épület|47.4791|19.05782|34|0
M1 Częstochowa|50.83753|19.11697|34|14
Hala G|51.64836|19.49112|34
Billa|48.70635|21.23961|34|14
Kauppakeskus Manski|60.86989|26.70435|34|14
工学部４号館B|26.25251|127.76739|34|0
Corvallis Community Center|44.57305|-123.2805|34
Donovan Arts Center|39.16715|-84.40088|34|2
Reiss Science Building|38.90953|-77.07347|34|0
BIG Bompreço|-18.95746|-48.27645|33
James Gregory Centre|57.17971|-2.11144|33
Gare Sud|47.21629|-1.54222|33|13
Les Halles de Dax|43.70805|-1.05387|33|14
Château de Dangu|49.24728|1.6952|33|8
Nouvelle Halle Charras|48.89611|2.25417|33
Marché des Batignolles|48.88946|2.3194|33|14
Homerusmarkt|52.35701|5.15392|33|14
Liège Expo|50.64693|5.61102|33|16
Thon Senter Voss|60.62861|6.43514|33
vlexx GmbH|50.00733|8.24913|33
Terminal 1|53.05223|8.78562|33|13
L Laborgebäude Elektrotechnik|52.17618|10.54727|33|0
Meridiana Città Shopping|44.71065|10.6058|33
Haus der Weiterbildung|48.07709|11.66243|33|16
ALEX-Center|49.03402|12.11213|33|14
Centro Commerciale Val di Chienti|43.27967|13.50245|33|14
Oder-Center|53.06553|14.27353|33
Supernova Qlandia Kamnik|46.19903|14.59681|33|14
Varus;ТЦ "Нагорний"|48.45058|35.0587|33|14
龍光樓 Lung Kwong House|22.34138|114.1936|33
Joondalup Library|-31.74358|115.77357|33|16
Gedung B FMIPA|-4.00426|122.52266|33|0
Mooroolbark Terrace|-37.78597|145.31402|33|14
Vancouver Internatonal Airport - South Terminal|49.18054|-123.17032|33
Sunnyvale Public Library Lakewood Branch & Learning Center|37.39761|-122.00199|33|16
DoubleTree by Hilton Hotel Jacksonville Riverfront|30.32001|-81.65796|33|10
New Weave|39.13579|-76.82672|33|14
The Guildhall|50.72383|-3.53282|32|14
Retail Multiples Shopping Centre|52.58546|-1.98533|32|14
Les Halles|46.84815|-1.87719|32|14
Marché|45.94395|-0.52011|32
Galerie Nationale|47.39262|0.68859|32|14
Gare de Chelles Gournay|48.87405|2.5832|32|13
Hall 1|45.76062|4.8605|32|13
Kommandobunker|60.32733|5.0821|32|19
L'Oppidum|46.74748|5.91011|32
La Galerie Annemasse|46.19542|6.25376|32|14
Stadtgalerie|51.11167|6.9502|32
Ruhrtal Center|51.3873|7.38631|32|14
V03 (M)|53.15034|8.18106|32|0
Institut für Arbeitswissenschaft und Betriebsorganisation|49.01465|8.41577|32|0
Kaisergalerie|53.55238|9.98927|32
Büroräume|52.89733|10.44549|32|1
Donaumeile|48.71585|10.7682|32|14
Felix-Klein-Gebäude|49.57385|11.03023|32|0
Geowissenschaften II|49.92993|11.58077|32|0
Verwalterhaus|52.52712|13.41634|32
Auchan|47.38175|19.02695|32|14
Budafoki Szomszédok Piaca|47.42801|19.04008|32
Lőrinc Center|47.43334|19.20175|32|14
Maxinge|60.13008|19.93324|32|14
Budynek C|49.86987|21.7864|32|2
Government Polytechnic College Kottayam|9.55753|76.51428|32|1
V Bldg|14.82658|120.2815|32
The Atrium Shopping Centre|-31.09115|150.92925|32|14
Tamworth Square|-31.09237|150.93277|32|14
San Jose Marriott|37.33032|-121.88834|32|10
University Computer Center|34.17834|-103.3499|32|0
James W Miller Learning Resources Center|45.55311|-94.15325|32
Terminal B|42.36272|-71.01881|32|13
Shopping Park Europeu|-26.88668|-49.06845|31|14
Unidade de Ensino e Docência (UED) - FCE/UnB|-15.8444|-48.10183|31|0
Unidade de Ensino e Docência (UED) - FCE/UnB|-15.8444|-48.10183|31|0
Bâtiment C|48.39916|-4.50569|31|0
Leamington Spa Baptist Church|52.2932|-1.53346|31|6
James France|52.76504|-1.22722|31
Voltagebouw|51.01182|3.70832|31
Centre Commercial Les Arcades|43.5725|3.84716|31|14
Condorcet|45.7793|4.86747|31|0
Gare d'Aix-en-Provence TGV|43.45514|5.31722|31|13
Gare de Nice-Ville|43.70445|7.26192|31|13
KT-Halle|48.57349|7.81575|31
V03 (S)|53.15006|8.18082|31
Taunus Carré|50.25458|8.64261|31|14
Hirschmann Automotive|47.28488|9.58751|31
Nordstädter Markt|52.38784|9.7243|31|14
REWE Center|54.30842|10.10967|31|14
Haus T|52.42702|13.35607|31|0
Dworzec PKP Katowice imienia Konstantego Wolnego|50.25824|19.01734|31|13
Teika Plaza|56.97432|24.1623|31|14
Prisma Kouvola|60.87195|26.65539|31|14
Quattro Family Club Dem Hotel|36.57914|31.8869|31|10
Downtown Mall Block C|22.55963|88.49531|31|14
COM1|1.29502|103.77391|31
Armadale Town Hall|-32.15067|116.01876|31
C Bldg|14.8263|120.28189|31
Julian Felipe Hall|14.32114|120.96286|31|0
Natural Sciences Building|61.19061|-149.82233|31|0
Communications (20)|-34.40594|150.87849|31|0
C Block|-36.89027|174.68902|31|2
Kinokuniya Mall|37.78496|-122.43188|31
Hilton San Jose|37.32925|-121.89046|31|10
Harris Dining Hall (HDH)|29.88812|-97.95125|31|0
Envision Child Development Center|37.69555|-97.33781|31
Concourse G (Building #7)|41.97422|-87.90324|31
Fifth Third Center|41.8787|-87.639|31
Centro Maya|20.61897|-87.09706|31
The Cedar Point Center at BGSU Firelands|41.39681|-82.59481|31|0
Bloco A|-21.7734|-43.36589|30|0
Gare Rabat Agdal|34.0012|-6.85739|30|13
Amphithéâtres|48.3966|-4.48749|30|0
Bâtiment B|48.3966|-4.48749|30|0
Bâtiment A|48.39636|-4.48675|30|0
Old College Building|56.46347|-2.97376|30|0
Bâtiment 2A|48.11643|-1.63759|30|0
Hildreds Shopping Centre|53.14192|0.34019|30|14
Bâtiment Descartes|48.81299|2.14826|30|0
Centre Commercial Espace Grand Cap|43.29869|3.47473|30|14
Perrache|45.74888|4.82615|30|13
Galerie marchande Auchan|45.19863|5.67238|30|14
Hôtel d'entreprises La Belle Vie|46.91843|6.30624|30
Winkelbau|53.47123|7.47646|30|2
Frankenthal Hbf Ftf|49.53641|8.34992|30
Mensa am Adenauerring|49.01198|8.41678|30|0
W-Bau|48.41852|9.94084|30|0
Konrad-Zuse-Haus|54.0776|12.10673|30|0
Dr. Kiss Ödön Orvosi Rendelő|46.80812|17.77915|30
Duudsonit Activity Park|60.16227|24.7373|30|14
ТРЦ Depo't center|48.50766|32.26412|30|14
Tutorial Block|26.51094|80.23232|30|0
Герцен park|56.47349|84.98326|30
Downtown Mall Block A|22.55896|88.49603|30|14
Vital Life|13.7458|100.55171|30
Concourse H/K Link|41.97507|-87.89999|30
Cambuslang Parish Church|55.81916|-4.16438|29|6
La Galerie|47.77629|-3.34293|29|14
Chemistry Building|54.76819|-1.5711|29|0
Château du Pin|47.45831|-0.54982|29
Centre Commercial Aushopping|43.30515|-0.33359|29|14
Le Central Gare|48.78685|2.04511|29
Gare du Nord d'Amiens|49.89057|2.30822|29|13
Terminal 1|49.0144|2.54185|29
Centre Commercial Portes de la Mer|43.68369|4.15428|29
Gebäude 8|49.23562|6.9739|29|0
Gare de Nice-Ville|43.70482|7.26168|29
Deverpark|53.08473|7.38287|29
Hôtel Ibis Budget Strasbourg Sud Illkirch Geispolsheim|48.51065|7.69771|29|10
Max & Moritz|49.09238|8.2812|29
Walle-Center|53.10108|8.78722|29|14
Padiglione B "Alessandro Manzoni"|45.80769|9.24135|29
Gebäude H|52.89822|10.44449|29|1
west|47.26438|11.37407|29
Augustiner Bräustübl|47.80541|13.03378|29
Diagnostisch-Internistisch-Neurologisches Zentrum (DINZ) - Haus 27|51.05694|13.78235|29|11
Supernova|46.24289|14.37883|29|14
Europeum|47.49599|19.07015|29|14
Felvételi épület|46.19466|19.60988|29|13
Elektrik-Elektronik ve Bilgisayar Mühendisliği|40.99272|39.77508|29|0
Sugandha Restaurant|23.6937|90.04927|29
TRAD MEJIRO|35.72157|139.7074|29
Alex Rorabaugh Recreation Center|39.12351|-123.20546|29
Park Royal North|49.32819|-123.13789|29
Saint Andrew Dung-Lac Catholic Church|45.46695|-122.89107|29|6
Memorial City Mall|29.78128|-95.53993|29
Holiday Inn University Plaza Hotel - Bowling Green|36.96938|-86.42882|29|10
Irvin Hall|39.50792|-84.73562|29|0
Shirley Mathis McBay Science Library|33.94604|-83.37533|29|0
Malcolm Grow Medical Clinics and Surgery Center|38.80901|-76.89579|29|11
Ciencias Económicas II (311)|4.63692|-74.08071|29|0
Young Orchard 2|41.82406|-71.39683|29
Instituto Tecnológico de Semicondutores|-29.79234|-51.14998|28
Complexe Sportif|46.97044|-1.29721|28
Centre Commercial Forum 20|48.80484|2.32666|28
Centre Commercial Carrefour Le Crès|43.64286|3.94094|28|14
Astrée|45.78341|4.87041|28|0
Médiathèque Paul-Zech|45.74085|4.88289|28|0
gebouw D|50.92542|5.39161|28|0
Vollahaugen|63.49623|9.13764|28|3
Bjørnebo|59.93348|10.67761|28
nEXt Emerson|43.82144|11.22238|28
München Ostbahnhof|48.12773|11.60433|28|13
TA1 (TAV)|57.7228|11.83868|28
Fakultät Informatik und Mathematik|49.00242|12.0975|28|1
Rathaus|46.67153|12.99982|28
Berlin Zoo Bhf.|52.5077|13.33262|28|13
E.Leclerc|46.52258|15.65342|28|14
Universitätssportzentrum Schmelz USZ 1|48.2037|16.3176|28|0
RIX Rīgas lidosta|56.92325|23.97811|28|13
Building 1|-31.73074|115.79199|28|16
Chemistry (18)|-34.40617|150.87912|28|0
Herpaquarium|38.2044|-85.70702|28
Louisville Equestrian Center|38.04436|-85.45477|28
Leonard Usina Hall of Science (C)(3)|25.67373|-80.37404|28|1
Downtown Mall|41.63884|-80.15561|28
Learning Support Center|39.63026|-77.66923|28|0
Casa del Estudiante|8.29665|-62.71206|27|0
Terminal 1|33.3751|-7.58192|27
Buttercrane Shopping Centre|54.17223|-6.34162|27|14
Bâtiment G|48.39927|-4.49881|27|0
Mamut|43.30104|-1.88301|27
Gare Nord|47.21755|-1.54211|27|13
Blake Building|50.79285|-0.65674|27|2
Harpur Centre|52.13607|-0.46934|27|14
Ashdown house|50.86507|-0.08293|27|0
Centre Commercial Carrefour|48.96444|2.25529|27
Thailong|48.5625|7.74089|27|14
HFU: Building C|48.05131|8.20891|27|0
nòva|45.44142|8.62504|27
Mensa|53.10804|8.85093|27|0
Katholisches Pfarrheim|51.37809|9.01547|27
Edificio V4 (22040)|45.47593|9.22948|27|0
BricoCenter|45.68974|9.41787|27|14
Hochschule Biberach Haus D|48.09367|9.78706|27|0
WERK3|48.1247|11.60601|27
Hörsaalgebäude|51.00964|13.87532|27
Obchodní centrum Central Kladno|50.14236|14.10265|27|14
Cottbus Hauptbahnhof|51.75027|14.32495|27|13
Galeria Hosso|54.17621|15.57708|27|14
Bålsta Centrum|59.56708|17.52932|27|14
ТРЦ «DiaMond»|53.84967|27.43357|27|14
Ocean Mall|50.41076|30.52393|27
DN Regalia|20.24089|85.75819|27
Building 2|-31.73101|115.79207|27|16
JR Chibaminato Station|35.60694|140.10262|27|13
Lighthouse Cove Inn|43.11866|-124.41043|27|10
Springfield City Hall|44.04706|-123.01845|27|16
Truman Home|39.09373|-94.42335|27|3
NO Nelson #4|38.80611|-89.94978|27|0
Brentwood Library|35.99455|-86.78959|27|16
Sloan Convention Center|36.96873|-86.42824|27
Economía (310)|4.63738|-74.08081|27|0
34th Street–Herald Square|40.74919|-73.98828|27|13
Montmorency|45.55803|-73.72133|27|13
Aeropuerto El Loa - Terminal|-22.49531|-68.90737|26|13
Bloco Anexo|-5.79018|-35.33846|26|1
Terminal Rodoviário da Vitória de Santo Antão|-8.11433|-35.29679|26
Centre commercial des Coquets|49.4627|1.07994|26|14
Centre commercial Auchan Castres|43.59007|2.18715|26|14
Action|48.89243|2.23997|26
Sheraton|49.00399|2.57099|26|10
Hotel Pirineos|42.26297|2.95868|26|10
Auchan|43.66656|4.63899|26|14
Sanitetsbunker|60.32513|5.08891|26|3
Carrefour Le Salamandrier|43.52819|6.45063|26|14
Gebäude 4|49.23551|6.97605|26|0
Fährhaus|53.34363|7.18619|26|13
Shopping Cité|48.78254|8.19187|26|14
Robert-Piloty-Gebäude|49.87751|8.65463|26|0
Zahnklinik|48.42256|9.95431|26|11
Hamburg Dammtor Bahnhof|53.56085|9.98959|26|16
Zentrales Hörsaalgebäude|48.39984|11.72423|26|0
Hansabibliothek|52.51709|13.34273|26|16
Kindl Boulevard|52.47888|13.42678|26|14
IKEA|45.86581|13.43281|26|14
Türkenwirt|48.23748|16.3349|26|0
Franz-Schwackhöfer-Haus|48.238|16.33184|26|0
Aquarius|50.68261|16.61822|26
Dekada|51.59732|18.72557|26
CH E. Leclerc|50.71676|23.27329|26|14
Areotel|1.36138|103.99207|26|10
Toowong Village Shopping Centre|-27.48472|152.99306|26|14
The Amazing Brentwood|49.26733|-123.00195|26
Student Recreation Center (SRC)|29.88865|-97.95065|26
Parking Garage|38.18723|-85.7426|26
Kroger|39.71617|-82.57931|26|14
iSTEM Early College High School|41.69481|-81.28447|26|2
Easy Parking|-12.08571|-76.97587|26
Asociación Amigos del Museo Nacional de Bellas Artes|-34.58362|-58.39262|25
Prédio B|-21.82027|-46.66182|25|0
Prédio B|-21.82027|-46.66182|25|0
Prédio B|-21.82027|-46.66182|25|0
Alegro Sintra|38.77504|-9.34013|25|14
Cais do Sodré|38.70589|-9.14463|25|13
Terminal 2|33.37223|-7.58146|25|15
Service de Santé Universitaire|48.39959|-4.49501|25|0
Bâtiment 42 - École supérieure d'ingénieurs de Rennes|48.11817|-1.63622|25|0
Medersa KHALDOUNIA -المدرسة الخلدونية -ⵎⴷⴰⵔⵙⴰ ⵜⴰⵅⴰⵍⴷⵓⵏⵉⵜ|34.87766|-1.28978|25|8
Immeuble Atrium|44.18007|0.62701|25
Auchan|47.42605|0.65783|25|14
École d’Enseignements Artistiques|43.58327|1.34658|25
Diesel|49.4152|2.81801|25|0
Winkelcentrum Westpolder|51.83663|4.68532|25|14
Bibliothèque Universitaire Moretus Plantin|50.46606|4.85837|25|0
Sanitetsbunker|60.32309|5.08258|25|19
Einkaufzentrum Limbecker Platz|51.45831|7.00598|25|14
MP Biomedicals|48.52418|7.73454|25
M - Mensa|53.14742|8.17866|25|0
Terminal 3 Parkhaus|50.02778|8.5837|25
Kaufmannshaus|53.55212|9.98864|25
Informatik und Regionales Rechenzentrum (RRZE)|49.57375|11.02738|25|0
OBI|47.814|12.11693|25
Löwencenter|51.34774|12.26665|25
Ekholmen Centrum|58.38052|15.6805|25|14
Ilse-Wallentin-Haus|48.23797|16.33102|25|0
Centrum PARIS|53.14884|18.11185|25
St. Erik|60.45005|22.26385|25|14
NTUC Fairprice Finest|1.4362|103.78564|25|14
T1 衛星客運廊 T1 Satellite Concourse|22.31722|113.93022|25|13
Gosnells Police and Community Youth Centre|-32.03827|115.9671|25
7B棟|36.08623|140.10646|25|0
Albany Mega Centre|-36.73117|174.70598|25|14
Peter W. Stott Center and Viking Pavilion|45.51097|-122.68683|25|0
Milpitas High F-Building|37.44991|-121.90076|25|2
Performing Arts Center|33.38681|-111.86555|25|1
MakeICT - Wichita's Makerspace|37.65809|-97.26734|25
Marietta Square Market|33.95422|-84.55146|25|14
(Closed to passengers since June 2025)|-12.02292|-77.1082|25
Bloco B|-21.77319|-43.36608|24|0
Golden Square Shopping Centre|53.3901|-2.59575|24|14
Chiltern Lifestyle Centre|51.67567|-0.6024|24|16
Mairie annexe|48.78759|2.22862|24
Auchan|48.58445|2.30307|24|14
Mairie de Vitry-le-François|48.7248|4.5893|24|16
Centre Commercial E.Leclerc|43.70679|4.64471|24|14
Centre Commercial E.Leclerc|45.59492|5.26706|24|14
Studiecentrum Radboudumc|51.82497|5.86247|24|0
Bâtiment Vert MEMC|47.22561|5.96163|24|11
Mensa Campo|50.72716|7.08325|24
Gemeindeheim St. Joseph|51.43731|7.10212|24|16
Wiesbaden Hauptbahnhof|50.07007|8.24387|24|13
FH Altbau|53.5788|9.72791|24|0
EIKON-Turm|48.14872|11.56697|24|0
UNIUD Lab Village|46.0824|13.2152|24|0
Halle 7|52.5017|13.27325|24|17
Kaiser-Wilhelm-Passage|52.48585|13.35702|24|14
Galeria Hosso|54.17649|15.57383|24|14
Dworzec PKP Bolesławiec|51.2659|15.5689|24|13
Wien Praterstern|48.21857|16.39206|24|13
Europa Centralna|50.26636|18.7169|24|14
S1 Dąbrovia|50.31853|19.21304|24|14
Terminal 2|13.1986|77.7176|24|13
Crossways|-31.95001|115.82453|24|14
Max Bell Hall|48.34803|-123.56464|24|2
CCD Clear Creek Building|39.74226|-105.00177|24|0
CCD Bear Creek Building|39.7409|-105.00438|24|0
Student Center South|29.72002|-95.34006|24
Alexander Building|38.25769|-85.76293|24
Harbert Center|32.60625|-85.48333|24|0
Fine Arts Center|41.3766|-83.63374|24|0
Escuela de Ingeniería Civil|8.29583|-62.71216|23|0
Patio Shopping Center|-18.58569|-46.51354|23
Centro Comercial Continente de Loures|38.81854|-9.17578|23|14
Centre de vie étudiante et SUAPS|47.9724|-4.09486|23|0
CineBowl|52.89965|-1.85742|23
Niort|46.31941|-0.45465|23|13
Laboratoire de mathématiques Raphaël Salem|49.38758|1.06941|23|1
Carrefour|48.9884|2.24504|23
Halles Centrales|43.40227|3.69499|23
De Therminal|51.04453|3.72795|23|0
Ariane|45.77993|4.86924|23|0
Sanitetsbunkeren|61.5983|5.02532|23|3
B7b - Petits Amphithéâtres|50.5831|5.56762|23|0
Bâtiment 8-9|45.5583|5.91277|23|0
Hall Saint-Léon|48.68964|6.17328|23|13
Gebäude 7|49.23562|6.97457|23|0
Hertz-Hörsaal|49.00953|8.41287|23|0
KIT-Gebäude ZOM|49.01304|8.41594|23|0
Edificio 11 – Architettura|45.47984|9.22706|23|0
B Hörsäle A, C, E|52.17637|10.54822|23|0
Ex-forno|43.79873|11.25441|23
Zračna luka Zadar|44.09671|15.35344|23|13
IKEA|58.43331|15.58676|23|14
UFR Droit Economie|-20.90262|55.484|23
Ahmedabad One|23.03982|72.53146|23
arfa karim block|32.6414|74.16759|23
Mandurah Community Museum|-32.535|115.71957|23|3
Depot Admin|-32.23696|115.79751|23|16
City of Subiaco Operations Centre|-31.94546|115.8124|23|16
Network Maintenance Admin Building|-33.72028|150.4273|23
Braille Institute|33.83907|-117.98524|23
Plaza La Rosa|19.42574|-99.16457|23|14
Sherburne Hall|45.55464|-94.15022|23|1
Building 4|44.98939|-93.2143|23
Building 9|44.9895|-93.21344|23
Yearling Barn #1|38.16619|-84.71891|23|20
Yearling Barn #2|38.16768|-84.72618|23|20
Main Reception building|28.35816|-81.49295|23|10
Maison Marie-Fréderick (Hébergement)|46.81278|-71.23187|23
Faculdade SENAC Campus I|-30.03546|-51.22617|22|2
Pavilhão Carlos Ramos|41.14556|-8.60025|22
Princesshay|50.72402|-3.5278|22
Guildhall Car Park|50.72404|-3.53302|22
Sanderson Building|55.923|-3.17193|22|0
St Nicholas Arcades|54.04897|-2.79893|22|14
Hyper U|44.61703|-1.07589|22
Institut Claude Laugénie|43.3156|-0.36611|22|0
Rive Marine|49.17757|-0.35116|22
Bâtiment B|48.99631|1.71048|22|0
Auchan|49.0776|2.07871|22|14
Val d'Europe Restaurants|48.85512|2.78357|22
Forum|50.81977|4.39909|22|0
Hal 5|50.88329|4.72233|22
Auchan Rive de Saône|46.32614|4.83898|22
M19|60.32647|5.08221|22|19
Buffalo Grill|46.90396|6.3304|22|14
Block 4|51.25591|6.75237|22
Galleria|50.65993|6.78887|22|14
Krämer Pferdesport|48.52839|7.68681|22|14
Adolf-Würth-Gebäude|49.01032|8.41247|22|0
A10|50.58701|8.68346|22|0
Università degli Studi di Milano – Polo di Mediazione Interculturale|45.52182|9.23276|22|16
Bellevue Senteret|59.25188|10.41605|22|14
Centro Commerciale Coop|42.92782|10.76542|22|14
Ilmkreis Center IKC|50.82927|10.96855|22|14
Altmark-Forum|52.60001|11.83548|22|14
IKEA|57.77449|12.00189|22|14
DEZ Dreiflüsse-Einkaufszentrum|48.56389|13.4306|22
Městská knihovna Rakovník|50.10415|13.73238|22|16
Dworzec PKP Piła Główna|53.14307|16.74399|22|13
Namiņi|57.07571|24.32537|22|2
Tammsaare Keskus|59.40566|24.69136|22
Museokeskus Taika|60.63098|24.86148|22|3
All|53.96441|27.53593|22
Building 5|1.34164|103.96271|22|0
Vincom+ Nam Long|10.74403|106.73259|22
Main Building|14.3013|120.95686|22
Hirakatashi eki|34.81607|135.64879|22|13
F Block|-36.89123|174.69109|22
D Block|-36.89023|174.69005|22|2
Civic Center Station|37.77935|-122.41395|22|13
Powell Street Station|37.78497|-122.40669|22|13
Milpitas High E-Building|37.44956|-121.90124|22|2
Apache Junction Public Library|33.42558|-111.54531|22|16
Jeppesen Terminal|39.84978|-104.67383|22
Our Lady Queen of Peace Chapel|30.23132|-97.75588|22
Tarrant County College Southeast Campus SE01|32.63978|-97.07176|22|1
Biblioteca|19.54122|-96.92718|22|0
Madison Public Market|43.09332|-89.36178|22|14
Theory and Computing Sciences (240)|41.71783|-87.98281|22
Gateway Shopping Center|30.85448|-83.94807|22|14
Adena Mansion Visitor Center|39.35374|-83.01782|22
Walter Royal Davis Library|35.91096|-79.04789|22
Rochester Movies 10|43.10057|-77.63107|22|5
Administrativo|6.01|-73.66815|22
Instituto Provincial de Educación Técnica 265|-31.80423|-64.41374|21|2
Torre Ocidente|38.75384|-9.18897|21
Casa da Cultura|43.0784|-8.40324|21|16
Longford Centre|53.72903|-7.7984|21|14
Centro Comercial Kinépolis|37.2147|-3.61686|21
B Block|51.31951|-0.72468|21|2
Maison des Arts|44.7947|-0.61618|21
Gare Angers - Saint-Laud SNCF|47.46454|-0.55714|21|13
Maison de l'Étudiant|43.31332|-0.36695|21
Grand Arcade|52.20396|0.12098|21
Poitiers|46.58221|0.3331|21|13
Janice Court|51.38651|1.394|21
Bâtiment 5|43.63307|3.86215|21|0
Centre Vétérinaire du Château d'eau|50.67831|4.70751|21
Centre commercial Chasse Sud|45.5755|4.80923|21|14
Bâtiment Jean-François Cier|45.74062|4.88218|21|0
Block 3|51.25593|6.7529|21
Block 2|51.256|6.75357|21
Friesenhaus|53.69085|7.68479|21|10
Møvik fort|58.09073|7.96819|21|19
Kanonmuseet|58.09086|7.96807|21|3
Pattinodromo Renzo Zanchetta|45.43419|8.60743|21
Centro Commerciale Belforte|45.80719|8.86213|21
Padiglione C|45.80811|9.2407|21
REWE|48.54413|9.28932|21|14
Seminarräume|52.89762|10.44585|21|1
Lade Arena II|63.44162|10.45979|21|14
Lade Arena I|63.44034|10.46264|21
Löbtau-Passage|51.0432|13.70318|21|14
Ratusz|54.17601|15.57649|21|16
Leroy Merlin|54.16351|15.59659|21|14
Rezydencja Warszawska|52.18363|20.83909|21
Pasaż Muranów|52.24404|20.99091|21|14
Centrum Handlowe Józefosław|52.09331|21.03788|21|14
Budynek B|49.87038|21.78551|21|2
Freedom City Shopping Mall|0.27372|32.56589|21
Rosedale Club|22.56313|88.49111|21
Building 3|-31.7319|115.79264|21
City of South Perth Operations Centre|-31.997|115.88125|21|16
Paulo Campos Hall|14.32092|120.96289|21|0
UniCentre (11)|-34.40763|150.87922|21|0
Milpitas High G-Building|37.45038|-121.90013|21|2
The Coloradan|39.75445|-105.0005|21
The Westin San Antonio North|29.53566|-98.56404|21|10
Michael J. Cemo Hall|29.72187|-95.34012|21
Concourse H|41.97374|-87.90028|21
Gallery 27|38.2176|-85.7609|21|4
Oldham County Public Library|38.40176|-85.38043|21|16
East Quadrangle|42.27292|-83.73513|21
Central Hall|41.37708|-83.63766|21|0
D Building|45.34901|-75.7566|21|1
Biblioteca FCT/UNL|38.6627|-9.20533|20
Centro de Operações de Mobilidade de Viseu|40.66172|-7.91617|20|13
Bâtiment H|48.39957|-4.49897|20|0
Murray Street Car Park|51.68157|-4.16085|20
Princesshay|50.72474|-3.52792|20|14
Stewart Mason|52.76537|-1.22662|20
Festival Place Car Park|51.26557|-1.08623|20
Centre Julio González|39.47971|-0.3826|20|3
UPSSITECH|43.56176|1.46983|20|0
Centre Commercial Aushopping Châteauroux|46.7911|1.73513|20|14
Résidence Lorraine|48.8902|2.2453|20
Damiers de Bretagne|48.88919|2.25322|20
Gare de Saint-Ouen|48.90536|2.32237|20|13
Cinéville Hénin-Beaumont|50.40547|2.97267|20
SIMONA Research Flight Simulator|51.99066|4.37573|20|0
Cour Oxygène|45.76209|4.85689|20
Pavillon Nétien - RDC|45.74171|4.87928|20|0
M19|60.32149|5.08334|20|19
M19|60.3244|5.08775|20|19
Bâtiment 10|45.55856|5.9126|20|0
IUT Saint-Dié - Alice Guy|48.28955|6.94236|20|0
Gebäude 2|49.23583|6.97562|20|0
Salles de réunion du Centre culturel Saint-Thomas|48.59493|7.78064|20
Parkhaus am Hauptbahnhof|52.37768|9.7431|20
Haus F|53.59978|9.93374|20|0
O25|48.4224|9.95557|20|0
Huldrehallen|59.40185|9.96243|20
Illerpark|48.00411|10.16751|20|14
Locaux Communs 1|35.76429|10.80641|20|0
Kaiserstallung|49.45826|11.07782|20|5
TUM School of Education|48.14386|11.55804|20|0
Rathaus|47.97296|11.65352|20|16
Rost- und Silberlaube|52.45275|13.28846|20|0
ICG SPSC ITI|47.05834|15.45814|20|0
Hosso|54.00402|15.99069|20
Centrum Nowe Czyżyny|50.07714|20.01642|20|14
Niittykummun metrokeskus|60.17017|24.76338|20|14
City Park|44.20369|28.63204|20
SHTP-TRANNING 1|10.85475|106.78552|20
Building B|14.82653|120.28166|20
A Block|-36.89096|174.68984|20|2
Pier 57 - Miner's Landing|47.60607|-122.34148|20|14
LACMA David Geffen Galleries|34.06285|-118.35785|20
Galleria Mall|36.06735|-115.04218|20|14
11th Block|37.72624|-97.27941|20
Hilton Garden Inn|38.31059|-85.57639|20|10
Franklin Park Conservatory|39.96586|-82.9533|20
Engineering 3|43.47168|-80.5407|20|0
Northland Center|40.80299|-77.88725|20|14
Richmond Public Library|37.54278|-77.44247|20|16` };
