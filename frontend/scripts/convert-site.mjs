// Chuyển bản clone tĩnh (../html/**/index.html) thành mã nguồn React trong src/:
//   pages/<Trang>/<Trang>.jsx    nội dung trang viết bằng JSX (+ components/ cho phần tử lặp riêng của trang)
//   components/layout/            Header, MobileMenu, Footer (sinh từ trang chủ) + phần viết tay (PageShell, Business*)
//   components/ui/                phần tử lặp dùng chung nhiều trang (thẻ dự án, thẻ studio...)
//   data/<trang>Data.js           <head>, script của theme và dữ liệu các danh sách của từng trang; data/navigation.js cho menu
//   App.jsx                       route của mọi trang (mỗi trang một gói JS, tải khi mở)
// Chạy lại: npm run convert  -> GHI ĐÈ các file sinh ra (danh sách ở GENERATED_NOTE). Phần viết tay không bị đụng tới.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { buildIR, getAttr, hasClass, irKey, findAll, textOf, EXEC_TYPES } from './convert/ir.mjs';
import { detectLists, buildTemplate, makeAlloc, recordsOf, itemName, meaningfulClass, upperSnake } from './convert/lists.mjs';
import { emit, toJs, styleObject } from './convert/jsx.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const HTML_DIR = path.resolve(here, '../../html');
const SRC = path.resolve(here, '../src');
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'wp-content', 'wp-includes', '_ext', 'icons']);
const GEN = '// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).';

