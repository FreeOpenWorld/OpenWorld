/* A made-up house whose rooms are mapped, at an angle to north as real ones are: a corridor, a meeting room, a kitchen, an office, a
   washroom and a waiting room, with their doors, as OpenStreetMap would give them. For whoever wants an avatar to move in.
   at(x, z): the spot x metres along its front and z metres behind it.
   hall(...) is the other extreme, as in a castle: a large house of which one great hall is mapped, in its middle, and no door of it */
export function lodging(lat, lon, turn = 24, first = 9000) {
  const M = 111195, k = Math.cos((lat * Math.PI) / 180), c = Math.cos((turn * Math.PI) / 180), s = Math.sin((turn * Math.PI) / 180), at = (x, z) => { const e = x * c + z * s, n = -x * s + z * c; return [lat + n / M, lon + e / (M * k)]; };
  let id = first; const geo = q => { const g = at(...q); return { lat: g[0], lon: g[1] }; }, box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]], room = (x0, z0, x1, z1, tags) => ({ type: 'way', id: ++id, tags: { indoor: 'room', level: '0', ...tags }, geometry: box(x0, z0, x1, z1).map(geo) }), door = (x, z, tags) => ({ type: 'node', id: ++id, ...geo([x, z]), tags: { door: 'yes', level: '0', ...tags } });
  const osm = [room(-10, 6, 10, 8.2, { indoor: 'corridor' }), room(-3, 0.3, 5, 6, { name: 'Meeting hall' }), room(5, 0.3, 10, 6, { name: 'Waiting room' }), room(-10, 0.3, -3, 6, { name: 'Office' }), room(-10, 8.2, -5, 13.7, { name: 'Kitchen' }), room(-5, 8.2, -2, 13.7, { name: 'WC' }), door(1, 0, { entrance: 'main' }), door(1, 6), door(7, 6), door(-6, 6), door(-7, 8.2), door(-3.5, 8.2)];
  return { at, osm, house: { ring: [[-10.3, 0], [10.3, 0], [10.3, 14], [-10.3, 14]].map(q => at(...q)), height: 9 } };
}
export function hall(lat, lon, turn = 24, first = 9100) {
  const { at } = lodging(lat, lon, turn), geo = q => { const g = at(...q); return { lat: g[0], lon: g[1] }; }, ring = [[-14, 6], [16, 6], [16, 16], [-14, 16], [-14, 6]];
  return { at, osm: [{ type: 'way', id: first + 1, tags: { indoor: 'room', level: '0', name: 'Great hall', room: 'hall' }, geometry: ring.map(geo) }, { type: 'node', id: first + 2, ...geo([1, 0]), tags: { door: 'yes', level: '0', entrance: 'main' } }], house: { ring: [[-19, 0], [21, 0], [21, 21], [-19, 21]].map(q => at(...q)), height: 11 } };
}
