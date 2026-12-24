// Dieser Code läuft im Spiel selbst (über einen Test-Haken, der nur beim Test eingefügt wird).
// Er spielt wie ein sehr geduldiger Mensch: Texte weiterdrücken, im Kampf "Auto" wählen,
// dem goldenen Zielpfeil folgen und, wenn es kein Ziel gibt, die Karte erkunden.
window.__R = {
  seen: {}, menuSeen: {}, visited: {}, texts: new Set(), talks: {}, overs: 0, cheats: [],
  lastMode: '', exploreUntil: 0, ticks: 0, maps: new Set(), events: []
};
window.__info = () => S ? {
  mode, map: S.map, x: S.x, y: S.y, chap: S.chap,
  goal: (typeof goalTgt === 'function' && goalTgt()) ? gT(goalTgt().t) : '',
  lv: S.party.map(m => m.n + ' ' + m.lv).join(', '), gold: S.gold, stack: stack.length, busy, battle: !!B,
  flags: Object.keys(S.flags || {}).filter(k => S.flags[k]).sort().join(',')
} : { mode, stack: stack.length, busy };

window.__texte = () => {
  const R = __R;
  for (const n of document.querySelectorAll('#ui .box, #screen .goalc, #ui .toast')) {
    if (n.classList.contains('typing')) continue;
    for (const line of (n.innerText || '').split('\n')) { const t = line.trim(); if (t) R.texts.add(t); }
  }
};