// Đường dẫn -> [thư mục trang, tên component]. Trang cùng loại (cùng template WordPress) chung một thư mục.
const ROUTES = {
  '/': ['TrangChu', 'TrangChu'],
  '/advisory-board/': ['CoVan', 'CoVan'],
  '/advisory-board/riley-kim/': ['CoVanChiTiet', 'RileyKim'],
  '/architects/arturo-moreno/': ['KienTrucSuChiTiet', 'ArturoMoreno'],
  '/author/admindecox/': ['TacGia', 'AdminDecox'],
  '/brands/': ['ThuongHieu', 'ThuongHieu'],
  '/business/': ['Business', 'Business'],
  '/business/contractor/': ['Business', 'ForContractors'],
  '/business/creator/': ['Business', 'ForCreators'],
  '/business/project/': ['Business', 'ForProject'],
  '/business/register/': ['Business', 'BusinessRegister'],
  '/business/studio/': ['Business', 'ForStudios'],
  '/business/supplier/': ['Business', 'ForSuppliers'],
  '/cap-nhat/': ['CapNhat', 'CapNhat'],
  '/category/mau-thiet-ke/': ['ChuyenMuc', 'ChuyenMucMauThietKe'],
  '/chinh-sach-bao-mat-va-quyen-rieng-tu/': ['PhapLy', 'ChinhSachBaoMat'],
  '/chon-thau/': ['ChonThau', 'ChonThau'],
  '/cong-ty-thiet-ke-thi-cong/benh-vien/': ['CongTyThietKeThiCong', 'CongTyBenhVien'],
  '/content-creator-location/da-nang/': ['CreatorDiaDiem', 'ContentCreatorDaNang'],
  '/contractor/bac-giang/': ['NhaThauDiaDiem', 'NhaThauBacGiang'],
  '/creator/': ['Creator', 'Creator'],
  '/creator/nguyen-van-quang/': ['CreatorChiTiet', 'NguyenVanQuang'],
  '/creator/tran-huy/': ['CreatorChiTiet', 'TranHuy'],
  '/creator-location/da-nang/': ['CreatorDiaDiem', 'CreatorDaNang'],
  '/dezon-ai-safety/': ['PhapLy', 'DezonAiSafety'],
  '/dezon-supplier-terms-partner-policy/': ['PhapLy', 'DieuKhoanNhaCungCap'],
  '/dia-diem-thau/bac-ninh/': ['MoiThauBoLoc', 'DiaDiemThauBacNinh'],
  '/dieu-khoan-su-dung-dich-vu/': ['PhapLy', 'DieuKhoanSuDung'],
  '/dinh-dang-podcast/video-doc/': ['PodcastBoLoc', 'PodcastVideoDoc'],
  '/du-an/': ['DuAn', 'DuAn'],
  '/du-an/appellation-healdsburg-resort/': ['DuAnChiTiet', 'AppellationHealdsburgResort'],
  '/du-an/scad-luxe-savannah/': ['DuAnChiTiet', 'ScadLuxeSavannah'],
  '/du-an-moi-thau/': ['DuAnMoiThau', 'DuAnMoiThau'],
  '/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/': ['DuAnMoiThauChiTiet', 'NhaPhoCanHoDichVuHaNoi'],
  '/events/': ['SuKien', 'SuKien'],
  '/events/see-design-fair-2025-con-nguoi-trong-thiet-ke-human-in-design/': ['SuKienChiTiet', 'SeeDesignFair2025'],
  '/expert/': ['ChuyenGia', 'ChuyenGia'],
  '/feed-du-an/': ['FeedDuAn', 'FeedDuAn'],
  '/gioi-thieu/': ['GioiThieu', 'GioiThieu'],
  '/hang-muc-thau/biet-thu/': ['MoiThauBoLoc', 'HangMucThauBietThu'],
  '/khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/': ['BaiViet', 'KhiNguoiDanLamChuKhongGianChung'],
  '/khu-vuc/ha-noi/': ['KhuVuc', 'KhuVucHaNoi'],
  '/khu-vuc/tp-ho-chi-minh/': ['KhuVuc', 'KhuVucTpHoChiMinh'],
  '/mau-sac/nau-go/': ['DuAnBoLoc', 'MauSacNauGo'],
  '/mau-thiet-ke/': ['MauThietKe', 'MauThietKe'],
  '/mau-thiet-ke/kien-truc/': ['MauThietKe', 'MauThietKeKienTruc'],
  '/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/': ['MauThietKeChiTiet', 'KhachSanHienNgoiDatNung'],
  '/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/': ['MauThietKeChiTiet', 'KhachSanSanhVomDoiXung'],
  '/moi-thau/': ['MoiThau', 'MoiThau'],
  '/nha-cung-cap/ho-chi-minh/': ['NhaCungCap', 'NhaCungCapHoChiMinh'],
  '/nha-thau/': ['NhaThau', 'NhaThau'],
  '/nha-thau/365-design/': ['NhaThauChiTiet', 'Design365'],
  '/nha-thau/du-an-moi/': ['NhaThau', 'NhaThauDuAnMoi'],
  '/nha-thau/loai/nha-o/': ['NhaThau', 'NhaThauLoaiNhaO'],
  '/nha-thau/tiem-nang/': ['NhaThau', 'NhaThauTiemNang'],
  '/partner-type/design-company/': ['StudioBoLoc', 'PartnerDesignCompany'],
  '/phong/phong-khach/': ['DuAnBoLoc', 'PhongKhach'],
  '/phong-cach/bac-au/': ['DuAnBoLoc', 'PhongCachBacAu'],
  '/phong-du-an/': ['PhongDuAn', 'PhongDuAn'],
  '/planning/': ['Planning', 'Planning'],
  '/podcast/dezon-podcast-07-nha-hang-nuoc-dong-chay-van-hoa-trong-khong-gian-am-thuc-viet/': ['PodcastChiTiet', 'DezonPodcast07'],
  '/podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc/': ['PodcastChiTiet', 'DezonPodcast08'],
  '/podcasts/': ['Podcast', 'Podcast'],
  '/quoc-gia/an-do/': ['DuAnBoLoc', 'QuocGiaAnDo'],
  '/saint-gobain/': ['SaintGobain', 'SaintGobain'],
  '/studio/': ['Studio', 'Studio'],
  '/studio/edg-design/': ['StudioChiTiet', 'EdgDesign'],
  '/studio/studio-tho/': ['StudioChiTiet', 'StudioTho'],
  '/studio-expertise/cai-tao-noi-that/': ['StudioBoLoc', 'StudioCaiTaoNoiThat'],
  '/studio-location/bac-lieu/': ['StudioBoLoc', 'StudioBacLieu'],
  '/supplier/': ['NhaCungCap', 'NhaCungCap'],
  '/tag/ba-kieu-lo-gia/': ['DuAnBoLoc', 'TagBaKieuLoGia'],
  '/tim-kiem/': ['TimKiem', 'TimKiem'],
  '/tin-tuc/': ['TinTuc', 'TinTuc'],
  '/tp/benh-vien/': ['DuAnBoLoc', 'TpBenhVien'],
  '/tp/cai-tao/': ['DuAnBoLoc', 'TpCaiTao'],
  '/trang-thai-thau/dang-moi-thau/': ['MoiThauBoLoc', 'TrangThaiDangMoiThau'],
  '/tu-van-dong-hanh/': ['TuVanDongHanh', 'TuVanDongHanh'],
  '/vat-lieu/be-tong/': ['DuAnBoLoc', 'VatLieuBeTong'],
  '/yeu-thich/': ['YeuThich', 'YeuThich'],
};

