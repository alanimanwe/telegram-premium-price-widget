/* ویجت قیمت لحظه‌ای یک‌پرمیوم — برای قرار دادن در سایت‌های دیگر
 * استفاده:
 * <div class="yekpremium-widget"><a href="https://yekpremium.com/">قیمت تلگرام پرمیوم از یک‌پرمیوم</a></div>
 * <script src="https://yekpremium.com/widget.js" async></script>
 * گزینه‌ها روی div: data-theme="dark" ، data-stars="0" (مخفی کردن استارز)
 */
(function () {
  var src = (document.currentScript && document.currentScript.src) || 'https://yekpremium.com/widget.js';
  var origin = src.replace(/\/widget\.js.*$/, '');
  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };

  function row(label, price, c) {
    var tr = document.createElement('div');
    tr.style.cssText = 'display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid ' + c.line;
    var a = document.createElement('span'); a.textContent = label;
    var b = document.createElement('b'); b.textContent = fa(price) + ' تومان'; b.style.color = c.accent;
    tr.appendChild(a); tr.appendChild(b);
    return tr;
  }

  function render(el, d) {
    if (el.getAttribute('data-ykp-done')) return;
    el.setAttribute('data-ykp-done', '1');
    var dark = el.getAttribute('data-theme') === 'dark';
    var c = dark ? { bg: '#16131f', text: '#ece9f5', mute: '#a59fb8', line: '#2c2640', accent: '#b794ff' }
                 : { bg: '#ffffff', text: '#1f1a2e', mute: '#6b6580', line: '#ece8f5', accent: '#7c3aed' };
    var link = el.querySelector('a');
    var box = document.createElement('div');
    box.style.cssText = 'direction:rtl;text-align:right;font-family:Vazirmatn,Tahoma,sans-serif;font-size:14px;line-height:1.6;' +
      'background:' + c.bg + ';color:' + c.text + ';border:1px solid ' + c.line + ';border-radius:14px;padding:14px 16px;max-width:360px;box-sizing:border-box';
    var h = document.createElement('div');
    h.style.cssText = 'font-weight:800;font-size:15px;margin-bottom:6px';
    h.textContent = '⭐ قیمت امروز تلگرام پرمیوم';
    box.appendChild(h);
    [[3, '۳ ماهه'], [6, '۶ ماهه'], [12, '۱۲ ماهه']].forEach(function (p) {
      if (d.premium && d.premium[p[0]]) box.appendChild(row('پرمیوم ' + p[1], d.premium[p[0]], c));
    });
    if (el.getAttribute('data-stars') !== '0' && d.stars) {
      Object.keys(d.stars).forEach(function (n) { box.appendChild(row(fa(n) + ' استارز', d.stars[n], c)); });
    }
    var f = document.createElement('div');
    f.style.cssText = 'margin-top:8px;font-size:12px;color:' + c.mute + ';display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap';
    var dt = document.createElement('span'); dt.textContent = d.date || '';
    f.appendChild(dt);
    if (link) {
      link.style.color = c.accent;
      link.style.fontWeight = '700';
      link.style.textDecoration = 'none';
      f.appendChild(link);
    } else {
      var a = document.createElement('a');
      a.href = origin + '/'; a.textContent = 'قیمت تلگرام پرمیوم از یک‌پرمیوم';
      a.style.cssText = 'color:' + c.accent + ';font-weight:700;text-decoration:none';
      f.appendChild(a);
    }
    box.appendChild(f);
    el.innerHTML = '';
    el.appendChild(box);
  }

  function run() {
    var els = document.querySelectorAll('.yekpremium-widget');
    if (!els.length) return;
    fetch(origin + '/api/widget').then(function (r) { return r.json(); }).then(function (d) {
      for (var i = 0; i < els.length; i++) render(els[i], d);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
