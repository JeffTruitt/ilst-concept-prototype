(function () {
  var M = {
    setState: function () {},
coaModel: function (S, ver, ctx) {
const editable = ver === 'V4' && ctx !== 'run'; const inRun = ctx === 'run'; const tab = S.ct || (inRun ? 'positions' : 'accounts'); const pos = tab === 'positions';
const ED = S.ed || {}; const RM = S.rm || {};
const hist = ver === 'V2';
const COA = [["Cash","At the Fed",11000,"CASH_FED","Cash at the Fed","","","Yes","Level 1"],["Securities","HQLA",12100,"SEC_UST_AFS","Treasuries, AFS","","","Yes","Level 1"],["Securities","HQLA",12200,"SEC_AGY_MBS","Agency MBS","","","Yes","Level 2A"],["Securities","HQLA",12300,"SEC_MUNI_IG","IG municipal bonds","","","Yes","Level 2B"],["Securities","Non-HQLA",12400,"SEC_CORP_BBB","Corporate bonds, BBB","","","No","Non-HQLA"],["Loans","Commercial",13100,"LN_CI_TERM","C&I term loans","","","",""],["Loans","Consumer",13200,"LN_RESI_MTG","Residential mortgages","","","",""],["Loans","Commercial",13300,"LN_CRE","Commercial real estate","","","",""],["Loans","Pipeline",13400,"LN_PIPELINE_MTG","Mortgage pipeline (committed)","","","",""],["Commitments","Credit facilities",18100,"CMT_CR_REV_IG","IG corporate revolvers","Credit","","",""],["Commitments","Liquidity facilities",18200,"CMT_LIQ_CP","CP backstops","Liquidity","","",""],["Commitments","Credit facilities",18300,"CMT_CR_UNCOMMITTED","Uncommitted credit lines","Credit","","",""],["Deposits","Retail",21100,"DEP_RET_UNINS","Retail deposits, uninsured","","","",""],["Deposits","Commercial",21200,"DEP_COM_OPER","Commercial operating deposits","","","",""],["Deposits","Intercompany",21300,"DEP_IC_PARENT","Deposit from the parent (intercompany)","","","",""],["Time deposits","Retail CDs",22100,"TD_RET_CD","Retail CDs","","","",""],["Time deposits","Brokered",22200,"TD_BROKERED","Brokered CDs","","","",""],["Secured funding","FHLB",23100,"SF_FHLB_ADV","FHLB advances","","CAP_FHLB","",""],["Secured funding","Repo",23200,"SF_REPO_UST","Repo borrowing on Treasuries","","SEC_UST_AFS","",""],["Secured lending","Reverse repo",14100,"SF_REVREPO_AGY","Reverse repo lent against agency MBS","","","",""],["Unsecured funding","Fed funds",24100,"UF_FED_FUNDS","Fed funds purchased","","","",""],["Unsecured funding","Senior debt",24200,"UF_SENIOR_DEBT","Senior notes issued","","","",""],["Derivatives","Rates",31000,"DRV_IRS","Interest-rate swaps","","","",""],["Other","Capital actions",41000,"OTH_DIVIDEND","Dividend","","","",""],["Other","Taxes",42000,"OTH_TAX","Tax payment","","","",""],["Contingent capacity","FHLB",91100,"CAP_FHLB","FHLB borrowing capacity","","","",""],["Contingent capacity","Federal Reserve",91200,"CAP_DW","Discount window","","","",""]];
const TREE = {"CASH_FED":[["Assets","Cash","Reserves"],"Treasury"],"SEC_UST_AFS":[["Assets","Securities","HQLA","Level 1"],"Treasury"],"SEC_AGY_MBS":[["Assets","Securities","HQLA","Level 2A"],"Treasury"],"SEC_MUNI_IG":[["Assets","Securities","HQLA","Level 2B"],"Treasury"],"SEC_CORP_BBB":[["Assets","Securities","Non-HQLA","Corporate"],"Treasury"],"LN_CI_TERM":[["Assets","Loans","Commercial","C&I"],"Commercial"],"LN_CRE":[["Assets","Loans","Commercial","CRE"],"Commercial"],"LN_RESI_MTG":[["Assets","Loans","Consumer","Residential mortgage"],"Consumer"],"LN_PIPELINE_MTG":[["Off-balance sheet","Commitments","Mortgage pipeline"],"Consumer"],"CMT_CR_REV_IG":[["Off-balance sheet","Commitments","Credit facilities"],"Commercial"],"CMT_CR_UNCOMMITTED":[["Off-balance sheet","Commitments","Credit facilities"],"Commercial"],"CMT_LIQ_CP":[["Off-balance sheet","Commitments","Liquidity facilities"],"Commercial"],"DEP_RET_UNINS":[["Liabilities","Deposits","Retail","Non-maturity"],"Retail"],"DEP_COM_OPER":[["Liabilities","Deposits","Commercial","Operational"],"Commercial"],"DEP_IC_PARENT":[["Liabilities","Deposits","Intercompany"],"Corporate"],"TD_RET_CD":[["Liabilities","Deposits","Retail","Time"],"Retail"],"TD_BROKERED":[["Liabilities","Deposits","Wholesale","Brokered"],"Treasury"],"SF_FHLB_ADV":[["Liabilities","Borrowings","Secured","FHLB"],"Treasury"],"SF_REPO_UST":[["Liabilities","Borrowings","Secured","Repo"],"Treasury"],"SF_REVREPO_AGY":[["Assets","Secured lending","Reverse repo"],"Treasury"],"UF_FED_FUNDS":[["Liabilities","Borrowings","Unsecured","Fed funds"],"Treasury"],"UF_SENIOR_DEBT":[["Liabilities","Borrowings","Unsecured","Senior debt"],"Treasury"],"DRV_IRS":[["Off-balance sheet","Derivatives","Rates"],"Treasury"],"OTH_DIVIDEND":[["Equity","Capital actions","Dividends"],"Corporate"],"OTH_TAX":[["Liabilities","Other liabilities","Taxes"],"Corporate"],"CAP_FHLB":[["Off-balance sheet","Contingent capacity","FHLB"],"Treasury"],"CAP_DW":[["Off-balance sheet","Contingent capacity","Federal Reserve"],"Treasury"]};
const AGG = {"CASH_FED":[1,500,"Balance"],"SEC_UST_AFS":[3,1306,"Market value"],"SEC_AGY_MBS":[2,900,"Market value"],"SEC_MUNI_IG":[1,200,"Market value"],"SEC_CORP_BBB":[1,20,"Market value"],"LN_CI_TERM":[2,30,"Balance"],"LN_RESI_MTG":[1,1282.5,"Balance"],"LN_CRE":[1,25,"Balance"],"CMT_CR_REV_IG":[1,60,"Undrawn"],"CMT_LIQ_CP":[1,50,"Undrawn"],"CMT_CR_UNCOMMITTED":[1,200,"Undrawn"],"DEP_RET_UNINS":[3,10000,"Balance"],"DEP_COM_OPER":[2,4000,"Balance"],"TD_RET_CD":[2,50,"Balance"],"TD_BROKERED":[1,40,"Balance"],"SF_FHLB_ADV":[1,500,"Balance"],"SF_REPO_UST":[2,300,"Balance"],"SF_REVREPO_AGY":[1,100,"Balance"],"UF_FED_FUNDS":[1,100,"Balance"],"UF_SENIOR_DEBT":[1,300,"Balance"],"DRV_IRS":[2,1400,"Notional"],"CAP_FHLB":[1,400,"Lendable value"],"CAP_DW":[1,300,"Lendable value"]};

const PG = { 'Cash': 'Cash and reserves', 'Deposits': 'Non-maturity deposits', 'Secured lending': 'Loans', 'Other': 'Other: known future flows' };
const BALM = ['Balance', 'Market value'];
const info = (mn) => { const c = COA.find((x) => x[3] === mn); const a = AGG[mn] || [0, 0, '']; return { bal: BALM.indexOf(a[2]) >= 0 ? a[1] : 0, hasBal: BALM.indexOf(a[2]) >= 0 && a[0] > 0, mn: mn, name: c[4], num: c[2], rec: a[0], amt: a[1], measure: a[2], pg: PG[c[0]] || c[0], lob: TREE[mn][1], hq: c[8], buf: c[7], fac: c[5], dest: c[6] }; };
const root = { key: '', name: '', kids: {}, leaves: [], depth: 0, code: 0 };
COA.forEach((c) => { let n = root; TREE[c[3]][0].forEach((nm, i) => { const k = n.key ? n.key + '/' + nm : nm; if (!n.kids[nm]) n.kids[nm] = { key: k, name: nm, kids: {}, leaves: [], depth: i + 1, parent: n === root ? null : n, mn: nm.toUpperCase().replace(/[^A-Z0-9]+/g, '_') }; n = n.kids[nm]; }); n.leaves.push(c[3]); });
const TORD = { 'Assets': 1, 'Liabilities': 2, 'Equity': 3, 'Off-balance sheet': 4, 'Cash': 1, 'Securities': 2, 'Secured lending': 3, 'Loans': 4, 'HQLA': 1, 'Non-HQLA': 2, 'Level 1': 1, 'Level 2A': 2, 'Level 2B': 3, 'Deposits': 1, 'Borrowings': 2, 'Other liabilities': 3, 'Retail': 1, 'Commercial': 2, 'Wholesale': 3, 'Non-maturity': 1, 'Operational': 1, 'Time': 2, 'Unsecured': 1, 'Secured': 2, 'Commitments': 1, 'Derivatives': 2, 'Contingent capacity': 3 };
const everyLeaf = (n) => n.leaves.concat.apply(n.leaves.slice(), Object.keys(n.kids).map((k) => everyLeaf(n.kids[k])));
const minCode = (n) => Math.min.apply(null, everyLeaf(n).map((l) => info(l).num));
const orderedKids = (n) => Object.keys(n.kids).map((k) => n.kids[k]).sort((a, b) => ((TORD[a.name] || 50) - (TORD[b.name] || 50)) || (minCode(a) - minCode(b)));
const STEP = [0, 100000, 1000, 100, 10, 1], L1 = { 'Assets': 100000, 'Liabilities': 200000, 'Equity': 300000, 'Off-balance sheet': 900000 };
const LCODE = {}, LPARENT = {};
const assign = (n) => {
const ks = orderedKids(n), ls = n.leaves.slice().sort((a, b) => info(a).num - info(b).num);
ks.forEach((k, i) => { k.code = (n === root && L1[k.name]) ? L1[k.name] : n.code + (i + 1) * STEP[k.depth]; assign(k); });
ls.forEach((l, i) => { LCODE[l] = n.code + (ks.length + i + 1) * STEP[n.depth + 1]; LPARENT[l] = n; });
};
assign(root);
const parentStr = (n) => n ? n.mn + ' ' + n.code : '';
const leafInfo = (mn) => Object.assign(info(mn), { code: LCODE[mn], parent: parentStr(LPARENT[mn]) }, ED[mn] || {});
const F = S.fl || {};
const active = Object.keys(F).some((k) => F[k] !== '' && F[k] != null);
const low = (x) => String(x == null ? '' : x).toLowerCase();
const nv = (x) => { const v = parseFloat(String(x).replace(/,/g, '')); return isNaN(v) ? null : v; };
const passes = (mn) => {
const l = leafInfo(mn);
if (F.label && low(l.name).indexOf(low(F.label)) < 0) return false;
if (F.code && String(l.code).indexOf(F.code) < 0) return false;
if (F.mn && low(l.mn).indexOf(low(F.mn)) < 0) return false;
if (F.parent && low(l.parent).indexOf(low(F.parent)) < 0) return false;
if (F.rec && nv(F.rec) !== null && !(l.rec >= nv(F.rec))) return false;
if (F.bal && nv(F.bal) !== null && !(l.bal >= nv(F.bal))) return false;
if (F.amt && nv(F.amt) !== null && !(l.amt >= nv(F.amt))) return false;
const eq = ['measure', 'pg', 'hq', 'buf', 'lob', 'fac', 'dest'];
for (let i = 0; i < eq.length; i++) { if (F[eq[i]] && l[eq[i]] !== F[eq[i]]) return false; }
return true;
};
const allLeaves = (n) => n.leaves.filter(passes).concat.apply(n.leaves.filter(passes), Object.keys(n.kids).map((k) => allLeaves(n.kids[k])));
const nodeInfo = (n) => {
const ls = allLeaves(n).map(leafInfo);
const uni = (f) => { const v = ls.map((x) => x[f]); return v.length && v.every((x) => x === v[0]) ? v[0] : ''; };
const meas = ls.filter((x) => x.rec).map((x) => x.measure).filter((x, i, a) => a.indexOf(x) === i);
return { name: n.name, code: n.code, mn: n.mn, parent: parentStr(n.parent), bal: ls.reduce((a, x) => a + x.bal, 0), hasBal: ls.some((x) => x.hasBal), rec: ls.reduce((a, x) => a + x.rec, 0), amt: ls.reduce((a, x) => a + x.amt, 0), single: meas.length === 1, measure: meas.length === 1 ? meas[0] : '', pg: uni('pg'), lob: uni('lob'), hq: uni('hq'), buf: uni('buf'), fac: uni('fac'), dest: uni('dest') };
};
const isOpen = (k) => (S.open && S.open[k] !== undefined) ? S.open[k] : (active ? true : k.indexOf('/') < 0);
const sf = S.sf || null, sd = S.sd || 'asc';
const val = (it, f) => it.node ? (f === 'label' ? it.node.name : it.node[f]) : (f === 'label' ? it.leaf.name : it.leaf[f]);
const cmp = (a, b) => { if (!sf) return 0; let x = val(a, sf), y = val(b, sf); const num = typeof x === 'number' && typeof y === 'number'; if (!num) { x = low(x); y = low(y); } if (x === y) return 0; return (x < y ? -1 : 1) * (sd === 'asc' ? 1 : -1); };
const money = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const DASH = '\u2013';
const rows = [];
const cell = (t, al, dim) => ({ t: t, sx: 'border-right:1px solid #e6e9ee;border-bottom:1px solid #eef0f3;padding:2px 10px;font-size:11px;min-height:32px;display:flex;align-items:center;justify-content:' + (al === 'r' ? 'flex-end' : 'flex-start') + ';font-variant-numeric:tabular-nums;color:' + (dim ? '#8a95a5' : '#1a2942') + ';' });
const FIELDS = [['code', null, null], ['mn', 'mn', null], ['pg', 'pg', 'dl-pg'], ['parent', null, null], ['rec', null, null], ['measure', null, null], ['amt', null, null], ['hq', 'hq', 'dl-hq'], ['buf', 'buf', 'dl-yn'], ['lob', 'lob', 'dl-lob'], ['fac', 'fac', 'dl-fac'], ['dest', 'dest', 'dl-dest']];
const rowCells = (v, dim, bold, leafKey) => {
if (pos) { return [v.mn, String(v.code), v.hasBal ? money(v.bal) : DASH].map((t, i) => { const c = Object.assign(cell(t, i === 2 ? 'r' : 'l', dim), { isEdit: false, isAct: false, isPlain: true, list: '', aria: '', set: () => {}, inStyle: '' }); if (bold) c.sx += 'font-weight:600;'; return c; }); }
const plain = [String(v.code), v.mn, v.pg || DASH, v.parent || DASH, v.rec ? String(v.rec) : DASH, v.measure, v.rec ? (v.single === false ? DASH : money(v.amt)) : DASH, v.hq, v.buf, v.lob, v.fac, v.dest];
const out = FIELDS.map((f, i) => {
const al = (i === 4 || i === 6) ? 'r' : 'l';
const c = Object.assign(cell(plain[i], al, dim), { isEdit: false, isAct: false, isPlain: true, list: '', aria: '', set: () => {}, inStyle: '' });
if (bold) c.sx += 'font-weight:600;';
if (editable && leafKey && f[1] && !RM[leafKey]) {
const ch = ED[leafKey] && ED[leafKey][f[1]] !== undefined;
c.isEdit = true; c.isPlain = false; c.list = f[2]; c.aria = 'Edit ' + v.name + ' ' + f[1];
c.inStyle = 'width:100%;box-sizing:border-box;border:1px solid ' + (ch ? '#d9b45a' : '#d5dae1') + ';border-radius:4px;padding:4px 6px;min-height:28px;font-size:11px;background:' + (ch ? '#fff8e8' : '#fff') + ';color:#1a2942';
c.set = (e) => { const o = Object.assign({}, S.ed || {}); o[leafKey] = Object.assign({}, o[leafKey] || {}, { [f[1]]: e.target.value }); this.setState({ ed: o }); };
}
if (RM[leafKey]) c.sx += 'text-decoration:line-through;color:#8a95a5;';
return c;
});
if (editable) {
const a = Object.assign(cell('', 'l', false), { isEdit: false, isAct: !!leafKey, isPlain: !leafKey, list: '', aria: '', inStyle: '', set: () => {} });
if (leafKey) { a.t = RM[leafKey] ? 'Restore' : 'Remove'; a.pick = () => { const o = Object.assign({}, S.rm || {}); o[leafKey] = !o[leafKey]; this.setState({ rm: o }); }; }
else a.pick = () => {};
out.push(a);
}
return out;
};
const walk = (n, d) => {
const kids = orderedKids(n).filter((k) => allLeaves(k).length > 0);
const ks = sf ? kids.map((k) => ({ node: nodeInfo(k), raw: k })).sort(cmp).map((x) => x.raw) : kids;
ks.forEach((k) => {
const ni = nodeInfo(k), open = isOpen(k.key);
rows.push({ isNode: true, isLeaf: false, open: open, rot: open ? 90 : 0, label: k.name, toggleLabel: (open ? 'Collapse ' : 'Expand ') + k.name, toggle: () => { const o = Object.assign({}, S.open || {}); o[k.key] = !open; this.setState({ open: o }); }, pad: 6 + d * 18, fw: 600, color: '#1a2942', cells: rowCells(ni, false, true, null) });
if (open) walk(k, d + 1);
});
const ls = n.leaves.filter(passes).map((l) => ({ leaf: leafInfo(l) }));
(sf ? ls.sort(cmp) : ls.sort((a, b) => a.leaf.code - b.leaf.code)).forEach((it) => {
const l = it.leaf, dim = !l.rec;
rows.push({ isNode: false, isLeaf: true, open: false, rot: 0, label: l.name, toggleLabel: '', toggle: () => {}, pad: 6 + d * 18, fw: 400, color: dim ? '#8a95a5' : '#1a2942', cells: rowCells(l, dim, false, l.mn) });
});
};
walk(root, 0);
const COLS = pos ? [['label', 'Title', '300px', 'l'], ['mn', 'Mnemonic', '220px', 'l'], ['code', 'Acc #', '110px', 'l'], ['bal', 'Current Balance ($M)', '170px', 'r']] : [['label', 'Title', '300px', 'l'], ['code', 'Acc #', '90px', 'l'], ['mn', 'Mnemonic', '190px', 'l'], ['pg', 'Product Group', '190px', 'l'], ['parent', 'Parent Account', '220px', 'l'], ['rec', 'Records', '90px', 'r'], ['measure', 'Measure', '110px', 'l'], ['amt', '$M loaded', '110px', 'r'], ['hq', 'HQLA level', '100px', 'l'], ['buf', 'In the buffer', '110px', 'l'], ['lob', 'Line of business', '130px', 'l'], ['fac', 'Facility type', '110px', 'l'], ['dest', 'Release destination', '150px', 'l']].concat(editable ? [['act', 'Actions', '90px', 'l']] : []);
const heads = COLS.map((c, i) => {
const on = sf === c[0];
return { label: c[1], aria: on ? (sd === 'asc' ? 'ascending' : 'descending') : 'none', ind: on ? (sd === 'asc' ? '\u25b2' : '\u25bc') : '', indStyle: 'font-size:9px;margin-left:6px;color:#1a2942',
pick: () => { if (c[0] === 'act') return; if (sf !== c[0]) this.setState({ sf: c[0], sd: 'asc' }); else if (sd === 'asc') this.setState({ sd: 'desc' }); else this.setState({ sf: null, sd: 'asc' }); },
btn: 'background:none;border:0;padding:0;min-height:34px;font-size:11px;font-weight:600;color:#1a2942;display:inline-flex;align-items:center;' + (c[3] === 'r' ? 'margin-left:auto;' : ''),
sx: 'border-right:1px solid #e6e9ee;border-bottom:1px solid #e6e9ee;padding:2px 10px;display:flex;align-items:center;' + (i === 0 ? 'position:sticky;left:0;z-index:2;background:#fafbfc;' : '') };
});
const shown = allLeaves(root);
const total = shown.reduce((a, k) => a + (AGG[k] ? AGG[k][0] : 0), 0);
const setAll = (on) => { const o = {}; const w = (n) => Object.keys(n.kids).forEach((k) => { o[n.kids[k].key] = on; w(n.kids[k]); }); w(root); this.setState({ open: o }); };

const subTabs = (inRun ? [['positions', 'Positions'], ['accounts', 'Accounts'], ['attributes', 'Attributes']] : [['accounts', 'Accounts'], ['attributes', 'Attributes']]).map((t) => ({ label: t[1], on: tab === t[0], pick: () => this.setState({ ct: t[0] }),
style: 'background:none;border:0;border-bottom:2px solid ' + (tab === t[0] ? '#1a2942' : 'transparent') + ';margin-bottom:-1px;padding:14px 0 11px;min-height:44px;font-size:12px;color:' + (tab === t[0] ? '#1a2942' : '#4a5a70') + ';' + (tab === t[0] ? 'font-weight:700;' : '') }));
const chip = (t, sys) => ({ t: t, isChip: true, isText: false, chipStyle: 'font-size:10px;font-weight:600;border-radius:4px;padding:2px 8px;' + (sys ? 'background:#e8eaee;color:#3a4a60;' : 'background:#1a2942;color:#fff;') });
const tx = (t) => ({ t: t, isChip: false, isText: true, chipStyle: '' });
const attrRows = [['Line of business', 'Custom', 'All leaves', 'Treasury, Commercial, Consumer, Retail, Corporate', 'Yes'], ['Facility type', 'System', 'Commitments', 'Credit, Liquidity', 'Yes'], ['Release destination', 'System', 'Secured funding', 'Any capacity or securities leaf', 'No'], ['HQLA level', 'System', 'Securities, cash', 'Level 1, Level 2A, Level 2B, Non-HQLA', 'Yes'], ['In the buffer', 'System', 'Securities, cash', 'Yes, No', 'Yes']].map((r) => ({ cells: [tx(r[0]), chip(r[1], r[1] === 'System'), tx(r[2]), tx(r[3]), tx(r[4])] }));
return { chartVer: '', rows: rows, heads: heads, grid: COLS.map((c) => c[2]).join(' '), minW: pos ? 800 : (editable ? 2100 : 2000), editable: editable, changeCount: Object.keys(ED).reduce((a, k) => a + Object.keys(ED[k]).length, 0) + Object.keys(RM).filter((k) => RM[k]).length,
subTabs: subTabs, showAccounts: tab === 'accounts', showTable: tab !== 'attributes', showFull: !pos, showPos: pos, showAttrs: tab === 'attributes',
attrHeads: ['Attribute', 'Type', 'Applies To', 'Values', 'Required'].map((t) => ({ t: t })), attrRows: attrRows,
summary: pos ? ('Current balances for ' + shown.filter((k) => AGG[k] && BALM.indexOf(AGG[k][2]) >= 0).length + ' accounts, in $M. Undrawn, notional and lendable amounts are not balances, so they show a dash.') : active ? ('Showing ' + shown.length + ' of ' + COA.length + ' accounts that match the filters, with ' + total + ' records loaded. Groups stay open while filtering.') : (total + ' records loaded across ' + Object.keys(AGG).length + ' of ' + COA.length + ' accounts. Accounts with no data stay in the tree, grayed out.'),
hasFilters: active, empty: shown.length === 0, clearFilters: () => this.setState({ fl: {} }),
fv: ['label', 'code', 'mn', 'pg', 'parent', 'rec', 'measure', 'amt', 'hq', 'buf', 'lob', 'fac', 'dest', 'bal'].reduce((o, k) => { o[k] = F[k] || ''; return o; }, {}),
fs: ['label', 'code', 'mn', 'pg', 'parent', 'rec', 'measure', 'amt', 'hq', 'buf', 'lob', 'fac', 'dest', 'bal'].reduce((o, k) => { o[k] = (e) => this.setState({ fl: Object.assign({}, S.fl || {}, { [k]: e.target.value }) }); return o; }, {}),
fcell: 'border-right:1px solid #e6e9ee;border-bottom:1px solid #e6e9ee;padding:5px 6px;display:flex;align-items:center;background:#fff;', fcellFirst: 'position:sticky;left:0;z-index:2;border-right:1px solid #e6e9ee;border-bottom:1px solid #e6e9ee;padding:5px 6px;display:flex;align-items:center;background:#fff;',
expandAll: () => setAll(true), collapseAll: () => setAll(false) };
},
  };

  var NAVY = '#1a2942';
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var CH = '<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" style="transform:rotate(ROTdeg)"><path d="M3 4.5 L6 7.5 L9 4.5" fill="none" stroke="#1a2942" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="transform-origin:6px 6px;transform:rotate(-90deg)"></path></svg>';
  var OPT = {
    pg: ['Cash and reserves', 'Securities', 'Loans', 'Commitments', 'Non-maturity deposits', 'Time deposits', 'Secured funding', 'Unsecured funding', 'Derivatives', 'Contingent capacity', 'Other: known future flows'],
    measure: ['Balance', 'Market value', 'Undrawn', 'Notional', 'Lendable value'],
    hq: ['Level 1', 'Level 2A', 'Level 2B', 'Non-HQLA'], buf: ['Yes', 'No'],
    lob: ['Treasury', 'Commercial', 'Consumer', 'Retail', 'Corporate'], fac: ['Credit', 'Liquidity'], dest: ['CAP_FHLB', 'SEC_UST_AFS']
  };
  var FILT_FULL = [['label', 't', 'Search title'], ['code', 't', 'Search Acc #'], ['mn', 't', 'Search mnemonic'], ['pg', 's', 'Any group'], ['parent', 't', 'Search parent'], ['rec', 't', 'Min records'], ['measure', 's', 'Any measure'], ['amt', 't', 'Min $M'], ['hq', 's', 'Any level'], ['buf', 's', 'Any'], ['lob', 's', 'Any line'], ['fac', 's', 'Any type'], ['dest', 's', 'Any destination']];
  var FILT_POS = [['label', 't', 'Search title'], ['mn', 't', 'Search mnemonic'], ['code', 't', 'Search Acc #'], ['bal', 't', 'Min balance']];
  var VER = { V3: 'Version 3 09.2026 (current)', V2: 'Version 2 05.2026 (superseded)', V4: 'Version 4 11.2026 (draft)' };

  window.mountChart = function (root, cfg) {
    var S = { ct: null, open: {}, fl: {}, sf: null, sd: 'asc' };
    var ver = cfg.ver || 'V3', ctx = cfg.ctx || 'run';
    M.setState = function (o) { Object.keys(o).forEach(function (k) { S[k] = o[k]; }); render(); };
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #d5dae1;border-radius:4px;padding:5px 8px;min-height:32px;font-size:11px;background:#fff;color:#1a2942';
    function filterRow(m, spec) {
      var h = '<div role="row" style="display:grid;grid-template-columns:' + m.grid + '">';
      spec.forEach(function (f, i) {
        var v = m.fv[f[0]] || '', cs = i === 0 ? m.fcellFirst : m.fcell;
        h += '<div role="cell" style="' + cs + '">';
        if (f[1] === 't') h += '<input type="text" data-f="' + f[0] + '" aria-label="Filter ' + esc(f[2]) + '" placeholder="' + f[2] + '" value="' + esc(v) + '" style="' + IN + '">';
        else h += '<select data-f="' + f[0] + '" aria-label="Filter ' + esc(f[2]) + '" style="' + IN + '"><option value="">' + f[2] + '</option>' + OPT[f[0]].map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select>';
        h += '</div>';
      });
      return h + '</div>';
    }
    var BTN = 'background:#fff;border:1px solid #d5dae1;border-radius:5px;padding:6px 12px;min-height:36px;font-size:11px;color:#1a2942';
    function render() {
      var m = M.coaModel(S, ver, ctx);
      var h = '<div style="padding:20px 24px 24px">';
      h += '<div style="display:flex;gap:16px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;flex-direction:column;gap:4px"><h1 style="margin:0;font-size:18px;font-weight:700">Chart of accounts</h1><div style="font-size:11px;color:#4a5a70">The account hierarchy used for liquidity stress testing. Leaf accounts set the rows of the assumption tables.</div></div>';
      h += '<label class="fld">Chart version<select class="sel" disabled style="min-width:240px;font-weight:600"><option>' + VER[ver] + '</option></select></label></div>';
      h += '<div style="margin-top:16px;border:1px solid #eceef1;border-radius:8px"><div role="tablist" style="border-bottom:1px solid #eceef1;padding:0 14px;display:flex;gap:22px">';
      m.subTabs.forEach(function (t, i) { h += '<button type="button" role="tab" data-st="' + i + '" aria-selected="' + t.on + '" style="' + t.style + '">' + t.label + '</button>'; });
      h += '</div>';
      if (m.showTable) {
        h += '<div style="padding:14px"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:12px"><div style="font-size:11px;color:#4a5a70;max-width:640px">' + esc(m.summary) + '</div><div style="display:flex;gap:8px">';
        if (m.hasFilters) h += '<button type="button" data-a="clear" style="background:#fff;border:1px solid #1a2942;border-radius:5px;padding:6px 12px;min-height:36px;font-size:11px;color:#1a2942">Clear filters</button>';
        h += '<button type="button" data-a="exp" style="' + BTN + '">Expand all</button><button type="button" data-a="col" style="' + BTN + '">Collapse all</button><button type="button" data-a="copy" style="' + BTN + '">&#10697; Copy table</button></div></div>';
        h += '<div style="overflow-x:auto;border:1px solid #e6e9ee;border-radius:6px"><div role="treegrid" style="min-width:' + m.minW + 'px">';
        h += '<div role="row" style="display:grid;grid-template-columns:' + m.grid + ';background:#fafbfc">';
        m.heads.forEach(function (c, i) { h += '<div role="columnheader" aria-sort="' + c.aria + '" style="' + c.sx + '"><button type="button" data-h="' + i + '" style="' + c.btn + '">' + c.label + '<span style="' + c.indStyle + '" aria-hidden="true">' + c.ind + '</span></button></div>'; });
        h += '</div>' + filterRow(m, m.showPos ? FILT_POS : FILT_FULL);
        m.rows.forEach(function (r, ri) {
          h += '<div role="row" style="display:grid;grid-template-columns:' + m.grid + '"><div role="rowheader" style="position:sticky;left:0;z-index:1;background:#fff;border-right:1px solid #e6e9ee;border-bottom:1px solid #eef0f3;padding:2px 10px 2px ' + r.pad + 'px;display:flex;align-items:center;gap:2px;font-size:11px;min-height:32px;font-weight:' + r.fw + ';color:' + r.color + '">';
          if (r.isNode) h += '<button type="button" data-r="' + ri + '" aria-label="' + esc(r.toggleLabel) + '" aria-expanded="' + r.open + '" style="width:24px;height:24px;flex:none;border:0;background:none;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;padding:0">' + CH.replace('ROT', r.rot) + '</button>';
          else h += '<span style="width:24px;flex:none;display:inline-block"></span>';
          h += '<span>' + esc(r.label) + '</span></div>';
          r.cells.forEach(function (c) { h += '<div role="cell" style="' + c.sx + '">' + esc(c.t) + '</div>'; });
          h += '</div>';
        });
        if (m.empty) h += '<div style="padding:18px 12px;font-size:12px;color:#3a4a60">No accounts match the filters.</div>';
        h += '</div></div></div>';
      }
      if (m.showAttrs) {
        var G = 'minmax(180px,1fr) 100px minmax(160px,1fr) minmax(260px,2fr) 90px';
        h += '<div style="padding:14px"><div style="overflow-x:auto;border:1px solid #e6e9ee;border-radius:6px"><div role="table" style="min-width:760px"><div role="row" style="display:grid;grid-template-columns:' + G + ';background:#fafbfc">';
        m.attrHeads.forEach(function (c) { h += '<div role="columnheader" style="border-right:1px solid #e6e9ee;border-bottom:1px solid #e6e9ee;padding:9px 10px;font-size:11px;font-weight:600;color:#1a2942">' + c.t + '</div>'; });
        h += '</div>';
        m.attrRows.forEach(function (r) {
          h += '<div role="row" style="display:grid;grid-template-columns:' + G + '">';
          r.cells.forEach(function (c) { h += '<div role="cell" style="border-right:1px solid #e6e9ee;border-bottom:1px solid #eef0f3;padding:8px 10px;font-size:11px;display:flex;align-items:center;min-height:36px;color:#1a2942">' + (c.isChip ? '<span style="' + c.chipStyle + '">' + c.t + '</span>' : '<span>' + esc(c.t) + '</span>') + '</div>'; });
          h += '</div>';
        });
        h += '</div></div></div>';
      }
      h += '</div></div>';
      var ae = document.activeElement, fk = ae && ae.getAttribute && ae.getAttribute('data-f'), pos = ae && ae.selectionStart;
      root.innerHTML = h;
      root._m = m;
      if (fk) { var n = root.querySelector('[data-f="' + fk + '"]'); if (n && n.tagName === 'INPUT') { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }
    }
    root.addEventListener('click', function (e) {
      var m = root._m, t;
      if ((t = e.target.closest('[data-st]'))) { m.subTabs[+t.getAttribute('data-st')].pick(); return; }
      if ((t = e.target.closest('[data-h]'))) { m.heads[+t.getAttribute('data-h')].pick(); return; }
      if ((t = e.target.closest('[data-r]'))) { m.rows[+t.getAttribute('data-r')].toggle(); return; }
      if ((t = e.target.closest('[data-a]'))) {
        var a = t.getAttribute('data-a');
        if (a === 'clear') m.clearFilters(); else if (a === 'exp') m.expandAll(); else if (a === 'col') m.collapseAll();
      }
    });
    root.addEventListener('change', function (e) {
      var f = e.target.getAttribute && e.target.getAttribute('data-f');
      if (f) root._m.fs[f]({ target: e.target });
    });
    render();
  };
})();