// ---------------------------------------------------------------- đọc trang
function findPages(dir, rel = '') {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!rel && SKIP_DIRS.has(ent.name)) continue;
      out.push(...findPages(path.join(dir, ent.name), rel + '/' + ent.name));
    } else if (ent.name === 'index.html') out.push(rel + '/');
  }
  return out;
}

const elKids = (n) => n.childNodes.filter((c) => c.tagName);
const p5attrs = (n) => Object.fromEntries(n.attrs.map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]));
const p5text = (n) => n.childNodes.map((c) => c.value ?? '').join('');

function readPage(pagePath) {
  const file = path.join(HTML_DIR, ...pagePath.split('/').filter(Boolean), 'index.html');
  const doc = parse(fs.readFileSync(file, 'utf8'));
  const html = elKids(doc).find((n) => n.tagName === 'html');
  const head = elKids(html).find((n) => n.tagName === 'head');
  const body = elKids(html).find((n) => n.tagName === 'body');
  let title = '';
  const headNodes = [];
  const scripts = [];
  for (const el of elKids(head)) {
    const tag = el.tagName;
    const attrs = p5attrs(el);
    if (tag === 'title') title = p5text(el).trim();
    else if (tag === 'meta') { if (attrs.charset === undefined && attrs.name !== 'viewport') headNodes.push({ tag, attrs }); }
    else if (tag === 'link') headNodes.push({ tag, attrs });
    else if (tag === 'style') headNodes.push({ tag, attrs, text: p5text(el) });
    else if (tag === 'script') {
      const type = (attrs.type || '').trim().toLowerCase();
      const { src, ...rest } = attrs;
      if (EXEC_TYPES.has(type)) scripts.push(src ? { src, attrs: rest } : { code: p5text(el), attrs: rest });
      else if (type !== 'text/plain') headNodes.push({ tag, attrs, text: p5text(el) }); // vd: JSON-LD
    }
  }
  const ctx = { scripts, dataScripts: [] };
  const bodyIR = buildIR(body, ctx); // script trong body nối tiếp script trong head, đúng thứ tự trình duyệt chạy
  return {
    path: pagePath,
    meta: { title, htmlAttrs: p5attrs(html), bodyAttrs: p5attrs(body), head: [...headNodes, ...ctx.dataScripts], scripts },
    body: bodyIR,
  };
}

