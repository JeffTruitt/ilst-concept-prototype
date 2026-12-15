(function () {
  var VIEWER = 'assumptions-viewer.html', EDITOR = 'assumptions-editor.html';
  var n = 0;

  function box(x, y, w, h, cls, html, o) {
    o = o || {};
    var tag = o.href ? 'a' : 'div';
    return '<' + tag + ' class="cb ' + (cls || '') + '"' + (o.href ? ' href="' + o.href + '" title="Open this page"' : '') +
      ' style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (o.style || '') + '"><span>' + html + '</span></' + tag + '>';
  }
  function txt(x, y, w, cls, html, style) {
    return '<div class="ct ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;' + (style || '') + '">' + html + '</div>';
  }
  function frame(x, y, w, h, style) {
    return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:8px;' + style + '"></div>';
  }
  function arrow(x, y, len, horiz) {
    n++;
    var id = 'am' + n;
    var w = horiz ? len : 12, h = horiz ? 12 : len;
    var line = horiz ? '<line x1="0" y1="6" x2="' + (len - 6) + '" y2="6"' : '<line x1="6" y1="0" x2="6" y2="' + (len - 6) + '"';
    return '<svg role="img" aria-label="arrow" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;overflow:visible" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<defs><marker id="' + id + '" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill="#4a5a70"></path></marker></defs>' +
      line + ' stroke="#4a5a70" stroke-width="2" stroke-linecap="round" marker-end="url(#' + id + ')"></line></svg>';
  }
  var sm = function (t) { return '<br><span class="small">' + t + '</span>'; };

  function concept() {
    var Y = function (y) { return y - 140; };
    var s = '';
    var SC = ['Base', 'Idiosyncratic', 'Market-wide', 'Combined'];
    s += frame(64, Y(840), 772, 252, 'background:#fff;border:1px solid #e2e5ea');
    s += frame(884, Y(840), 700, 252, 'background:#e8f1fa;border:1px solid #b9d0e6');
    s += frame(64, Y(1140), 1520, 252, 'background:#fff;border:1px solid #e2e5ea');
    s += arrow(1024, Y(280) - 2, 159, true);
    s += arrow(260, Y(608), 44, false) + arrow(820, Y(608), 44, false) + arrow(1380, Y(608), 44, false);
    s += frame(64, Y(184), 400, 424, 'background:#f7f8fa;border:1px solid #c9d1db');
    s += frame(624, Y(184), 400, 424, 'background:#fff;border:1px solid #1a2942');
    s += frame(1184, Y(184), 400, 424, 'background:#fff;border:2px dashed #2f6690');
    function col(cx, title, sub, pos, relCls, relHtml, relHref, label, rows, gname, gcol) {
      s += txt(cx + 20, Y(196), 360, 'h', title) + txt(cx + 20, Y(220), 360, '', sub);
      s += box(cx + 20, Y(248), 172, 80, 'sh-pos', '<b>Positions</b><br>' + pos);
      s += box(cx + 208, Y(248), 172, 80, relCls, relHtml, { href: relHref });
      s += txt(cx + 20, Y(338), 360, 'lab', label, 'font-size:12px;letter-spacing:.06em;text-transform:uppercase');
      rows.forEach(function (r, i) {
        var y = Y(360 + i * 48);
        s += box(cx + 20, y, 104, 40, '', '<b>' + r[0] + '</b>', { style: 'font-size:13px;line-height:16px;padding:4px 10px' + (r[1] ? ';border:2px dashed #2f6690' : '') });
        s += arrow(cx + 128, y + 14, 14, true);
        s += box(cx + 144, y, 116, 40, r[2], 'Assumptions<br><span class="small" style="font-size:11px;line-height:12px">' + r[3] + '</span>', { style: 'font-size:13px;line-height:15px;padding:3px 10px' });
        s += arrow(cx + 264, y + 14, 14, true);
        s += box(cx + 280, y, 100, 40, 'sh-res', '<b>Results</b>', { style: 'font-size:13px;line-height:16px;padding:4px 10px' });
      });
      if (gname) {
        s += '<div style="position:absolute;left:' + (cx + 136) + 'px;top:' + Y(352) + 'px;width:132px;height:200px;box-sizing:border-box;border:2px dotted ' + gcol + ';border-radius:10px"></div>';
        s += txt(cx + 20, Y(562), 360, '', '<b style="color:#1a2942">' + gname + '</b> is one name for all four sets of assumptions inside the dotted line, one set for each scenario.');
      }
    }
    col(64, 'Historical project', 'An earlier run', 'As of 2026-11-30', 'sh-sup', '<b>Release R2</b><br>Superseded' + sm('All scenarios'), VIEWER + '?v=R2', 'Scenarios: 4, each with its own pair',
      SC.map(function (n) { return [n, false, 'sh-sup', 'View only']; }), 'Release R2', '#6b7686');
    col(624, 'Project', "Today's run", 'As of 2026-12-01', 'sh-prod', '<b>Release R3</b><br>Production' + sm('All scenarios'), VIEWER + '?v=R3', 'Scenarios: 4, each with its own pair',
      SC.map(function (n) { return [n, false, 'sh-prod', 'View only']; }), 'Release R3', '#1f5c3d');
    col(1184, 'What-if', 'A project with one scenario. Any user can edit, no approval', 'Same as its project', 'sh-wi', '<b>What-if version of R3</b><br>Not approved' + sm('One scenario'), EDITOR + '?ctx=whatif', 'Its one scenario',
      [['What-if 4', true, 'sh-wi', 'Editable']]);
    s += txt(1204, Y(416), 360, '', 'A what-if is like a scenario added to the project: its own editable assumptions and its own results, on the project’s positions. Results exist only for that one scenario.', 'line-height:18px');
    s += txt(1204, Y(498), 360, '', 'It opens as a project, with the same tabs, except the What-If tab. Its Compare tab starts with the project it came from.', 'line-height:18px');
    s += txt(1044, Y(256), 120, '', 'same positions', 'text-align:center') + txt(1044, Y(296), 120, '', 'one new scenario', 'text-align:center');
    // Compare tab
    s += box(64, Y(656), 1520, 100, 'r8 sh-cmp', '<b>Compare tab</b>, the last tab of every project and every what-if<br>Pick what to compare with: a prior project, or a what-if on the project. A what-if starts compared with the project it came from.<br>Shows only what differs: assumptions, then results. Positions are shown too when the two have different positions.', { style: 'padding:12px 20px' });
    // Shared components
    s += txt(64, Y(800), 900, 'sec', 'Shared components: the same look wherever they appear');
    s += txt(88, Y(856), 700, 'lab', 'Inside a project (view only) or a what-if (editable)');
    s += txt(908, Y(856), 640, 'lab', 'Inside the Compare tab: the same components, differences only', 'color:#1f4f75');
    s += box(88, Y(896), 232, 168, 'r8', '<b>Assumption viewer</b><br>View only: everything grayed out<br>Production, Superseded, any project', { href: VIEWER });
    s += box(336, Y(896), 232, 168, 'r8 sh-edit', '<b>Assumption editor</b><br>Same screen, cells editable<br>A Draft, or a what-if', { href: EDITOR });
    s += box(584, Y(896), 232, 168, 'r8', '<b>Position viewer</b><br>The positions for one as-of date<br>Project and what-if');
    s += box(916, Y(896), 300, 168, 'r8', '<b>Assumption change viewer</b><br>The assumption viewer in differences-only mode: was, now, change', { style: 'border-color:#4682b4' });
    s += box(1264, Y(896), 300, 168, 'r8', '<b>Position change viewer</b><br>The position viewer in differences-only mode', { style: 'border-color:#4682b4' });
    // Settings
    s += txt(88, Y(1156), 900, 'lab', 'Settings in the app: where users see and change assumption sets');
    s += box(96, Y(1196), 332, 168, 'r8', '<b>Assumption viewer or editor</b><br>With a version switcher<br>View only for Production and Historical, editor for a Draft', { href: VIEWER });
    s += box(476, Y(1196), 320, 168, 'r8 sh-prod', '<b>Production</b><br>The current approved set. Standard runs use it<br>View only, everything grayed out', { href: VIEWER + '?v=R3' });
    s += box(840, Y(1196), 320, 168, 'r8 sh-draft', "<b>Draft</b><br>Editable by its author, then submitted for a second user's approval", { href: EDITOR + '?ctx=draft' });
    s += box(1204, Y(1196), 320, 168, 'r8 sh-hist', '<b>Historical</b><br>Superseded sets, also reached from the old runs that used them<br>View only', { href: VIEWER + '?v=R2' });
    s += box(64, Y(1440), 1520, 96, 'r8', '<b>Click into any one thing</b> to open its results, assumptions and positions, in the same viewers. A what-if opens as a project with one scenario and the same tabs. The Compare tab is the same screen on a project and on a what-if.',
      { style: 'background:#1a2942;color:#fff;border-color:#1a2942;padding:16px 24px' });
    return s;
  }

  var H = Y_H();
  function Y_H() { return 1470; }

  window.mountConcept = function (root) {
    root.innerHTML = '<div class="stage" style="height:' + H + 'px">' + concept() + '</div>';
    var stage = root.firstChild;
    function fit() {
      var avail = root.clientWidth, sc = Math.max(0.75, Math.min(1, avail / 1648));
      stage.style.transform = 'scale(' + sc + ')';
      root.style.height = (H * sc) + 'px';
    }
    fit();
    window.addEventListener('resize', fit);
  };

  // "Where is this used" mini maps for the assumption pages
  function mini(kind, shapes) {
    var h = '<div class="umini ' + kind + '">';
    shapes.forEach(function (s) {
      h += '<div class="sh ' + s.cls + ' ' + (s.hi ? 'hi' : 'dim') + (s.wide ? ' wide' : '') + '"' + (s.style ? ' style="' + s.style + '"' : '') + '>' + (s.hi ? '<span class="tag">This page</span>' : '') + s.html + '</div>';
    });
    return h + '</div>';
  }
  function card(title, body, miniHtml) {
    return '<div class="ucard"><h3>' + title + '</h3>' + miniHtml + '<p>' + body + '</p></div>';
  }
  var pos = function (d) { return { cls: 'sh-pos', html: '<b>Positions</b><br>As of ' + d }; };
  var res = { cls: 'sh-res', html: '<b>Results</b>' };

  window.mountUsage = function (root, kind) {
    var h = '';
    if (kind === 'viewer') {
      h += card('Settings: Assumption Library', 'In the app settings, Production is the current approved set. Historical sets are the earlier ones it replaced. Both open in this viewer, view only, everything grayed out. Switch between them with the dropdown.',
        mini('', [{ cls: 'sh-prod', hi: true, html: '<b>Production</b><br>Current' }, { cls: 'sh-draft', html: '<b>Draft</b>' }, { cls: 'sh-hist', hi: true, html: '<b>Historical</b><br>Superseded' }]));
      h += card('A project (today\'s run)', 'Open a project and look at the assumptions behind its results. They are the Production set it was run with.',
        mini('proj', [pos('2026-12-01'), { cls: 'sh-prod', hi: true, html: '<b>Assumptions</b><br>Production' }, Object.assign({ wide: true }, res)]));
      h += card('A historical project', 'Open an earlier run and look at the superseded assumptions it used, still view only.',
        mini('hist', [pos('2026-11-30'), { cls: 'sh-sup', hi: true, html: '<b>Assumptions</b><br>Superseded' }, Object.assign({ wide: true }, res)]));
    } else if (kind === 'all') {
      h += card('Settings: a Draft', 'Enter or review assumptions across every product group at once. The default is All product groups: every tab is shown, and each lists only the accounts it applies to.',
        mini('', [{ cls: 'sh-prod', hi: true, html: '<b>Production</b><br>View only' }, { cls: 'sh-draft', hi: true, html: '<b>Draft</b><br>Editable' }, { cls: 'sh-hist', hi: true, html: '<b>Historical</b>' }]));
      h += card('A what-if', 'The same all-groups layout inside a what-if, so one change can be made across product types without switching groups.',
        mini('wi', [pos('2026-12-01'), { cls: 'sh-wi', hi: true, html: '<b>Assumptions</b><br>What-if' }, Object.assign({ wide: true }, res)]));
    } else if (kind === 'changes') {
      h += card('Compare tab: a what-if', 'Open a what-if from a project. On its Compare tab, the Assumptions tab is this view: the what-if set against the project\'s release, every assumption with the change.',
        mini('wi', [pos('2026-12-01'), { cls: 'sh-wi', hi: true, html: '<b>Assumptions</b><br>Changes' }, Object.assign({ wide: true }, res)]));
      h += card('Compare tab: a prior project', 'Today\'s run against an earlier run. The Assumptions tab is this view, with the earlier release as the 1st value.',
        mini('hist', [pos('2026-11-30'), { cls: 'sh-sup', hi: true, html: '<b>Assumptions</b><br>Changes' }, Object.assign({ wide: true }, res)]));
      h += card('Settings: Assumption Library', 'Browse any set against the one before it, with the same product groups and tables as the Assumption Tables.',
        mini('', [{ cls: 'sh-prod', hi: true, html: '<b>Production</b><br>Current' }, { cls: 'sh-draft', hi: true, html: '<b>Draft</b>' }, { cls: 'sh-hist', hi: true, html: '<b>Historical</b>' }]));
    } else {
      h += card('Settings: a Draft', 'A draft that has not been submitted is edited here. Save it, then submit it for approval by a second user. Only then can it become Production.',
        mini('', [{ cls: 'sh-prod', html: '<b>Production</b>' }, { cls: 'sh-draft', hi: true, html: '<b>Draft</b><br>Editable' }, { cls: 'sh-hist', html: '<b>Historical</b>' }]));
      h += card('A what-if', 'The what-if has an assumptions section that looks exactly the same, in edit mode. Any user can change values, with no approval. It is never part of a set a run could use.',
        mini('wi', [pos('2026-12-01'), { cls: 'sh-wi', hi: true, html: '<b>Assumptions</b><br>What-if' }, Object.assign({ wide: true }, res)]));
    }
    root.innerHTML = h;
  };
})();
