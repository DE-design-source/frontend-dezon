/**
 * Dezon visitor tracker (ẩn danh).
 * - Cookie dz_vid: UUID 30 ngày (định danh khách, không PII).
 * - localStorage dz_history: lịch sử event 30 ngày (cá nhân hoá planning tức thì).
 * - Gửi event lên server (admin tổng hợp).
 * - window.dezonBuildProfile(): dựng hồ sơ sở thích từ dz_history.
 */
(function () {
    'use strict';
    if (typeof DezonTrack === 'undefined') return;

    /* ---------- bo qua bot/crawler ----------
       Chan o CLIENT (khong phai PHP) vi HTML dung chung fastcgi_cache giua bot va
       nguoi that -> check UA phia PHP se lam ban cache bi lech.
       Chi bo qua buoc GUI len server; cac window.dezon* van duoc dinh nghia binh
       thuong de dz-favorites.js va viec render cua Googlebot khong bi anh huong.
       Server van con bo loc bot trong dz_shop_track_record() lam lop phong thu 2. */
    var IS_BOT = /bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|lighthouse|gtmetrix|pingdom|uptimerobot|prerender|preview|facebookexternalhit|embedly/i.test(navigator.userAgent || '') || navigator.webdriver === true;

    var DAYS   = (DezonTrack.days || 30);
    var MAXAGE = DAYS * 86400 * 1000;
    var CAP    = 300;          // số event tối đa giữ lại
    var DEDUP  = 30 * 60 * 1000; // 30 phút: cùng 1 trang/ảnh không đếm lại

    /* ---------- cookie visitor id ---------- */
    function getCookie(n) {
        var m = document.cookie.match('(?:^|; )' + n + '=([^;]*)');
        return m ? decodeURIComponent(m[1]) : '';
    }
    function setCookie(n, v, days) {
        var d = new Date(); d.setTime(d.getTime() + days * 86400000);
        // domain .dezon.vn → dz_vid dùng chung dezon.vn + shop.dezon.vn (cùng 1 khách)
        var dom = /(^|\.)dezon\.vn$/i.test(location.hostname) ? ';domain=.dezon.vn' : '';
        document.cookie = n + '=' + encodeURIComponent(v) + ';expires=' + d.toUTCString() + ';path=/' + dom + ';SameSite=Lax';
    }
    function uuid() {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
    var VID = getCookie('dz_vid');
    if (!VID) { VID = uuid(); }
    setCookie('dz_vid', VID, DAYS); // refresh hạn mỗi lần ghé

    /* ---------- nguồn ref (first-touch, giữ 90 ngày) ---------- */
    function detectRef() {
        try {
            var p = new URLSearchParams(location.search);
            var utm = p.get('utm_source') || p.get('source');
            if (utm) return utm.toLowerCase().slice(0, 40);
            var r = document.referrer || '';
            if (!r) return 'direct';
            var host = '';
            try { host = new URL(r).hostname.replace(/^www\./, ''); } catch (e) { host = ''; }
            if (!host || host === location.hostname) return 'direct'; // nội bộ → vẫn direct
            var map = [
                ['google.', 'google'], ['bing.', 'bing'], ['yahoo.', 'yahoo'], ['duckduckgo.', 'duckduckgo'],
                ['coccoc.', 'coccoc'], ['facebook.', 'facebook'], ['fb.', 'facebook'], ['instagram.', 'instagram'],
                ['youtube.', 'youtube'], ['tiktok.', 'tiktok'], ['zalo.', 'zalo'], ['t.co', 'twitter'],
                ['linkedin.', 'linkedin'], ['pinterest.', 'pinterest']
            ];
            for (var i = 0; i < map.length; i++) if (host.indexOf(map[i][0]) !== -1) return map[i][1];
            return host.slice(0, 40); // domain giới thiệu khác
        } catch (e) { return 'direct'; }
    }
    var REF = getCookie('dz_ref');
    if (!REF) { REF = detectRef(); setCookie('dz_ref', REF, 90); }

    /* ---------- localStorage history ---------- */
    function loadHistory() {
        var h;
        try { h = JSON.parse(localStorage.getItem('dz_history') || '[]'); } catch (e) { h = []; }
        if (!Array.isArray(h)) h = [];
        var cutoff = Date.now() - MAXAGE;
        h = h.filter(function (e) { return e && e.t && e.t >= cutoff; });
        if (h.length > CAP) h = h.slice(h.length - CAP);
        return h;
    }
    function saveHistory(h) {
        try { localStorage.setItem('dz_history', JSON.stringify(h)); } catch (e) {}
    }

    /* ---------- dedupe ---------- */
    function dedupKey(ev) { return 'dz_seen_' + ev.type + '_' + (ev.id || '') + '_' + (ev.roomSlug || ''); }
    function recentlySeen(ev) {
        try {
            var v = sessionStorage.getItem(dedupKey(ev));
            return v && (Date.now() - parseInt(v, 10) < DEDUP);
        } catch (e) { return false; }
    }
    function markSeen(ev) { try { sessionStorage.setItem(dedupKey(ev), String(Date.now())); } catch (e) {} }

    /* ---------- track ---------- */
    function track(ev) {
        if (!ev || !ev.type) return;
        if (recentlySeen(ev)) return;
        markSeen(ev);

        ev.t = Date.now();
        var h = loadHistory();
        h.push(ev);
        saveHistory(h);

        // gửi server (best-effort)
        var body = new URLSearchParams();
        body.append('action', 'dz_track');
        body.append('vid', VID);
        body.append('type', ev.type);
        body.append('object_id', ev.id || 0);
        body.append('cat_slug', ev.catSlug || '');
        body.append('cat_name', ev.catName || '');
        body.append('room_slug', ev.roomSlug || '');
        body.append('room_name', ev.roomName || '');
        body.append('style', ev.style || '');
        body.append('loc', ev.loc || '');
        body.append('title', ev.title || '');
        body.append('ref', REF || '');
        try {
            if (!IS_BOT) fetch(DezonTrack.ajaxUrl, { method: 'POST', body: body, credentials: 'same-origin', keepalive: true }).catch(function () {});
        } catch (e) {}
    }
    window.dezonTrack = track;

    /* ---------- track trang hiện tại ---------- */
    var p = DezonTrack.page || {};
    if (p.type) {
        track({
            type: p.type, id: p.object_id || 0, title: p.title || '',
            catSlug: p.cat_slug || '', catName: p.cat_name || '',
            roomSlug: p.room_slug || '', roomName: p.room_name || '',
            style: p.style || '', loc: p.loc || ''
        });
    }

    /* ---------- track mở ảnh-phòng (popup gallery) ---------- */
    document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-dz-room],[data-dz-cat]');
        if (!a) return;
        track({
            type: 'image',
            id: parseInt(a.getAttribute('data-dz-proj') || '0', 10) || 0,
            title: a.getAttribute('data-dz-title') || '',
            catSlug: a.getAttribute('data-dz-cat') || '',
            catName: a.getAttribute('data-dz-catname') || '',
            roomSlug: a.getAttribute('data-dz-room') || '',
            roomName: a.getAttribute('data-dz-roomname') || ''
        });
    }, true);

    /* ---------- track CLICK theo khu vực (Ask Dezon + vùng quan trọng) ----------
       Dedup theo zone/30' → COUNT(DISTINCT vid) = số NGƯỜI click khu vực đó. */
    function dzZone(t) {
        if (!t || !t.closest) return null;
        if (t.closest('#decox-chat-toggle, #decox-gemini-widget')) return 'Ask Dezon';
        if (t.closest('.post_ask_ai'))                             return 'Ask AI (card)';
        if (t.closest('a[href*="planning"]'))                      return 'Planning CTA';
        if (t.closest('.cat-room-filter, .crf-tab'))               return 'Lọc phòng';
        if (t.closest('.menu_cate, .featured_cate, .slideCate'))   return 'Lọc loại công trình';
        if (t.closest('.item_post, .project-slide-wrapper'))       return 'Card dự án';
        if (t.closest('#footer_site, footer'))                     return 'Footer';
        /* zone SHOP (woocommerce) — vô hại trên dezon */
        if (t.closest('.add_to_cart_button, .single_add_to_cart_button, [name="add-to-cart"]')) return 'Thêm giỏ hàng';
        if (t.closest('li.product, .product .woocommerce-loop-product__link, .products a, .hp-prod-grid a')) return 'Card sản phẩm (shop)';
        if (t.closest('.hp-cat-grid a, .product-categories a'))     return 'Danh mục shop';
        var hd = t.closest('header, #masthead, .site-header, #site-header, .header-main, .main-header');
        if (hd) { var a = t.closest('a'); var x = a ? (a.textContent || '').trim().slice(0, 22) : ''; return x ? 'Menu: ' + x : 'Menu/Header'; }
        return null;
    }
    document.addEventListener('click', function (e) {
        var z = dzZone(e.target);
        if (z) track({ type: 'click', id: z, title: z });
    }, false);

    /* ---------- dựng hồ sơ sở thích (cho planning) ---------- */
    window.dezonBuildProfile = function () {
        var h = loadHistory();
        var W = { project: 3, image: 1, room: 2, category: 2, blog: 1 };
        var now = Date.now();
        var cats = {}, rooms = {}, styles = {}, locs = {}, recent = [];
        h.forEach(function (e) {
            var age = Math.max(0, now - e.t);
            var decay = Math.max(0.2, 1 - age / MAXAGE);
            var s = (W[e.type] || 1) * decay;
            if (e.catSlug) { cats[e.catSlug] = cats[e.catSlug] || { name: e.catName || e.catSlug, score: 0 }; cats[e.catSlug].score += s; }
            if (e.roomSlug) { rooms[e.roomSlug] = rooms[e.roomSlug] || { name: e.roomName || e.roomSlug, score: 0 }; rooms[e.roomSlug].score += s; }
            if (e.style) { styles[e.style] = (styles[e.style] || 0) + s; }
            if (e.loc) { e.loc.split(',').forEach(function (l) { l = l.trim(); if (l) locs[l] = (locs[l] || 0) + s; }); }
            if (e.type === 'project' && e.title && recent.indexOf(e.title) === -1) recent.push(e.title);
        });
        function topNames(obj, n, hasScore) {
            return Object.keys(obj)
                .map(function (k) { return { key: k, name: hasScore ? obj[k].name : k, score: hasScore ? obj[k].score : obj[k] }; })
                .sort(function (a, b) { return b.score - a.score; })
                .slice(0, n);
        }
        return {
            events: h.length,
            cats: topNames(cats, 4, true),
            rooms: topNames(rooms, 4, true),
            styles: topNames(styles, 2, false),
            locs: topNames(locs, 2, false),
            recentProjects: recent.slice(-5).reverse()
        };
    };

    /* ---------- chuỗi context tiếng Việt cho chatbot ---------- */
    window.dezonProfileSummary = function () {
        var pf = window.dezonBuildProfile();
        if (!pf || pf.events < 1) return '';
        var parts = [];
        if (pf.cats.length)   parts.push('loại công trình quan tâm: ' + pf.cats.map(function (x) { return x.name; }).join(', '));
        if (pf.rooms.length)  parts.push('phòng quan tâm: ' + pf.rooms.map(function (x) { return x.name; }).join(', '));
        if (pf.styles.length) parts.push('phong cách: ' + pf.styles.map(function (x) { return x.name; }).join(', '));
        if (pf.locs.length)   parts.push('khu vực: ' + pf.locs.map(function (x) { return x.name; }).join(', '));
        if (pf.recentProjects.length) parts.push('dự án đã xem: ' + pf.recentProjects.join('; '));
        return parts.join('. ');
    };

    /* ---------- Trang DỰ ÁN: nút "Ask Dezon" → mở Dezon Planning với kịch bản
       BÁO GIÁ / THI CÔNG dự án này (không mở chat Gemini inline trên trang dự án). ---------- */
    (function () {
        var pg = DezonTrack.page || {};
        if (pg.type !== 'project') return;
        var msg = 'Tôi muốn tư vấn thiết kế / thi công cho dự án giống "' + (pg.title || '') + '"';
        if (pg.cat_name) msg += ' — loại ' + pg.cat_name;
        if (pg.area)     msg += ', diện tích ' + pg.area;
        if (pg.loc)      msg += ', khu vực ' + pg.loc;
        if (pg.style)    msg += ', phong cách ' + pg.style;
        msg += '. Tư vấn báo giá và gợi ý đơn vị thi công phù hợp. Tham khảo: ' + location.href;
        var planUrl = '/planning/?auto_msg=' + encodeURIComponent(msg);

        // Chặn hành vi mặc định nút Ask Dezon (mở chat Gemini) → sang Planning kịch bản báo giá.
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('#decox-chat-toggle, #decox-gemini-widget');
            if (!btn) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            track({ type: 'click', id: 'Ask Dezon', title: 'Ask Dezon' }); // zone listener bị chặn → track tại đây
            window.open(planUrl, '_blank');
        }, true); // capture: chạy trước listener của widget
    })();
})();