// ---------------------------------------------------------------- layout dùng chung
// Class WordPress đánh dấu mục menu đang mở -> React tính lại theo URL (hooks/useNav.js)
const ACTIVE = /^(current-menu-item|current_page_item|current-menu-parent|current-menu-ancestor|current_page_parent|current_page_ancestor|current-page-ancestor|page_item|page-item-\d+)$/;
// Trạng thái "đang mở" của mục menu trên từng trang, lấy đúng như WordPress đã gắn:
//   NAV_ACTIVE[đường dẫn] = [[href, class gốc, class đang mở, có aria-current]]  (hooks/useNav.js đọc)
const NAV_ACTIVE = {};
function collectNavState(n, pagePath) {
  if (n.t !== 'el') return;
  const list = (NAV_ACTIVE[pagePath] ||= []);
  if (n.tag === 'li') {
    const tokens = (getAttr(n, 'class') || '').split(/\s+/).filter(Boolean);
    const a = n.kids.find((k) => k.t === 'el' && k.tag === 'a');
    const active = tokens.filter((c) => ACTIVE.test(c));
    const aria = !!a && getAttr(a, 'aria-current') === 'page';
    if (a && getAttr(a, 'href') !== undefined && (active.length || aria)) {
      const entry = [getAttr(a, 'href'), tokens.filter((c) => !ACTIVE.test(c)).join(' '), active.join(' '), aria];
      if (!list.some((e) => JSON.stringify(e) === JSON.stringify(entry))) list.push(entry);
    }
  }
  n.kids.forEach((k) => collectNavState(k, pagePath));
}
function normLayout(n) {
  if (n.t !== 'el') return n;
  let attrs = n.attrs;
  if (n.tag === 'li') attrs = attrs.map(([k, v]) => (k === 'class' ? [k, v.split(/\s+/).filter((c) => c && !ACTIVE.test(c)).join(' ')] : [k, v]));
  if (n.tag === 'a') attrs = attrs.filter(([k, v]) => !(k === 'aria-current' && v === 'page'));
  return { ...n, attrs, kids: n.kids.map(normLayout) };
}
const isHeader = (n) => n.t === 'el' && n.tag === 'header' && getAttr(n, 'id') === 'header_site';
const isFooter = (n) => n.t === 'el' && n.tag === 'footer' && getAttr(n, 'id') === 'footer_site';
const isMenuMobile = (n) => n?.t === 'el' && getAttr(n, 'id') === 'menu_mobile';
const isOverlay = (n) => n?.t === 'el' && hasClass(n, 'overlay_menu');
const isTopbar = (n) => n.t === 'el' && n.tag === 'header' && hasClass(n, 'topbar');
const isBizFooter = (n) => n.t === 'el' && n.tag === 'footer' && hasClass(n, 'foot');

const resolveHref = (href, pagePath) => { const u = new URL(href, 'http://local' + pagePath); return u.pathname + u.search + u.hash; };
function businessProps(header, footer, pagePath) {
  const kicker = findAll(header, (n) => hasClass(n, 'kicker'))[0];
  const nav = findAll(header, (n) => n.tag === 'nav' && hasClass(n, 'topnav'))[0];
  const topbar = {
    brandHref: getAttr(findAll(header, (n) => n.tag === 'a' && hasClass(n, 'brand'))[0] || {}, 'href') ?? '/',
    kicker: kicker ? textOf(kicker).trim() : null,
    nav: findAll(nav, (n) => n.tag === 'a').map((a) => ({
      label: textOf(a).trim(),
      href: getAttr(a, 'href'), // giữ nguyên link tương đối như bản gốc (vd: ../studio/)
      path: resolveHref(getAttr(a, 'href'), pagePath),
      active: hasClass(a, 'is-active'),
    })),
  };
  const col = findAll(footer, (n) => n.tag === 'div' && findAll(n, (h) => h.tag === 'h4' && textOf(h).includes('Giải pháp kinh doanh')).length > 0)
    .filter((d) => !findAll(d, (x) => x !== d && x.tag === 'div').length)[0];
  const bizLinks = col ? findAll(col, (n) => n.tag === 'li').flatMap((li) => findAll(li, (n) => n.tag === 'a')).map((a) => ({ label: textOf(a).trim(), href: getAttr(a, 'href') })) : [];
  return { topbar, bizLinks };
}

