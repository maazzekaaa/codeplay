'use strict';
/* ============ GAME LABIRIN: Logic Maze & Loop Challenge ============
   Robot digambar sebagai satu "sprite" yang meluncur di atas grid
   (bukan digambar ulang per sel), sehingga gerakannya halus.
   ==================================================================== */
const MazeGame = (() => {
  const DIR_ICON = { U: 'up', D: 'down', L: 'left', R: 'right' };

  /* ubah token program menjadi daftar langkah; src = indeks blok asal */
  function expand(tokens) {
    const stack = [[]], counts = [];
    let error = null;
    tokens.forEach((t, i) => {
      if (error) return;
      if (t.t === 'm') stack[stack.length - 1].push({ d: t.d, src: i });
      else if (t.t === 'r') { stack.push([]); counts.push(t.n); }
      else {
        if (stack.length < 2) { error = 'Ada tanda ] yang tidak punya pasangan ULANGI.'; return; }
        const body = stack.pop(), n = counts.pop(), cur = stack[stack.length - 1];
        for (let k = 0; k < n; k++) cur.push(...body);
      }
    });
    if (error) return { error };
    if (stack.length > 1) return { error: 'Ada blok ULANGI yang belum ditutup. Tekan tombol ] Tutup.' };
    return { moves: stack[0] };
  }
  /* jumlah langkah terpendek (BFS) untuk target bintang */
  function bfsPar(grid, s, g) {
    const q = [[s.r, s.c, 0]], seen = new Set([s.r + ',' + s.c]);
    while (q.length) {
      const [r, c, d] = q.shift();
      if (r === g.r && c === g.c) return d;
      for (const k in DIRS) {
        const nr = r + DIRS[k][0], nc = c + DIRS[k][1], key = nr + ',' + nc;
        if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length || grid[nr][nc] === '#' || seen.has(key)) continue;
        seen.add(key); q.push([nr, nc, d + 1]);
      }
    }
    return null;
  }

  function mount(box, id) {
    const levels = MAZES[id], isLoop = id === 'loop', MAX = isLoop ? 24 : 30;
    const done = () => (P.game[id] && P.game[id].levels) || {};
    let li = Math.max(0, levels.findIndex((_, i) => !(i in done())));
    let L, grid, cols, start, goal, pos, par, prog, trail, running = false, won = false, timer = null, facing = 'R';
    let speed = 380;

    /* ---------- tampilan ---------- */
    function gridHTML() {
      let h = `<div class="grid" id="grid" style="--cols:${cols}" role="img" aria-label="Labirin level ${li + 1}">`;
      grid.forEach((row, r) => row.forEach((ch, c) => {
        let cls = 'cell';
        if (ch === '#') cls += ' wall';
        if (r === start.r && c === start.c) cls += ' start';
        if (r === goal.r && c === goal.c) cls += ' goal';
        h += `<div class="${cls}">${r === goal.r && c === goal.c ? ART.flag : ''}</div>`;
      }));
      return h + `<span class="bot" id="bot"><span class="bot-in">${ART.robot}</span></span></div>`;
    }
    function progHTML() {
      if (!prog.length) return '<span class="muted empty">Belum ada instruksi. Tekan tombol arah atau panah keyboard.</span>';
      let depth = 0;
      return `<span class="count">${prog.length}/${MAX} blok · klik blok untuk menghapus</span>` + prog.map((t, i) => {
        if (t.t === 'e') depth = Math.max(0, depth - 1);
        const label = t.t === 'm' ? icon(DIR_ICON[t.d]) : t.t === 'r' ? `${icon('repeat')} ULANGI ${t.n}× [` : ']';
        const s = `<span class="chip ${t.t}" data-i="${i}" title="Klik untuk menghapus" style="${isLoop ? 'margin-left:' + depth * 22 + 'px' : ''}">${label}</span>`;
        if (t.t === 'r') depth++;
        return s;
      }).join('');
    }
    const cellEl = (r, c) => $$('#grid .cell', box)[r * cols + c];
    /* geser sprite robot ke sel (r,c) */
    function placeBot(instant) {
      const bot = $('#bot'), c = cellEl(pos.r, pos.c);
      if (!bot || !c) return;
      bot.style.setProperty('--dur', instant ? '0ms' : Math.round(speed * .9) + 'ms');
      bot.style.transform = `translate(${c.offsetLeft}px, ${c.offsetTop}px)`;
      bot.classList.toggle('face-left', facing === 'L');
    }
    /* perbarui jejak (sel yang sudah dilewati) */
    function paintTrail() {
      const tmap = {}; trail.forEach((p, k) => { tmap[p.r + ',' + p.c] = k + 1; });
      $$('#grid .cell', box).forEach((el, k) => {
        const key = Math.floor(k / cols) + ',' + (k % cols), step = tmap[key];
        el.classList.toggle('trail', !!step);
        if (step) el.dataset.step = step; else delete el.dataset.step;
      });
      cellEl(goal.r, goal.c).classList.toggle('win', won);
      $('#bot').classList.toggle('win', won);
    }
    /* jumlah blok ULANGI yang belum ditutup */
    const openBlocks = () => prog.reduce((n, t) => n + (t.t === 'r' ? 1 : t.t === 'e' ? -1 : 0), 0);
    const refreshProg = () => {
      $('#prog').innerHTML = progHTML();
      const c = $('#close');
      if (c) { const n = openBlocks(); c.disabled = n <= 0; c.textContent = n > 0 ? `] Tutup ULANGI (${n} terbuka)` : '] Tutup ULANGI'; }
    };
    const setMsg = (html, cls = '') => {
      const m = $('#msg'); m.className = 'msg ' + cls; m.innerHTML = html;
      m.classList.remove('pulse'); void m.offsetWidth; m.classList.add('pulse');
    };
    const setRun = () => {
      const b = $('#run'); b.disabled = running;
      b.innerHTML = running ? `${icon('spinner', 'spin')} Berjalan…` : `${icon('play')} Jalankan`;
      box.classList.toggle('is-running', running);
    };

    function loadLevel(i, dir = 0) {
      clearTimeout(timer);
      li = i; L = levels[i]; grid = L.map.map(r => r.split('')); cols = grid[0].length;
      grid.forEach((row, r) => row.forEach((ch, c) => { if (ch === 'S') start = { r, c }; if (ch === 'G') goal = { r, c }; }));
      par = L.par || bfsPar(grid, start, goal);
      prog = []; trail = []; pos = { ...start }; running = false; won = false; facing = 'R';
      draw(dir);
    }
    function draw(dir) {
      const d = done();
      box.innerHTML = `
      <div class="levels">${levels.map((_, i) => `<button data-l="${i}" class="${i === li ? 'on' : ''}">Level ${i + 1} ${i in d ? miniStars(d[i]) : ''}</button>`).join('')}</div>
      <div class="hint">${icon('bulb')}<div><b>${esc(L.title)}.</b> ${esc(L.hint)} <span class="muted">(Target 3 bintang: ${isLoop ? par + ' blok atau kurang' : par + ' langkah'})</span></div></div>
      <div class="stage ${dir ? 'slide-' + (dir > 0 ? 'next' : 'prev') : ''}">
        ${gridHTML()}
        <div class="panel">
          <div class="panel-box">
          <span class="panel-label">Kontrol</span>
          <div class="ctrl-row">
            <div class="pad" aria-label="Tombol arah">
              <button class="u" data-d="U" aria-label="Atas">${icon('up')}</button><button class="l" data-d="L" aria-label="Kiri">${icon('left')}</button>
              <button class="d" data-d="D" aria-label="Bawah">${icon('down')}</button><button class="r" data-d="R" aria-label="Kanan">${icon('right')}</button>
            </div>
            <label class="speed">Kecepatan robot
              <input type="range" id="speed" min="0" max="2" step="1" value="1" aria-label="Kecepatan robot">
              <span class="muted" id="speedLbl">Normal</span>
            </label>
          </div>
          ${isLoop ? `<div class="loopbar" aria-label="Blok perulangan">${[2, 3, 4, 5, 6, 7].map(n => `<button data-r="${n}">ULANGI ${n}× [</button>`).join('')}<button class="close" id="close" title="Menutup blok ULANGI yang sedang terbuka">] Tutup ULANGI</button></div>
          <p class="loop-help">${icon('info')}<span>Cara pakai: tekan <b>ULANGI n× [</b>, tambahkan langkah yang mau diulang, lalu tekan <b>] Tutup ULANGI</b>. Langkah setelah tanda ] tidak ikut diulang.</span></p>` : ''}
          </div>
          <div><span class="panel-label">Program kamu</span>
          <div class="prog ${isLoop ? 'loopy' : ''}" id="prog" aria-live="polite">${progHTML()}</div></div>
          <div class="runrow">
            <button id="run">${icon('play')} Jalankan</button>
            <button class="alt" id="undo">${icon('backspace')} Hapus terakhir</button>
            <button class="alt" id="clear">${icon('trash')} Kosongkan</button>
          </div>
          <div class="msg" id="msg" role="status">Susun instruksi lalu tekan Jalankan.</div>
          <p class="keys">Pintasan: <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> tambah langkah · <kbd>Backspace</kbd> hapus · <kbd>Enter</kbd> jalankan</p>
        </div>
      </div>`;
      $$('[data-l]', box).forEach(b => b.onclick = () => { if (running) return; UI.sfx('click'); loadLevel(+b.dataset.l, +b.dataset.l - li); });
      $$('[data-d]', box).forEach(b => b.onclick = () => add({ t: 'm', d: b.dataset.d }));
      $$('[data-r]', box).forEach(b => b.onclick = () => add({ t: 'r', n: +b.dataset.r }));
      if (isLoop) $('#close').onclick = () => add({ t: 'e' });
      $('#undo').onclick = () => remove(prog.length - 1);
      $('#clear').onclick = () => { if (!running && prog.length) clearAll(); };
      $('#run').onclick = run;
      $('#prog').onclick = e => { const c = e.target.closest('.chip'); if (c) remove(+c.dataset.i, c); };
      const sp = $('#speed'), names = ['Lambat', 'Normal', 'Cepat'], ms = [620, 380, 180];
      sp.value = ms.indexOf(speed); $('#speedLbl').textContent = names[sp.value];
      sp.oninput = () => { speed = ms[sp.value]; $('#speedLbl').textContent = names[sp.value]; };
      requestAnimationFrame(() => placeBot(true));
      refreshProg();
    }

    /* ---------- menyusun program ---------- */
    function resetPos() {
      if (pos.r === start.r && pos.c === start.c && !trail.length && !won) return;
      pos = { ...start }; won = false; trail = []; facing = 'R'; paintTrail(); placeBot();
    }
    function add(tok) {
      if (running) return;
      if (prog.length >= MAX) { setMsg('Program sudah terlalu panjang. Hapus beberapa instruksi.', 'bad'); UI.sfx('bad'); return; }
      prog.push(tok); UI.sfx('click'); resetPos(); refreshProg();
      const chips = $$('#prog .chip', box), last = chips[chips.length - 1];
      if (last) last.classList.add('fresh');
    }
    /* hapus satu blok (dengan animasi); menghapus ULANGI ikut menghapus ] pasangannya */
    function remove(i, el) {
      if (running || i < 0 || i >= prog.length) return;
      const doRemove = () => {
        if (prog[i].t === 'r') {
          let depth = 0, j = i + 1;
          for (; j < prog.length; j++) { if (prog[j].t === 'r') depth++; else if (prog[j].t === 'e') { if (!depth) break; depth--; } }
          if (j < prog.length) prog.splice(j, 1);
        }
        prog.splice(i, 1); resetPos(); refreshProg();
      };
      doRemove();
    }
    function clearAll() {
      prog = []; resetPos(); refreshProg(); setMsg('Program dikosongkan.');
    }
    const highlight = src => $$('#prog .chip', box).forEach(c => c.classList.toggle('now', +c.dataset.i === src));

    /* ---------- menjalankan program ---------- */
    function run() {
      if (running) return;
      const ex = expand(prog);
      if (ex.error) { UI.sfx('bad'); return setMsg(ex.error, 'bad'); }
      if (!ex.moves.length) { UI.sfx('bad'); return setMsg('Tambahkan instruksi gerak dulu.', 'bad'); }
      if (ex.moves.length > 200) return setMsg('Terlalu banyak langkah (maksimal 200).', 'bad');
      pos = { ...start }; won = false; trail = []; facing = 'R'; paintTrail(); placeBot(true);
      running = true; setRun(); setMsg('Robot berjalan…');
      let i = 0;
      const step = () => {
        if (i >= ex.moves.length) { running = false; setRun(); highlight(-1); return finish(ex.moves.length); }
        const mv = ex.moves[i++], nr = pos.r + DIRS[mv.d][0], nc = pos.c + DIRS[mv.d][1];
        highlight(mv.src);
        if (mv.d === 'L' || mv.d === 'R') facing = mv.d;
        const out = nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length;
        if (out || grid[nr][nc] === '#') {
          running = false; setRun(); UI.sfx('bad');
          const bot = $('#bot');
          bot.classList.toggle('face-left', facing === 'L');
          bot.dataset.bump = mv.d; bot.classList.remove('bump'); void bot.offsetWidth; bot.classList.add('bump');
          if (!out) { const w = cellEl(nr, nc); w.classList.remove('hit'); void w.offsetWidth; w.classList.add('hit'); }
          return setMsg(`Langkah ke-${i}: robot menabrak ${out ? 'batas area' : 'tembok'}. Blok yang disorot adalah penyebabnya.`, 'bad');
        }
        trail.push({ ...pos }); pos = { r: nr, c: nc };
        placeBot(); UI.sfx('step');
        setTimeout(() => { if ($('#bot')) paintTrail(); }, speed * .45);
        timer = setTimeout(step, speed);
      };
      timer = setTimeout(step, 120);
    }
    function finish(totalMoves) {
      if (pos.r !== goal.r || pos.c !== goal.c) { UI.sfx('bad'); return setMsg('Robot berhenti sebelum sampai ke bendera. Tambahkan atau ubah instruksi.', 'bad'); }
      won = true; paintTrail();
      const n = prog.length, s = n <= par ? 3 : n <= par + 3 ? 2 : 1;
      const before = done()[li] || 0;
      P.game[id] = P.game[id] || { levels: {} };
      P.game[id].levels = P.game[id].levels || {};
      P.game[id].levels[li] = Math.max(before, s);
      save();
      UI.sfx('win'); UI.burstFrom($('#bot'), s === 3 ? 150 : 80);
      if (s > before) UI.toast(`Rekor baru: ${s} bintang di Level ${li + 1}!`, 'star');
      const extra = isLoop ? `Tanpa loop kamu butuh <b>${totalMoves}</b> langkah, dengan loop cukup <b>${n}</b> blok.` : `Rutemu memakai <b>${n}</b> instruksi (terpendek: ${par}).`;
      const nextBtn = li < levels.length - 1 ? `<button id="nx">Level berikutnya ${icon('right')}</button>` : `<a class="btn" href="#/game">Game lain ${icon('right')}</a>`;
      setMsg(`<div class="win-row">${icon('party')} <b>Berhasil!</b> ${stars(s)}</div>${extra}${s < 3 ? ' Coba lagi untuk mendapat 3 bintang.' : ''}<div class="actions" style="margin-top:.6rem">${nextBtn}</div>`, 'good');
      $$('[data-l]', box)[li].innerHTML = `Level ${li + 1} ${miniStars(P.game[id].levels[li])}`;
      if ($('#nx')) { $('#nx').onclick = () => loadLevel(li + 1, 1); $('#nx').focus({ preventScroll: true }); }
    }

    /* ---------- keyboard & ukuran layar ---------- */
    const onKey = e => {
      const tag = document.activeElement.tagName;
      if (running || ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      const map = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' };
      if (map[e.key]) { e.preventDefault(); add({ t: 'm', d: map[e.key] }); }
      else if (e.key === 'Backspace') { e.preventDefault(); remove(prog.length - 1); }
      else if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') run();
    };
    const onResize = () => placeBot(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    Router.onLeave(() => { clearTimeout(timer); document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); });
    loadLevel(li);
  }

  return { mount };
})();
