/* Dezon for Project — /business/project/
 * Chạy đúng phần logic đã mô tả trong file thiết kế (FIELDS/SECS/tier/validate),
 * markup và style lấy nguyên từ thiết kế (xem tools/dc2static.py). Không thiết kế lại.
 */
(function () {
  'use strict';

  var root = document.querySelector('.dzap');
  if (!root) { return; }

  var API = 'https://dezon.vn/wp-json/dz/v1/apply-project';

  /* ---------- dữ liệu cố định (bê nguyên từ thiết kế) ---------- */
  var FIELDS = [
    ['name', 'A', 1], ['type', 'A', 1], ['year', 'A', 1], ['status', 'A', 0], ['city', 'A', 1], ['address', 'A', 0],
    ['area', 'A', 0], ['siteArea', 'A', 0], ['floors', 'A', 0], ['budget', 'A', 0], ['desc', 'A', 0],
    /* 12/10 deck UxUi slide 8: KTS chủ trì, Email, SĐT không còn bắt buộc */
    ['company', 'B', 1], ['lead', 'B', 0], ['team', 'B', 0], ['email', 'B', 0], ['phone', 'B', 0], ['website', 'B', 0],
    ['contractors', 'D', 0], ['suppliers', 'D', 0],
    ['brands', 'G', 0],
    ['cover', 'E', 1], ['gallery', 'E', 0], ['photographer', 'E', 0], ['drawings', 'E', 0],
    ['tags', 'F', 0]
  ];
  var SECS = [['A', 'Thông tin dự án'], ['B', 'Đơn vị thiết kế'], ['D', 'Nhà thầu & nhà cung cấp'],
    ['G', 'Thương hiệu sử dụng'], ['E', 'Hình ảnh & hồ sơ'], ['F', 'Từ khóa gợi ý']];
  var TAGS = ['Hiện đại', 'Tối giản', 'Nhiệt đới', 'Đông Dương', 'Tân cổ điển', 'Công nghiệp', 'Bền vững', 'Cải tạo', 'Vật liệu địa phương'];
  var TYPES = ['Nhà ở riêng lẻ', 'Biệt thự', 'Chung cư / Căn hộ', 'Văn phòng', 'Thương mại – Bán lẻ', 'Nhà hàng – Café', 'Khách sạn – Resort', 'Giáo dục', 'Công trình công cộng', 'Công nghiệp', 'Nội thất'];
  var CITIES = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Quảng Ninh', 'Khánh Hòa', 'Lâm Đồng', 'Thừa Thiên Huế', 'Bình Dương', 'Đồng Nai', 'Bà Rịa – Vũng Tàu', 'Khác'];
  var BUDGETS = ['Dưới 2 tỷ', '2 – 5 tỷ', '5 – 20 tỷ', '20 – 100 tỷ', 'Trên 100 tỷ'];
  var YEARS = []; for (var y = 0; y < 32; y++) { YEARS.push(String(2026 - y)); }

  var THR = 80;                 // topThreshold của thiết kế
  var PARTNER_RULE = 'both';    // partnerRule của thiết kế
  var MAX_IMG = 15 * 1024 * 1024;

  /* ---------- trạng thái ---------- */
  function blankRow() { return { name: '', extra: '', phone: '' }; }
  function initial() {
    return {
      brands: [], brandInput: '', tagInput: '', customTags: [], f: {},
      contractors: [blankRow(), blankRow()], suppliers: [blankRow(), blankRow()],
      cover: null, coverFile: null, gallery: [], drawings: [], tags: [],
      consent: false, clientPrivate: false, errors: {}, submitted: false
    };
  }
  var S = initial();
  S.pinned = false; S.barHeight = 0; S.sending = false; S.sendErr = '';

  /* ---------- tính toán (bản sao renderVals của thiết kế) ---------- */
  function filled(k) {
    if (k === 'contractors' || k === 'suppliers') {
      return S[k].some(function (r) { return r.name.trim(); });
    }
    if (k === 'cover') { return !!S.cover; }
    if (k === 'gallery' || k === 'drawings' || k === 'tags' || k === 'brands') { return S[k].length > 0; }
    return !!String(S.f[k] || '').trim();
  }
  function partnersOk() {
    var c = filled('contractors'), p = filled('suppliers');
    return PARTNER_RULE === 'both' ? (c && p) : (c || p);
  }
  function go(id) {
    var el = document.getElementById(id);
    if (el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); }
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function rows(key) {
    return S[key].map(function (r, i) {
      return {
        num: pad2(i + 1), req: i === 0, name: r.name, extra: r.extra, phone: r.phone || '',
        onName: function (e) { r.name = e.target.value; S.errors.partners = undefined; },
        onExtra: function (e) { r.extra = e.target.value; S.errors.partners = undefined; },
        onPhone: function (e) { r.phone = e.target.value; S.errors.partners = undefined; },
        onRemove: function () { S[key] = S[key].length > 1 ? S[key].filter(function (_, j) { return j !== i; }) : [blankRow()]; }
      };
    });
  }

  function addBrand() {
    var t = S.brandInput.trim();
    if (!t) { return; }
    if (!S.brands.some(function (x) { return x.toLowerCase() === t.toLowerCase(); })) { S.brands.push(t); }
    S.brandInput = '';
  }
  function addTag() {
    var t = S.tagInput.trim();
    if (!t) { return; }
    if (TAGS.indexOf(t) < 0 && S.customTags.indexOf(t) < 0) { S.customTags.push(t); }
    if (S.tags.indexOf(t) < 0) { S.tags.push(t); }
    S.tagInput = '';
  }

  var on = {};
  FIELDS.forEach(function (fd) {
    on[fd[0]] = function (e) { S.f[fd[0]] = e.target.value; S.errors[fd[0]] = undefined; };
  });

  function vals() {
    var total = FIELDS.length;
    var filledCount = FIELDS.filter(function (fd) { return filled(fd[0]); }).length;
    var pct = Math.round(filledCount / total * 100);
    var need = Math.max(0, Math.ceil(THR / 100 * total) - filledCount);
    var tier = pct >= THR ? 'Ưu tiên Top' : pct >= 50 ? 'Tốt' : 'Cơ bản';
    var reqMissing = FIELDS.filter(function (fd) { return fd[2] && !filled(fd[0]); }).length + (partnersOk() ? 0 : 1);
    var v = {}; FIELDS.forEach(function (fd) { v[fd[0]] = S.f[fd[0]] == null ? '' : S.f[fd[0]]; });
    var err = {}; Object.keys(S.errors).forEach(function (k) { if (S.errors[k]) { err[k] = S.errors[k]; } });

    return {
      v: v, on: on, err: err, thr: THR, thrStr: THR + '%', total: total, filledCount: filledCount,
      pct: pct, pctStr: pct + '%', tier: tier,
      types: TYPES, cities: CITIES, budgets: BUDGETS, years: YEARS,
      descLen: (S.f.desc || '').length,
      submitted: S.submitted, editing: !S.submitted,
      nudge: need > 0 ? 'Điền trên ' + Math.ceil(THR / 100 * total) + ' trường để đạt Đề xuất trang chủ.' : 'Hồ sơ đã đạt mức Đề xuất trang chủ.',
      submitHint: S.sending ? 'Đang gửi dự án, vui lòng đợi…'
        : (reqMissing > 0 ? 'Còn ' + reqMissing + ' mục bắt buộc chưa hoàn thành' : 'Đã đủ thông tin bắt buộc'),
      partnersOk: partnersOk(), partnersNotOk: !partnersOk(),
      partnerRuleText: PARTNER_RULE === 'both' ? 'Nhập tối thiểu 1 nhà thầu và 1 nhà cung cấp' : 'Bắt buộc nhập ít nhất 1 nhà thầu hoặc 1 nhà cung cấp',
      contractorRows: rows('contractors'), supplierRows: rows('suppliers'),
      addContractor: function () { S.contractors.push(blankRow()); },
      addSupplier: function () { S.suppliers.push(blankRow()); },
      cover: S.cover, noCover: !S.cover,
      onCover: function (e) {
        var file = e.target.files[0];
        if (!file) { return; }
        if (!okImage(file)) { return; }
        if (S.cover) { URL.revokeObjectURL(S.cover); }
        S.cover = URL.createObjectURL(file); S.coverFile = file; S.errors.cover = undefined;
      },
      galleryCount: S.gallery.length,
      galleryItems: S.gallery.map(function (g, i) {
        return { url: g.url, onRemove: function () { URL.revokeObjectURL(g.url); S.gallery.splice(i, 1); } };
      }),
      onGallery: function (e) {
        Array.prototype.slice.call(e.target.files).forEach(function (f) {
          if (okImage(f)) { S.gallery.push({ url: URL.createObjectURL(f), file: f }); }
        });
        e.target.value = '';
      },
      drawingsLabel: S.drawings.length ? S.drawings.map(function (d) { return d.name; }).join(', ') : 'PDF hoặc ảnh',
      onDrawings: function (e) {
        Array.prototype.slice.call(e.target.files).forEach(function (f) {
          if (f.size > MAX_IMG) { note('Tệp "' + f.name + '" lớn hơn 15MB, vui lòng nén lại.'); return; }
          S.drawings.push({ name: f.name, file: f });
        });
        e.target.value = '';
      },
      brandInput: S.brandInput,
      onBrandInput: function (e) { S.brandInput = e.target.value; },
      onBrandKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); addBrand(); } },
      addBrand: addBrand,
      brandChips: S.brands.map(function (b, i) {
        return { label: b, remove: function () { S.brands.splice(i, 1); } };
      }),
      tagInput: S.tagInput,
      onTagInput: function (e) { S.tagInput = e.target.value; },
      onTagKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); addTag(); } },
      addTag: addTag,
      tagChips: TAGS.concat(S.customTags).map(function (t) {
        var isOn = S.tags.indexOf(t) >= 0;
        return {
          label: t, on: isOn, off: !isOn,
          toggle: function () { if (isOn) { S.tags = S.tags.filter(function (x) { return x !== t; }); } else { S.tags.push(t); } }
        };
      }),
      consent: S.consent,
      toggleConsent: function () { S.consent = !S.consent; S.errors.consent = undefined; },
      clientPrivate: S.clientPrivate,
      toggleClientPrivate: function () { S.clientPrivate = !S.clientPrivate; },
      secs: SECS.map(function (sc) {
        var fs = FIELDS.filter(function (x) { return x[1] === sc[0]; });
        var n = fs.filter(function (fd) { return filled(fd[0]); }).length;
        return {
          title: sc[1], filled: n, total: fs.length, done: n === fs.length, notDone: n !== fs.length,
          go: function () { go('s-' + sc[0]); }
        };
      }),
      barPos: S.pinned ? 'fixed' : 'relative',
      barH: S.pinned ? S.barHeight + 'px' : 'auto',
      barShadow: S.pinned ? 'rgba(10,10,10,0.08) 0px 8px 20px 0px' : 'none',
      goForm: function () { go('s-A'); },
      submit: submit,
      reset: function () {
        S = initial(); S.pinned = false; S.barHeight = 0; S.sending = false; S.sendErr = '';
        window.scrollTo({ top: 0 });
      }
    };
  }

  function okImage(f) {
    if (!/^image\//.test(f.type)) { note('Tệp "' + f.name + '" không phải ảnh.'); return false; }
    if (f.size > MAX_IMG) { note('Ảnh "' + f.name + '" lớn hơn 15MB, vui lòng nén lại.'); return false; }
    return true;
  }

  /* ---------- bộ dựng: đọc móc data-* do dc2static sinh ra ---------- */
  var V = null, refs = {};

  function get(scope, key) {
    var parts = key.split('.'), srcs = scope ? [scope, V, V.v] : [V, V.v];
    for (var i = 0; i < srcs.length; i++) {
      var cur = srcs[i], ok = true;
      for (var j = 0; j < parts.length; j++) {
        if (cur != null && typeof cur === 'object' && parts[j] in cur) { cur = cur[parts[j]]; }
        else { ok = false; break; }
      }
      if (ok) { return cur; }
    }
    return undefined;
  }
  function interp(str, scope) {
    return str.replace(/\$\{([\w.]+)\}/g, function (_, k) {
      var x = get(scope, k);
      return x == null ? '' : String(x);
    });
  }
  function text(x) { return x == null ? '' : String(x); }

  function bind(el, scope) {
    var a;
    if ((a = el.getAttribute('data-ref'))) { refs[a] = el; }
    if ((a = el.getAttribute('data-options')) && !el.__opts) {
      el.__opts = 1;
      (get(scope, a) || []).forEach(function (o) {
        var op = document.createElement('option');
        op.value = o; op.textContent = o; el.appendChild(op);
      });
    }
    if ((a = el.getAttribute('data-txt')) !== null) {
      var t = text(get(scope, a));
      if (el.textContent !== t) { el.textContent = t; }
    }
    if ((a = el.getAttribute('data-style'))) { el.setAttribute('style', interp(a, scope)); }
    if ((a = el.getAttribute('data-if')) !== null) {
      /* thẻ bọc của dc2static có style="display:contents" — style inline thắng [hidden] của trình duyệt,
         nên phải đặt display trực tiếp, không chỉ dựa vào thuộc tính hidden. */
      var show = !!get(scope, a);
      el.hidden = !show;
      el.style.display = show ? 'contents' : 'none';
    }
    if ((a = el.getAttribute('data-checked'))) { el.checked = !!get(scope, a); }
    if ((a = el.getAttribute('data-val'))) { el.value = text(get(scope, a)); }
    if ((a = el.getAttribute('data-field'))) {
      var val = text(get(scope, a));
      if (el.value !== val && el !== document.activeElement) { el.value = val; }
    }
    for (var i = 0; i < el.attributes.length; i++) {
      var n = el.attributes[i].name;
      if (n.indexOf('data-attr-') === 0) { el.setAttribute(n.slice(10), interp(el.attributes[i].value, scope)); }
    }
  }

  function walk(el, scope) {
    if (el.hasAttribute('data-for')) { renderFor(el, scope); return; }
    bind(el, scope);
    var kids = el.children;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].tagName !== 'TEMPLATE') { walk(kids[i], scope); }
    }
  }

  function renderFor(host, scope) {
    var arr = get(scope, host.getAttribute('data-for')) || [];
    if (!host.__tpl) { host.__tpl = host.querySelector('template[data-tpl]'); host.__kids = []; }
    var kids = host.__kids;
    while (kids.length > arr.length) {
      kids.pop().forEach(function (n) { n.remove(); });
    }
    while (kids.length < arr.length) {
      var frag = host.__tpl.content.cloneNode(true);
      var nodes = Array.prototype.slice.call(frag.children);
      host.appendChild(frag);
      kids.push(nodes);
    }
    arr.forEach(function (item, i) {
      kids[i].forEach(function (n) { n.__scope = item; walk(n, item); });
    });
  }

  function render() {
    V = vals();
    walk(root, null);
    var btn = root.querySelector('[data-on-click="submit"]');
    if (btn) {
      if (!btn.__label) { btn.__label = btn.textContent; }
      btn.textContent = S.sending ? 'Đang gửi…' : btn.__label;
      btn.disabled = !!S.sending;
      btn.style.opacity = S.sending ? '.6' : '';
      noteBox(btn).textContent = S.sendErr || '';
      noteBox(btn).style.display = S.sendErr ? 'block' : 'none';
    }
  }

  /* hộp báo lỗi khi gửi — thiết kế không có sẵn nên dựng bằng JS, không sửa file thiết kế */
  function noteBox(btn) {
    var wrap = btn.parentElement;
    if (!wrap.__note) {
      var d = document.createElement('div');
      d.style.cssText = 'flex:1 1 100%;font-size:13.5px;color:#C4320A';
      wrap.appendChild(d);
      wrap.__note = d;
    }
    return wrap.__note;
  }
  function note(msg) { S.sendErr = msg; }

  /* ---------- sự kiện ---------- */
  function scopeOf(el) {
    for (var n = el; n && n !== root; n = n.parentElement) { if (n.__scope) { return n.__scope; } }
    return null;
  }
  function fire(e, name) {
    var el = e.target.closest ? e.target.closest('[data-on-' + name + ']') : null;
    if (!el || !root.contains(el)) { return; }
    var fn = get(scopeOf(el), el.getAttribute('data-on-' + name));
    if (typeof fn === 'function') { fn(e); render(); }
  }
  root.addEventListener('click', function (e) { fire(e, 'click'); });
  root.addEventListener('keydown', function (e) { fire(e, 'keydown'); });
  root.addEventListener('input', function (e) {
    if (e.target.type !== 'file' && e.target.type !== 'checkbox') { fire(e, 'change'); }
  });
  root.addEventListener('change', function (e) {
    if (e.target.type === 'file' || e.target.type === 'checkbox') { fire(e, 'change'); }
  });

  /* ---------- thanh tiến độ dán trên ---------- */
  function onScroll() {
    var slot = refs.barSlot, bar = refs.barEl;
    if (!slot || !bar) { return; }
    var pinned = slot.getBoundingClientRect().top <= 0;
    if (pinned !== S.pinned) { S.pinned = pinned; S.barHeight = bar.offsetHeight; render(); }
  }
  document.addEventListener('scroll', onScroll, true);
  window.addEventListener('resize', onScroll);

  /* ---------- gửi ---------- */
  function payload() {
    var d = { honey: '' };
    FIELDS.forEach(function (fd) {
      var k = fd[0];
      if (['contractors', 'suppliers', 'brands', 'cover', 'gallery', 'drawings', 'tags'].indexOf(k) < 0) {
        d[k] = S.f[k] == null ? '' : String(S.f[k]);
      }
    });
    d.contractors = S.contractors.filter(function (r) { return r.name.trim(); });
    d.suppliers = S.suppliers.filter(function (r) { return r.name.trim(); });
    d.brands = S.brands;
    d.tags = S.tags;
    d.photographer = S.f.photographer || '';
    d.clientPrivate = S.clientPrivate ? 1 : 0;
    d.consent = S.consent ? 1 : 0;
    d.pct = V ? V.pct : 0;
    d.tier = V ? V.tier : '';
    d.page = location.href;
    return d;
  }

  function post(url, body, json) {
    return fetch(url, {
      method: 'POST',
      headers: json ? { 'Content-Type': 'application/json' } : undefined,
      body: json ? JSON.stringify(body) : body,
      credentials: 'omit'
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || j.code) { throw new Error(j.message || ('Lỗi ' + r.status)); }
        return j;
      });
    });
  }

  function sendFile(id, token, kind, file, name) {
    var fd = new FormData();
    fd.append('id', id); fd.append('token', token); fd.append('kind', kind);
    fd.append('file', file, name || file.name);
    return post(API + '-file', fd, false);
  }

  function submit() {
    var err = {};
    FIELDS.forEach(function (fd) {
      if (fd[2] && !filled(fd[0])) {
        err[fd[0]] = fd[0] === 'cover' ? 'Vui lòng tải ảnh đại diện' : 'Vui lòng điền trường này';
      }
    });
    if (S.f.email && !/^\S+@\S+\.\S+$/.test(S.f.email)) { err.email = 'Email chưa đúng định dạng'; }
    if (!partnersOk()) {
      err.partners = PARTNER_RULE === 'both'
        ? 'Vui lòng nhập ít nhất 1 nhà thầu và 1 nhà cung cấp.'
        : 'Vui lòng nhập ít nhất 1 nhà thầu hoặc 1 nhà cung cấp.';
    }
    if (!S.consent) { err.consent = 'Vui lòng xác nhận để gửi dự án'; }
    S.errors = err;

    var keys = Object.keys(err);
    if (keys.length) {
      var first = null;
      FIELDS.forEach(function (fd) { if (!first && err[fd[0]]) { first = fd; } });
      var sec = first ? first[1] : (err.partners ? 'D' : null);
      if (sec) { go('s-' + sec); } else { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }
      return;
    }
    if (S.sending) { return; }

    S.sending = true; S.sendErr = '';
    post(API, payload(), true)
      .then(function (r) {
        var chain = Promise.resolve();
        if (S.coverFile) { chain = chain.then(function () { return sendFile(r.id, r.token, 'cover', S.coverFile); }); }
        S.gallery.forEach(function (g) {
          chain = chain.then(function () { return sendFile(r.id, r.token, 'gallery', g.file); });
        });
        S.drawings.forEach(function (d) {
          chain = chain.then(function () { return sendFile(r.id, r.token, 'drawing', d.file, d.name); });
        });
        return chain.then(function () { return post(API + '-done', { id: r.id, token: r.token }, true); });
      })
      .then(function () {
        S.sending = false; S.submitted = true; S.sendErr = '';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(function (e) {
        S.sending = false;
        var m = e && e.message ? e.message : '';
        if (!m || /fetch|network|load failed/i.test(m)) { m = 'Không kết nối được máy chủ'; }
        S.sendErr = m + ' — vui lòng thử lại, hoặc gửi trực tiếp qua support@dezon.vn.';
        render();
      });
  }

  render();
  onScroll();
})();