window.__bot = () => {
  const R = __R; R.ticks++;
  __texte();
  if (mode !== R.lastMode) { R.events.push([Date.now(), 'mode', mode]); if (mode === 'over') R.overs++; R.lastMode = mode; }
  if (S && S.map && !R.maps.has(S.map)) { R.maps.add(S.map); R.events.push([Date.now(), 'karte', S.map]); }
  if (mode === 'end') return 'ende';
  if (typeof SW !== 'undefined' && SW) return 'warten';

  if (stack.length) {
    const cmd = UI.querySelector('.menu.cmd');
    if (cmd && B) {
      const b = [...cmd.querySelectorAll('button')].find(b => b.textContent.includes('⟳'));
      if (b) { b.click(); return 'auto'; }
    }
    const ch = UI.querySelector('.menu.choice');
    const anyMenu = [...UI.querySelectorAll('.menu')].pop();
    if (ch) {
      const dl = [...UI.querySelectorAll('.dlg')].pop();
      const key = (dl ? dl.innerText : '') + '|' + ch.innerText;
      const n = R.seen[key] = (R.seen[key] || 0) + 1;
      let k = (n - 1) % Math.max(1, ch.querySelectorAll('button').length);
      for (const [rx, idx] of (R.vorgabe || [])) if (new RegExp(rx).test(key)) k = Math.min(idx, ch.querySelectorAll("button").length - 1); // feste Entscheidung für diesen Lauf
      for (let i = 0; i < k; i++) act('down');
    } else if (anyMenu && !B && mode === 'walk' && !anyMenu.closest('.card')) {
      // Läden, Gasthaus usw.: nicht endlos dasselbe kaufen
      const key = anyMenu.innerText;
      const n = R.menuSeen[key] = (R.menuSeen[key] || 0) + 1;
      if (n > 2 && !/Kristallkreis|Crystal/.test(key)) { act('cancel'); return 'zurück'; }
    }
    act('ok'); return 'ok';
  }

  if (mode !== 'walk' || !S || busy || P.moving || fade > 0.05) return 'warten';
  if (R.overs >= 2 * (R.cheats.length + 1)) __staerken(); // nach je zwei Niederlagen etwas stärker

  const m = MAPS[S.map], h = m.rows.length, w = m.rows[0].length;
  const vis = R.visited[S.map] = R.visited[S.map] || {};
  vis[S.x + ',' + S.y] = 1;
  const es = ents(), occ = {};
  for (const e of es) occ[e.x + ',' + e.y] = e;
  const free = (x, y) => x >= 0 && y >= 0 && x < w && y < h && !SOLID.has(tileAt(m, x, y)) && !occ[x + ',' + y];
  const D = [['up', 0, -1, 0], ['right', 1, 0, 1], ['down', 0, 1, 2], ['left', -1, 0, 3]];

  // Breitensuche: findet den ersten Schritt zum nächsten Feld, das isGoal erfüllt
  const bfs = isGoal => {
    const prev = { [S.x + ',' + S.y]: null }, q = [[S.x, S.y]];
    while (q.length) {
      const [x, y] = q.shift();
      if ((x !== S.x || y !== S.y) && isGoal(x, y)) {
        let k = x + ',' + y, path = [k];
        while (prev[k] && prev[k] !== S.x + ',' + S.y) { k = prev[k]; path.push(k); }
        return path.reverse().map(s => s.split(',').map(Number));
      }
      for (const [, dx, dy] of D) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (k in prev) continue;
        if (!free(nx, ny) && !isGoal(nx, ny)) continue;
        prev[k] = x + ',' + y;
        if (free(nx, ny)) q.push([nx, ny]); else { // Ziel ist ein besetztes Feld: direkt fertig
          let kk = k, path = [kk];
          while (prev[kk] && prev[kk] !== S.x + ',' + S.y) { kk = prev[kk]; path.push(kk); }
          return path.reverse().map(s => s.split(',').map(Number));
        }
      }
    }
    return null;
  };
  const stepTo = ([nx, ny]) => {
    const d = D.find(([, dx, dy]) => S.x + dx === nx && S.y + dy === ny);
    if (!d) return 'kein-schritt';
    const e = occ[nx + ',' + ny];
    S.dir = d[3];
    if (e) { // vor einer Figur: ansprechen bzw. kämpfen
      const key = S.map + ':' + (e.id || nx + ',' + ny);
      R.talks[key] = (R.talks[key] || 0) + 1;
      if (R.talks[key] % 3 === 0) R.exploreUntil = R.ticks + 400;
      if (e.foe) run(() => fightFoe(e)); else run(interact);
      return 'sprechen';
    }
    placePlayer(nx, ny); run(onStep);
    return 'laufen';
  };

  const gp = typeof goalPoint === 'function' ? goalPoint() : null;
  if (gp && gp.x != null && R.ticks > R.exploreUntil) {
    const path = bfs((x, y) => x === gp.x && y === gp.y);
    if (path && path.length) return stepTo(path[0]);
  }
  // Erkunden: erst Runen und noch nie angesprochene Figuren, dann unbetretene Felder.
  // Runen werden wie von einem Menschen durchprobiert: geht die Reihe aus, beim nächsten Mal andere Reihenfolge.
  const runen = es.filter(e => (e.rune || e.lever) && e.talk && !e.lit && !e.on).sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const litN = es.filter(e => (e.rune && e.lit) || (e.lever && e.on)).length, rk = 'rune:' + S.map;
  if (R[rk + 'n'] != null && litN < R[rk + 'n']) R[rk + 'v'] = (R[rk + 'v'] || 0) + 1;
  R[rk + 'n'] = litN;
  let ziel = null;
  const alleRunen = es.filter(e => e.rune && e.talk);
  if (runen.length && alleRunen.length && !es.some(e => e.lever)) {
    // Kristallrätsel: richtige Reihenfolge Stück für Stück finden (bekannter Anfang + nächster Versuch)
    const k = rk + (S.map === 'turm' ? ':' + S.tf : ''), st = R[k] = R[k] || { pre: [], i: 0, want: null };
    const talks = id => R.talks[S.map + ':' + id] || 0;
    if (st.want) {
      const lit = alleRunen.filter(e => e.lit).length;
      if (lit === st.wantN + 1) { if (st.want === 'neu') { st.pre.push(st.wantId); st.i = 0; } st.want = null; }
      else if (talks(st.wantId) > st.wantT) { if (st.want === 'neu') st.i++; st.want = null; }
    }
    const lit = alleRunen.filter(e => e.lit).length;
    let z;
    if (lit < st.pre.length) z = alleRunen.find(e => e.id === st.pre[lit]);
    else { const kand = runen.filter(e => !st.pre.includes(e.id)); z = kand[st.i % Math.max(1, kand.length)] || runen[0]; }
    if (!st.want) { st.want = lit < st.pre.length ? 'pre' : 'neu'; st.wantId = z.id; st.wantN = lit; st.wantT = talks(z.id); }
    ziel = [z];
  } else if (runen.length) ziel = [runen[(R[rk + 'v'] || 0) % runen.length]];
  else ziel = es.filter(e => e.talk && !e.foe && !R.talks[S.map + ':' + (e.id || e.x + ',' + e.y)]);
  let path = ziel.length ? bfs((x, y) => ziel.some(e => e.x === x && e.y === y)) : null;
  if (!path) path = bfs((x, y) => free(x, y) && !vis[x + ',' + y]);
  if (!path) { // alles gesehen: zu einem zufälligen Ausgang
    const ex = m.exits[Math.floor(Math.random() * m.exits.length)];
    if (ex) path = bfs((x, y) => x === ex.x && y === ex.y);
  }
  if (path && path.length) return stepTo(path[0]);
  return 'fest';
};

// Hilfe, falls die Gruppe immer wieder verliert (wird im Bericht vermerkt)
window.__staerken = () => {
  for (const mb of S.party) { mb.lv += 5; const s = stats(mb); mb.hp = s.mhp; mb.mp = s.mmp; }
  S.items.trank = (S.items.trank || 0) + 5;
  save();
  __R.cheats.push(`${S.map}: Gruppe +5 Stufen`);
};
0;