/** Thay header / menu mobile / footer bằng component; trả về các component đã dùng */
function useLayout(page, canon, warn) {
  const used = new Set();
  const visit = (n) => {
    if (n.t !== 'el') return n;
    const out = [];
    for (let i = 0; i < n.kids.length; i++) {
      const k = n.kids[i];
      if (isMenuMobile(k)) {
        let j = i + 1;
        if (n.kids[j]?.t === 'text' && !n.kids[j].v.trim()) j++;
        if (isOverlay(n.kids[j]) && irKey(normLayout(k)) === canon.menu && irKey(normLayout(n.kids[j])) === canon.overlay) {
          out.push({ t: 'comp', name: 'MobileMenu' }); used.add('MobileMenu'); i = j; continue;
        }
        warn('menu mobile khác trang chủ, giữ nguyên JSX');
      }
      if (isHeader(k) || isFooter(k) || isMenuMobile(k)) collectNavState(k, page.path);
      if (isHeader(k)) {
        if (irKey(normLayout(k)) === canon.header) { out.push({ t: 'comp', name: 'Header' }); used.add('Header'); continue; }
        warn('header khác trang chủ, giữ nguyên JSX');
      }
      if (isFooter(k)) {
        if (irKey(normLayout(k)) === canon.footer) { out.push({ t: 'comp', name: 'Footer' }); used.add('Footer'); continue; }
        warn('footer khác trang chủ, giữ nguyên JSX');
      }
      if (isTopbar(k)) { out.push({ t: 'comp', name: 'BusinessTopbar', props: '{...TOPBAR}' }); used.add('BusinessTopbar'); continue; }
      if (isBizFooter(k)) {
        out.push({ t: 'comp', name: 'BusinessFooter', props: page.ownBizLinks ? 'bizLinks={BIZ_LINKS}' : '' });
        used.add('BusinessFooter');
        continue;
      }
      out.push(visit(k));
    }
    return { ...n, kids: out };
  };
  page.body = visit(page.body);
  return used;
}

// ---------------------------------------------------------------- danh sách lặp
/** Dựng khuôn cho mọi danh sách cấp ngoài cùng; gọi onList(list, parent) để đặt tên */
function templateLists(root, onList) {
  const visit = (n) => {
    if (n.t !== 'el') return;
    for (const k of n.kids) {
      if (k.t === 'list') {
        const r = buildTemplate(k.items, makeAlloc(), null, styleObject);
        k.tpl = r.node;
        k.fieldNames = r.fields.map((f) => f.name);
        k.records = recordsOf(r.fields, k.items.length);
        onList(k, n);
      } else visit(k);
    }
  };
  visit(root);
}

const listHint = (list, parent) => {
  const id = getAttr(parent, 'id');
  if (id && !/\d/.test(id)) return id;
  return meaningfulClass(parent) || itemName(list.items[0]);
};
const uniq = (taken, base) => { let n = base; for (let k = 2; taken.has(n); k++) n = base + '_' + k; taken.add(n); return n; };

function itemComponentCode(name, list, comment) {
  const body = emit(list.tpl, { mode: 'tpl', expr: (f) => f, depth: 0, key: null, nav: false }, 2);
  const props = list.fieldNames.length ? `{ ${list.fieldNames.join(', ')} }` : '';
  const sig = props.length > 90 ? `{\n  ${list.fieldNames.join(',\n  ')},\n}` : props;
  return `${comment}\nexport default function ${name}(${sig}) {\n  return (\n${body.join('\n')}\n  )\n}\n`;
}

// ---------------------------------------------------------------- ghi file
const written = [];
function write(rel, code) {
  const file = path.join(SRC, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, code);
  written.push(rel.replace(/\\/g, '/'));
}
const relImport = (fromRel, toRel) => {
  let r = path.posix.relative(path.posix.dirname(fromRel), toRel).replace(/\.jsx?$/, '');
  return r.startsWith('.') ? r : './' + r;
};

