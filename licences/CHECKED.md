# Licences checked at the source

`SOURCES.md` lists every source and its terms. Many of those lines were first written from general knowledge. This file
records which of them have since been read at the source's own page, when, and what was found. A source that is not
listed here has not been checked yet. Nothing here is legal advice.

| Source | Checked | Where | What the source says | Fits `SOURCES.md`? | For a paid Plus |
|---|---|---|---|---|---|
| Sentinel-2 cloudless by EOX, mosaic of 2016 | 27 Dec 2026 | cloudless.eox.at/license-non-commercial, s2maps.eu | 2016 is CC BY 4.0. The years 2018 and later are CC BY-NC-SA 4.0, or a paid licence from EOX. Credit must read "Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017)", with the links | Yes, as long as only the 2016 layer is asked for. The credit in the world should carry the full wording | Fine with 2016 only |
| Open-Meteo, free API | 27 Dec 2026 | open-meteo.com/en/terms | Free API for non-commercial use only; under 10,000 calls a day, 5,000 an hour, 600 a minute; data CC BY 4.0 | Yes (starred) | Must go, or be paid for; MET Norway takes over when `commercial: true` |
| BigDataCloud, free client-side reverse geocoding | 27 Dec 2026 | bigdatacloud.com docs and fair use policy | Free for commercial and non-commercial use, from the visitor's own device only, under a fair use policy | Yes | Fine |
| Photon by komoot (public server) | 27 Dec 2026 | README of komoot/photon | Welcome to use while requests stay within reason; heavy use is throttled or banned. No word on commercial use either way | Yes ("free, fair use") | Unclear: no promise. A paid product should plan for its own Photon or another geocoder |
| Mapterhorn | 27 Dec 2026 | mapterhorn.com/attribution (as linked by its own examples) | Credit "© Mapterhorn" linking to its attribution page. The licences of the single height models behind it were not read | Partly | Read the attribution page's list before selling |
| OpenFreeMap | 27 Dec 2026 | openfreemap.org/tos (last updated 19 Dec 2026) | A free service "as is" with terms of service; the page was found but its clauses on paid use and bulk downloading were not read in full | Not confirmed | Read the terms in full before selling |
| Aerial photo, Schleswig-Holstein (`WMS_SH_DOP20col_OpenGBD`) | 27 Dec 2026 | the service's own description (GetCapabilities, access constraints) | "Creative Commons (CC BY 4.0) – Namensnennung 4.0 International" applies to the use of the data | Yes | Fine, with credit |
| Aerial photo, Bremen and Bremerhaven (`wms_dop20_2023`) | 27 Dec 2026 | the service's own description (GetCapabilities, access constraints) | "Creative Commons Namensnennung (CC-BY), Quellenvermerk: Landesamt GeoInformation Bremen". The version of the licence is not named there | Yes | Fine, with that credit |
| Looked at and left out: aerial photos of Piedmont, Emilia-Romagna (AGEA flights) and South Africa (NGI, as served by OpenStreetMap South Africa) | 27 Dec 2026 | INSPIRE metadata of Italian regions; OpenStreetMap and OSGeo Africa lists | The services answer a web page, but no open licence is stated: other regions' AGEA metadata leave the terms to AGEA, Tuscany's is non-commercial, and for NGI only users' own readings of the terms were found | Not in `SOURCES.md` | Stay out until a licence is stated at the source |

Still to check, in this order: GeoJS and MaxMind GeoLite2, MET Norway, NASA GIBS, the Overpass servers, then every starred
layer, then the national aerial photos, old maps, parcels, gauges and cameras one country at a time.
