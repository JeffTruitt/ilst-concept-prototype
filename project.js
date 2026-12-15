(function () {
  var NAVY = '#1a2942';
  var PILL = { warn: 'background:#fdf0d5;color:#7a4b00;', ok: 'background:#e3f1e9;color:#1f5c3d;', mute: 'background:#e8eaee;color:#3a4a60;', info: 'background:#e8f1fa;color:#1f4f75;', wi: 'background:#fff;color:#1f4f75;border:1px dashed #2f6690;' };
  function pill(t, k) { return '<span style="font-size:11px;font-weight:600;border-radius:10px;padding:2px 10px;white-space:nowrap;' + PILL[k] + '">' + t + '</span>'; }
  function fmt(v) { return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  var T = function (t) { return { t: t }; }, N = function (t) { return { t: t, r: 1 }; }, PL = function (t, k) { return { t: pill(t, k), raw: 1 }; };

  var KPIS = [['Records loaded', '34', ''], ['Mapped to the chart', '33', ''], ['Unmapped (excluded)', '1', '$12.0M', 1], ['Chart leaves with data', '23', ''], ['Known future flows', '3', '']];
  function dataBlocks(sub, p) {
    if (sub === 'warnings') return [
      { title: 'Unmapped records', desc: "A position belongs to one account, and always a leaf: its AccountNum must be a leaf's code. Fix the account in the source data and reload the snapshot.", grid: '110px 110px minmax(0,1.4fr) 90px minmax(0,1.6fr)', head: [['SecID'], ['AccountNum', 1], ['Description in the file'], ['$M', 1], ['Status']], rows: [[T('MISC001'), N('19900'), T('Prepaid expenses'), N(fmt(12)), PL('Not a leaf of the chart · excluded', 'warn')]] },
      { title: 'Datachecks', grid: '150px minmax(0,1fr)', head: [['Result'], ['Check']], rows: [
        [PL('1 record', 'warn'), T('Record with an AccountNum not in the chart (excluded)')], [PL('1 record', 'mute'), T('Non-performing position excluded from inflows')],
        [PL('Passed', 'ok'), T('Floating-rate reset indexes resolve to market data')], [PL('Passed', 'ok'), T("Each security's CollateralClass matches its leaf's HQLA level")],
        [PL('Passed', 'ok'), T("Each commitment's FacilityPurpose, where sent, matches its leaf's facility type")], [PL('Passed', 'ok'), T('Every pledged position names a facility')],
        [PL('Passed', 'ok'), T("Every position's EntityNum is an entity in the set-up")], [PL('Passed', 'ok'), T('Every InternalCounterparty name matches an entity')],
        [PL('Passed', 'ok'), T('One-sided intercompany tags: every intercompany position is tagged back by its counterparty')], [PL('Passed', 'ok'), T('No loop of % transfers between entities')]] }
    ];
    if (sub === 'inputs') return [
      { title: 'Known future flows', desc: 'Amounts and dates for this as-of date. The % of each flow paid comes from the scenario.', grid: '190px minmax(0,1.4fr) 100px 120px 70px', head: [['Leaf'], ['Name'], ['$M', 1], ['Date'], ['Day', 1]], rows: [
        [T('LN_PIPELINE_MTG'), T('Mortgage pipeline funding'), N(fmt(20)), T('2026-10-15'), N('15')], [T('OTH_DIVIDEND'), T('Quarterly dividend'), N(fmt(30)), T('2026-11-14'), N('45')], [T('OTH_TAX'), T('Estimated tax payment'), N(fmt(15)), T('2026-12-14'), N('75')]] },
      { title: 'Repo lines left', desc: "What is left on each counterparty's repo line on the as-of date. A counterparty not listed has no line limit.", grid: 'minmax(0,1fr) 160px', head: [['Counterparty'], ['Line left ($M)', 1]], rows: [[T('BNY Mellon'), N(fmt(500))], [T('JPMorgan Chase Bank'), N(fmt(400))]] },
      { title: 'Downgrade collateral', desc: 'What a credit-rating downgrade of 1, 2 or 3 notches would make the bank post. Each scenario picks its notch in the release.', grid: 'minmax(0,1fr) 160px', head: [['Downgrade'], ['Collateral ($M)', 1]], rows: [[T('1 notch'), N(fmt(10))], [T('2 notches'), N(fmt(25))], [T('3 notches'), N(fmt(45))]] }
    ];
    return [
      { title: 'Dataset', grid: '200px minmax(0,1fr)', rows: [[T('Source'), T('Snowflake data share · ' + p.snap + ' · loaded ' + p.loaded)], [T('Market data'), T(p.mkt)], [T('Dataset approval'), T('Approved ' + p.loaded + ' by Treasury manager (prepared by Treasury analyst)')], [T('Records'), T('34 loaded · 33 mapped to the chart · 1 unmapped and excluded')]] },
      { title: 'What was loaded, by product group', desc: 'Records mapped to a leaf of the chart, and the dollars they carry as reported. Balances, notionals and lendable values are shown as sent.', grid: 'minmax(180px,2fr) repeat(3,minmax(0,1fr))', head: [['Product group'], ['Records', 1], ['Leaves', 1], ['$M', 1]], rows: [
        ['Cash', 1, 1, 500], ['Securities', 7, 4, 2426], ['Loans', 4, 3, 1337.5], ['Commitments', 3, 3, 310], ['Deposits', 5, 2, 14000], ['Time deposits', 3, 2, 90], ['Secured funding', 4, 3, 900], ['Unsecured funding', 2, 2, 400], ['Derivatives', 2, 1, 1400], ['Contingent capacity', 2, 2, 700]
      ].map(function (r) { return [T(r[0]), N(String(r[1])), N(String(r[2])), N(fmt(r[3]))]; }) }
    ];
  }
  function settingsBlocks(p) {
    return [
      { title: 'Project', desc: 'Set when the project was created. The assumption release is pinned to this run.', grid: '220px minmax(0,1fr)', rows: [[T('As-of date'), T(p.asof)], [T('Dataset'), T('Snowflake data share · ' + p.snap + ' · 34 records · loaded ' + p.loaded)], [T('Market data'), T(p.mkt)], [T('Assumption release'), T(p.rel)], [T('Run scope'), T('Consolidated group (every entity)')], [T('Scenarios'), T('Base, Idiosyncratic')]] },
      { title: 'Run settings', grid: '220px minmax(0,1fr)', rows: [[T('Loan and MBS cash flows'), T('Business-as-usual (prepayment on)')], [T('Calculation'), T('Liquidity gap cash flows on the current positions · daily for the first 365 days, then monthly buckets · every scenario back to back')]] }
    ];
  }
  function cellHtml(c) {
    return '<div role="cell" style="padding:9px 10px;font-size:11px;line-height:15px;display:flex;align-items:center;justify-content:' + (c.r ? 'flex-end' : 'flex-start') + ';font-variant-numeric:tabular-nums">' + (c.raw ? c.t : '<span>' + c.t + '</span>') + '</div>';
  }
  function blocksHtml(blocks) {
    return blocks.map(function (b) {
      var h = '<div style="margin-top:16px;border:1px solid #eceef1;border-radius:8px"><div style="padding:14px 14px 10px"><div style="font-size:14px;font-weight:600">' + b.title + '</div>' + (b.desc ? '<div style="font-size:11px;color:#4a5a70;margin-top:2px;max-width:760px">' + b.desc + '</div>' : '') + '</div>';
      h += '<div style="padding:0 14px 14px;overflow-x:auto"><div role="table" style="border:1px solid #e6e9ee;border-radius:4px;min-width:640px">';
      if (b.head) { h += '<div role="row" style="display:grid;grid-template-columns:' + b.grid + ';background:#f7f8fa;border-bottom:1px solid #e6e9ee">' + b.head.map(function (x) { return '<div role="columnheader" style="padding:9px 10px;font-size:11px;color:#3a4a60;text-align:' + (x[1] ? 'right' : 'left') + '">' + x[0] + '</div>'; }).join('') + '</div>'; }
      b.rows.forEach(function (r) { h += '<div role="row" style="display:grid;grid-template-columns:' + b.grid + ';border-bottom:1px solid #eceef1">' + r.map(cellHtml).join('') + '</div>'; });
      return h + '</div></div></div>';
    }).join('');
  }

  window.mountProject = function (root, cfg) {
    var wi = cfg.kind === 'whatif';
    var p = { asof: '2026-09-30', loaded: '2026-10-01', mkt: '2026-09-30 · load 06:01', snap: 'Q3 2026 snapshot', rel: wi ? 'What-if 2 (starts from R3)' : 'R3 · Production' };
    var name = wi ? 'What-if 2' : 'Q3 2026 Quarterly ILST';
    var qs = new URLSearchParams(location.search);
    var st = { tab: ['data', 'coa', 'assumptions', 'settings'].indexOf(qs.get('tab')) >= 0 ? qs.get('tab') : 'data', sub: 'loaded' };
    var TABS = [['data', 'Data'], ['coa', 'Chart of Accounts'], ['assumptions', 'Assumptions'], ['results', 'Results'], ['settings', 'Project Settings']];
    var SUBS = [['loaded', 'Loaded data'], ['warnings', 'Data warnings (2)'], ['inputs', 'Run inputs']];
    var subline = {
      data: 'Project data as of ' + p.asof + ': what was loaded, and any warnings on it',
      coa: "The data loaded for " + p.asof + ", by account in the chart, with each account's attributes",
      settings: 'Settings this project was set up with: as-of date, data, release, scope and scenarios',
      assumptions: wi ? 'Assumptions for this what-if. You edit a set that carries the what-if name, not a shared set.' : 'Assumptions used by this run (the current Production set)'
    };
    var asideIt = function (t, act, circle) { return '<div class="it' + (act ? ' act' : '') + '"><i' + (circle ? ' style="border-radius:50%"' : '') + '></i>' + t + '</div>'; };
    var h = '<div class="aframe">';
    h += '<div class="aside"><div class="logo"><svg width="46" height="28" viewBox="0 0 46 28" role="img" aria-label="Empyrean Solutions"><path d="M2 26V14M8 26V8M14 26V3M20 26V10M26 26V5M32 26V12M38 26V9M44 26V16" stroke="#fff" stroke-width="3.2" fill="none"/></svg><span style="width:12px;height:12px;border:1.5px solid #c3ccd6;border-radius:50%;display:inline-block"></span></div><div class="org">ILST</div>';
    h += asideIt('Workspace') + '<div class="asub">' + asideIt(wi ? 'Projects' : 'Projects', 1) + asideIt('Market data', 0, 1) + '</div>' + asideIt('Assumption Library') + asideIt('Governance', 0, 1) + '<div class="user"><span class="av">EC</span>Eoin Cronin</div></div>';
    h += '<div class="amain"><div class="crumb">' + (wi ? 'Projects / What-if projects' : 'Projects') + ' / <b id="crumbname"></b></div>';
    h += '<div style="padding:20px 24px 0;display:flex;gap:16px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h1 style="margin:0;font-size:18px;font-weight:700">' + (wi ? 'What-if Project' : 'Project') + ' | ' + name + '</h1>' + (wi ? pill('What-if', 'wi') : pill('Complete', 'ok')) + '</div><div id="subline" style="font-size:11px;color:#4a5a70"></div></div>';
    h += '<div style="display:flex;gap:8px;align-items:center">' + (wi ? '' : '<button class="btn" data-pa="whatif">Open a What-if</button>') + '</div></div>';
    h += '<div style="margin:16px 24px 0;background:#f7f8fa;border:1px solid #eceef1;border-radius:8px;padding:10px 14px;display:flex;gap:8px 28px;flex-wrap:wrap;font-size:11px;color:#4a5a70">' +
      [['As-of date', p.asof], [wi ? 'Assumption set' : 'Assumption release', p.rel], ['Scenarios', 'Base, Idiosyncratic'], ['Run scope', 'Consolidated group']].concat(wi ? [['Opened from', 'Q3 2026 Quarterly ILST']] : []).map(function (c) { return '<span>' + c[0] + ' <b style="color:#1a2942">' + c[1] + '</b></span>'; }).join('') + '</div>';
    h += '<div id="ptabs" role="tablist" aria-label="Project sections" style="margin:16px 24px 0;border-bottom:1px solid #e2e5ea;display:flex;gap:28px"></div>';
    h += '<div id="pgen" style="padding:0 24px 24px"></div><div id="pasm" style="padding-bottom:8px"></div><div id="pcoa"></div>';
    h += '</div></div>';
    root.innerHTML = h;
    var gen = root.querySelector('#pgen'), asm = root.querySelector('#pasm'), coa = root.querySelector('#pcoa');

    // persistent, mounted once so their own state survives tab switches
    window.mountAssumptions(asm, wi ? { versions: ['WI'], initial: 'WI', toggle: false, embedded: true } : { versions: ['R3'], initial: 'R3', toggle: false, embedded: true, run: true });
    window.mountChart(coa, { ver: 'V3', ctx: 'run' });

    function render() {
      var tabsH = TABS.map(function (t) {
        var on = st.tab === t[0], dis = t[0] === 'results';
        return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + on + '"' + (dis ? ' disabled title="Results are not part of this prototype"' : '') + ' style="background:none;border:0;border-bottom:2px solid ' + (on ? NAVY : 'transparent') + ';margin-bottom:-1px;padding:12px 0 10px;min-height:44px;font-size:12px;color:' + (dis ? '#9aa4b2' : (on ? NAVY : '#4a5a70')) + ';' + (on ? 'font-weight:700;' : '') + '">' + t[1] + '</button>';
      }).join('');
      root.querySelector('#ptabs').innerHTML = tabsH;
      root.querySelector('#subline').textContent = subline[st.tab];
      root.querySelector('#crumbname').textContent = name + ' - ' + TABS.filter(function (t) { return t[0] === st.tab; })[0][1];
      asm.style.display = st.tab === 'assumptions' ? '' : 'none';
      coa.style.display = st.tab === 'coa' ? '' : 'none';
      gen.style.display = (st.tab === 'data' || st.tab === 'settings') ? '' : 'none';
      if (st.tab === 'data') {
        var g = '<div role="tablist" aria-label="Data views" style="margin-top:14px;border-bottom:1px solid #eceef1;display:flex;gap:22px">' + SUBS.map(function (s) {
          var on = st.sub === s[0];
          return '<button type="button" role="tab" data-sub="' + s[0] + '" aria-selected="' + on + '" style="background:none;border:0;border-bottom:2px solid ' + (on ? NAVY : 'transparent') + ';padding:12px 0 10px;min-height:40px;font-size:11px;color:' + (on ? NAVY : '#4a5a70') + ';' + (on ? 'font-weight:700;' : '') + '">' + s[1] + (s[0] === 'warnings' ? '<span style="color:#c47a00;font-size:8px;margin-left:6px" title="Has warnings">&#9679;</span>' : '') + '</button>';
        }).join('') + '</div>';
        if (st.sub === 'loaded') g += '<div style="margin-top:16px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px">' + KPIS.map(function (k) { var bad = k[3]; return '<div style="border:1px solid ' + (bad ? '#f0dca8' : '#eceef1') + ';background:' + (bad ? '#fff8e8' : '#fff') + ';border-radius:8px;padding:12px 14px"><div style="font-size:11px;color:#4a5a70">' + k[0] + '</div><div style="font-size:22px;font-weight:700;margin-top:2px;color:' + (bad ? '#7a4b00' : NAVY) + '">' + k[1] + '</div><div style="font-size:10px;color:#4a5a70;min-height:12px">' + k[2] + '</div></div>'; }).join('') + '</div>';
        if (st.sub === 'warnings') g += '<div style="margin-top:16px;background:#fff8e8;border:1px solid #f0dca8;border-radius:6px;padding:10px 14px;font-size:11px;color:#7a4b00">2 findings, 0 errors. Warnings let the run go ahead; an error would block it until the data or the run inputs are fixed.</div>';
        gen.innerHTML = g + blocksHtml(dataBlocks(st.sub, p));
      } else if (st.tab === 'settings') {
        gen.innerHTML = blocksHtml(settingsBlocks(p));
      }
    }
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]'); if (t) { st.tab = t.getAttribute('data-tab'); render(); return; }
      t = e.target.closest('[data-sub]'); if (t) { st.sub = t.getAttribute('data-sub'); render(); return; }
      t = e.target.closest('[data-pa]');
      if (t) { var a = t.getAttribute('data-pa'); if (a === 'whatif') location.href = 'whatif-project.html'; }
    });
    render();
  };
})();
