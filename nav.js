// Shared top nav bar (same look as index.html).
// Shown only when a page is opened on its own, not inside index.html's tabs.
(function(){
  if (window.self !== window.top) return;
  var file = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').replace('.html','');
  var page = { 'luckydraw': 'lucky', 'luckydraw-gift': 'gift' }[file] || file;
  var items = [
    ['exam','Exam Create','Exam','<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>'],
    ['award','Monthly Top Student','Monthly','<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>'],
    ['phonics','Phonics Top Student','Phonics','<path d="M12 2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 16.8 6.1 20l1.3-6.5L2.5 8.9l6.6-.8z"/>'],
    ['parttime','Part-time Top Student','Part-time','<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'],
    ['score','Score Sheet','Score','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>'],
    ['lucky','Lucky Draw','Wheel','<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>','games'],
    ['gift','Lucky Draw Gift','Gift','<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>','games']
  ];
  var groups = [
    ['docs','Documents','exam','<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'],
    ['games','Games','lucky','<rect x="2" y="7" width="20" height="12" rx="4"/><path d="M7 11v4M5 13h4"/><circle cx="15.5" cy="12" r="1"/><circle cx="18" cy="14.5" r="1"/>']
  ];
  var cur = 'docs';
  items.forEach(function(it){ if (it[0] === page && it[4]) cur = it[4]; });
  var css = '.sitenav{height:48px;background:#13302a;display:flex;align-items:center;gap:6px;padding:0 14px;overflow-x:auto;white-space:nowrap;border-bottom:1px solid rgba(255,255,255,.12);box-sizing:border-box;font-family:"Inter","Segoe UI",system-ui,sans-serif;position:relative;z-index:900}'
    + '.sitenav a{color:#cfe0d8;text-decoration:none;font-weight:700;font-size:13.5px;line-height:1;padding:10px 16px;border-radius:8px;display:inline-flex;align-items:center;gap:7px;transition:background .15s,color .15s}'
    + '.sitenav a:hover{background:rgba(255,255,255,.1);color:#fff}'
    + '.sitenav a.active{background:#fff;color:#1f4238}'
    + '.sitenav svg{flex-shrink:0}.sitenav .sm{display:none}'
    + '@media (max-width:720px){.sitenav{padding:0 8px;gap:4px}.sitenav a{flex:1;justify-content:center;padding:9px 6px;font-size:12.5px;gap:5px}.sitenav .lg{display:none}.sitenav .sm{display:inline}}'
    + '.sitenav .grps{display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:rgba(255,255,255,.08);flex-shrink:0}'
    + '.sitenav .grps a{padding:8px 12px;font-size:12.5px;gap:6px}.sitenav .grps a.on{background:#3f7a69;color:#fff}'
    + '.sitenav .sep{width:1px;height:24px;margin:0 6px;background:rgba(255,255,255,.18);flex-shrink:0}'
    + '@media (max-width:720px){.sitenav{height:auto;min-height:96px;flex-wrap:wrap;align-content:center;row-gap:6px;padding:6px 8px}.sitenav .grps{width:100%}.sitenav .grps a{flex:1;justify-content:center}.sitenav .sep{display:none}}'
    + '@media (max-width:360px){.sitenav svg{display:none}}';
  var style = document.createElement('style'); style.textContent = css;
  document.head.appendChild(style);
  var nav = document.createElement('nav');
  nav.className = 'sitenav'; nav.setAttribute('aria-label','Main sections');
  var icon = function(p){ return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  nav.innerHTML = '<div class="grps">' + groups.map(function(g){
    return '<a href="index.html#' + g[2] + '"' + (g[0] === cur ? ' class="on"' : '') + '>' + icon(g[3]) + g[1] + '</a>';
  }).join('') + '</div><span class="sep"></span>' + items.filter(function(it){ return (it[4] || 'docs') === cur; }).map(function(it){
    return '<a href="index.html#' + it[0] + '"' + (it[0] === page ? ' class="active" aria-current="page"' : '') + '>'
      + '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + it[3] + '</svg>'
      + '<span class="lg">' + it[1] + '</span><span class="sm">' + it[2] + '</span></a>';
  }).join('');
  function add(){ document.body.insertBefore(nav, document.body.firstChild); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