// ================================================================ chạy
// xoá các file do lần chạy trước sinh ra (danh sách trong src/GENERATED.md)
const genList = path.join(SRC, 'GENERATED.md');
if (fs.existsSync(genList)) {
  for (const m of fs.readFileSync(genList, 'utf8').matchAll(/^- `([^`]+)`$/gm)) fs.rmSync(path.join(SRC, m[1]), { force: true });
  const prune = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) if (ent.isDirectory()) prune(path.join(dir, ent.name));
    if (dir !== SRC && !fs.readdirSync(dir).length) fs.rmdirSync(dir);
  };
  prune(SRC);
}
const pages = findPages(HTML_DIR).sort();
const missing = pages.filter((p) => !ROUTES[p]);
if (missing.length) throw new Error('Chưa đặt tên trang cho: ' + missing.join(', '));

// 1) layout chuẩn lấy từ trang chủ
const home = readPage('/');
const homeKids = home.body.kids;
const canonNodes = {
  menu: normLayout(homeKids.find(isMenuMobile)),
  overlay: normLayout(homeKids.find(isOverlay)),
  header: normLayout(homeKids.find(isHeader)),
  footer: normLayout(homeKids.find(isFooter)),
};
const canon = Object.fromEntries(Object.entries(canonNodes).map(([k, v]) => [k, irKey(v)]));

// 2) đọc + chuyển từng trang
const all = [];
const bizLinkSets = new Map();
// trang /business/ (đọc đầu tiên) là bản mặc định của cột "Giải pháp kinh doanh"; trang khác thì truyền BIZ_LINKS riêng
let defaultBizLinks = null;
for (const p of pages) {
  const [folder, name] = ROUTES[p];
  const page = readPage(p);
  page.folder = folder;
  page.name = name;
  const warn = (msg) => console.warn(`  ! ${p}: ${msg}`);
  const top = page.body.kids;
  const topbar = top.find(isTopbar);
  const bizFoot = top.find(isBizFooter);
  if (topbar && bizFoot) {
    const bp = businessProps(topbar, bizFoot, p);
    page.topbar = bp.topbar;
    page.bizLinks = bp.bizLinks;
    const key = JSON.stringify(bp.bizLinks);
    bizLinkSets.set(key, (bizLinkSets.get(key) || 0) + 1);
    if (!defaultBizLinks) defaultBizLinks = key;
    page.ownBizLinks = key !== defaultBizLinks;
  }
  page.layout = useLayout(page, canon, warn);
  detectLists(page.body);
  page.lists = [];
  templateLists(page.body, (list, parent) => page.lists.push({ list, hint: listHint(list, parent) }));
  all.push(page);
}
const BUSINESS_LINKS = JSON.parse(defaultBizLinks || '[]');

// 3) component cho phần tử lặp: trùng khuôn ở nhiều thư mục trang -> components/ui, còn lại -> pages/<Trang>/components
const byCode = new Map();
for (const page of all) {
  for (const { list } of page.lists) {
    const code = itemComponentCode('__NAME__', list, '');
    if (!byCode.has(code)) byCode.set(code, { code, base: itemName(list.items[0]), lists: [], folders: new Set(), routes: new Set() });
    const g = byCode.get(code);
    g.lists.push(list);
    g.folders.add(page.folder);
    g.routes.add(page.path);
  }
}
// tên component duy nhất trên toàn dự án (trang import theo tên, 2 file cùng tên ở 2 thư mục sẽ bị nhầm)
const taken = new Set(['PageShell', 'Header', 'Footer', 'MobileMenu', 'BusinessTopbar', 'BusinessFooter']);
for (const g of byCode.values()) {
  const dir = g.folders.size > 1 ? 'components/ui' : `pages/${[...g.folders][0]}/components`;
  let name = g.base;
  for (let k = 2; taken.has(name); k++) name = g.base + k;
  taken.add(name);
  g.name = name;
  g.file = `${dir}/${name}.jsx`;
  for (const l of g.lists) { l.comp = name; l.compFile = g.file; }
  const routes = [...g.routes];
  const where = routes.slice(0, 3).join(', ') + (routes.length > 3 ? ` và ${routes.length - 3} trang khác` : '');
  const comment = `${GEN}\n// Một phần tử lặp lại (${g.lists.reduce((s, l) => s + l.items.length, 0)} lần) ở: ${where}.\n// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.`;
  write(g.file, itemComponentCode(name, g.lists[0], comment));
}

