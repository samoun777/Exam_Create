
(function () {
  var css =
    '.uix-ov{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:16px;' +
    'background:rgba(15,25,22,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;transition:opacity .18s}' +
    '.uix-ov.on{opacity:1}' +
    '.uix-box{width:100%;max-width:340px;background:#fff;color:#1c2b2e;border-radius:18px;padding:26px 22px 20px;text-align:center;' +
    'box-shadow:0 20px 50px rgba(0,0,0,.25);transform:translateY(10px) scale(.97);transition:transform .2s;' +
    'font-family:"Inter","Segoe UI",system-ui,"Noto Sans Khmer",sans-serif}' +
    '.uix-ov.on .uix-box{transform:none}' +
    '.uix-ic{width:58px;height:58px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:#dce9e2;color:#2f5d50}' +
    '.uix-ic.ok{background:#d7f2e3;color:#1c7a4d}.uix-ic.err{background:#fbe3df;color:#b3261e}' +
    '.uix-spin{width:28px;height:28px;border:3px solid currentColor;border-right-color:transparent;border-radius:50%;animation:uixs .8s linear infinite}' +
    '@keyframes uixs{to{transform:rotate(360deg)}}' +
    '.uix-t{font-size:17px;font-weight:800;margin:0 0 4px}' +
    '.uix-s{font-size:13.5px;color:#5c655f;margin:0;word-break:break-word}' +
    '.uix-b{margin-top:18px;width:100%;min-height:44px;border:0;border-radius:12px;background:#2f5d50;color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}' +
    '.uix-b:hover{background:#1f4238}.uix-b[hidden]{display:none}' +
    '@media (max-width:560px){.uix-ov{align-items:flex-end;padding:0}' +
    '.uix-box{max-width:none;border-radius:20px 20px 0 0;padding-bottom:max(20px,env(safe-area-inset-bottom));transform:translateY(100%)}}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .uix-box{background:#1e2623;color:#e6eee9}' +
    ':root:not([data-theme="light"]) .uix-s{color:#9fb0a7}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov, ic, t, s, b, timer;
  var SVG_OK = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7"/></svg>';
  var SVG_ERR = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

  function build() {
    if (ov) return;
    ov = document.createElement('div'); ov.className = 'uix-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="uix-box"><div class="uix-ic"></div><p class="uix-t"></p><p class="uix-s"></p><button type="button" class="uix-b">OK</button></div>';
    ic = ov.querySelector('.uix-ic'); t = ov.querySelector('.uix-t'); s = ov.querySelector('.uix-s'); b = ov.querySelector('.uix-b');
    b.onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov && !b.hidden) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.parentNode && !b.hidden) close(); });
  }
  function show(kind, title, sub, canClose) {
    build(); clearTimeout(timer);
    ic.className = 'uix-ic' + (kind === 'ok' ? ' ok' : kind === 'err' ? ' err' : '');
    ic.innerHTML = kind === 'ok' ? SVG_OK : kind === 'err' ? SVG_ERR : '<div class="uix-spin"></div>';
    t.textContent = title || ''; s.textContent = sub || ''; s.hidden = !sub; b.hidden = !canClose;
    if (!ov.parentNode) { document.body.appendChild(ov); requestAnimationFrame(function () { ov.classList.add('on'); }); }
    if (canClose) b.focus();
  }
  function close() {
    clearTimeout(timer); if (!ov || !ov.parentNode) return;
    ov.classList.remove('on'); setTimeout(function () { if (ov && !ov.classList.contains('on')) ov.remove(); }, 180);
  }
  window.UI = {
    busy: function (title, sub) { show('busy', title || 'Preparing file…', sub, false); },
    done: function (name) { show('ok', 'Downloaded', name, true); timer = setTimeout(close, 3500); },
    fail: function (msg) { show('err', 'Download failed', msg || 'Please try again.', true); },
    close: close
  };
})();
