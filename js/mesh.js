/* Open World: a city as a plane photographed it, in 3D.

   Some cities have had themselves photographed from all sides and turned into one textured surface: every roof, wall and
   tree as it stood that summer. Where such a model is open data and a web page may read it, it takes the place of the
   drawn houses, the drawn trees and the land beneath them.

   A model is a tree of pieces. Far away one coarse piece stands for a whole quarter; as you come closer it is exchanged
   for its four finer ones, down to pieces the size of a house. What decides is how large a piece appears on the screen,
   so the number of pieces in the picture stays about the same at any height. How large it appears goes by its near side, and
   so does how far away it is: a quarter whose middle is a kilometre off begins right before you (dots, ease).
   - A piece is only shown once it has arrived. Until then the coarser one above it stays, and where there is none the
     drawn world shows through, so nothing is ever missing.
   - Reading, unpacking and placing a piece is done by a worker. The page itself only hands the result to the graphics card,
     two pieces a picture at most.
   - Pieces not looked at for a while are forgotten, so the memory of the graphics card stays within bounds.

   A city is one line in CITIES below. Some hand out their model in parts that lie side by side: then url is a list of them, and they
   are shown as one. Only one line is shown at a time: the one in whose box one is, or else the nearest within some forty kilometres; of two the first. Heights count from the sea; where a model
   counts them from the ellipsoid, geoid says how far that lies below the sea at the four corners of box (js/tiles.js). Two kinds of source are read: Esri I3S scene services holding an integrated mesh
   (version 1.7 and later; here), and trees of 3D Tiles (tiles: true; js/tiles.js, which also says what such a line holds).
   Some models are one surface with the ground in it (Prague, Helsinki). Others hold the houses alone (land: false, the
   cities of Japan; of Esri's scenes those of the kind 3DObject, Wellington): those stand on this world's own ground, and only the drawn houses make way for them. They do so only
   for the finest pieces, which hold every house; further off the large buildings of the coarser pieces stand among the
   drawn houses, a touch nearer to the eye than these, so that where both are the same house the photographed one is seen. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, L = OW.layers, cam = OW.cam, A = 6378137;
  const CITIES = [
    { id: 'praha', name: 'Prague', year: 2023, url: 'https://tiles.arcgis.com/tiles/SBTXIEUGWbqzUecw/arcgis/rest/services/praha2023_merged_WM/SceneServer/layers/0', box: [14.208, 49.928, 14.722, 50.189], by: ['3D model © IPR Praha', 'https://geoportalpraha.cz/'], licence: 'CC BY 4.0' },
    /* its own list also names a bare height model without a photo (folder 1), which would poke through the streets: only the photographed tree is read. No geoid: its heights count from the sea already (measured on Senate Square) */
    { id: 'helsinki', name: 'Helsinki', year: 2024, tiles: true, url: 'https://kartta.hel.fi/3d/mesh/Helsinki_2024/2/tileset.json', box: [24.8, 60.126, 25.256, 60.314], by: ['3D model © City of Helsinki', 'https://hri.fi/data/en_GB/dataset/helsingin-3d-kaupunkimalli'], licence: 'CC BY 4.0' },
    { id: 'hamburg', name: 'Hamburg', year: 2022, tiles: true, url: 'https://www.daten-hamburg.de/gdi3d/datasource-data/3D_Mesh_Cesium_2022/3Dtiles_reduziert-aufgeloest/tileset.json', fine: 230, box: [9.724, 53.391, 10.333, 53.743], by: ['3D-Mesh 2022 © Freie und Hansestadt Hamburg, LGV', 'https://metaver.de/trefferanzeige?docuuid=F9B0D43A-4E69-4005-81C8-A3BC621AEC18'], licence: 'dl-de/by-2-0' },
    { id: 'lyon', name: 'Lyon', year: 2023, tiles: true, url: 'https://data.grandlyon.com/files/grandlyon/2023/mesh/tileset.json', box: [4.676, 45.55, 5.069, 45.94], geoid: [50.1, 49.29, 49.49, 48.93], by: ['Photomaillage 3D 2023 © Métropole de Lyon', 'https://www.data.gouv.fr/datasets/6752312729bbdda4ba8f637f'], licence: 'Licence Ouverte 2.0' },
    /* the state survey of Brandenburg: Potsdam, Brandenburg an der Havel, Cottbus, Eberswalde and some twenty towns more, photographed from straight above, so roofs are sharp and walls are not */
    { id: 'brandenburg', name: 'The town', year: 0, tiles: true, url: 'https://isk.geobasis-bb.de/geodienste/lgb/3d_sentinel/3dmeshes/tileset.json', apart: true, box: [11.25, 51.35, 14.78, 53.56], by: ['3D-Meshes © GeoBasis-DE/LGB', 'https://geobroker.geobasis-bb.de/gbss.php?MODE=GetProductInformation&PRODUCTID=44533546-9fa8-4425-950c-abb52ed1c30a'], licence: 'dl-de/by-2-0' },
    { id: 'rotterdam', name: 'Rotterdam', year: 0, tiles: true, url: 'https://www.3drotterdam.nl/datasource-data/a6aee273-9406-41c4-a504-de2a59f7d514/tileset.json', box: [3.966, 51.844, 4.604, 51.999], land: false, complete: true, fine: 300, aim: 75, top: 9000, by: ['Rotterdam 3D, Gemeente Rotterdam', 'https://www.rotterdam.nl/rotterdam-in-3d'], licence: 'Public Domain Mark 1.0' },
    /* Riga has photographed itself district by district, and each is a model of its own. Left out: what lies under the ground (pazeme), older versions of a district, and Region_24_08-12_WGS, whose one piece reaches over the whole country and covered everything else. The next line holds the one district that stood here first; as the later of two within forty kilometres it is not asked any more */
    { id: 'rigawhole', name: 'Riga', year: 2022, url: ['vecriga_kopa_bez_pils_upg_wgs', 'pils_pagalms_50cm_wgs', 'hole_fix_R1_R2_R3_R4_VECRIGA_WGS', 'Region_1_11122023_wgs', 'Region_1-2_11122023_wgs', 'augstceltnes_R1_WGS', 'skanste_region_2_wgs_izgriezts', 'skanste_regions_2_izgrieztais_wgs', 'region_3_wgs', 'region_3_AM_25cm_wgs', 'region_4_11122023_WGS', 'region_4_ZA_11122023_WGS', 'Region_5_WGS', 'region_6_WGS', 'region_7_VDD_clipped_WGS', 'region_7_VDD_WGS', 'Region_8_WGS', 'region_9_WGS', 'Region_10_WGS', 'region_11_wgs', 'region_12_wgs', 'Region_13_WGS', 'Region_14_wgs', 'Region_15_VDD_wgs', 'Region_16_wgs', 'region_17_wgs', 'Region_18_upd_01_06_2024_wgs', 'Region_19_wgs', 'region_20_wgs', 'Region_21_wgs', 'region_22_wgs', 'region_23_wgs', 'sarkandaugava_wgs', 'aldara_parks_WGS', 'BOLDEREJA_WGS_WEB_MERC', 'VECMILGRAVIS_P1_wgs', 'VECMILGRAVIS_P2_wgs', 'VECMILGRAVIS_P3_wgs', 'vecdaugava_web_merc', 'Vecaki_WSL1'].map(k => `https://tiles-eu1.arcgis.com/JzVauvrMa89dBJ9D/arcgis/rest/services/${k}/SceneServer/layers/0`), box: [24.013, 56.918, 24.198, 57.082], by: ['Rīgas realitātes modelis © Rīgas valstspilsētas pašvaldība', 'https://georiga.eu/atvertie-dati/'], licence: 'CC BY 4.0' },
    { id: 'riga', name: 'Riga', year: 2022, url: 'https://tiles-eu1.arcgis.com/JzVauvrMa89dBJ9D/arcgis/rest/services/region_4_11122023_WGS/SceneServer/layers/0', box: [24.1088, 56.9364, 24.1305, 56.9512], by: ['Rīgas realitātes modelis 2022 © Rīgas valstspilsētas pašvaldība', 'https://georiga.eu/atvertie-dati/'], licence: 'CC BY 4.0' },
    { id: 'melbourne', name: 'Melbourne', year: 2018, url: 'https://tiles.arcgis.com/tiles/KGdHCCUjGBpOPPac/arcgis/rest/services/city_of_melbourne_may_2018_mga2020-55_4326/SceneServer/layers/0', box: [144.8832, -37.862, 145.0056, -37.7644], by: ['3D Textured Mesh 2018 © City of Melbourne', 'https://data.melbourne.vic.gov.au/explore/dataset/city-of-melbourne-3d-textured-mesh-photomesh-2018/information/'], licence: 'CC BY' },
    { id: 'auckland', name: 'Auckland', year: 2023, url: ['1A', '1B', '2', '3A', '3B'].map(k => `https://tiles.arcgis.com/tiles/n4yPwebTjJCmXB6W/arcgis/rest/services/Akl_CBD_to_Airport_3D_Mesh_Zone${k}/SceneServer/layers/0`), box: [174.7, -37.022, 174.836, -36.826], by: ['3D mesh of August 2023, Auckland Light Rail, made by RECON NZ, Auckland Council', 'https://www.arcgis.com/home/item.html?id=77752db6dec44711b382c6da01cc41be'], licence: 'CC BY 4.0' },
    { id: 'nancy', name: 'Nancy', year: 2024, url: ['Nancy_2024', 'Villers_2024', 'Vandoeuvre_2024', 'Laxou_2024', 'Maxeville_2024', 'Malzeville_2024', 'Saint_Max_2024', 'Essey_Les_Nancy_2024', 'Dommartemont_2024', 'Seichamps_2024', 'Pulnoy_2024', 'Saulxures_Les_Nancy_2024', 'Tomblaine_2024', 'Jarville_La_Malgrange_2024', 'Laneuville_Devant__Nancy_2024', 'Art_Sur_Meurthe_2024_', 'Heillecourt_2024', 'Houdemont_2024', 'Ludres_2024', 'Fleville_Devant_Nancy_2024'].map(k => `https://tiles.arcgis.com/tiles/z85j1UzU5veCc9E9/arcgis/rest/services/MESH3D_${k}/SceneServer/layers/0`), box: [6.067, 48.585, 6.309, 48.749], by: ['MESH3D 2024 © Métropole du Grand Nancy', 'https://www.arcgis.com/home/item.html?id=142744ef2ca246cb9f6ad271f8a267ee'], licence: 'Licence Ouverte 2.0' },
    /* only the middle of the new town, photographed in 2021. Its older model of the whole agglomeration (CACP_2019_mesh3D_wgs84, photos of 2018) did not show round this spot when it was looked at on 2 January 2027: the drawn houses stood as ever */
    { id: 'cergy', name: 'The centre of Cergy', year: 2021, url: 'https://tiles-eu1.arcgis.com/ikDec5F8z8dICau9/arcgis/rest/services/CACP_2021_mesh3d_grand_centre/SceneServer/layers/0', box: [2.0742, 49.0331, 2.0841, 49.04], by: ['Maillage 3D du Grand Centre 2021 © Cergy-Pontoise Agglo', 'https://www.arcgis.com/home/item.html?id=bb16f421ad504350a835de2adb98e2ba'], licence: 'Licence Ouverte 2.0' },
    { id: 'osnabrueck', name: 'Osnabrück', year: 2023, tiles: true, url: 'https://tiles-eu1.arcgis.com/zjLIs5FIYdPdUakN/arcgis/rest/services/PublicMesh/3DTilesServer/tileset.json', box: [7.927, 52.218, 8.183, 52.34], by: ['3D-Mesh 2023 © Stadt Osnabrück, Fachdienst Geodaten, LGLN', 'https://www.arcgis.com/home/item.html?id=a63e7e4092474fc0898216d06ca8a7ed'], licence: 'dl-de/by-2-0' },
    /* the houses of Freiburg with the photos of the flight of 2025 on their walls and roofs. The town shows the surface photographed from the air as well, but has not opened that one. No geoid: its heights count from the sea already (measured on 2 January 2027) */
    { id: 'freiburg', name: 'Freiburg', year: 2025, tiles: true, url: 'https://3d.freiburg.de/datasource-data/fb8c16e3-1216-446a-8418-ad0f6e2a0e83/tileset.json', box: [7.67, 47.906, 7.93, 48.067], land: false, complete: true, fine: 300, top: 9000, by: ['Houses with photos on them. Datengrundlage: Stadt Freiburg, www.freiburg.de', 'https://geodaten.freiburg.de/geonetwork/srv/ger/catalog.search#/metadata/1c576440-e5e1-4095-bff1-a14d76cec6f4'], licence: 'dl-de/by-2-0' },
    { id: 'norfolk', name: 'The campus in Norfolk', year: 2024, url: 'https://tiles.arcgis.com/tiles/2DbqGRRQS9wbBetw/arcgis/rest/services/Web_Campus_2024Summer_slpk/SceneServer/layers/0', box: [-76.32, 36.879, -76.293, 36.893], geoid: [3.8, 3.8, 3.8, 3.8] /* it stood that much above the land at three spots */, by: ['3D model of June 2024 © GeoSEA, Old Dominion University', 'https://www.arcgis.com/home/item.html?id=5a5b014ff83842dfb7eb21f1c8bf4ff6'], licence: 'CC BY 3.0' },
    /* All of North Rhine-Westphalia, from Aachen to the Weser: eighteen million people and every village, in one scene. Its server lets nobody in from America (tried from there and from Prague on 2 January 2027). No geoid: in the streets of Cologne it lies 0.2 to 0.4 metres above our land */
    { id: 'nrw', name: 'The town', year: 0, url: 'https://www.gis.nrw.de/geobasis/3D_mesh/SceneServer/layers/0', box: [5.85, 50.3, 9.5, 52.55], round: [[6, 51.95], [6.1, 51.9], [6.4, 51.86], [6.83, 51.98], [6.7, 52.05], [7.05, 52.24], [6.98, 52.46], [7.3, 52.53], [7.6, 52.48], [7.68, 52.38], [7.95, 52.38], [7.9, 52.08], [8.2, 52.08], [8.46, 52.16], [8.47, 52.27], [8.3, 52.45], [8.66, 52.53], [9.12, 52.5], [9.2, 52.35], [9.13, 52.13], [9.22, 51.98], [9.35, 51.86], [9.47, 51.8], [9.44, 51.64], [9.2, 51.45], [9, 51.51], [8.9, 51.39], [8.68, 51.37], [8.6, 51.25], [8.76, 51.18], [8.57, 51.1], [8.52, 50.97], [8.28, 50.88], [8.13, 50.69], [7.85, 50.88], [7.7, 50.82], [7.43, 50.71], [7.2, 50.63], [7, 50.6], [6.8, 50.36], [6.43, 50.32], [6.38, 50.48], [6.19, 50.53], [6.27, 50.62], [6, 50.75], [6.07, 50.92], [5.86, 51.03], [6.17, 51.16], [6.07, 51.22], [6.22, 51.38], [6.21, 51.52], [6.1, 51.6], [5.95, 51.74], [5.97, 51.83]], by: ['3D-Mesh NW, Geobasis NRW', 'https://www.bezreg-koeln.nrw.de/geobasis-nrw'], licence: 'dl-de/zero-2-0' },
    /* Wellington, suburb by suburb: each house by itself, with its photos. One scene holds what lies between the suburbs (Gaps) */
    { id: 'wellington', name: 'Wellington', year: 0, land: false, url: ['Wellington_Central_3D_Buildings', 'Mount_Victoria_3D_Buildings', 'Rongotai_3D_Buildings', 'Kilbirnie_3D_Buildings', 'Hataitai_3D_Buildings', 'Oriental_Bay_3D_Buildings', 'Pipitea_3D_Buildings', 'Thorndon_3D_Buildings', 'Roseneath_3D_Buildings', 'Kelburn_3D_Buildings', 'Te_Aro_3D_Buildings', 'Mount_Cook_3D_Buildings', 'Miramar_3D_Buildings', 'Lyall_Bay_3D_Buildings', 'Strathmore_Park_3D_Buildings', 'Aro_Valley', 'Grenada_Village_3D_Buildings', 'Grenada_North_3D_Buildings', 'Takapu_Valley_3D_Buildings', 'Houghton_Bay_3D_Buildings', 'Karaka_Bays_3D_Buildings', 'Churton_Park', 'Owhiro_Bay_3D_Buildings', 'Island_Bay_3D_Buildings', 'Karori_3D_Buildings', 'Tawa_3D', 'Brooklyn', 'Makara_3D_Buildings', 'Newtown_3D_Buildings', 'Berhampore', 'Paparangi_3D_Buildings', 'Kingston_3D_Buildings', 'Southgate_3D_Buildings', 'Highbury_3D_Buildings', 'Melrose_3D_Buildings', 'Ngauranga_3D_Buildings', 'Ngaio_3D_Buildings', 'Crofton_Downs', 'Broadmeadows', 'Horokiwi_3D_Buildings', 'Vogeltown_3D_Buildings', 'Kaiwharawhara_3D_Buildings', 'Mornington_3D_Buildings', 'Wadestown_3D_Buildings', 'Ohariu_3D_Buildings', 'Newlands_3D_Buildings', 'Moa_Point_3D_Buildings', 'Breaker_Bay', 'Seatoun_3D_Buildings', 'Maupuia_3D_Buildings', 'Woodridge_3D_Buildings', 'Khandallah_3D_Buildings', 'Johnsonville_3D_Buildings', 'Northland_3D_Buildings', 'Wilton_3D_Buildings', 'Glenside_3D_Buildings', 'Gaps_3D_Buildings'].map(k => `https://tiles.arcgis.com/tiles/CPYspmTk3abe6d7i/arcgis/rest/services/${k}/SceneServer/layers/0`), box: [174.697, -41.349, 174.858, -41.148], by: ['3D buildings © Wellington City Council and AAM Ltd', 'https://www.arcgis.com/home/search.html?q=owner%3AWellingtonCityCouncil%203D%20Buildings'], licence: 'CC BY 4.0' },
    /* The Ministry of Land, Infrastructure, Transport and Tourism of Japan has the houses of some three hundred cities and wards photographed. One address lists them all, always in their newest version */
    { id: 'japan', name: 'Japan', tiles: true, sets: 'https://api.plateauview.mlit.go.jp/datacatalog/3dtiles/all-bldg-lod2-texture-latest/tileset.json', box: [127, 26, 145.9, 45.6], geoid: 'geoid-japan', land: false, fine: 250, top: 9000, by: ['3D city models © Project PLATEAU, MLIT Japan', 'https://www.mlit.go.jp/plateau/'], licence: 'CC BY 4.0 (PLATEAU site policy)' },
  ];
  OW.meshCities = CITIES;
  /* which of them is shown from here: the one in whose box one is, or else the nearest (40 kilometres away at most); of two the first. One that says round holds only within that line [[lon, lat], …]: a whole state, whose box reaches
     over Arnhem, Almelo and Kassel, where it has nothing */
  const pickOf = (list, la, lo) => { let best = null, far = 1e9; for (const c of list) { if (c.round) { let hit = false; for (let i = 0, j = c.round.length - 1; i < c.round.length; j = i++) { const a = c.round[i], b = c.round[j]; if (a[1] > la !== b[1] > la && lo < ((b[0] - a[0]) * (la - a[1])) / (b[1] - a[1]) + a[0]) hit = !hit; } if (!hit) continue; } const x = Math.max(0, c.box[0] - lo, lo - c.box[2]), y = Math.max(0, c.box[1] - la, la - c.box[3]); if (x < 0.4 && y < 0.3 && x + y < far) { far = x + y; best = c; } } return best; };
  OW.meshPick = pickOf;

  /* Most surveys of the world count in metres along one meridian (a transverse Mercator): UTM, New Zealand, Australia, Poland, Finland, Sweden. Such a grid is [its meridian, its scale, metres east there, metres north at the
     equator], by its number at EPSG. Grids of another make (Switzerland, the Netherlands, France, the States of the US in feet) are not read */
  const GRID = wk => { const utm = (z, n = 0) => [z * 6 - 183, 0.9996, 5e5, n]; return wk === 2193 ? [173, 0.9996, 16e5, 1e7] : wk === 2180 ? [19, 0.9993, 5e5, -53e5] : wk === 3067 ? [27, 0.9996, 5e5, 0] : wk === 3006 ? [15, 0.9996, 5e5, 0] : wk > 32600 && wk <= 32660 ? utm(wk - 32600) : wk > 32700 && wk <= 32760 ? utm(wk - 32700, 1e7) : wk >= 25828 && wk <= 25838 ? utm(wk - 25800) : wk > 26900 && wk <= 26923 ? utm(wk - 26900) : wk >= 28348 && wk <= 28358 ? utm(wk - 28300, 1e7) : wk >= 7846 && wk <= 7859 ? utm(wk - 7800, 1e7) : null; };
  /* From such a grid back to latitude and longitude, in radians: Krüger's series, good to a millimetre. It stands alone, for the worker below gets its text */
  function fromGrid(g, E, N) {
    const f = 1 / 298.257223563, n = f / (2 - f), k = (g[1] * 6378137 * (1 + n * n / 4 + n ** 4 / 64)) / (1 + n), x = (N - g[3]) / k, y = (E - g[2]) / k, B = [n / 2 - (2 * n * n) / 3 + (37 * n ** 3) / 96, (n * n) / 48 + n ** 3 / 15, (17 * n ** 3) / 480], C = [2 * n - (2 * n * n) / 3 - 2 * n ** 3, (7 * n * n) / 3 - (8 * n ** 3) / 5, (56 * n ** 3) / 15];
    let s = x, t = y; for (let j = 1; j < 4; j++) { s -= B[j - 1] * Math.sin(2 * j * x) * Math.cosh(2 * j * y); t -= B[j - 1] * Math.cos(2 * j * x) * Math.sinh(2 * j * y); } const q = Math.asin(Math.sin(s) / Math.cosh(t)); let la = q; for (let j = 1; j < 4; j++) la += C[j - 1] * Math.sin(2 * j * q);
    return [la, (g[0] * Math.PI) / 180 + Math.atan2(Math.sinh(t), Math.cos(s))];
  }
  OW.meshGrid = { GRID, fromGrid };

  /* ---- the worker: fetches one piece, turns its corners into metres around the middle of the piece, decodes its photo ---- */
  OW.meshWorker = function () {
    const A = 6378137, R = 6371008.8, D = Math.PI / 180, SIZE = { Float32: 4, Float64: 8, UInt8: 1, Int8: 1, UInt16: 2, Int16: 2, UInt32: 4, Int32: 4, UInt64: 8 }, jobs = new Map();
    const get = async (u, signal, as) => { const r = await fetch(u, { signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return r[as](); };
    self.onmessage = async e => {
      const m = e.data; if (m.type === 'drop') { const a = jobs.get(m.id); if (a) a.abort(); return; }
      const ac = new AbortController(); jobs.set(m.id, ac);
      try {
        const [gb, tb] = await Promise.all([get(m.geo, ac.signal, 'arrayBuffer'), m.tex ? get(m.tex, ac.signal, 'blob') : null]);
        const n = new DataView(gb).getUint32(0, true); let o = m.offset, po = -1, uo = -1;
        let ro = -1; for (const [k, t, c] of m.layout) { if (k === 'position') po = o; else if (k === 'uv0') uo = o; else if (k === 'uvRegion') ro = o; o += SIZE[t] * c * n; }
        if (po < 0 || gb.byteLength < po + n * 12) throw new Error('not a mesh');
        const src = new Float32Array(gb.slice(po, po + n * 12)), pos = new Float32Array(n * 3), uv = uo < 0 ? new Float32Array(n * 2) : new Float32Array(gb.slice(uo, uo + n * 8)), [cx, cy, cz] = m.c, deg = m.deg;
        const grid = m.grid, mid = grid && fromGrid(grid, cx, cy), lat0 = grid ? mid[0] : deg ? cy * D : 2 * Math.atan(Math.exp(cy / A)) - Math.PI / 2, sc = Math.sin(lat0), cc = Math.cos(lat0); let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
        /* each corner: where on Earth it is, then where that lies on the flat patch round the middle of the piece (east, up, south).
           Worked out on the round Earth, so that a piece twenty kilometres wide still lies on the ground at its edges. */
        for (let i = 0; i < n; i++) {
          const q = grid && fromGrid(grid, cx + src[i * 3], cy + src[i * 3 + 1]), dl = grid ? q[1] - mid[1] : deg ? src[i * 3] * D : src[i * 3] / A, p = grid ? q[0] : deg ? (cy + src[i * 3 + 1]) * D : 2 * Math.atan(Math.exp((cy + src[i * 3 + 1]) / A)) - Math.PI / 2, cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(dl), r = R + cz + src[i * 3 + 2];
          const x = r * cp * Math.sin(dl), y = r * (cp * cl * cc + sp * sc) - R, z = r * (cp * cl * sc - sp * cc); pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
        }
        /* several pictures on one sheet: each corner says on which part of it its own lies. A wall that repeats its picture starts again at its edge, and what reaches over the edge is held there */
        if (ro >= 0 && uo >= 0) { const g = new Uint16Array(gb.slice(ro, ro + n * 8)); for (let t = 0; t + 2 < n; t += 3) for (const a of [0, 1]) { const w = Math.floor(Math.min(uv[t * 2 + a], uv[t * 2 + 2 + a], uv[t * 2 + 4 + a]) + 1e-4); for (let i = t; i < t + 3; i++) { const lo = g[i * 4 + a] / 65535, hi = g[i * 4 + 2 + a] / 65535; uv[i * 2 + a] = lo + Math.min(1, Math.max(0, uv[i * 2 + a] - w)) * (hi - lo); } } }
        let bm = null; if (tb) { bm = await createImageBitmap(tb, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); if (m.half && !m.raw && bm.width > 256) { const small = await createImageBitmap(bm, { resizeWidth: bm.width >> 1, resizeHeight: bm.height >> 1, resizeQuality: 'medium' }); bm.close(); bm = small; } }
        if (ac.signal.aborted) { if (bm) bm.close(); throw new Error('dropped'); }
        if (bm && m.raw) { const k = m.half && bm.width > 256 ? 2 : 1, width = Math.floor(bm.width / k), height = Math.floor(bm.height / k), x = new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'medium'; x.drawImage(bm, 0, 0, width, height); bm.close(); bm = { width, height, data: x.getImageData(0, 0, width, height).data }; } // plain pixels for Safari on a Mac: see raw in js/gfx.js
        self.postMessage({ id: m.id, ok: true, pos, uv, bm, ball: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2], box: [x0, z0, x1, z1] }, [pos.buffer, uv.buffer, ...(bm ? [bm.data ? bm.data.buffer : bm] : [])]);
      } catch (err) { self.postMessage({ id: m.id, ok: false, error: String((err && err.message) || err) }); }
      jobs.delete(m.id);
    };
  };

  /* How many dots across a piece looks on the screen: r how far it reaches from its middle, d how far off the middle is, f the
     dots a metre has at a metre's distance. And how much coarser it may be for being far away, thin times at most: counted
     from its near side. Until 28 December 2026 both went by its middle, so where many pieces were in the picture a whole
     quarter could stand as one blurred slab a hundred metres before you, on a phone nearly always */
  const dots = (r, d, f) => (d <= r ? 1e9 : (2 * r * f) / Math.sqrt(d * d - r * r)), ease = (r, d, thin) => (d - r > 250 ? 1 + thin * Math.min(1, (d - r - 250) / 1200) : 1);
  /* How much coarser the far pieces are taken (thin). Too many pieces: coarser. What counts is all that this view asks for, also what is still to come: pieces
     that would be given up once they are all here are not fetched in the first place. When everything is here (calm) and there is room, they become finer again,
     little by little, until it is too many once more; there it stays for as long as one looks from the same spot the same way (held). Until 28 December 2026 it
     kept for good what it had given up while half of the pieces were still on their way */
  const steer = (s, here, miss, most, moved) => { const all = here + miss; if (moved) s.calm = s.held = false; if (!miss) s.calm = true; if (all > most) { s.thin = Math.min(5, s.thin + 0.2); s.held = s.calm; } else if (all < most * 0.7) s.thin = Math.max(0, s.thin - 0.05); else if (s.calm && !s.held) s.thin = Math.max(0, s.thin - 0.03); return s.thin; };
  const P = [0, 0, 0], ball = new T.Sphere(), frustum = new T.Frustum(), pm = new T.Matrix4();
  const mlat = y => (2 * Math.atan(Math.exp(y / A)) - Math.PI / 2) * G.R2D;
  /* A phone or a tablet gets fewer and lighter pieces. How much memory it has is no guide (some browsers blur that figure
     on purpose), but how it copes is: once a phone has shown that it keeps up with ease, js/main.js sets OW.view.fine, and
     what is fetched from then on comes nearly as finely as on a computer. */
  const small = matchMedia('(pointer: coarse)').matches, lean = () => small && !OW.view.fine, by = (phone, good, desk) => (!small ? desk : OW.view.fine ? good : phone);

  /* the tree of an Esri I3S scene service. A source gives City the following (js/tiles.js has the other one):
     start() fetches what is needed first and gives back code its worker wants in front of its own, kids(n) says whether the
     finer pieces of a piece are known and otherwise fetches their list, job(n) is what the worker is told, and town and near
     are for sources that hold many towns. Both fill nodes, the pieces by number. */
  const i3s = (def, on, nodes) => {
    /* A model in parts: each numbers its pieces from nought, so the second part's begin with a million, the third's with two, and so on. Above them stands one piece without a picture, which only leads to them */
    const MILLION = 1e6, parts = [].concat(def.url).map((url, k) => ({ url, from: Array.isArray(def.url) ? (k + 1) * MILLION : 0, pages: new Map(), info: null })), partOf = i => parts[Array.isArray(def.url) ? Math.floor(i / MILLION) - 1 : 0];
    const sea = (lat, lon) => { const g = def.geoid; if (!Array.isArray(g)) return 0; const [w, s, e, n] = def.box, u = Math.max(0, Math.min(1, (lon - w) / (e - w))), v = Math.max(0, Math.min(1, (lat - s) / (n - s))); return (g[0] * (1 - u) + g[1] * u) * (1 - v) + (g[2] * (1 - u) + g[3] * u) * v; };
    /* how far the turned box round a piece reaches east and north of its middle, in metres */
    const reach = ({ halfSize: [a, b, c], quaternion: q }, k) => { const [x, y, z, w] = q || [0, 0, 0, 1]; return [k * (Math.abs(1 - 2 * (y * y + z * z)) * a + Math.abs(2 * (x * y - z * w)) * b + Math.abs(2 * (x * z + y * w)) * c), k * (Math.abs(2 * (x * y + z * w)) * a + Math.abs(1 - 2 * (x * x + z * z)) * b + Math.abs(2 * (y * z - x * w)) * c)]; };
    /* the list of pieces comes in pages of 64, each fetched once when the walk first needs it */
    const page = (part, p) => { const { pages, info, from } = part; let q = pages.get(p); if (!q) { q = OW.net.json(`${part.url}/nodepages/${p}`, { signal: on.signal, keep: 259200, parallel: 6 }).then(j => { for (const r of j.nodes) { const c = [...r.obb.center], g = info.grid && fromGrid(info.grid, c[0], c[1]), lat = g ? g[0] * G.R2D : info.deg ? c[1] : mlat(c[1]), lon = g ? g[1] * G.R2D : info.deg ? c[0] : (c[0] / A) * G.R2D, k = info.deg || g ? 1 : Math.cos(lat * G.D2R) * (G.R / A), h = r.obb.halfSize, m = r.mesh; c[2] -= sea(lat, lon); const geo = m && m.geometry, mat = m && m.material; nodes.set(from + r.index, { i: from + r.index, part, kids: from ? (r.children || []).map(k => from + k) : r.children || [], th: Math.max(def.fine || 0, info.sq ? Math.sqrt(((r.lodThreshold || 0) * 4) / Math.PI) : r.lodThreshold || 0), c, lat, lon, r: info.deg || g ? Math.hypot(h[0], h[1], h[2]) : k * Math.hypot(h[0], h[1], h[2]), /* half sizes are metres also where the middle is given in degrees */ reach: reach(r.obb, info.deg || g ? 1 : k), last: !!def.complete || !(r.children || []).length, res: geo ? geo.resource : null, gdef: geo ? geo.definition || 0 : 0, tex: mat && mat.resource !== undefined ? mat.resource : null, state: 0, used: 0, mesh: null }); } q.done = true; }, e => { pages.delete(p); if (!on.signal.aborted) console.info('[mesh] a page of pieces did not arrive:', e.message || e); }); pages.set(p, q); } return q; };
    return { worker: OW.meshWorker, town: () => null, near: () => true,
      kids: n => { let all = true; for (const i of n.kids) if (!nodes.has(i)) { all = false; const q = partOf(i); page(q, Math.floor((i - q.from) / q.info.per)); } return all; },
      job: n => { const { url, info } = n.part, lay = info.layouts[n.gdef] || info.layouts[0]; return { geo: `${url}/nodes/${n.res}/geometries/0`, tex: info.tex !== null && n.tex !== null ? `${url}/nodes/${n.tex}/textures/${info.tex}` : null, c: n.c, deg: info.deg, grid: info.grid, offset: lay.offset, layout: lay.layout, half: lean() || n.r > 45 }; }, // only the pieces the size of a house keep their photo at full size: the others are seen from afar, and at half size cost a quarter of the memory
      async start() {
      await Promise.all(parts.map(begin)); const code = parts.some(q => q.info.grid) ? fromGrid.toString() : ''; if (!parts[0].from) return code;
      const [w, s, e, n] = def.box, lat = (s + n) / 2, lon = (w + e) / 2; nodes.set(0, { i: 0, kids: parts.map(q => q.from), th: 0, c: [lon, lat, 0], lat, lon, r: G.distance(s, w, n, e) / 2, res: null, tex: null, state: 0, used: 0, mesh: null }); return code;
      } };
    async function begin(part) {
      const j = await OW.net.json(part.url, { signal: on.signal, keep: 86400 }), wk = (j.spatialReference || {}).latestWkid || (j.spatialReference || {}).wkid, deg = wk === 4326 || wk === 4490, grid = GRID(wk);
      if (!(j.layerType === 'IntegratedMesh' || (j.layerType === '3DObject' && def.land === false /* houses one by one, which wear photos */)) || !j.nodePages || !(deg || grid || wk === 3857 || wk === 102100)) throw new Error('a kind of model this page cannot read yet');
      const fmt = ((j.textureSetDefinitions || [])[0] || { formats: [] }).formats.find(f => /^jpe?g$|^png$/.test(f.format));
      part.info = { deg, grid, per: j.nodePages.nodesPerPage || 64, sq: /SQ$/.test(j.nodePages.lodSelectionMetricType || ''), tex: fmt ? fmt.name : null, layouts: (j.geometryDefinitions || []).map(d => { const b = d.geometryBuffers[0]; return { offset: b.offset || 8, layout: Object.entries(b).filter(([k, v]) => v && v.type && v.binding !== 'per-feature').map(([k, v]) => [k, v.type, v.component]) }; }) };
      await page(part, 0);
    }
  };
  const bare = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); bare.needsUpdate = true; // for pieces that have no photo at all

  /* one city's model, streamed while its layer is on */
  function City(def, on) {
    const nodes = new Map(), jobs = new Map(), arrived = [], shown = new Set(), from = (def.tiles ? OW.tiles3d : i3s)(def, on, nodes, lean), whole = def.land !== false; let src = null, workers = [];
    const hire = code => { src = URL.createObjectURL(new Blob([code, code ? '\n;' : '', '(' + from.worker.toString() + ')()'], { type: 'text/javascript' })); workers = [0, 1].map(() => { const w = new Worker(src); w.onmessage = e => { const j = jobs.get(e.data.id); if (!j) { shut(e.data.bm); return; } jobs.delete(e.data.id); j.n.job = 0; if (e.data.ok) arrived.push([j.n, e.data]); else { j.n.state = 0; if (e.data.error !== 'dropped' && !/abort/i.test(e.data.error)) { j.n.fails = (j.n.fails || 0) + 1; j.n.retry = performance.now() + 4000 * j.n.fails; if (j.n.fails === 1) console.info('[mesh] a piece did not arrive:', e.data.error); } } }; return w; }); };
    const shut = b => { if (b && b.close) b.close(); };
    let up = false, tick = 0, clock = 9, nextJob = 1, loaded = 0, bytes = 0, dead = false, failed = '';
    const MAX = () => by(150, 170, 230), HEAVY = () => by(110, 190, 300) * 1048576, FINE = 800; let fine = []; // pieces kept at once, and the memory of the graphics card they may fill; a piece whose ball is smaller than this stands in for the drawn houses and trees too
    const start = async () => { const code = await from.start(); if (dead) return; hire(code); up = true; };
    const want = n => { // ask a worker for this piece
      if (n.state !== 0 || performance.now() < (n.retry || 0)) return false; const id = nextJob++; n.state = 1; n.job = id; n.w = workers[id % workers.length]; jobs.set(id, { n, t: performance.now() }); n.w.postMessage({ id, raw: OW.gfx.raw, ...from.job(n) }); return true;
    };
    const drop = (id, j) => { j.t = 1e15; j.n.w.postMessage({ type: 'drop', id }); }; /* its worker answers that it was dropped, and the piece can be asked for again */
    this.wake = () => { for (const [id, j] of jobs) drop(id, j); for (const n of nodes.values()) { n.fails = 0; n.retry = 0; } };
    this.rest = () => { for (const n of nodes.values()) if (n.state === 2 && !shown.has(n)) forget(n); };
    const build = (n, d) => { // a piece has arrived: hand it to the graphics card
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(d.pos, 3)); g.setAttribute('uv', new T.BufferAttribute(d.uv, 2)); if (d.col) g.setAttribute('aCol', new T.BufferAttribute(d.col, 4, true)); g.boundingSphere = new T.Sphere(new T.Vector3(d.ball[0], d.ball[1], d.ball[2]), d.ball[3]);
      const m = OW.gfx.photo({ land: whole, col: !!d.col }); if (!whole && !n.last) { m.polygonOffset = true; m.polygonOffsetFactor = -1.5; m.polygonOffsetUnits = -12; } let t = bare; if (d.bm) { t = OW.gfx.picture(d.bm); t.anisotropy = by(1, 2, 4); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; } m.uniforms.uMap.value = t;
      n.box = d.box; n.bytes = d.pos.byteLength + d.uv.byteLength + (d.col ? d.col.byteLength : 0) + (d.bm ? d.bm.width * d.bm.height * 5.4 : 0); bytes += n.bytes; loaded++;
      n.mesh = new T.Mesh(g, m); n.mesh.renderOrder = -3; n.mesh.visible = false; OW.view.scene.add(n.mesh); OW.place(n.mesh, n.lat, n.lon, 0); n.state = 2; // drawn before the land and the drawn houses, so they can make way for it
    };
    const forget = n => { n.bins = null; if (n.mesh) { OW.unplace(n.mesh); OW.view.scene.remove(n.mesh); n.mesh.geometry.dispose(); const t = n.mesh.material.uniforms.uMap.value; if (t && t !== bare) t.dispose(); n.mesh.material.dispose(); n.mesh = null; bytes -= n.bytes; loaded--; } shown.delete(n); n.state = 0; };

    /* Walk down from the top. A piece that looks too large on the screen is exchanged for its children. Gives back whether
       this part of the model can be shown as it should be, and puts what to draw into out. */
    let f = 1, q = 1, asks = [], miss = 0, thin = 0, seen = null; const way = { thin: 0, calm: false, held: false }, aim = () => by(50, 75, def.aim || 120); // thin: how much coarser the far pieces are taken, so that a view to the horizon holds no more pieces than a view from the air
    const walk = (n, out, alone = true) => { // alone: nothing coarser stands above this one
      n.used = tick; OW.frame.toWorld(n.lat, n.lon, n.c[2], P); const c = OW.view.camera.position, d = Math.hypot(P[0] - c.x, P[1] - c.y, P[2] - c.z); ball.center.set(P[0], P[1], P[2]); ball.radius = n.r;
      const vis = d < n.r * 1.2 || frustum.intersectsSphere(ball); n.vis = vis; const size = def.tiles ? (d < n.r ? 1e9 : (2 * n.r * f) / d) : dots(n.r, d, f); /* a tree of 3D Tiles says how many metres each piece is out, and js/tiles.js has worked out from that how large it may look, measured to its middle. Measured by its near side too, Helsinki cost a third more and looked the same */ // what is behind your back is kept coarser: it costs little, and a turn of the head finds something there
      const lim = n.th * q * (vis ? 1 : 3.2) * ease(n.r, d, thin), fits = n.state === 2 && size <= lim * 2.2; // fits: sharp enough to stand in for finer pieces. A piece far too coarse for its place is not shown: the drawn world is the better picture until the fine ones are there
      if ((n.kids.length || n.ext) && size > lim) {
        if (from.kids(n)) { const mine = []; let all = true; for (const i of n.kids) if (!walk(nodes.get(i), mine, alone && n.res === null)) all = false; if (n.add && n.res !== null) { if (n.state === 2) mine.push(n); else { all = false; miss++; n.wanted = tick; if (n.state === 0) asks.push([(vis ? 0 : 1e6) - size, n]); } } /* add: its finer pieces come on top of it, not in its place */ if (all || !fits || n.add) { for (const k of mine) out.push(k); return all; } out.push(n); return true; } // not all the finer ones are here yet: this one stays for all of them
        if (fits) { out.push(n); return true; } return n.res === null; // its children are not known yet
      }
      if (n.res === null) return true; if (alone && thin > 0.5 && size < 45 * thin) return true; /* a model that has no coarse pieces for a view of the whole city would draw hundreds of small ones: the furthest are left to the drawn world */ if (n.state === 2) { out.push(n); return true; }
      if (n.state === 0) asks.push([(vis ? 0 : 1e6) - size, n]); miss++; n.wanted = tick; return false;
    };
    this.frame = (dt, live) => {
      if (dead || !up) return;
      for (let cost = 0; cost < (dt > 0.03 ? 1 : 3) && arrived.length; ) { const [n, d] = arrived.shift(); cost += d.bm && d.bm.width * d.bm.height > 300000 ? 3 : 1; if (n.state === 1 && !dead) build(n, d); else shut(d.bm); } // a large photo alone, small ones three a picture
      clock += dt; if (clock < 0.12) return; clock = 0; tick++;
      const root = nodes.get(0); if (!root) return; const show = []; asks = []; miss = 0;
      if (live) {
        f = (innerHeight * OW.view.lod) / (2 * Math.tan((cam.fov * G.D2R) / 2)); q = by(1.9, 1.65, def.tiles ? 1.5 : 1.6) * (0.85 / Math.max(0.55, OW.world.quality)) * (cam.flight && cam.flight.t < 0.7 ? 1.8 : 1); // coarser on a weak card, and while rushing past
        const c3 = OW.view.camera; pm.multiplyMatrices(c3.projectionMatrix, c3.matrixWorldInverse); frustum.setFromProjectionMatrix(pm); walk(root, show);
      }
      if (live) { const moved = !seen || Math.abs(cam.agl - seen.agl) > 5 + seen.agl * 0.15 || Math.abs(((cam.heading - seen.head + 540) % 360) - 180) > 15 || Math.abs(cam.pitch - seen.pitch) > 10 || G.distance(seen.lat, seen.lon, cam.lat, cam.lon) > 25 + seen.agl * 0.15; if (moved) seen = { lat: cam.lat, lon: cam.lon, agl: cam.agl, head: cam.heading, pitch: cam.pitch }; thin = steer(way, show.length, miss, aim(), moved); }
      const now = new Set(show); for (const n of shown) if (!now.has(n) && n.mesh) n.mesh.visible = false; for (const n of show) { n.mesh.visible = true; n.used = tick; } shown.clear(); fine = []; for (const n of show) { shown.add(n); if (whole ? n.r < FINE || !n.vis : n.last) fine.push(n); }
      const pw = OW.U.uPart.value, below = !!(OW.indoor && (OW.indoor.below || OW.indoor.home)); for (const n of show) { let near = false; n.mesh.material.stencilFunc = below ? 517 : 519; /* a park above an underground hall does not hang through its ceiling, nor the pillars of an arcade into somebody's living room; through the windows, where no room is drawn, the city is seen as ever */ if (pw.w > 0) { OW.frame.toWorld(n.lat, n.lon, n.c[2], P); near = Math.hypot(P[0] - pw.x, P[1] - pw.y, P[2] - pw.z) < n.r + pw.w + 8; } const m = n.mesh.material; if (whole && !!m.defines.PART !== near) { if (near) m.defines.PART = 1; else delete m.defines.PART; m.needsUpdate = true; } let on1 = false; for (let i = 0; i < OW.U.uPlots.value; i++) { const q = OW.U.uPlot.value[i], b = OW.U.uPlotB.value[i]; OW.frame.toWorld(n.lat, n.lon, n.c[2], P); if (Math.hypot(P[0] - q.x, P[2] - q.y) < n.r + Math.hypot(Math.max(-b.x, b.z), Math.max(-b.y, b.w))) { on1 = true; break; } } if (!!m.defines.PLOT !== on1) { if (on1) m.defines.PLOT = 1; else delete m.defines.PLOT; m.needsUpdate = true; } } /* only the pieces that reach into the shaft round walker or car, or onto the plot of something that was set down, are drawn with holes: that way of drawing is slower */
      asks.sort((a, b) => a[0] - b[0]); let busy = jobs.size; for (const [, n] of asks) { if (busy >= by(5, 7, 12)) break; if (want(n)) busy++; }
      for (const [id, j] of jobs) if (j.n.wanted < tick - 8 || performance.now() - j.t > 45000) drop(id, j); // nobody is waiting for it any more, or it does not come at all: then it is asked for anew
      if ((loaded > MAX() || bytes > HEAVY()) && tick % 4 === 0) { const old = [], grace = loaded > MAX() * 1.4 ? 2 : 14; for (const n of nodes.values()) if (n.state === 2 && n.used < tick - grace && !shown.has(n)) old.push(n); old.sort((a, b) => a.used - b.used); for (const n of old) { if (loaded <= MAX() * 0.85 && bytes <= HEAVY() * 0.85) break; forget(n); } } // what has not been needed for a moment goes first; when far over, at once
      this.n = show.length; this.waiting = asks.length + jobs.size; this.loaded = loaded; this.mb = bytes / 1048576;
    };
    /* What of the model stands over this spot right now? 2: a fine piece. 1: a coarse one that is out of the picture, so it does not matter. 0: a coarse one in the picture, or nothing */
    this.covers = (lat, lon) => { let best = 0; if (!whole) { for (const n of fine) if (Math.abs(lat - n.lat) * 111195 < n.reach[1] + 12 && Math.abs(lon - n.lon) * 111195 * Math.cos(n.lat * G.D2R) < n.reach[0] + 12) return 2; return 0; } /* houses alone: what counts is the land a piece answers for, not where its houses begin */ for (const n of fine) { const e = (lon - n.lon) * 111195 * Math.cos(n.lat * G.D2R), z = (n.lat - lat) * 111195, b = n.box; if (e >= b[0] && e <= b[2] && z >= b[1] && z <= b[3]) { if (n.r < FINE) return 2; best = 1; } } return best; };
    /* How high does the model stand over a spot? The highest point there of the finest piece in the picture, and not above
       `below`: so the roof over your head does not count as the ground under your feet. Null where no fine piece stands.
       The corners of a piece are sorted into a small grid the first time it is asked, so a question costs a handful of
       triangles. This is what lets you land beside a hedge instead of in it, and makes a house as high as it looks. */
    const SURF = 70, binned = n => { if (n.bins) return n.bins; const p = n.mesh.geometry.attributes.position.array, b = n.box, w = Math.max(b[2] - b[0], b[3] - b[1], 1) / 28, cells = new Map(); for (let t = 0; t + 8 < p.length; t += 9) { const x0 = Math.min(p[t], p[t + 3], p[t + 6]), x1 = Math.max(p[t], p[t + 3], p[t + 6]), z0 = Math.min(p[t + 2], p[t + 5], p[t + 8]), z1 = Math.max(p[t + 2], p[t + 5], p[t + 8]); for (let j = Math.floor((z0 - b[1]) / w); j <= Math.floor((z1 - b[1]) / w); j++) for (let i = Math.floor((x0 - b[0]) / w); i <= Math.floor((x1 - b[0]) / w); i++) { const k = j * 64 + i; let l = cells.get(k); if (!l) cells.set(k, (l = [])); l.push(t); } } return (n.bins = { w, cells }); };
    this.top = (lat, lon, below = 1e9) => {
      let best = null, br = SURF;
      for (const n of shown) {
        if (!n.mesh || (whole && n.r >= br)) continue; const e = (lon - n.lon) * 111195 * Math.cos(n.lat * G.D2R), z = (n.lat - lat) * 111195, b = n.box; if (e < b[0] || e > b[2] || z < b[1] || z > b[3]) continue;
        const g = binned(n), l = g.cells.get(Math.floor((z - b[1]) / g.w) * 64 + Math.floor((e - b[0]) / g.w)); if (!l) continue; const p = n.mesh.geometry.attributes.position.array; let y = null;
        for (const t of l) { const ax = p[t], az = p[t + 2], bx = p[t + 3], bz = p[t + 5], cx = p[t + 6], cz = p[t + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue; const u = ((bz - cz) * (e - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (e - cx) + (ax - cx) * (z - cz)) / d, w = 1 - u - v; if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue; const yy = u * p[t + 1] + v * p[t + 4] + w * p[t + 7]; if (yy <= below && (y === null || yy > y)) y = yy; }
        if (y !== null && (whole || best === null || y > best)) { best = y; br = n.r; }
      }
      return best;
    };
    /* Is what stands over this spot drawn as finely as there is, or at least in a piece the size of a house? The foot of a wall in a coarse piece runs out like a slope: whatever is measured by the decimetre waits */
    this.sharp = (lat, lon) => { let q = null; for (const n of shown) { if (!n.mesh || (q && n.r >= q.r)) continue; const e = (lon - n.lon) * 111195 * Math.cos(n.lat * G.D2R), z = (n.lat - lat) * 111195, b = n.box; if (e >= b[0] && e <= b[2] && z >= b[1] && z <= b[3]) q = n; } return !!q && (q.r < 45 || (!q.kids.length && !q.ext)); };
    /* What stands across a short level way, `far` metres from a spot in one direction, at height h: how far off each surface on it is, the nearest first */
    this.across = (lat, lon, way, h, far) => {
      const X = Math.sin(way * G.D2R) * far, Z = -Math.cos(way * G.D2R) * far, hits = [];
      for (const n of shown) {
        if (!n.mesh) continue; const e = (lon - n.lon) * 111195 * Math.cos(n.lat * G.D2R), z = (n.lat - lat) * 111195, b = n.box; if (Math.max(e, e + X) < b[0] || Math.min(e, e + X) > b[2] || Math.max(z, z + Z) < b[1] || Math.min(z, z + Z) > b[3]) continue;
        const g = binned(n), p = n.mesh.geometry.attributes.position.array, had = new Set(), step = Math.min(1, g.w / far / 2);
        for (let s = 0; s < 1 + step; s += step) for (const t of g.cells.get(Math.floor((z + Z * Math.min(1, s) - b[1]) / g.w) * 64 + Math.floor((e + X * Math.min(1, s) - b[0]) / g.w)) || []) { if (had.has(t)) continue; had.add(t);
          const ax = p[t], ay = p[t + 1], az = p[t + 2], bx = p[t + 3] - ax, by = p[t + 4] - ay, bz = p[t + 5] - az, cx = p[t + 6] - ax, cy = p[t + 7] - ay, cz = p[t + 8] - az, px = -Z * cy, py = Z * cx - X * cz, pz = X * cy, d = bx * px + by * py + bz * pz; if (Math.abs(d) < 1e-9) continue;
          const tx = e - ax, ty = h - ay, tz = z - az, u = (tx * px + ty * py + tz * pz) / d; if (u < 0 || u > 1) continue; const qx = ty * bz - tz * by, qy = tz * bx - tx * bz, qz = tx * by - ty * bx, v = (X * qx + Z * qz) / d; if (v < 0 || u + v > 1) continue; const k = (cx * qx + cy * qy + cz * qz) / d; if (k >= 0 && k <= 1) hits.push(k * far); }
      }
      return hits.sort((a, b) => a - b);
    };
    this.off = () => { dead = true; for (const n of nodes.values()) if (n.mesh) forget(n); for (const w of workers) w.terminate(); if (src) URL.revokeObjectURL(src); for (const [, d] of arrived) shut(d.bm); };
    this.whole = whole; this.town = from.town; this.near = from.near;
    this.ready = start().catch(e => { failed = String(e.message || e); dead = true; throw e; });
    Object.defineProperty(this, 'failed', { get: () => failed });
  }

  /* While a model stands, the land is not drawn where a piece of it is in the picture (each piece marks its place, see
     js/gfx.js), and the drawn houses and trees of a block are left out wherever fine pieces of the model stand over it.
     Land that lies outside the model altogether is drawn as ever, so a hill between you and the city still hides it.
     The houses stay solid all the same: what stops you is their outline, and that is the same house. */
  const W = OW.world;
  const land = box => { const indoors = OW.indoor && OW.indoor.on; for (const t of W.tiles.values()) { if (!t.mesh) continue; let out = false; if (box && !indoors) { const dLon = 180 / 2 ** t.z, dLat = (t.S / 2 / 111195) * 1.05; out = t.lon - dLon > box[2] || t.lon + dLon < box[0] || t.lat - dLat > box[3] || t.lat + dLat < box[1]; } t.mesh.material.stencilFunc = out ? 519 : 517; } };
  const CORNERS = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]];
  const under = (c, x, z, city) => { const r = c.S * 0.085; let fine = false, n = 0; for (const [i, j] of CORNERS) { const p = G.offset(c.lat, c.lon, x + i * r, -(z + j * r)), k = city.covers(p[0], p[1]); if (!k) { if (city.whole) return false; continue; } n++; if (k === 2) fine = true; } return fine && n > 2; }; // the middle of a sixteenth of a block and four spots round it: fine pieces over what of it can be seen
  const judge = city => { for (const c of W.cities.values()) { if (!c.ready) continue; if (c.cells) for (const q of c.cells) q.gone = !!city && under(c, q.mid.x, q.mid.z, city); for (const t of c.trees || []) t.gone = !!city && city.whole && under(c, t.c.x, t.c.z, city); } }; // where the model holds houses only, the drawn trees stay
  const clear = () => { for (const c of W.cities.values()) { if (c.cells) for (const q of c.cells) if (q.gone) q.m.visible = false; for (const t of c.trees || []) if (t.gone) t.near.visible = t.far.visible = false; } }; // every picture: the world decides afresh what it shows a few times a second

  OW.layer({
    id: 'mesh', group: 'ground', name: 'The city in 3D, as photographed', quiet: true,
    about: 'Every roof, wall and tree as photographed. Open for Prague, Helsinki, Hamburg, all of North Rhine-Westphalia with Cologne and Düsseldorf, Lyon, Nancy, Riga, Freiburg, Osnabrück, Potsdam and towns round it, Rotterdam, Auckland, Wellington, Melbourne, and some three hundred cities and wards of Japan.',
    source: ['Cities that have opened their 3D models', 'https://github.com/FreeOpenWorld/OpenWorld/blob/main/SOURCES.md'], licence: 'open, credited for each city',
    go: [{ name: 'Vítězné náměstí, Prague', lat: 50.0972, lon: 14.3925, agl: 260, heading: 40, pitch: -32 }, { name: 'Prague Castle', lat: 50.0868, lon: 14.4062, agl: 330, heading: 330, pitch: -30 }, { name: 'Old Town Square, Prague', lat: 50.0853, lon: 14.4228, agl: 220, heading: 30, pitch: -35 }, { name: 'Senate Square, Helsinki', lat: 60.1672, lon: 24.9524, agl: 230, heading: 10, pitch: -32 }, { name: 'The harbour of Hamburg', lat: 53.5395, lon: 9.984, agl: 320, heading: 350, pitch: -28 }, { name: 'Presqu’île, Lyon', lat: 45.754, lon: 4.829, agl: 330, heading: 20, pitch: -30 }, { name: 'Potsdam', lat: 52.3905, lon: 13.0605, agl: 320, heading: 0, pitch: -32 }, { name: 'Rotterdam', lat: 51.9055, lon: 4.4865, agl: 300, heading: 0, pitch: -25 }, { name: 'Old Riga', lat: 56.9489, lon: 24.1064, agl: 320, heading: 20, pitch: -33 }, { name: 'Place Stanislas, Nancy', lat: 48.6915, lon: 6.1834, agl: 300, heading: 0, pitch: -32 }, { name: 'Cologne', lat: 50.9365, lon: 6.9575, agl: 320, heading: 0, pitch: -32 }, { name: 'Osnabrück', lat: 52.2755, lon: 8.0418, agl: 300, heading: 0, pitch: -32 }, { name: 'Melbourne', lat: -37.8245, lon: 144.965, agl: 380, heading: 350, pitch: -28 }, { name: 'Auckland', lat: -36.8545, lon: 174.7617, agl: 380, heading: 15, pitch: -28 }, { name: 'Wellington', lat: -41.2895, lon: 174.7745, agl: 330, heading: 20, pitch: -30 }, { name: 'Marunouchi, Tokyo', lat: 35.6775, lon: 139.7625, agl: 380, heading: 60, pitch: -28 }, { name: 'Gion, Kyoto', lat: 34.9995, lon: 135.7722, agl: 260, heading: 60, pitch: -32 }, { name: 'Namba, Osaka', lat: 34.6655, lon: 135.4985, agl: 320, heading: 30, pitch: -30 }],
    start(on) {
      let city = null, def = null, t = 0, state = '', failedAt = 0;
      const say = (s, tone) => { if (s !== state) { state = s; on.say(s, tone); } }, NONE = 'No such model is open here yet';
      const leave = () => { if (city) { city.off(); city = null; } def = null; OW.mesh.city = null; OW.mesh.live = false; on.by(null); };
      on.off(() => { leave(); judge(null); land(null); part.w = 0; });
      /* The plan of the houses round you (white where one stands, a little wider than its outline), painted afresh as you
         move on, and the spot round which everything that is no house opens: your feet when you walk, the car when you drive. */
      const part = OW.U.uPart.value, sbox = OW.U.uSolidBox.value, tw = [0, 0, 0], MS = 112, MN = 256, mc = document.createElement('canvas'); mc.width = mc.height = MN; const mx = mc.getContext('2d'), mt = new T.CanvasTexture(mc); mt.flipY = false; mt.generateMipmaps = false; mt.minFilter = mt.magFilter = T.LinearFilter; mt.colorSpace = T.NoColorSpace; OW.U.uSolid.value = mt; on.off(() => { OW.U.uSolid.value = null; mt.dispose(); });
      let mAt = null, mKey = -1;
      const known = () => W.stats.buildings + '/' + (OW.indoor && OW.indoor.lives ? OW.indoor.risen : -1), plan = (lat, lon) => { mAt = [lat, lon]; mKey = known(); const k = MN / MS; mx.fillStyle = '#000'; mx.fillRect(0, 0, MN, MN); mx.fillStyle = mx.strokeStyle = '#fff'; mx.lineWidth = 2.2 * k; mx.lineJoin = 'round';
        OW.phys.near(lat, lon, MS * 0.72, -1e9, (c, b, x, z) => { if (!W.standing(c, b)) return; const o = c.o, ring = (a, i0, i1) => { for (let i = i0; i < i1; i++) { const px = (a[i * 2] - x) * k + MN / 2, py = (a[i * 2 + 1] - z) * k + MN / 2; if (i === i0) mx.moveTo(px, py); else mx.lineTo(px, py); } mx.closePath(); }; mx.beginPath(); ring(o.ring, o.start[b], o.start[b + 1]); if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) ring(o.hole, o.hstart[h], o.hstart[h + 1]); mx.fill('evenodd'); mx.stroke(); });
        if (OW.indoor && OW.indoor.steps) { mx.lineCap = 'round'; for (const { line, wide } of OW.indoor.steps(lat, lon, MS * 0.6)) { mx.lineWidth = 2 * wide * k; mx.beginPath(); line.forEach(([x, z], i) => mx[i ? 'lineTo' : 'moveTo'](x * k + MN / 2, z * k + MN / 2)); mx.stroke(); } } /* steps that lead up to a door one can go in by */
        mt.needsUpdate = true; };
      let crownT = 9, wideTo = 0, tallTo = 0; const tilt = OW.U.uTilt.value, lean = [0, 0];
      /* How the street rises round you, from pairs of spots that lie opposite each other in one plane with your feet: without it,
         paving that goes uphill before you counted as something standing on the street, and a hole opened in it */
      const slope = (lat, lon, base) => { let a = 0, b = 0, c = 0, d = 0, e = 0; for (let k = 0; k < 4; k++) { const p = G.dest(lat, lon, k * 45, 3), q = G.dest(lat, lon, k * 45 + 180, 3), u = OW.mesh.top(p[0], p[1], base + 1.3), v = OW.mesh.top(q[0], q[1], base + 1.3); if (u === null || v === null || Math.abs((u + v) / 2 - base) > 0.3 || Math.abs(u - v) > 2.4) continue; const s = (u - v) / 6, x = Math.sin(k * 45 * G.D2R), y = Math.cos(k * 45 * G.D2R); a += x * x; b += x * y; c += y * y; d += s * x; e += s * y; } const det = a * c - b * b; if (det > 0.2) { lean[0] = (c * d - b * e) / det; lean[1] = (a * e - b * d) / det; } else { lean[0] *= 0.7; lean[1] *= 0.7; } };
      on.frame(dt => {
        const car = OW.controls.car, drive = cam.mode === 'drive' && !cam.flight && car && car.body && car.body.visible, walk = cam.mode === 'walk' && !cam.flight && !cam.inside, low = cam.mode === 'fly' && !cam.flight && !cam.inside && cam.agl < 40 && (cam.speed || 0) < 25; /* low: hovering among the trees. The space then opens round your head, so that a crown you drift into does not swallow the picture */
        if (!OW.mesh.live || !city.whole || !(drive || walk || low)) { part.w = 0; crownT = 9; return; }
        const lat = drive ? car.lat : cam.lat, lon = drive ? car.lon : cam.lon, base = drive ? car.h : low ? Math.max(cam.h - 3.2, cam.ground ?? -1e9) : cam.floor ?? cam.h - 1.7; OW.frame.toWorld(lat, lon, base, tw); /* never below the ground: the photographed ground itself stays */
        /* Under the crown of a big tree the usual space is too small: the leaves close in again a few steps on. A few times a
           second it is asked how high the photographed surface stands over you; where that is well above your head and no
           house, the space widens and reaches up through the crown. It grows and shrinks over a moment, never at a jump. */
        if ((crownT += dt) > 0.15) { crownT = 0; if (low) lean[0] = lean[1] = 0; else slope(lat, lon, base); wideTo = drive ? 7 : low ? 4.5 : 5; tallTo = drive ? 5 : low ? 6.4 : 9; const top = drive ? null : OW.mesh.top(lat, lon); if (top !== null && top > cam.h + 0.6 && top - base < 45 && !W.buildingAt(lat, lon)) { wideTo = Math.min(11, Math.max(wideTo, (top - base) * 0.55)); tallTo = Math.max(tallTo, top - base + 1.5); } }
        const k = part.w > 0 ? Math.min(1, dt * 5) : 1; part.set(tw[0], tw[1], tw[2], part.w + (wideTo - part.w) * k); OW.U.uPartH.value += (tallTo - OW.U.uPartH.value) * k; tilt.x += (lean[0] - tilt.x) * Math.min(1, k * 2); tilt.y += (lean[1] - tilt.y) * Math.min(1, k * 2);
        if (!mAt || mKey !== known() || G.distance(mAt[0], mAt[1], lat, lon) > 14) plan(lat, lon);
        OW.frame.toWorld(mAt[0], mAt[1], 0, tw); sbox.set(tw[0], tw[2], 1 / MS);
      });
      let patient = 0; on.frame(dt => {
        if (!city && !OW.world.settled && (patient += dt) < 9) return; /* the page is just opening: first the ground, and then the city that stands on it. Both at once took the longer */
        t += dt; if (city && city.failed) { const T = performance.now(); if (!failedAt) failedAt = T; else if (T - failedAt > 30000 || OW.mesh.woken > failedAt) leave(); /* its list did not come: tried afresh after a while, and at once when somebody comes back to the page */ } if (!city || !city.failed) failedAt = 0;
        const near = pickOf(CITIES, cam.lat, cam.lon);
        if (near !== def) { leave(); def = near; if (def) { city = new City(def, on); city.ready.catch(() => {}); if (city.whole) on.by(def.by[0], def.by[1]); } OW.mesh.city = city; }
        if (!city) { OW.mesh.live = false; if (t > 1) { t = 0; judge(null); land(null); say(NONE, 'none'); } return; }
        const photo = L.running.has('aerial'), other = [...L.running.values()].some(o => o.draped && o.def.id !== 'aerial'), live = photo && !other && cam.agl < (def.top || 90000), town = city.town(cam.lat, cam.lon);
        city.frame(dt, live); clear();
        if (t < 0.25) return; t = 0; const up = live && city.n > 0; OW.mesh.live = up; judge(up ? city : null); clear(); land(up && city.whole ? def.box : null); if (!city.whole) on.by(up ? def.by[0] : null, def.by[1]);
        if (city.failed) say('The model did not answer: ' + city.failed, 'warn'); else if (!photo) say('Shown together with the aerial photo. Switch that on, right above this one', 'none'); else if (other) say('Stepped aside for the map that is laid on the ground', 'none'); else if (!city.near(cam.lat, cam.lon)) say(NONE, 'none'); else if (!live) say('Come closer to the ground to see it', 'none');
        else say(city.n ? `${(town && town.name) || (def.apart && OW.here && OW.here.city) || def.name} as photographed${town || !def.year ? '' : ' in ' + def.year}: ${city.n} pieces in the picture${city.waiting ? ', more on their way' : ''}` : 'Loading', city.n ? '' : 'load');
      });
    },
  });
  { const i = L.list.findIndex(d => d.id === 'aerial'); if (i >= 0) L.list.splice(i + 1, 0, L.list.pop()); } // its switch stands right below the aerial photo's
  /* The street as it was photographed, where it lies above the land. The land is measured without anything that was built:
     at the head of a bridge and along an embankment it runs down to the river, and the street does not. Until December 2026
     whoever walked there sank below the paving they saw. What counts as a street is flat: of the spots two and a half metres
     round it nearly all pairs that lie opposite each other lie in one plane with it. A parked car, a hedge or a tree does not.
     Who is on such a street already may follow it to its edge. feet: the height of the one who asks; tol: how high a step may
     be; land: how high the land lies there. Null where there is no such street, or where it is the land itself.
     joined: whether what lies there at height t goes on, no steeper than one can walk, until it meets the land. A street
     does. The crown of a tree can be as flat as one, and so are the deck of a boat and the roof of a tram, but where they
     end it goes straight down. So nobody is set on something of that kind from below or from above (found on 28 December
     2026: three steps from the middle of Vítězné náměstí a walker stood seven metres up in a tree). */
  let told = null; const joined = (lat, lon, t) => { const now = performance.now(), key = Math.round(lat * 5e4) + '/' + Math.round(lon * 5e4) + '/' + Math.round(t * 2); if (told && told.key === key && now - told.at < 1500) return told.yes; let yes = false;
    for (let k = 0; k < 12 && !yes; k++) { let h = t, gap = 0; for (let d = 2.5; d <= 60; d += 2.5) { const q = G.dest(lat, lon, k * 30, d), v = OW.mesh.city.top(q[0], q[1], h + 0.7), g = OW.world.heightAt(q[0], q[1]); if (g === null) break; if (v === null || h - v > 0.9) { if (++gap > 3) break; continue; } /* a car, a hedge, a wall: perhaps it goes on behind it */ gap = 0; h = v; if (Math.abs(v - g) < 0.6) { yes = true; break; } } } told = { key, yes, at: now }; return yes; };
  const street = (lat, lon, feet, tol = 0.6, land = OW.world.heightAt(lat, lon)) => { const M = OW.mesh; if (!M.live || !M.city || !M.city.whole || land === null) return null; const up = feet + tol, on = feet - land > 0.25, t = M.city.top(lat, lon, up); if (t === null ? !on : t < land + 0.25 && !on || t > land + 25) return null;
    const l = []; for (let k = 0; k < 8; k++) { const q = G.dest(lat, lon, k * 45, 2.5); l.push(M.city.top(q[0], q[1], up + 0.8)); } let flat = 0, near = 0; for (let k = 0; k < 4; k++) { const a = l[k], b = l[k + 4]; if (a === null || b === null || Math.abs(a - b) > 1.6) continue; const off = Math.abs((a + b) / 2 - (t ?? 1e9)); if (off < 0.18) flat++; if (off < 0.25) near++; } if ((flat >= 3 && t >= land + 0.25 && (Math.abs(t - feet) < 0.9 || joined(lat, lon, t))) || (on && t !== null && Math.abs(t - feet) < 0.45 && near > 0)) return t;
    /* a gap or a lump under one who is on the street already, at the foot of a wall for instance: it goes on as it does round it */
    if (on) { const c = l.filter(v => v !== null && Math.abs(v - feet) < 0.5).sort((a, b) => a - b); if (c.length >= 3) return c[c.length >> 1]; } return null; };
  /* on the plot of a small house or a gallery that somebody set down nothing of the photo is drawn (js/solid.js), so nothing of it stands there */
  const given = (lat, lon) => !!(OW.solid && OW.solid.plots.size) && OW.solid.plotted(lat, lon) !== null;
  OW.mesh = { CITIES, street, joined, dots, ease, steer, live: false, city: null, woken: 0, wake: () => { OW.mesh.woken = performance.now(); if (OW.mesh.city) OW.mesh.city.wake(); }, rest: () => { if (OW.mesh.city) OW.mesh.city.rest(); }, /* js/awake.js */ here: () => CITIES.some(c => cam.lon > c.box[0] - 0.4 && cam.lon < c.box[2] + 0.4 && cam.lat > c.box[1] - 0.3 && cam.lat < c.box[3] + 0.3 && !((c.sets || c.apart) && OW.mesh.city && !OW.mesh.city.near(cam.lat, cam.lon))), top: (lat, lon, below) => (OW.mesh.live && OW.mesh.city && !given(lat, lon) ? OW.mesh.city.top(lat, lon, below) : null), sharp: (lat, lon) => !!(OW.mesh.live && OW.mesh.city && OW.mesh.city.sharp(lat, lon)), across: (lat, lon, way, h, far) => (OW.mesh.live && OW.mesh.city ? OW.mesh.city.across(lat, lon, way, h, far).filter(d => !given(...G.dest(lat, lon, way, d))) : []) }; // top: how high the photographed city stands over a spot, or null where it does not
})();
