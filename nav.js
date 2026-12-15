(function () {
  var NAV = [
    { id: 'home', label: 'Home', children: [
      { id: 'overview', label: 'Overview', href: 'index.html' },
      { id: 'dictionary', label: 'Dictionary', href: 'dictionary.html' }
    ] },
    { id: 'projects', label: 'Projects', children: [
      { id: 'project', label: 'Project', href: 'project.html' },
      { id: 'projscen', label: 'Project, scenarios and what-ifs', href: 'project-scenarios.html' },
      { id: 'whatif', label: 'What-if Project', href: 'whatif-project.html' }
    ] },
    { id: 'assumptions', label: 'Assumptions', children: [
      { id: 'viewer', label: 'Assumptions Viewer', href: 'assumptions-viewer.html' },
      { id: 'editor', label: 'Assumptions Editor', href: 'assumptions-editor.html' },
      { id: 'changes', label: 'Assumptions Changes', href: 'assumptions-changes.html' },
      { id: 'all', label: 'Assumptions - Show All Concept', href: 'assumptions-all.html' }
    ] },
    { id: 'concepts', label: 'Concepts', children: [
      { id: 'naming', label: 'Header text & Naming', href: 'naming.html' },
      { id: 'proc-data', label: 'Processing a project: Data set viewing', href: 'process-dataset.html' },
      { id: 'proc-rerun', label: 'Processing a project: Running and re-running', href: 'process-rerun.html' },
      { id: 'proc-whatif', label: 'Processing a project: What-ifs when re-run', href: 'process-whatif.html' },
      { id: 'proc-reload', label: 'Processing a project: Reloading data', href: 'process-reload.html' }
    ] }
  ];
  var page = document.body.getAttribute('data-page');
  var key = function (id) { return 'ilst-proto-nav-open-' + id; };
  var open = function (id) { try { return localStorage.getItem(key(id)); } catch (e) { return null; } };
  var html = '<div class="brand"><b>ILST concepts</b><span>HTML prototype</span></div>';
  NAV.forEach(function (n) {
    if (!n.children) {
      html += '<a href="' + n.href + '" class="' + (page === n.id ? 'on' : '') + '"' + (page === n.id ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
      return;
    }
    var hasActive = n.children.some(function (c) { return c.id === page; });
    var isOpen = hasActive || open(n.id) === '1';
    html += '<button type="button" class="grp" id="grp-' + n.id + '" aria-expanded="' + isOpen + '" aria-controls="kids-' + n.id + '">' + n.label + '<span class="chev" aria-hidden="true">&#9660;</span></button>';
    html += '<div class="kids' + (isOpen ? ' open' : '') + '" id="kids-' + n.id + '">';
    n.children.forEach(function (c) {
      html += '<a href="' + c.href + '" class="' + (page === c.id ? 'on' : '') + '"' + (page === c.id ? ' aria-current="page"' : '') + '>' + c.label + '</a>';
    });
    html += '</div>';
  });
  var nav = document.getElementById('pnav');
  nav.innerHTML = html;
  NAV.forEach(function (n) {
    if (!n.children) return;
    var g = document.getElementById('grp-' + n.id);
    g.addEventListener('click', function () {
      var k = document.getElementById('kids-' + n.id);
      var o = g.getAttribute('aria-expanded') !== 'true';
      g.setAttribute('aria-expanded', o ? 'true' : 'false');
      k.classList.toggle('open', o);
      try { localStorage.setItem(key(n.id), o ? '1' : '0'); } catch (e) {}
    });
  });
})();
