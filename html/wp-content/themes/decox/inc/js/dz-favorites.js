/**
 * Dezon Favorites — thả tim ảnh (kiểu Instagram).
 * - localStorage dz_favs (giữ ~13 tháng client).
 * - >5 ảnh + chưa đăng nhập → gợi ý đăng nhập để lưu lâu dài (đồng bộ server).
 * - Mỗi lần tim → gửi event type='favorite' (vào bảng tracking → Dezon Insight).
 * - Đăng nhập → đồng bộ server (cross-device).
 */
(function () {
    'use strict';
    var KEY = 'dz_favs', GATE = 0, DZ = window.dzFav || {};
    /* Cao Hưng chốt 09/09: "Bắt đăng nhập từ tim đầu tiên" — trước đây cho lưu 5 ảnh
       trên máy rồi mới chặn. GATE = 0 nghĩa là chặn ngay tim thứ nhất, khớp với bên shop. */
    /* wp_localize_script đưa mọi giá trị sang chuỗi nên loggedIn về đây là "0",
       mà "0" là chuỗi khác rỗng tức luôn đúng — cửa chặn 5 ảnh xưa nay không
       hề chạy, còn khách vãng lai vẫn bắn AJAX đồng bộ. Ép về số một lần. */
    var LOGGED = +DZ.loggedIn === 1;

    function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
    function store(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} updateCount(); }
    function has(img) { return load().some(function (x) { return x.img === img; }); }

    function updateCount() {
        var n = load().length;
        document.querySelectorAll('[data-dz-fav-count]').forEach(function (el) {
            el.textContent = n; el.style.display = n ? '' : 'none';
        });
    }

    // Trái tim CÂN XỨNG qua trục x=12 (2 thuỳ ở 7.5 và 16.5, hai mép 2 và 22) — deck UxUi.
    var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

    function toggle(it, btn) {
        var a = load(), i = a.findIndex(function (x) { return x.img === it.img; }), added;
        if (i >= 0) {
            a.splice(i, 1); added = false;
        } else {
            // CHẶN: chưa đăng nhập + đã đủ 5 ảnh → bắt đăng nhập, KHÔNG thêm.
            if (!LOGGED && a.length >= GATE) { showGate(); return; }
            it.t = Date.now(); a.unshift(it); added = true;
        }
        store(a);
        if (btn) btn.classList.toggle('is-fav', added);
        if (window.dezonTrack) window.dezonTrack({
            type: 'favorite', id: parseInt(it.projId || 0, 10) || 0, title: it.title || '',
            roomSlug: it.room || '', roomName: it.roomName || '', catSlug: it.cat || '', catName: it.catName || '', img: it.img
        });
        if (LOGGED && DZ.ajaxUrl) syncServer(it, added);
    }

    function syncServer(it, added) {
        var b = new URLSearchParams();
        b.append('action', 'dz_fav_save'); b.append('op', added ? 'add' : 'del');
        b.append('img', it.img); b.append('thumb', it.thumb || ''); b.append('title', it.title || ''); b.append('proj', it.proj || ''); b.append('type', it.type || 'image');
        try { fetch(DZ.ajaxUrl, { method: 'POST', body: b, credentials: 'same-origin', keepalive: true }).catch(function () {}); } catch (e) {}
    }

    /* ---------- gắn nút tim lên ảnh gallery ---------- */
    function inject(root) {
        (root || document).querySelectorAll('a[data-dz-room] img, a[data-dz-cat] img').forEach(function (img) {
            var a = img.closest('a'); if (!a) return;
            // KHÔNG thả tim trên room card /phong-du-an/ (ảnh giờ link tới DỰ ÁN, không phải ảnh) — tránh chặn click.
            if (a.classList.contains('room-card-main') || a.classList.contains('room-card-hidden')) return;
            // Room card giờ link tới TRANG DỰ ÁN (không phải ảnh) -> KHÔNG thả tim ở đây (tránh lưu sai URL + vướng click).
            if (a.classList.contains('room-card-main') || a.classList.contains('room-card-hidden')) return;
            // Gắn nút vào CARD (.item_post), ngoài <figure> (figure có mask + tạo stacking context
            // làm nút bị mờ góc & bị .post_cate z-index:5 đè). Fallback figure/a.
            var host = a.closest('figure') || a.closest('.item_post') || a; // figure = vùng ẢNH → tim ở góc ảnh
            if (host.getAttribute('data-dz-fav') === '1') return;
            host.setAttribute('data-dz-fav', '1'); host.classList.add('dz-has-fav');
            if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
            var imgUrl = a.getAttribute('href') || img.currentSrc || img.src || '';
            var btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'dz-fav-btn' + (has(imgUrl) ? ' is-fav' : '');
            btn.setAttribute('aria-label', 'Yêu thích'); btn.innerHTML = HEART; btn.dataset.dzImg = imgUrl;
            btn.addEventListener('click', function (e) {
                e.preventDefault(); e.stopPropagation();
                toggle({
                    img: imgUrl, thumb: img.getAttribute('src') || imgUrl,
                    title: a.getAttribute('data-dz-title') || '', proj: a.getAttribute('data-dz-proj') || '',
                    projId: a.getAttribute('data-dz-proj-id') || 0,
                    room: a.getAttribute('data-dz-room') || '', roomName: a.getAttribute('data-dz-roomname') || '',
                    cat: a.getAttribute('data-dz-cat') || '', catName: a.getAttribute('data-dz-catname') || ''
                }, btn);
            });
            host.appendChild(btn);
        });

        /* Card dự án (figure.project-slide-wrapper) — homepage/listing/related: thả tim ảnh bìa dự án */
        (root || document).querySelectorAll('figure.project-slide-wrapper').forEach(function (fig) {
            if (fig.getAttribute('data-dz-fav') === '1') return;
            if (fig.querySelector('.dz-ent-heart, [data-dz-fav]')) { fig.setAttribute('data-dz-fav', '1'); return; } // card da co tim du an -> khoi chen tim anh trung
            var img = fig.querySelector('img'); if (!img) return;
            var imgUrl = img.getAttribute('data-src') || img.currentSrc || img.getAttribute('src') || '';
            if (!imgUrl || imgUrl.indexOf('data:image') === 0) return;
            var card = fig.closest('.item_post') || fig.parentElement;
            var link = (card && card.querySelector('a[href*="/du-an/"]')) || fig.querySelector('a[href]');
            var titleEl = card && card.querySelector('h2,h3,h4,.item_title,figcaption,.title');
            fig.setAttribute('data-dz-fav', '1'); fig.classList.add('dz-has-fav');
            if (getComputedStyle(fig).position === 'static') fig.style.position = 'relative';
            var btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'dz-fav-btn' + (has(imgUrl) ? ' is-fav' : '');
            btn.setAttribute('aria-label', 'Yêu thích'); btn.innerHTML = HEART; btn.dataset.dzImg = imgUrl;
            btn.addEventListener('click', function (e) {
                e.preventDefault(); e.stopPropagation();
                toggle({
                    img: imgUrl, thumb: img.getAttribute('src') || imgUrl,
                    title: titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || ''),
                    proj: link ? link.getAttribute('href') : ''
                }, btn);
            });
            fig.appendChild(btn);
        });
    }

    /* ---------- toast gate đăng nhập ---------- */
    var gateAt = 0;
    function showGate() {
        if (Date.now() - gateAt < 6000) return; // throttle, hiện lại sau 6s
        gateAt = Date.now();
        var ex = document.querySelector('.dzfav-modal'); if (ex) ex.remove();
        /* deck UxUi 07/09 slide 24: đổi từ toast góc màn hình sang popup giữa màn hình,
           vì toast dễ bị bỏ qua mà đây là lúc cần khách dừng lại và đăng nhập. */
        var back = DZ.loginUrl || '/?trigger_sso=1';
        try { back += (back.indexOf('?') < 0 ? '?' : '&') + 'return_after=' + encodeURIComponent(location.href); } catch (e) {}
        var t = document.createElement('div');
        t.className = 'dzfav-modal';
        t.innerHTML = '<div class="dzfav-modal__backdrop"></div>'
            + '<div class="dzfav-modal__box" role="dialog" aria-modal="true" aria-label="Yêu cầu đăng nhập">'
            + '<div class="dzfav-modal__heart">\u2764\uFE0F</div>'
            + '<h3 class="dzfav-modal__h">Đăng nhập để lưu yêu thích</h3>'
            + '<p class="dzfav-modal__p">Đăng nhập để lưu ảnh yêu thích và xem lại trên mọi thiết bị.</p>'
            + '<a class="dzfav-modal__go" href="' + back + '">Đăng nhập</a>'
            + '<button type="button" class="dzfav-modal__x">Để sau</button>'
            + '</div>';
        document.body.appendChild(t);
        function closeGate() { t.remove(); document.removeEventListener('keydown', onGateKey); }
        function onGateKey(ev) { if (ev.key === 'Escape') closeGate(); }
        t.querySelector('.dzfav-modal__x').onclick = closeGate;
        t.querySelector('.dzfav-modal__backdrop').onclick = closeGate;
        document.addEventListener('keydown', onGateKey);
    }

    /* ---------- trang Yêu thích ---------- */
    var FAV_TABS = [
        { k: 'image', label: 'Ảnh' }, { k: 'project', label: 'Dự án' }, { k: 'studio', label: 'Studio' },
        { k: 'brand', label: 'Thương hiệu' }, { k: 'supplier', label: 'Nhà cung cấp' }, { k: 'creator', label: 'Creator' }, { k: 'product', label: 'Sản phẩm' }
    ];
    function favEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function renderFavPage() {
        var box = document.getElementById('dz-fav-page'); if (!box) return;
        function paint() {
            var a = load();
            if (!a.length) { box.innerHTML = '<p class="dz-fav-empty">Chưa có mục yêu thích. Thả tim ❤️ trên ảnh, dự án, studio, thương hiệu, nhà cung cấp... để lưu vào đây.</p>'; return; }
            var by = {}; a.forEach(function (x) { var t = x.type || 'image'; (by[t] = by[t] || []).push(x); });
            var present = FAV_TABS.filter(function (t) { return (by[t.k] || []).length; });
            var stats = '<div class="dz-fav-stats">' + present.map(function (t) { return '<div class="dz-fav-stat"><b>' + by[t.k].length + '</b><span>' + t.label + '</span></div>'; }).join('') + '</div>';
            var nav = '<div class="dz-fav-tabs"><button class="dz-fav-tab is-active" data-t="all">Tất cả <i>' + a.length + '</i></button>' + present.map(function (t) { return '<button class="dz-fav-tab" data-t="' + t.k + '">' + t.label + ' <i>' + by[t.k].length + '</i></button>'; }).join('') + '</div>';
            box.innerHTML = stats + nav + '<div class="dz-fav-body"></div>';
            var body = box.querySelector('.dz-fav-body');
            function grid(items) {
                body.innerHTML = '<div class="dz-fav-grid">' + items.map(function (x) {
                    var link = x.proj || x.img;
                    return '<figure class="dz-fav-item"><a href="' + favEsc(link) + '"><img src="' + favEsc(x.thumb || x.img) + '" loading="lazy" alt="' + favEsc(x.title) + '"></a>'
                        + '<button class="dz-fav-rm" data-img="' + favEsc(x.img) + '" aria-label="Bỏ yêu thích">&times;</button>'
                        + (x.title ? '<figcaption>' + favEsc(x.title) + '</figcaption>' : '') + '</figure>';
                }).join('') + '</div>';
                body.querySelectorAll('.dz-fav-rm').forEach(function (b) {
                    b.onclick = function () { var arr = load().filter(function (y) { return y.img !== b.getAttribute('data-img'); }); store(arr); paint(); };
                });
                body.querySelectorAll('.dz-fav-item img').forEach(function (im) {
                    im.addEventListener('error', function () {
                        this.onerror = null; var fig = this.closest('.dz-fav-item'); if (!fig) return;
                        fig.classList.add('dz-fav-noimg'); this.style.display = 'none';
                        var cap = fig.querySelector('figcaption');
                        var ph = document.createElement('span'); ph.className = 'dz-fav-ph'; ph.textContent = cap ? cap.textContent : '';
                        this.parentNode.appendChild(ph); if (cap) cap.style.display = 'none';
                    }, { once: true });
                });
            }
            grid(a);
            box.querySelectorAll('.dz-fav-tab').forEach(function (tab) {
                tab.onclick = function () {
                    box.querySelectorAll('.dz-fav-tab').forEach(function (t) { t.classList.toggle('is-active', t === tab); });
                    var k = tab.getAttribute('data-t');
                    grid(k === 'all' ? a : (by[k] || []));
                };
            });
        }
        paint();
    }

    /* ---------- nút tim trong FANCYBOX (xem ảnh phóng to) ---------- */
    function fbFromApi() { // Fancybox v5 API → slide hiện tại + triggerEl (chắc chắn)
        var F = window.Fancybox, s = null;
        if (F && F.getInstance) { var inst = F.getInstance(); if (inst && inst.getSlide) s = inst.getSlide(); }
        if (!s) return null;
        if (s.type && s.type !== 'image') return null; // video/iframe → không tim
        var a = s.triggerEl || null, src = (a && a.getAttribute('href')) || s.src || '';
        if (!src) return null;
        return mk(src, s.thumbSrc || src, a);
    }
    function fbFromDom() { // fallback
        var sel = document.querySelector('.fancybox__slide.is-selected') || document.querySelector('.fancybox__slide');
        if (!sel) return null;
        var im = sel.querySelector('img'), src = im ? (im.currentSrc || im.getAttribute('src') || '') : '';
        if (!src) return null;
        var base = src.split('/').pop().split('?')[0], a = null, links = document.querySelectorAll('a[data-fancybox]');
        for (var i = 0; i < links.length; i++) { var h = links[i].getAttribute('href') || ''; if (h === src || h.split('/').pop().split('?')[0] === base) { a = links[i]; break; } }
        return mk(a ? (a.getAttribute('href') || src) : src, src, a);
    }
    function mk(img, thumb, a) {
        return {
            img: img, thumb: thumb,
            title: a ? (a.getAttribute('data-dz-title') || '') : '', proj: a ? (a.getAttribute('data-dz-proj') || '') : '',
            projId: a ? (a.getAttribute('data-dz-proj-id') || 0) : 0,
            room: a ? (a.getAttribute('data-dz-room') || '') : '', roomName: a ? (a.getAttribute('data-dz-roomname') || '') : '',
            cat: a ? (a.getAttribute('data-dz-cat') || '') : '', catName: a ? (a.getAttribute('data-dz-catname') || '') : ''
        };
    }
    function fbCurrent() { return fbFromApi() || fbFromDom(); }

    var fbBtn = null;
    function fbGetBtn() {
        if (fbBtn) return fbBtn;
        fbBtn = document.createElement('button');
        fbBtn.type = 'button'; fbBtn.className = 'dz-fav-fb-btn'; fbBtn.setAttribute('aria-label', 'Yêu thích'); fbBtn.innerHTML = HEART;
        // Mobile: chặn fancybox hiểu chạm-nút thành vuốt/pan (nuốt mất tap).
        ['touchstart', 'pointerdown', 'mousedown'].forEach(function (ev) {
            fbBtn.addEventListener(ev, function (e) { e.stopPropagation(); }, true);
        });
        var fire = function (e) {
            e.preventDefault(); e.stopPropagation();
            if (fbBtn.__busy) return; fbBtn.__busy = 1; setTimeout(function () { fbBtn.__busy = 0; }, 350); // chống double (touch+click)
            var cur = fbCurrent(); if (!cur) return;
            toggle(cur, null); fbBtn.classList.toggle('is-fav', has(cur.img));
        };
        fbBtn.addEventListener('click', fire, true);
        fbBtn.addEventListener('touchend', fire, true); // mobile: tap chắc chắn
        return fbBtn;
    }
    function fbEnsure() {
        var c = document.querySelector('.fancybox__container'); if (!c) return;
        var bar = c.querySelector('.fancybox__toolbar__column.is-right') || c.querySelector('.fancybox__toolbar') || c;
        var btn = fbGetBtn();
        document.querySelectorAll('.dz-fav-fb-btn').forEach(function (b) { if (b !== btn) b.remove(); }); // chỉ giữ 1 nút
        if (btn.parentNode !== bar) bar.insertBefore(btn, bar.firstChild);
        var cur = fbCurrent();
        if (!cur) { btn.style.display = 'none'; } else { btn.style.display = ''; btn.classList.toggle('is-fav', has(cur.img)); }
    }
    function fbBoot() {
        var run = function () { clearTimeout(window.__dzFb); window.__dzFb = setTimeout(function () { if (document.querySelector('.fancybox__container')) fbEnsure(); }, 60); };
        new MutationObserver(run).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    /* ---------- DOUBLE-TAP thả tim trong fancybox (mobile, kiểu IG/FB) ---------- */
    function fbHeartPop() {
        var slide = document.querySelector('.fancybox__slide.is-selected') || document.querySelector('.fancybox__slide');
        if (!slide) return;
        if (getComputedStyle(slide).position === 'static') slide.style.position = 'relative';
        var p = document.createElement('span'); p.className = 'dz-tap-heart';
        p.innerHTML = '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
        slide.appendChild(p);
        requestAnimationFrame(function () { p.classList.add('go'); });
        setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 870);
    }
    var fbLastTap = { t: 0, x: 0, y: 0 };
    function fbInSlide(tgt) {
        return !!(tgt && tgt.closest && tgt.closest('.fancybox__slide')
            && !tgt.closest('.fancybox__toolbar') && !tgt.closest('.fancybox__thumbs')
            && !tgt.closest('button') && !tgt.closest('a'));
    }
    function fbDoFav() {
        var cur = fbCurrent(); if (!cur) return;
        if (!has(cur.img)) toggle(cur, null);
        if (has(cur.img)) fbHeartPop();
        var b = document.querySelector('.dz-fav-fb-btn'); if (b) b.classList.toggle('is-fav', has(cur.img));
    }
    function fbTapStart(e) {
        if (!document.querySelector('.fancybox__container')) return;
        if (e.pointerType && e.pointerType !== 'touch') return;
        if (!fbInSlide(e.target)) return;
        var pt = e.changedTouches ? e.changedTouches[0] : e;
        var t = Date.now(), x = pt.clientX || 0, y = pt.clientY || 0;
        var dt = t - fbLastTap.t, d = Math.abs(x - fbLastTap.x) + Math.abs(y - fbLastTap.y);
        if (dt > 40 && dt < 330 && d < 60) {
            try { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); } catch (x2) {}
            fbLastTap.t = 0;
            var upEv = window.PointerEvent ? 'pointerup' : 'touchend';
            var sw = function (ev) { try { ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (x3) {} document.removeEventListener(upEv, sw, true); };
            document.addEventListener(upEv, sw, true);
            fbDoFav();
        } else {
            fbLastTap = { t: t, x: x, y: y };
        }
    }
    (function () {
        var downEv = window.PointerEvent ? 'pointerdown' : 'touchstart';
        document.addEventListener(downEv, fbTapStart, true);
    })();

    // API công khai cho UI khác (vd Feed) dùng chung kho favorites + gate 5 ảnh + tracking.
    window.DZFav = {
        toggle: function (it) { toggle(it, null); return has(it.img); },
        has: function (img) { return has(img); },
        count: function () { return load().length; }
    };

    // Đồng bộ favorites từ server về localStorage (mọi trang) khi đã đăng nhập → badge + tim đúng cross-device.
    function refreshHearts() {
        document.querySelectorAll('.dz-fav-btn[data-dz-img]').forEach(function (b) { b.classList.toggle('is-fav', has(b.dataset.dzImg)); });
        document.querySelectorAll('[data-dz-fav][data-fav-img]').forEach(function (b) { b.classList.toggle('is-fav', has(b.getAttribute('data-fav-img'))); });
    }
    function wireEntityHearts(root) {
        (root || document).querySelectorAll('[data-dz-fav]:not([data-dz-fav-w])').forEach(function (btn) {
            btn.setAttribute('data-dz-fav-w', '1');
            var im = btn.getAttribute('data-fav-img') || '';
            if (im) btn.classList.toggle('is-fav', has(im));
            btn.addEventListener('click', function (e) {
                e.preventDefault(); e.stopPropagation();
                var it = { type: btn.getAttribute('data-fav-type') || 'image', img: btn.getAttribute('data-fav-img') || '', title: btn.getAttribute('data-fav-title') || '', proj: btn.getAttribute('data-fav-url') || '', thumb: btn.getAttribute('data-fav-thumb') || btn.getAttribute('data-fav-img') || '' };
                if (!it.img) return;
                toggle(it, null); btn.classList.toggle('is-fav', has(it.img));
            });
        });
    }
    function mergeServer(cb) {
        if (!DZ.loggedIn || !DZ.ajaxUrl) { if (cb) cb(); return; }
        fetch(DZ.ajaxUrl + '?action=dz_fav_list', { credentials: 'same-origin' }).then(function (r) { return r.json(); })
            .then(function (res) {
                if (res && res.success && Array.isArray(res.data)) {
                    var cur = load(), idx = {}, changed = false;
                    cur.forEach(function (x, i) { idx[x.img] = i; });
                    res.data.forEach(function (x) {
                        if (!x || !x.img) return;
                        if (idx[x.img] !== undefined) { if (x.type && cur[idx[x.img]].type !== x.type) { cur[idx[x.img]].type = x.type; changed = true; } }
                        else { cur.push(x); idx[x.img] = cur.length - 1; changed = true; }
                    });
                    if (changed) store(cur);
                }
            }).catch(function () {}).finally(function () { updateCount(); refreshHearts(); if (cb) cb(); });
    }

    function boot() {
        inject(); wireEntityHearts(); updateCount(); fbBoot();
        mergeServer(function () { renderFavPage(); });
        var mo = new MutationObserver(function () { clearTimeout(window.__dzFavT); window.__dzFavT = setTimeout(function () { inject(); wireEntityHearts(); }, 200); });
        try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