// 4) data + trang
const appRoutes = [];
for (const page of all) {
  const dataBase = page.name.replace(/^[A-Z]/, (c) => c.toLowerCase()) + 'Data';
  const dataRel = `data/${dataBase}.js`;
  const pageRel = `pages/${page.folder}/${page.name}.jsx`;
  const exportsTaken = new Set(['META', 'TOPBAR', 'BIZ_LINKS']);
  const dataParts = [`${GEN}\n// Trang ${page.path}: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.\n`];
  dataParts.push(`export const META = ${toJs(page.meta)}\n`);
  const dataNames = ['META'];
  if (page.topbar) { dataParts.push(`export const TOPBAR = ${toJs(page.topbar)}\n`); dataNames.push('TOPBAR'); }
  if (page.ownBizLinks) { dataParts.push(`export const BIZ_LINKS = ${toJs(page.bizLinks)}\n`); dataNames.push('BIZ_LINKS'); }
  const byRecords = new Map();
  for (const { list, hint } of page.lists) {
    if (!list.fieldNames.length) continue; // phần tử giống hệt nhau: chỉ cần số lượng
    const key = JSON.stringify(list.records);
    if (byRecords.has(key)) { list.data = byRecords.get(key); continue; }
    list.data = uniq(exportsTaken, 'DS_' + upperSnake(hint));
    byRecords.set(key, list.data);
    dataParts.push(`export const ${list.data} = ${toJs(list.records)}\n`);
    dataNames.push(list.data);
  }
  write(dataRel, dataParts.join('\n'));

  const imports = [`import PageShell from '${relImport(pageRel, 'components/layout/PageShell')}'`];
  for (const c of ['MobileMenu', 'Header', 'Footer', 'BusinessTopbar', 'BusinessFooter']) {
    if (page.layout.has(c)) imports.push(`import ${c} from '${relImport(pageRel, `components/layout/${c}`)}'`);
  }
  imports.push(`import { ${dataNames.join(', ')} } from '${relImport(pageRel, dataRel)}'`);
  const comps = new Map(page.lists.map(({ list }) => [list.comp, list.compFile]));
  for (const [c, f] of comps) imports.push(`import ${c} from '${relImport(pageRel, f)}'`);
  const body = page.body.kids.flatMap((k) => emit(k, { mode: 'page', expr: (f) => f, depth: 0, key: null, nav: false }, 3));
  write(pageRel, `${GEN}\n// Trang ${page.path} (bản gốc: html${page.path}index.html)\n${imports.join('\n')}\n\nexport default function ${page.name}() {\n  return (\n    <PageShell meta={META}>\n${body.join('\n')}\n    </PageShell>\n  )\n}\n`);
  appRoutes.push({ path: page.path, folder: page.folder, name: page.name });
}

