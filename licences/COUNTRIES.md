# Country by country: what is open

For each country and territory once: is there an aerial photo, an old map or photo, a map of the parcels and a reading of the river levels that
this world may show? The list grows on the branch `maps`, a few places at a time, from the top down. What was found is a row of a list in
`layers/ground.js` (aerial photos), `layers/archive.js` (old maps), `layers/city.js` (parcels) or `layers/nature.js` (river levels), with its terms in
`SOURCES.md` and the page where they were read in `licences/CHECKED.md`.

| Word | Means |
|---|---|
| `?` | not looked at yet |
| `in` | stands in the world already |
| `new` | found, tried and added on the branch `maps` |
| `key` | open, but only with a free key or account, which only the keeper can make: where, stands in the last column |
| `no CORS` | open, but its server lets no other website read it |
| `no licence` | there is one, but no open licence is stated for it |
| `too slow` | open, but one piece takes longer than ten seconds |
| `none` | looked for, nothing found |

| No. | Code | Place | Aerial photo | Old maps | Parcels | River levels | Read on | Where, and what is said there |
|---|---|---|---|---|---|---|---|---|
| 1 | GB | United Kingdom | new: coast of Northern Ireland, Hampshire | key | new: England, Scotland | in | 1 Jan 2027 | No open photo of the whole country was found. Old maps: see England |
| 2 | GB-ENG | … England | new: Hampshire | key | new | in | 1 Jan 2027 | Photo: Hampshire County Council, 2013, OGL; the Environment Agency gives its own out as files only; the coast (coastalmonitoring.org) wants a free account. Old maps: National Library of Scotland, most of them CC BY, but a website needs a key of MapTiler (maptiler.com); the Library was asked by letter on 30 Dec; the scans at ooc.openstreetmap.org are for non-commercial use. Parcels: HM Land Registry through planning.data.gov.uk |
| 3 | GB-SCT | … Scotland | none | in work elsewhere | new | in | 1 Jan 2027 | maps.gov.scot shows only an index of who has which photo. Parcels: Registers of Scotland, OGL |
| 4 | GB-WLS | … Wales | none | key | no CORS | key | 1 Jan 2027 | datamap.gov.wales lists the flights, not the photos. Old maps: as in England. Parcels: HM Land Registry, OGL. River levels: free key at api-portal.naturalresources.wales, OGL |
| 5 | GB-NIR | … Northern Ireland | new: the coast | none | none | none | 1 Jan 2027 | Photo: DAERA, 2021, OGL. The six-inch maps of 1829 to 1862 are open (OGL) as files only. River levels: only a page to look at (hydrometcloud.de) |
| 6 | IE | Ireland | no licence | no licence | none | no CORS | 1 Jan 2027 | Tailte Éireann’s photos and old maps are for licensed users (MapGenie). Parcels: CC BY 4.0, but as raw shapes, not as a map. River levels: waterlevel.ie, CC BY 4.0 |
| 7 | IT | Italy | in: South Tyrol, Bologna; new: 18 of 20 regions | in: Sardinia; new: Lombardy, Emilia-Romagna, South Tyrol | new: South Tyrol; else no CORS | new: Lombardy, Veneto, South Tyrol | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites. The old photos of the Geoportale Nazionale (1988 to 2012) come only from an address without https |
| 8 | IT | … Lombardy | new | new: 1975 | no CORS | new | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: Regione Lombardia, CC BY 4.0; 1954 says “copyright”. Levels: ARPA Lombardia, CC0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 9 | IT | … Piedmont | new | no CORS | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: Turin’s map sheets of 1880 to 1969, CC BY 4.0, refused to a browser (geomap.reteunitaria.piemonte.it). Levels: ARPA Piemonte’s map service has rain, wind and warmth only |
| 10 | IT | … Veneto | new | no licence | no CORS | new | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: the region’s service holds the US Army’s edition of Italian sheets, without terms. Levels: ARPAV, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 11 | IT | … Tuscany | new | too slow | no CORS | no CORS | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: photos of 1954 and 1975 in geodati.gov.it, but www502.regione.toscana.it did not answer three times. Levels: cfr.toscana.it, a page, no terms seen |
| 12 | IT | … Lazio and Rome | new | no licence | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: 1954, “fonte IGM”, no licence (geoportale.regione.lazio.it); parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 13 | IT | … Emilia-Romagna | in: Bologna; else no licence | new: 1814 to 1978 | no CORS | no CORS | 1 Jan 2027 | Photo: not in AGEA’s service yet, the region’s copy is for restricted use. Old: Regione Emilia-Romagna, CC BY 4.0. Levels: CC BY-NC-SA (read on 28 Dec) |
| 14 | IT | … Liguria | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0, and the Comune di Genova, CC BY 4.0. Levels: omirl.regione.liguria.it did not answer |
| 15 | IT | … Friuli-Venezia Giulia | new | too slow | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. serviziogc.regione.fvg.it did not answer three times. Levels: only the places of the gauges are open |
| 16 | IT | … Trentino | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Parcels: the province’s own server is closed to other websites (28 Dec) |
| 17 | IT | … South Tyrol | in | new: 1858 to 2011 | new | new | 1 Jan 2027 | Autonomous Province of Bolzano, CC0 |
| 18 | IT | … Marche | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 19 | IT | … Umbria | new | no licence | no CORS | too slow | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: photos of 1977 and 1997, not to be sold or not for commercial use. Levels: dati.regione.umbria.it did not answer |
| 20 | IT | … Abruzzo | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: only the plans of the flights; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 21 | IT | … Molise | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 22 | IT | … Campania and Naples | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 23 | IT | … Apulia | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. The region’s photo of 2006 is open (IODL 2.0), but no service was named for it; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 24 | IT | … Basilicata | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0, no finer than about two metres; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 25 | IT | … Calabria | none | none | no CORS | none | 1 Jan 2027 | Not in AGEA’s service yet: look again when a flight of 2025 is there; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 26 | IT | … Sicily | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 27 | IT | … Sardinia | new | in | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 28 | IT | … Aosta Valley | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 29 | DK | Denmark | ? | ? | ? | ? | | |
| 30 | SE | Sweden | in: Gothenburg | ? | ? | ? | | |
| 31 | NO | Norway | in: Svalbard only | in | in | ? | | |
| 32 | IS | Iceland | ? | ? | ? | ? | | |
| 33 | SI | Slovenia | ? | ? | in | in | | |
| 34 | HR | Croatia | ? | ? | ? | ? | | |
| 35 | HU | Hungary | ? | ? | ? | ? | | |
| 36 | RO | Romania | ? | ? | ? | ? | | |
| 37 | BG | Bulgaria | ? | ? | ? | ? | | |
| 38 | GR | Greece | ? | ? | ? | ? | | |
| 39 | CY | Cyprus | ? | ? | ? | ? | | |
| 40 | MT | Malta | ? | ? | ? | ? | | |
| 41 | LT | Lithuania | ? | ? | ? | ? | | |
| 42 | LV | Latvia | ? | ? | ? | ? | | |
| 43 | LU | Luxembourg | ? | ? | ? | ? | | |
| 44 | RS | Serbia | ? | ? | ? | ? | | |
| 45 | BA | Bosnia & Herzegovina | ? | ? | ? | ? | | |
| 46 | ME | Montenegro | ? | ? | ? | ? | | |
| 47 | MK | North Macedonia | ? | ? | ? | ? | | |
| 48 | AL | Albania | ? | ? | ? | ? | | |
| 49 | XK | Kosovo | ? | ? | ? | ? | | |
| 50 | MD | Moldova | ? | ? | ? | ? | | |
| 51 | UA | Ukraine | ? | ? | ? | ? | | |
| 52 | AD | Andorra | ? | ? | ? | ? | | |
| 53 | SM | San Marino | ? | ? | ? | ? | | |
| 54 | VA | Vatican City | ? | ? | ? | ? | | |
| 55 | MC | Monaco | ? | ? | ? | ? | | |
| 56 | GI | Gibraltar | ? | ? | ? | ? | | |
| 57 | FO | Faroe Islands | ? | ? | ? | ? | | |
| 58 | GL | Greenland | ? | ? | ? | ? | | |
| 59 | AX | Åland Islands | ? | ? | ? | ? | | |
| 60 | IM | Isle of Man | ? | ? | ? | ? | | |
| 61 | JE | Jersey | ? | ? | ? | ? | | |
| 62 | GG | Guernsey | ? | ? | ? | ? | | |
| 63 | PT | Portugal | in: mainland | ? | ? | ? | | |
| 64 | TR | Türkiye | ? | ? | ? | ? | | |
| 65 | GE | Georgia | ? | ? | ? | ? | | |
| 66 | AM | Armenia | ? | ? | ? | ? | | |
| 67 | AZ | Azerbaijan | ? | ? | ? | ? | | |
| 68 | BY | Belarus | ? | ? | ? | ? | | |
| 69 | RU | Russia | ? | ? | ? | ? | | |
| 70 | IN | India | ? | ? | ? | ? | | |
| 71 | IN | … Delhi | ? | ? | ? | ? | | |
| 72 | IN | … Mumbai and Maharashtra | ? | ? | ? | ? | | |
| 73 | IN | … Karnataka and Bengaluru | ? | ? | ? | ? | | |
| 74 | IN | … Kerala | ? | ? | ? | ? | | |
| 75 | IN | … Tamil Nadu and Chennai | ? | ? | ? | ? | | |
| 76 | IN | … Telangana and Hyderabad | ? | ? | ? | ? | | |
| 77 | IN | … West Bengal and Kolkata | ? | ? | ? | ? | | |
| 78 | IN | … Gujarat | ? | ? | ? | ? | | |
| 79 | IN | … the other states | ? | ? | ? | ? | | |
| 80 | MX | Mexico | ? | ? | ? | ? | | |
| 81 | BR | Brazil | in: Rio de Janeiro | ? | ? | ? | | |
| 82 | BR | … Rio de Janeiro | in: the city | ? | ? | ? | | |
| 83 | BR | … São Paulo | ? | ? | ? | ? | | |
| 84 | BR | … Brasília | ? | ? | ? | ? | | |
| 85 | BR | … Minas Gerais and Belo Horizonte | ? | ? | ? | ? | | |
| 86 | BR | … Bahia and Salvador | ? | ? | ? | ? | | |
| 87 | BR | … Paraná and Curitiba | ? | ? | ? | ? | | |
| 88 | BR | … Santa Catarina | ? | ? | ? | ? | | |
| 89 | BR | … Rio Grande do Sul and Porto Alegre | ? | ? | ? | ? | | |
| 90 | BR | … Ceará and Fortaleza | ? | ? | ? | ? | | |
| 91 | BR | … Pernambuco and Recife | ? | ? | ? | ? | | |
| 92 | BR | … the other states | ? | ? | ? | ? | | |
| 93 | CL | Chile | ? | ? | ? | ? | | |
| 94 | CO | Colombia | ? | ? | ? | ? | | |
| 95 | PE | Peru | ? | ? | ? | ? | | |
| 96 | EC | Ecuador | ? | ? | ? | ? | | |
| 97 | BO | Bolivia | ? | ? | ? | ? | | |
| 98 | PY | Paraguay | ? | ? | ? | ? | | |
| 99 | VE | Venezuela | ? | ? | ? | ? | | |
| 100 | AR | Argentina | in: parts | ? | ? | ? | | |
| 101 | ZA | South Africa | ? | ? | ? | ? | | |
| 102 | EG | Egypt | ? | ? | ? | ? | | |
| 103 | MA | Morocco | ? | ? | ? | ? | | |
| 104 | TN | Tunisia | ? | ? | ? | ? | | |
| 105 | KE | Kenya | ? | ? | ? | ? | | |
| 106 | NG | Nigeria | ? | ? | ? | ? | | |
| 107 | GH | Ghana | ? | ? | ? | ? | | |
| 108 | SN | Senegal | ? | ? | ? | ? | | |
| 109 | RW | Rwanda | ? | ? | ? | ? | | |
| 110 | TZ | Tanzania | ? | ? | ? | ? | | |
| 111 | UG | Uganda | ? | ? | ? | ? | | |
| 112 | ET | Ethiopia | ? | ? | ? | ? | | |
| 113 | NA | Namibia | ? | ? | ? | ? | | |
| 114 | BW | Botswana | ? | ? | ? | ? | | |
| 115 | MU | Mauritius | ? | ? | ? | ? | | |
| 116 | SC | Seychelles | ? | ? | ? | ? | | |
| 117 | MG | Madagascar | ? | ? | ? | ? | | |
| 118 | IL | Israel | ? | ? | ? | ? | | |
| 119 | PS | Palestinian Territories | ? | ? | ? | ? | | |
| 120 | JO | Jordan | ? | ? | ? | ? | | |
| 121 | LB | Lebanon | ? | ? | ? | ? | | |
| 122 | AE | United Arab Emirates | ? | ? | ? | ? | | |
| 123 | SA | Saudi Arabia | ? | ? | ? | ? | | |
| 124 | QA | Qatar | ? | ? | ? | ? | | |
| 125 | KW | Kuwait | ? | ? | ? | ? | | |
| 126 | BH | Bahrain | ? | ? | ? | ? | | |
| 127 | OM | Oman | ? | ? | ? | ? | | |
| 128 | KR | South Korea | ? | ? | ? | ? | | |
| 129 | SG | Singapore | ? | ? | ? | ? | | |
| 130 | MY | Malaysia | ? | ? | ? | ? | | |
| 131 | TH | Thailand | ? | ? | ? | ? | | |
| 132 | VN | Vietnam | ? | ? | ? | ? | | |
| 133 | PH | Philippines | ? | ? | ? | ? | | |
| 134 | ID | Indonesia | ? | ? | ? | ? | | |
| 135 | KH | Cambodia | ? | ? | ? | ? | | |
| 136 | LA | Laos | ? | ? | ? | ? | | |
| 137 | MM | Myanmar (Burma) | ? | ? | ? | ? | | |
| 138 | BD | Bangladesh | ? | ? | ? | ? | | |
| 139 | NP | Nepal | ? | ? | ? | ? | | |
| 140 | LK | Sri Lanka | ? | ? | ? | ? | | |
| 141 | PK | Pakistan | ? | ? | ? | ? | | |
| 142 | BT | Bhutan | ? | ? | ? | ? | | |
| 143 | MV | Maldives | ? | ? | ? | ? | | |
| 144 | KZ | Kazakhstan | ? | ? | ? | ? | | |
| 145 | UZ | Uzbekistan | ? | ? | ? | ? | | |
| 146 | KG | Kyrgyzstan | ? | ? | ? | ? | | |
| 147 | MN | Mongolia | ? | ? | ? | ? | | |
| 148 | CN | China | ? | ? | ? | ? | | |
| 149 | MO | Macao SAR China | ? | ? | ? | ? | | |
| 150 | AU | Australia | in: see below | ? | in: see below | ? | | |
| 151 | AU | … New South Wales | in | ? | in | ? | | |
| 152 | AU | … Queensland | in | ? | in | ? | | |
| 153 | AU | … Victoria | no CORS (2026) | ? | in | ? | | |
| 154 | AU | … Tasmania | ? | ? | in | ? | | |
| 155 | AU | … South Australia | ? | ? | ? | ? | | |
| 156 | AU | … Western Australia | ? | ? | ? | ? | | |
| 157 | AU | … Northern Territory | ? | ? | ? | ? | | |
| 158 | AU | … Australian Capital Territory | in | ? | ? | ? | | |
| 159 | CA | Canada | in: see below | in: Toronto | in: see below | in | | |
| 160 | CA | … Ontario | in | in: Toronto | ? | in | | |
| 161 | CA | … Quebec | in | ? | ? | in | | |
| 162 | CA | … British Columbia | ? | ? | in | in | | |
| 163 | CA | … Alberta | ? | ? | ? | in | | |
| 164 | CA | … Saskatchewan | ? | ? | ? | in | | |
| 165 | CA | … Manitoba | ? | ? | ? | in | | |
| 166 | CA | … New Brunswick | ? | ? | ? | in | | |
| 167 | CA | … Nova Scotia | ? | ? | ? | in | | |
| 168 | CA | … Prince Edward Island | ? | ? | ? | in | | |
| 169 | CA | … Newfoundland and Labrador | ? | ? | ? | in | | |
| 170 | CA | … Yukon | ? | ? | ? | in | | |
| 171 | CA | … Northwest Territories | ? | ? | ? | in | | |
| 172 | CA | … Nunavut | ? | ? | ? | in | | |
| 173 | AF | Afghanistan | ? | ? | ? | ? | | |
| 174 | DZ | Algeria | ? | ? | ? | ? | | |
| 175 | AS | American Samoa | ? | ? | ? | ? | | |
| 176 | AO | Angola | ? | ? | ? | ? | | |
| 177 | AI | Anguilla | ? | ? | ? | ? | | |
| 178 | AQ | Antarctica | ? | ? | ? | ? | | |
| 179 | AG | Antigua & Barbuda | ? | ? | ? | ? | | |
| 180 | AW | Aruba | ? | ? | ? | ? | | |
| 181 | BS | Bahamas | ? | ? | ? | ? | | |
| 182 | BB | Barbados | ? | ? | ? | ? | | |
| 183 | BZ | Belize | ? | ? | ? | ? | | |
| 184 | BJ | Benin | ? | ? | ? | ? | | |
| 185 | BM | Bermuda | ? | ? | ? | ? | | |
| 186 | VG | British Virgin Islands | ? | ? | ? | ? | | |
| 187 | BN | Brunei | ? | ? | ? | ? | | |
| 188 | BF | Burkina Faso | ? | ? | ? | ? | | |
| 189 | BI | Burundi | ? | ? | ? | ? | | |
| 190 | CM | Cameroon | ? | ? | ? | ? | | |
| 191 | CV | Cape Verde | ? | ? | ? | ? | | |
| 192 | BQ | Caribbean Netherlands | ? | ? | ? | ? | | |
| 193 | KY | Cayman Islands | ? | ? | ? | ? | | |
| 194 | CF | Central African Republic | ? | ? | ? | ? | | |
| 195 | TD | Chad | ? | ? | ? | ? | | |
| 196 | CX | Christmas Island | ? | ? | ? | ? | | |
| 197 | CC | Cocos (Keeling) Islands | ? | ? | ? | ? | | |
| 198 | KM | Comoros | ? | ? | ? | ? | | |
| 199 | CG | Congo - Brazzaville | ? | ? | ? | ? | | |
| 200 | CD | Congo - Kinshasa | ? | ? | ? | ? | | |
| 201 | CK | Cook Islands | ? | ? | ? | ? | | |
| 202 | CR | Costa Rica | ? | ? | ? | ? | | |
| 203 | CU | Cuba | ? | ? | ? | ? | | |
| 204 | CW | Curaçao | ? | ? | ? | ? | | |
| 205 | CI | Côte d’Ivoire | ? | ? | ? | ? | | |
| 206 | DJ | Djibouti | ? | ? | ? | ? | | |
| 207 | DM | Dominica | ? | ? | ? | ? | | |
| 208 | DO | Dominican Republic | ? | ? | ? | ? | | |
| 209 | SV | El Salvador | ? | ? | ? | ? | | |
| 210 | GQ | Equatorial Guinea | ? | ? | ? | ? | | |
| 211 | ER | Eritrea | ? | ? | ? | ? | | |
| 212 | SZ | Eswatini | ? | ? | ? | ? | | |
| 213 | FK | Falkland Islands | ? | ? | ? | ? | | |
| 214 | FJ | Fiji | ? | ? | ? | ? | | |
| 215 | PF | French Polynesia | ? | ? | ? | ? | | |
| 216 | GA | Gabon | ? | ? | ? | ? | | |
| 217 | GM | Gambia | ? | ? | ? | ? | | |
| 218 | GD | Grenada | ? | ? | ? | ? | | |
| 219 | GU | Guam | ? | ? | ? | ? | | |
| 220 | GT | Guatemala | ? | ? | ? | ? | | |
| 221 | GN | Guinea | ? | ? | ? | ? | | |
| 222 | GW | Guinea-Bissau | ? | ? | ? | ? | | |
| 223 | GY | Guyana | ? | ? | ? | ? | | |
| 224 | HT | Haiti | ? | ? | ? | ? | | |
| 225 | HN | Honduras | ? | ? | ? | ? | | |
| 226 | IR | Iran | ? | ? | ? | ? | | |
| 227 | IQ | Iraq | ? | ? | ? | ? | | |
| 228 | JM | Jamaica | ? | ? | ? | ? | | |
| 229 | KI | Kiribati | ? | ? | ? | ? | | |
| 230 | LS | Lesotho | ? | ? | ? | ? | | |
| 231 | LR | Liberia | ? | ? | ? | ? | | |
| 232 | LY | Libya | ? | ? | ? | ? | | |
| 233 | MW | Malawi | ? | ? | ? | ? | | |
| 234 | ML | Mali | ? | ? | ? | ? | | |
| 235 | MH | Marshall Islands | ? | ? | ? | ? | | |
| 236 | MR | Mauritania | ? | ? | ? | ? | | |
| 237 | FM | Micronesia | ? | ? | ? | ? | | |
| 238 | MS | Montserrat | ? | ? | ? | ? | | |
| 239 | MZ | Mozambique | ? | ? | ? | ? | | |
| 240 | NR | Nauru | ? | ? | ? | ? | | |
| 241 | NC | New Caledonia | ? | ? | ? | ? | | |
| 242 | NI | Nicaragua | ? | ? | ? | ? | | |
| 243 | NE | Niger | ? | ? | ? | ? | | |
| 244 | NU | Niue | ? | ? | ? | ? | | |
| 245 | NF | Norfolk Island | ? | ? | ? | ? | | |
| 246 | KP | North Korea | ? | ? | ? | ? | | |
| 247 | MP | Northern Mariana Islands | ? | ? | ? | ? | | |
| 248 | PW | Palau | ? | ? | ? | ? | | |
| 249 | PA | Panama | ? | ? | ? | ? | | |
| 250 | PG | Papua New Guinea | ? | ? | ? | ? | | |
| 251 | PN | Pitcairn Islands | ? | ? | ? | ? | | |
| 252 | PR | Puerto Rico | ? | ? | ? | ? | | |
| 253 | WS | Samoa | ? | ? | ? | ? | | |
| 254 | SL | Sierra Leone | ? | ? | ? | ? | | |
| 255 | SX | Sint Maarten | ? | ? | ? | ? | | |
| 256 | SB | Solomon Islands | ? | ? | ? | ? | | |
| 257 | SO | Somalia | ? | ? | ? | ? | | |
| 258 | SS | South Sudan | ? | ? | ? | ? | | |
| 259 | SH | St. Helena | ? | ? | ? | ? | | |
| 260 | KN | St. Kitts & Nevis | ? | ? | ? | ? | | |
| 261 | LC | St. Lucia | ? | ? | ? | ? | | |
| 262 | VC | St. Vincent & Grenadines | ? | ? | ? | ? | | |
| 263 | SD | Sudan | ? | ? | ? | ? | | |
| 264 | SR | Suriname | ? | ? | ? | ? | | |
| 265 | SY | Syria | ? | ? | ? | ? | | |
| 266 | ST | São Tomé & Príncipe | ? | ? | ? | ? | | |
| 267 | TJ | Tajikistan | ? | ? | ? | ? | | |
| 268 | TL | Timor-Leste | ? | ? | ? | ? | | |
| 269 | TG | Togo | ? | ? | ? | ? | | |
| 270 | TK | Tokelau | ? | ? | ? | ? | | |
| 271 | TO | Tonga | ? | ? | ? | ? | | |
| 272 | TT | Trinidad & Tobago | ? | ? | ? | ? | | |
| 273 | TM | Turkmenistan | ? | ? | ? | ? | | |
| 274 | TC | Turks & Caicos Islands | ? | ? | ? | ? | | |
| 275 | TV | Tuvalu | ? | ? | ? | ? | | |
| 276 | VI | U.S. Virgin Islands | ? | ? | ? | ? | | |
| 277 | VU | Vanuatu | ? | ? | ? | ? | | |
| 278 | WF | Wallis & Futuna | ? | ? | ? | ? | | |
| 279 | EH | Western Sahara | ? | ? | ? | ? | | |
| 280 | YE | Yemen | ? | ? | ? | ? | | |
| 281 | ZM | Zambia | ? | ? | ? | ? | | |
| 282 | ZW | Zimbabwe | ? | ? | ? | ? | | |
| 283 | AT | Austria | in | in: Vienna, Tyrol | in | ? | | |
| 284 | BE | Belgium | in | in | in | ? | | |
| 285 | CZ | Czechia | in | in | in | ? | | |
| 286 | EE | Estonia | in | in | ? | ? | | |
| 287 | FI | Finland | in | ? | ? | in | | |
| 288 | FR | France | in | in | in | in | | |
| 289 | GF | French Guiana | in | ? | ? | ? | | |
| 290 | DE | Germany | in | in: 7 states | in: 15 states | in | | |
| 291 | GP | Guadeloupe | in | ? | ? | ? | | |
| 292 | HK | Hong Kong SAR China | in | ? | ? | ? | | |
| 293 | JP | Japan | in | in | ? | ? | | |
| 294 | LI | Liechtenstein | in | in | ? | ? | | |
| 295 | MQ | Martinique | in | ? | ? | ? | | |
| 296 | YT | Mayotte | in | ? | ? | ? | | |
| 297 | NL | Netherlands | in | in | in | ? | | |
| 298 | NZ | New Zealand | in | in | ? | ? | | |
| 299 | PL | Poland | in | ? | in | in | | |
| 300 | RE | Réunion | in | ? | ? | ? | | |
| 301 | SK | Slovakia | in | ? | ? | ? | | |
| 302 | ES | Spain | in | in | in | ? | | |
| 303 | BL | St. Barthélemy | in | ? | ? | ? | | |
| 304 | MF | St. Martin | in | ? | ? | ? | | |
| 305 | PM | St. Pierre & Miquelon | in | ? | ? | ? | | |
| 306 | SJ | Svalbard & Jan Mayen | in | ? | ? | ? | | |
| 307 | CH | Switzerland | in | in | ? | in | | |
| 308 | TW | Taiwan | in | ? | ? | ? | | |
| 309 | UY | Uruguay | in | ? | ? | ? | | |
| 310 | US | United States | in | in: New York City | ? | in | | |
| 311 | US | … Alabama | ? | ? | ? | in | | |
| 312 | US | … Alaska | ? | ? | ? | in | | |
| 313 | US | … Arizona | ? | ? | ? | in | | |
| 314 | US | … Arkansas | in | ? | ? | in | | |
| 315 | US | … California | ? | ? | ? | in | | |
| 316 | US | … Colorado | ? | ? | ? | in | | |
| 317 | US | … Connecticut | in | ? | ? | in | | |
| 318 | US | … Delaware | in | ? | ? | in | | |
| 319 | US | … Florida | ? | ? | ? | in | | |
| 320 | US | … Georgia | ? | ? | ? | in | | |
| 321 | US | … Hawaii | ? | ? | ? | in | | |
| 322 | US | … Idaho | ? | ? | ? | in | | |
| 323 | US | … Illinois | ? | ? | ? | in | | |
| 324 | US | … Indiana | ? | ? | ? | in | | |
| 325 | US | … Iowa | ? | ? | ? | in | | |
| 326 | US | … Kansas | ? | ? | ? | in | | |
| 327 | US | … Kentucky | in | ? | ? | in | | |
| 328 | US | … Louisiana | ? | ? | ? | in | | |
| 329 | US | … Maine | ? | ? | ? | in | | |
| 330 | US | … Maryland | in | ? | ? | in | | |
| 331 | US | … Massachusetts | in | ? | ? | in | | |
| 332 | US | … Michigan | ? | ? | ? | in | | |
| 333 | US | … Minnesota | ? | ? | ? | in | | |
| 334 | US | … Mississippi | ? | ? | ? | in | | |
| 335 | US | … Missouri | ? | ? | ? | in | | |
| 336 | US | … Montana | ? | ? | ? | in | | |
| 337 | US | … Nebraska | ? | ? | ? | in | | |
| 338 | US | … Nevada | ? | ? | ? | in | | |
| 339 | US | … New Hampshire | ? | ? | ? | in | | |
| 340 | US | … New Jersey | in | ? | ? | in | | |
| 341 | US | … New Mexico | ? | ? | ? | in | | |
| 342 | US | … New York | in | in: New York City | ? | in | | |
| 343 | US | … North Carolina | ? | ? | ? | in | | |
| 344 | US | … North Dakota | ? | ? | ? | in | | |
| 345 | US | … Ohio | ? | ? | ? | in | | |
| 346 | US | … Oklahoma | ? | ? | ? | in | | |
| 347 | US | … Oregon | in | ? | ? | in | | |
| 348 | US | … Pennsylvania | ? | ? | ? | in | | |
| 349 | US | … Rhode Island | in | ? | ? | in | | |
| 350 | US | … South Carolina | ? | ? | ? | in | | |
| 351 | US | … South Dakota | ? | ? | ? | in | | |
| 352 | US | … Tennessee | ? | ? | ? | in | | |
| 353 | US | … Texas | ? | ? | ? | in | | |
| 354 | US | … Utah | ? | ? | ? | in | | |
| 355 | US | … Vermont | in | ? | ? | in | | |
| 356 | US | … Virginia | ? | ? | ? | in | | |
| 357 | US | … Washington | ? | ? | ? | in | | |
| 358 | US | … West Virginia | ? | ? | ? | in | | |
| 359 | US | … Wisconsin | ? | ? | ? | in | | |
| 360 | US | … Wyoming | ? | ? | ? | in | | |
