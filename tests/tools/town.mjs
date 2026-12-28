/* A small town that is nowhere on the real map: blocks of houses along a grid of streets, a park, a brook with one bridge,
   a few places to go to. For the stand-in map server (mvt.mjs draws it into tiles) and for whoever wants to look at avatars
   living in it. Everything in it is made up. */
export function town(lat, lon, { blocks = 4, block = 78, street = 12 } = {}) {
  const M = 111195, k = Math.cos((lat * Math.PI) / 180), at = (e, n) => [lat + n / M, lon + e / (M * k)], ring = (e0, n0, e1, n1) => [at(e0, n0), at(e1, n0), at(e1, n1), at(e0, n1)];
  const houses = [], land = [], poi = [], step = block + street, half = (blocks * step) / 2, put = (e, n, c, s, name) => poi.push({ layer: 'poi', at: at(e, n), p: { class: c, subclass: s, name } });
  for (let i = 0; i <= blocks; i++) { const v = -half + i * step; land.push({ layer: 'transportation', line: [at(v, -half - 200), at(v, half + 200)], p: { class: i % 2 ? 'minor' : 'tertiary' } }, { layer: 'transportation', line: [at(-half - 200, v), at(half + 200, v)], p: { class: 'minor' } }); }
  for (let i = 0; i < blocks; i++) for (let j = 0; j < blocks; j++) {
    const e = -half + i * step + street / 2, n = -half + j * step + street / 2; if (i === 2 && j === 1) { land.push({ layer: 'landcover', ring: ring(e, n, e + block, n + block), p: { class: 'grass' } }, { layer: 'transportation', line: [at(e, n), at(e + block, n + block)], p: { class: 'path', subclass: 'footway' } }); put(e + block / 2, n + block / 2, 'park', 'park', 'Synthetic Gardens'); continue; }
    /* a row of houses along each side of the block, the yard in the middle left open */
    const w = 13, d = 12, high = 9 + ((i * 7 + j * 5) % 4) * 3; for (let x = 2; x + w < block; x += w + 0.4) { houses.push({ ring: ring(e + x, n + 2, e + x + w, n + 2 + d), height: high }, { ring: ring(e + x, n + block - 2 - d, e + x + w, n + block - 2), height: high + ((x | 0) % 2) * 3 }); }
    for (let y = d + 4; y + w < block - d - 2; y += w + 0.4) houses.push({ ring: ring(e + 2, n + y, e + 2 + d, n + y + w), height: high }, { ring: ring(e + block - 2 - d, n + y, e + block - 2, n + y + w), height: high }); }
  put(-half + step * 1 + 20, -half + step * 1 + 9, 'cafe', 'cafe', 'Café Example'); put(-half + step * 3 + 30, -half + step * 2 + 9, 'cafe', 'cafe', 'The Second Cup'); put(-half + step * 1 + 60, -half + step * 3 + 9, 'fast_food', 'restaurant', 'Kitchen of Samples'); put(half - 20, half - 12, 'library', 'library', 'Library of Made-up Books'); put(-half + 15, half - 15, 'bar', 'pub', 'The Placeholder Arms'); put(-half + step * 2 + 40, -half + 10, 'museum', 'museum', 'Museum of Nothing Real'); put(-half + step * 2 + 2, -half + step * 2 + 1, 'railway', 'tram_stop', 'Sample Square'); put(half + 60, 0, 'attraction', 'viewpoint', 'A view of the edge');
  return { houses, land: [...land, ...poi], at, half, step };
}