// 5) Header / MobileMenu / Footer + data/navigation.js
const navParts = [`${GEN}\n// Menu và liên kết dùng chung: header, menu mobile, footer (lấy từ trang chủ) và footer các trang Business.\n`];
const navTaken = new Set(['BUSINESS_LINKS', 'NAV_ACTIVE']);
const navByRecords = new Map();
function layoutComponent(name, nodes, comment) {
  const used = [];
  const root = { t: 'el', tag: 'div', attrs: [], kids: nodes.map((n) => JSON.parse(JSON.stringify(n))) };
  detectLists(root);
  templateLists(root, (list, parent) => {
    if (!list.fieldNames.length) { list.n = list.items.length; return; } // phần tử giống hệt nhau: chỉ cần số lượng
    const key = JSON.stringify(list.records);
    if (navByRecords.has(key)) { list.data = navByRecords.get(key); } else {
      list.data = uniq(navTaken, upperSnake(listHint(list, parent)));
      navByRecords.set(key, list.data);
      navParts.push(`export const ${list.data} = ${toJs(list.records)}\n`);
    }
    if (!used.includes(list.data)) used.push(list.data);
  });
  const ctx = { mode: 'layout', expr: (f) => f, depth: 0, key: null, nav: true };
  let body = root.kids.flatMap((k) => emit(k, ctx, root.kids.length > 1 ? 3 : 2));
  if (root.kids.length > 1) body = ['    <>', ...body, '    </>'];
  const usesNav = body.some((l) => /navClass\(|ariaCurrent\(/.test(l));
  const imports = [];
  if (usesNav) imports.push(`import { useNav } from '../../hooks/useNav'`);
  if (used.length) imports.push(`import { ${used.join(', ')} } from '../../data/navigation'`);
  write(`components/layout/${name}.jsx`, `${GEN}\n// ${comment}\n${imports.join('\n')}\n\nexport default function ${name}() {\n${usesNav ? '  const { navClass, ariaCurrent } = useNav()\n' : ''}  return (\n${body.join('\n')}\n  )\n}\n`);
}
layoutComponent('MobileMenu', [canonNodes.menu, canonNodes.overlay], 'Menu trên điện thoại (#menu_mobile) và lớp phủ khi mở menu. Mục đang mở tính theo URL (useNav).');
layoutComponent('Header', [canonNodes.header], 'Header site chính: logo, menu, tìm kiếm, đăng nhập. Mục đang mở tính theo URL (useNav).');
layoutComponent('Footer', [canonNodes.footer], 'Footer site chính.');
navParts.push(`/**\n * Mục menu đang mở trên từng trang, đúng như WordPress đã gắn (hooks/useNav.js).\n * [href, class gốc của <li>, class thêm khi đang mở, <a> có aria-current="page"]\n */\nexport const NAV_ACTIVE = ${toJs(Object.fromEntries(Object.entries(NAV_ACTIVE).sort()))}\n`);
navParts.push(`/** Cột "Giải pháp kinh doanh" ở footer các trang Business */\nexport const BUSINESS_LINKS = ${toJs(BUSINESS_LINKS)}\n`);
write('data/navigation.js', navParts.join('\n'));

// 6) App.jsx
appRoutes.sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));
const loadLines = appRoutes.map((r) => `  ${r.name}: () => import('./pages/${r.folder}/${r.name}'),`);
const routeLines = appRoutes.map((r) => (r.path === '/'
  ? `        <Route index element={<${r.name} />} />`
  : `        <Route path="${r.path.replace(/^\/|\/$/g, '')}" element={<${r.name} />} />`));
write('App.jsx', `${GEN}
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import KhongTimThay from './pages/KhongTimThay/KhongTimThay'

/* Mỗi trang là một gói JS riêng, chỉ tải khi mở */
const LOAD = {
${loadLines.join('\n')}
}
/* Vừa cập nhật bản mới thì gói trang cũ không còn trên máy chủ: tải lại trang một lần để lấy bản mới */
const RELOAD_KEY = 'dz-page-reload'
function lazyPage(load) {
  return lazy(() => load().then(m => { sessionStorage.removeItem(RELOAD_KEY); return m }, err => {
    if (sessionStorage.getItem(RELOAD_KEY) === location.pathname) throw err
    sessionStorage.setItem(RELOAD_KEY, location.pathname)
    location.reload()
    return new Promise(() => {})
  }))
}
${appRoutes.map((r) => `const ${r.name} = lazyPage(LOAD.${r.name})`).join('\n')}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
${routeLines.join('\n')}
        <Route path="*" element={<KhongTimThay />} />
      </Routes>
    </Suspense>
  )
}
`);

// 7) danh sách file sinh ra (để biết file nào sẽ bị ghi đè khi chạy lại)
write('GENERATED.md', `# File sinh tự động\n\nTạo bởi \`npm run convert\` (scripts/convert-site.mjs) từ \`../html\`. Chạy lại lệnh sẽ **ghi đè** các file dưới đây;\nmuốn sửa tay thì sửa thẳng file (và đừng chạy lại convert), hoặc sửa bộ chuyển đổi.\n\n${written.map((f) => '- `' + f + '`').join('\n')}\n`);
const stat = { pages: all.length, items: byCode.size, ui: [...byCode.values()].filter((g) => g.file.startsWith('components/ui')).length };
console.log(`Đã chuyển ${stat.pages} trang -> src/ (${stat.items} component phần tử lặp, ${stat.ui} dùng chung trong components/ui)`);
