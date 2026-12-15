(function () {
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var K = [1, 30, 90, 365];
  var SC4 = ['Base', 'Market-wide', 'Idiosyncratic', 'Combined'];
  var SC5 = SC4.concat(['Severe market']);
  var RB = [[1, 10, 14, 20], [0.5, 2, 4, 6], [2, 12, 18, 26], [3, 20, 32, 48]];
  var RI = [[3, 15, 22, 30], [1, 4, 7, 10], [5, 25, 35, 45], [8, 40, 60, 75]];
  var fac = function (m) { return function (l, s) { return ({ 'Base': 1, 'Market-wide': m[0], 'Idiosyncratic': m[1], 'Combined': m[2] })[s] || 0; }; };
  var GROUPS = {
    'Cash and reserves': { leaves: ['CASH_FED', 'CASH_THIRD_PARTY'], tables: [
      { id: 'Reserve floor', desc: 'Share of the Fed balance held back. Optional.', keys: null, f: function () { return 0; } },
      { id: 'Other inflow', desc: 'Share of third-party balances assumed to flow back in. Optional.', keys: null, f: function () { return 0; } }
    ] },
    'Non-maturity deposits': { leaves: ['DEP_RET_UNINS', 'DEP_RET_INS', 'DEP_COM_UNINS', 'DEP_BRK'], tables: [
      { id: 'Deposit runoff', desc: 'Cumulative share of the starting balance that runs off by each day key.', keys: K, f: function (l, s, k) { return s === 'Base' ? RB[l][k] : (s === 'Idiosyncratic' ? RI[l][k] : (s === 'Market-wide' ? r1(RB[l][k] * 1.4) : (s === 'Combined' ? r1(RI[l][k] * 1.15) : 0))); } },
      { id: 'Deposit beta', desc: 'Share of a rate change passed through to depositors.', keys: null, f: function (l, s) { return r1([20, 10, 45, 60][l] * fac([1.2, 1.1, 1.3])(l, s)); } },
      { id: 'Stress add-on', allOnly: true, desc: 'Extra points applied under stress. One assumption type shared by several product groups.', keys: null, f: function (l, s) { return r1([2, 1, 4, 6][l] * fac([1.5, 1.3, 2])(l, s)); } }
    ] },
    'Securities': { leaves: ['SEC_UST', 'SEC_AGY', 'SEC_MBS', 'SEC_MUNI'], tables: [
      { id: 'Haircut', desc: 'Share of market value lost when pledged or sold.', keys: null, f: function (l, s) { return r1([0.5, 1.5, 3, 5][l] * fac([1.5, 1.2, 2])(l, s)); } },
      { id: 'Pledgeable share', desc: 'Share of the portfolio that can be pledged as collateral.', keys: null, f: function (l, s) { return r1(100 * fac([0.95, 0.9, 0.85])(l, s)); } },
      { id: 'Stress add-on', allOnly: true, desc: 'Extra points applied under stress. One assumption type shared by several product groups.', keys: null, f: function (l, s) { return r1([2, 1, 4, 6][l] * fac([1.5, 1.3, 2])(l, s)); } }
    ] }
  };
  var BASE = { R4: 'R3', WI: 'R3', R3: 'R2', R2: 'R1', R1: null };
  var BASENAME = { R3: 'Release R3 (current)', R2: 'Release R2', R1: 'Release R1' };
  var META = {
    R4: { name: 'Release R4 (draft)', pill: 'Draft', kind: 'draft', label: 'Editing draft · Release R4', meta: 'Opened 2026-10-02 by Treasury analyst · Not yet submitted for approval' },
    R3: { name: 'Release R3 (current)', pill: 'Production', kind: 'prod', label: 'Release R3', meta: 'Approved and effective 2026-09-15 · Approved by CRO · Supersedes R2' },
    R2: { name: 'Release R2 (superseded)', pill: 'Superseded', kind: 'sup', label: 'Release R2', meta: 'Production 2026-06-30 to 2026-09-15 · Superseded by R3' },
    R1: { name: 'Release R1 (superseded)', pill: 'Superseded', kind: 'sup', label: 'Release R1', meta: 'Initial set-up · Production 2026-03-31 to 2026-06-30 · Superseded by R2' },
    WI: { name: 'What-if 2 (what-if)', pill: 'What-if', kind: 'wi', label: 'Editing what-if · What-if 2', meta: 'Opened on run RUN-2026-Q3 · Starts from Release R3 · Not attested' }
  };

  // seeded value for a set (no user edits)
  function seed(v, g, t, l, s, ki) {
    var G = GROUPS[g], T = G.tables.filter(function (x) { return x.id === t; })[0], li = G.leaves.indexOf(l);
    var x = T.f(li, s, ki);
    if (v === 'R4') {
      if (g === 'Cash and reserves' && t === 'Reserve floor' && l === 'CASH_FED' && s === 'Base') x = 2;
      if (t === 'Deposit runoff' && s === 'Idiosyncratic' && K[ki] === 90) { if (l === 'DEP_RET_UNINS') x = 24; if (l === 'DEP_COM_UNINS') x = 38; }
    }
    if (v === 'WI' && t === 'Deposit runoff' && s === 'Idiosyncratic') { if (l === 'DEP_RET_UNINS') x = r1(x + 1); if (l === 'DEP_COM_UNINS') x = r1(x * 1.2); }
    var d = { R2: 1.5, R1: 3 }[v] || 0;
    if (d && x > 0) x = Math.max(0, r1(x - d));
    return x;
  }
  var SCN = function (v) { return v === 'R4' ? SC5 : SC4; };
  var f = function (x) { return (Math.round(x * 10) / 10) + '%'; };
  var sgn = function (d) { return (d > 0 ? '+' : '−') + Math.abs(Math.round(d * 10) / 10) + ' pt'; };
  var ekey = function (g, t, l, s, ki) { return [g, t, l, s, ki].join('|'); };

  window.mountAssumptions = function (root, cfg) {
    var st = { ver: cfg.initial, grp: cfg.all ? 'All' : 'Cash and reserves', tab: null, tr: false, chg: false, edits: {} };
    var toastTimer = null;

    var editable = function () { return st.ver === 'R4' || st.ver === 'WI'; };
    var cur = function (g, t, l, s, ki) {
      var e = st.edits[st.ver];
      var k = ekey(g, t, l, s, ki);
      if (e && e[k] !== undefined) return e[k];
      return seed(st.ver, g, t, l, s, ki);
    };
    function cellOf(g, t, l, s, ki) {
      var c = cur(g, t, l, s, ki), bk = BASE[st.ver];
      if (!bk) return { cur: c, kind: 'same' };
      if (SCN(bk).indexOf(s) < 0) return { cur: c, kind: 'new' };
      var b = seed(bk, g, t, l, s, ki);
      return { cur: c, b: b, kind: Math.abs(c - b) > 0.001 ? 'changed' : 'same' };
    }
    // tabs for a product group; for All, the union of every group's tables (same table name = one tab)
    function tabsFor(grp) {
      var gs = grp === 'All' ? Object.keys(GROUPS) : [grp], out = [];
      gs.forEach(function (g) {
        GROUPS[g].tables.forEach(function (T) {
          if (T.allOnly && !cfg.all) return;
          var hit = out.filter(function (o) { return o.id === T.id; })[0];
          if (!hit) { hit = { id: T.id, parts: [] }; out.push(hit); }
          hit.parts.push({ g: g, T: T });
        });
      });
      return out;
    }
    function eachCell(g, T, fn) {
      var keys = T.keys ? T.keys.map(function (k, i) { return i; }) : [0];
      GROUPS[g].leaves.forEach(function (l) { SCN(st.ver).forEach(function (s) { keys.forEach(function (ki) { fn(cellOf(g, T.id, l, s, ki)); }); }); });
    }
    function tabDot(g, T) {
      var any = false;
      if (!BASE[st.ver]) return false;
      eachCell(g, T, function (c) { if (c.kind !== 'same') any = true; });
      return any;
    }
    function totals() {
      var n = 0;
      Object.keys(GROUPS).forEach(function (g) { GROUPS[g].tables.forEach(function (T) { if (T.allOnly && !cfg.all) return; eachCell(g, T, function (c) { if (c.kind === 'changed') n++; }); }); });
      return n;
    }
    function summaryText() {
      var bk = BASE[st.ver];
      if (!bk) return 'Initial release: nothing to compare';
      var n = totals();
      return (n === 0 ? 'No value changes' : n + (n === 1 ? ' value' : ' values') + ' changed') + ' vs ' + BASENAME[bk];
    }
    function toast(msg, ms) {
      var t = root.querySelector('.toast');
      t.textContent = msg; t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
    }

    function render() {
      var ver = st.ver, ed = !cfg.compare && editable(), bk = BASE[ver], m = META[ver];
      var chgOn = !!(st.chg && bk && !ed);
      var tabList = tabsFor(st.grp);
      var curTab = tabList.filter(function (t) { return t.id === st.tab; })[0] || tabList[0];
      st.tab = curTab.id;
      var parts = curTab.parts, T = parts[0].T, G = GROUPS[parts[0].g];
      var multi = st.grp === 'All';
      var scns = SCN(ver), baseScns = bk ? SCN(bk) : null;
      var keyIdx = T.keys ? T.keys.map(function (k, i) { return i; }) : [0];
      var tr = st.tr && !cfg.all;
      var rowDefs = [], colDefs;
      if (!tr) {
        parts.forEach(function (p) {
          var kI = p.T.keys ? p.T.keys.map(function (k, i) { return i; }) : [0];
          if (multi) rowDefs.push({ hdr: p.g });
          GROUPS[p.g].leaves.forEach(function (l) { kI.forEach(function (ki) { rowDefs.push({ g: p.g, l: l, ki: ki, label: p.T.keys ? l + ' · D' + p.T.keys[ki] : l }); }); });
        });
        colDefs = scns.map(function (s) { return { s: s, label: s }; });
      } else {
        scns.forEach(function (s) { keyIdx.forEach(function (ki) { rowDefs.push({ s: s, ki: ki, label: T.keys ? s + ' · D' + T.keys[ki] : s }); }); });
        colDefs = G.leaves.map(function (l) { return { l: l, label: l }; });
      }
      var rows = rowDefs.map(function (rd) {
        if (rd.hdr) return { hdr: rd.hdr };
        return { rd: rd, cs: colDefs.map(function (cd) {
          var l = tr ? cd.l : rd.l, s = tr ? rd.s : cd.s;
          var c = cellOf(rd.g || st.grp, T.id, l, s, rd.ki); c.g = rd.g || st.grp; c.l = l; c.s = s; c.ki = rd.ki; return c;
        }) };
      });
      if (chgOn) {
        rows = rows.filter(function (r) { return r.hdr || r.cs.some(function (c) { return c.kind === 'changed'; }); });
        rows = rows.filter(function (r, i) { return !r.hdr || (rows[i + 1] && !rows[i + 1].hdr); });
      }

      var cols = 'minmax(200px,2fr) repeat(' + colDefs.length + ', minmax(0, 1fr))';
      var cellHtml = function (c) {
        if (cfg.compare) {
          var chg = c.kind === 'changed', nw = c.kind === 'new';
          return '<div class="gc c-ro cmp' + (chg ? ' c-chg' : (nw ? ' c-new' : '')) + '">' + (bk ? '<div class="first">' + (nw ? 'new' : f(c.b)) + '</div>' : '') + '<div class="strong">' + f(c.cur) + '</div>' + (bk ? '<div class="dl' + (chg || nw ? '' : ' nil') + '">' + (nw ? 'new' : (chg ? sgn(c.cur - c.b) : '\u2013')) + '</div>' : '') + '</div>';
        }
        var cls = 'gc' + (c.kind === 'changed' ? ' c-chg' : (c.kind === 'new' ? ' c-new' : '')) + (ed ? '' : ' c-ro');
        var full = chgOn && c.kind === 'changed';
        if (ed) {
          return '<div class="' + cls + '"><input class="cellin" type="text" inputmode="decimal" value="' + f(c.cur) + '" data-g="' + c.g + '" data-l="' + c.l + '" data-s="' + c.s + '" data-ki="' + c.ki + '" aria-label="' + c.l + ', ' + c.s + (T.keys ? ', D' + T.keys[c.ki] : '') + '"></div>';
        }
        return '<div class="' + cls + '"><div' + (full ? ' class="strong"' : '') + '>' + f(c.cur) + '</div>' + (full ? '<div class="was">was ' + f(c.b) + '</div><div class="dl">' + sgn(c.cur - c.b) + '</div>' : '') + '</div>';
      };
      var rowsHtml = rows.map(function (r) {
        if (r.hdr) return '<div class="grow gsec" role="row"><div class="gc lbl" role="rowheader">' + r.hdr + '<span>' + GROUPS[r.hdr].leaves.length + ' accounts</span></div></div>';
        var newRow = tr && baseScns && baseScns.indexOf(r.rd.s) < 0;
        return '<div class="grow" role="row" style="grid-template-columns:' + cols + '"><div class="gc lbl' + (newRow ? ' c-new' : '') + '" role="rowheader">' + r.rd.label + '</div>' + r.cs.map(cellHtml).join('') + '</div>';
      }).join('');

      var actions = '';
      var runCtx = !!cfg.run;
      if (ver === 'R4') actions = '<button class="btn" data-act="exit">Exit</button><button class="btn" data-act="discard">&#9744; Discard draft</button><button class="btn save" data-act="save">&#9635; Save draft</button>';
      else if (ver === 'WI') actions = '<button class="btn" data-act="exit">Exit</button><button class="btn primary" data-act="promote">Promote to draft</button>';
      else if (ver === 'R3') actions = '<button class="btn" data-act="newdraft">Create draft from R3</button>';
      if (runCtx || cfg.compare) actions = '';

      var banner = '';
      if (ver === 'R4') banner = 'This draft adds 1 new scenario (Severe market) with default 0 assumptions. Review them before publishing.';
      else if (ver === 'WI') banner = 'This what-if is not attested and is never part of a set a run could use. Change any value freely; promote it to a draft to start approval.';

      if (cfg.compare) banner = '';
      var versionOpts = cfg.versions.map(function (v) { return '<option value="' + v + '"' + (v === ver ? ' selected' : '') + '>' + META[v].name + '</option>'; }).join('');
      var tabsHtml = tabList.map(function (t) {
        var dot = t.parts.some(function (p) { return tabDot(p.g, p.T); });
        return '<button type="button" role="tab" class="' + (t.id === T.id ? 'on' : '') + '" aria-selected="' + (t.id === T.id) + '" data-tab="' + t.id + '">' + t.id + (dot ? '<span class="dot" title="Has changes" data-dot>&#9679;</span>' : '') + '</button>';
      }).join('');
      var grpOpts = (cfg.all ? '<option value="All"' + (st.grp === 'All' ? ' selected' : '') + '>All product groups</option>' : '') + Object.keys(GROUPS).map(function (g) { return '<option' + (g === st.grp ? ' selected' : '') + '>' + g + '</option>'; }).join('');
      var showToggle = cfg.toggle && !ed;

      var html =
        '<div class="' + (cfg.embedded ? 'aembed' : 'aframe') + '">' +
        (cfg.embedded ? '' : '<div class="aside"><div class="logo"><svg width="46" height="28" viewBox="0 0 46 28" role="img" aria-label="Empyrean Solutions"><path d="M2 26V14M8 26V8M14 26V3M20 26V10M26 26V5M32 26V12M38 26V9M44 26V16" stroke="#fff" stroke-width="3.2" fill="none"></path></svg><span style="width:12px;height:12px;border:1.5px solid #c3ccd6;border-radius:50%;display:inline-block"></span></div><div class="org">ILST</div>' +
        '<div class="it"><i></i>Workspace</div><div class="it"><i></i>Assumption Library</div>' +
        '<div class="asub"><div class="it"><i></i>Entities</div><div class="it"><i></i>Chart of accounts</div><div class="it"><i></i>Scenarios</div><div class="it act"><i></i>Assumption tables</div><div class="it"><i style="border-radius:50%"></i>Limits &amp; Triggers</div><div class="it"><i></i>Sign-off</div></div>' +
        '<div class="it"><i style="border-radius:50%"></i>Governance</div>' +
        '<div class="user"><span class="av">EC</span>Eoin Cronin</div></div>') +
        '<div class="amain">' +
        (cfg.embedded ? '' : '<div class="crumb">Assumption Library / <b>' + (cfg.compare ? 'Assumption changes' : 'Assumption tables') + '</b></div>') +
        '<div class="ahead"><div><h1>' + (cfg.embedded ? 'Assumption Tables' : (cfg.compare ? 'Assumption Library | Assumption Changes' : 'Assumption Library | Assumption Table')) + '</h1><div class="d">Behaviour assumptions for each product group, account and scenario.</div></div>' +
        '<label class="fld">Assumption version<select class="sel" data-sel="ver" style="min-width:240px;font-weight:600"' + (cfg.versions.length < 2 ? ' disabled' : '') + '>' + versionOpts + '</select></label></div>' +
        '<div class="bar"><span>' + (ed ? '&#9998; ' : '') + '<b>' + m.label + '</b></span><span class="pill ' + m.kind + '">Type: ' + m.pill + '</span><span class="pill mode ' + (ed ? 'ed' : 'ro') + '">' + (ed ? 'Editable' : 'View only') + '</span><span style="font-size:11px;color:#4a5a70">' + m.meta + '</span><span class="spacer">' + actions + '</span></div>' +
        '<div class="toolrow"><div class="ptabs"><button type="button" class="on" role="tab" aria-selected="true">Behaviour by Product</button><button type="button" disabled title="Monetization Plan is coming soon.">Monetization Plan</button></div>' +
        '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span style="font-size:11px;color:#4a5a70">' + (bk ? 'Compared with ' + BASENAME[bk] : 'Initial release: nothing to compare') + '</span>' +
        (showToggle ? '<div class="toggle"><button type="button" class="' + (!chgOn ? 'on' : '') + '" data-act="all" aria-pressed="' + (!chgOn) + '">All assumptions</button><button type="button" class="' + (chgOn ? 'on' : '') + '" data-act="chg" aria-pressed="' + chgOn + '"' + (bk ? '' : ' disabled') + '>Changes only</button></div>' : '') + '</div></div>' +
        (cfg.compare && bk ? '<div class="legend"><b>Each cell shows</b><span><i>1st</i> &middot; ' + BASENAME[bk] + '</span><span><b>2nd</b> &middot; ' + META[ver].name + '</span><span><b class="chg">Change</b> &middot; second minus first. Changed cells are tinted.</span></div>' : '') +
        (banner ? '<div class="banner"><i>i</i><span>' + banner + '</span></div>' : '') +
        '<div class="card"><div class="filters"><label class="fld">Product group<select class="sel" data-sel="grp" style="min-width:180px;font-size:11px">' + grpOpts + '</select></label>' +
        '<label class="fld">Scenarios<select class="sel" style="min-width:225px;font-size:11px"><option>' + scns.length + ' scenarios</option></select></label></div>' +
        (cfg.all ? '<div class="allhint">' + (multi ? 'Showing all ' + Object.keys(GROUPS).length + ' product groups: every assumption tab is shown, and each tab lists only the accounts it is assigned to. Choose a product group to narrow the tabs to its own.' : 'Showing ' + st.grp + ' only: the tabs are the ones assigned to this product group. Choose All product groups to enter or compare across them.') + '</div>' : '') +
        '<div class="tabs" role="tablist">' + tabsHtml + '</div>' +
        '<div class="params"><div class="desc">' + T.desc + '</div><div class="grp">' +
        '<label class="fld">Interval<select class="sel" disabled><option>' + (T.keys ? 'Day keys' : 'None (one value)') + '</option></select></label>' +
        '<label class="fld">Interpolation<select class="sel" disabled><option>' + (T.keys ? 'LINEAR' : 'LOW') + '</option></select></label>' +
        '<label class="fld">Accumulation<select class="sel" disabled><option>' + (T.keys ? 'Cumulative' : 'Per period') + '</option></select></label>' +
        '<label class="fld">Unit<select class="sel" disabled><option>%</option></select></label>' +
        (ed ? '<button class="btn" data-act="bulk">&#9998; Bulk Edit</button>' : '') +
        '<button class="btn" data-act="copy">&#10697; Copy table</button></div></div>' +
        (cfg.all ? '' : '<div class="tposerow"><button class="btn" data-act="transpose">&#8644; Transpose</button></div>') +
        '<div class="sumline"><b id="sum">' + summaryText() + '</b><span><i class="sw"></i>' + (ed ? 'Differs from ' + (bk ? BASENAME[bk] : 'the compared set') : 'Differs from the compared set') + '</span></div>' +
        '<div class="gwrap"><div class="grid" role="table" aria-label="' + T.id + ' assumptions">' +
        '<div class="grow head" role="row" style="grid-template-columns:' + cols + '"><div class="gc lbl" role="columnheader">' + (tr ? 'Scenario' : 'Leaf') + '</div>' + colDefs.map(function (c) { return '<div class="gc" role="columnheader" style="align-items:flex-end">' + c.label + '</div>'; }).join('') + '</div>' +
        rowsHtml + (rows.length ? '' : '<div class="empty">No value changes in this table.</div>') + '</div></div></div>' +
        '</div><div class="toast" role="status" aria-live="polite"></div></div>';
      root.innerHTML = cfg.compare ? html.replace('<div class="it act"><i></i>Assumption tables</div>', '<div class="it"><i></i>Assumption tables</div><div class="it act"><i></i>Assumption changes</div>') : html;
    }

    // refresh summary, tab dots and tint after a single cell edit, without rebuilding the grid (keeps keyboard focus)
    function refreshAfterEdit(input) {
      var c = cellOf(input.dataset.g || st.grp, st.tab, input.dataset.l, input.dataset.s, +input.dataset.ki);
      var cell = input.parentNode;
      cell.classList.toggle('c-chg', c.kind === 'changed');
      cell.classList.toggle('c-new', c.kind === 'new');
      root.querySelector('#sum').textContent = summaryText();
      tabsFor(st.grp).forEach(function (tb) {
        var btn = root.querySelector('[data-tab="' + tb.id + '"]');
        var dot = btn.querySelector('[data-dot]'), want = tb.parts.some(function (p) { return tabDot(p.g, p.T); });
        if (want && !dot) btn.insertAdjacentHTML('beforeend', '<span class="dot" title="Has changes" data-dot>&#9679;</span>');
        if (!want && dot) dot.remove();
      });
    }

    root.addEventListener('click', function (e) {
      var tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) { st.tab = tabBtn.getAttribute('data-tab'); render(); return; }
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'transpose') { st.tr = !st.tr; render(); }
      else if (a === 'all') { st.chg = false; render(); }
      else if (a === 'chg') { st.chg = true; render(); }
      else if (a === 'discard') { delete st.edits[st.ver]; render(); toast('Draft discarded: edits reset to the saved draft'); }
      else if (a === 'save') toast('Draft saved. Submit it for approval by a second user when ready.');
      else if (a === 'exit') toast('Exit: returns to the assumption sets list (prototype)');
      else if (a === 'promote') toast('What-if promoted to a draft. It now needs review and approval by a second user.', 3400);
      else if (a === 'newdraft') { location.href = 'assumptions-editor.html?ctx=draft'; }
      else if (a === 'bulk') toast('Bulk Edit opens a paste-in grid (not part of this prototype)');
      else if (a === 'copy') toast('Table copied');
    });
    root.addEventListener('change', function (e) {
      var t = e.target;
      if (t.getAttribute('data-sel') === 'ver') { st.ver = t.value; st.tab = null; render(); return; }
      if (t.getAttribute('data-sel') === 'grp') { st.grp = t.value; st.tab = null; render(); return; }
      if (t.classList.contains('cellin')) {
        var v = parseFloat(String(t.value).replace('%', ''));
        var l = t.dataset.l, s = t.dataset.s, ki = +t.dataset.ki, gg = t.dataset.g || st.grp;
        if (isNaN(v) || v < 0) { t.value = f(cur(gg, st.tab, l, s, ki)); toast('Enter a number of 0 or more'); return; }
        v = r1(v);
        (st.edits[st.ver] = st.edits[st.ver] || {})[ekey(gg, st.tab, l, s, ki)] = v;
        t.value = f(v);
        refreshAfterEdit(t);
      }
    });
    root.addEventListener('focusin', function (e) { if (e.target.classList.contains('cellin')) e.target.select(); });
    render();
  };
})();
