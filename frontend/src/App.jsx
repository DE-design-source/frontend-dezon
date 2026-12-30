// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import KhongTimThay from './pages/KhongTimThay/KhongTimThay'

/* Mỗi trang là một gói JS riêng, chỉ tải khi mở */
const LOAD = {
  TrangChu: () => import('./pages/TrangChu/TrangChu'),
  CoVan: () => import('./pages/CoVan/CoVan'),
  RileyKim: () => import('./pages/CoVanChiTiet/RileyKim'),
  ArturoMoreno: () => import('./pages/KienTrucSuChiTiet/ArturoMoreno'),
  AdminDecox: () => import('./pages/TacGia/AdminDecox'),
  ThuongHieu: () => import('./pages/ThuongHieu/ThuongHieu'),
  Business: () => import('./pages/Business/Business'),
  ForContractors: () => import('./pages/Business/ForContractors'),
  ForCreators: () => import('./pages/Business/ForCreators'),
  ForProject: () => import('./pages/Business/ForProject'),
  BusinessRegister: () => import('./pages/Business/BusinessRegister'),
  ForStudios: () => import('./pages/Business/ForStudios'),
  ForSuppliers: () => import('./pages/Business/ForSuppliers'),
  CapNhat: () => import('./pages/CapNhat/CapNhat'),
  ChuyenMucMauThietKe: () => import('./pages/ChuyenMuc/ChuyenMucMauThietKe'),
  ChinhSachBaoMat: () => import('./pages/PhapLy/ChinhSachBaoMat'),
  ChonThau: () => import('./pages/ChonThau/ChonThau'),
  CongTyBenhVien: () => import('./pages/CongTyThietKeThiCong/CongTyBenhVien'),
  ContentCreatorDaNang: () => import('./pages/CreatorDiaDiem/ContentCreatorDaNang'),
  NhaThauBacGiang: () => import('./pages/NhaThauDiaDiem/NhaThauBacGiang'),
  CreatorDaNang: () => import('./pages/CreatorDiaDiem/CreatorDaNang'),
  Creator: () => import('./pages/Creator/Creator'),
  NguyenVanQuang: () => import('./pages/CreatorChiTiet/NguyenVanQuang'),
  TranHuy: () => import('./pages/CreatorChiTiet/TranHuy'),
  DezonAiSafety: () => import('./pages/PhapLy/DezonAiSafety'),
  DieuKhoanNhaCungCap: () => import('./pages/PhapLy/DieuKhoanNhaCungCap'),
  DiaDiemThauBacNinh: () => import('./pages/MoiThauBoLoc/DiaDiemThauBacNinh'),
  DieuKhoanSuDung: () => import('./pages/PhapLy/DieuKhoanSuDung'),
  PodcastVideoDoc: () => import('./pages/PodcastBoLoc/PodcastVideoDoc'),
  DuAnMoiThau: () => import('./pages/DuAnMoiThau/DuAnMoiThau'),
  NhaPhoCanHoDichVuHaNoi: () => import('./pages/DuAnMoiThauChiTiet/NhaPhoCanHoDichVuHaNoi'),
  DuAn: () => import('./pages/DuAn/DuAn'),
  AppellationHealdsburgResort: () => import('./pages/DuAnChiTiet/AppellationHealdsburgResort'),
  ScadLuxeSavannah: () => import('./pages/DuAnChiTiet/ScadLuxeSavannah'),
  SuKien: () => import('./pages/SuKien/SuKien'),
  SeeDesignFair2025: () => import('./pages/SuKienChiTiet/SeeDesignFair2025'),
  ChuyenGia: () => import('./pages/ChuyenGia/ChuyenGia'),
  FeedDuAn: () => import('./pages/FeedDuAn/FeedDuAn'),
  GioiThieu: () => import('./pages/GioiThieu/GioiThieu'),
  HangMucThauBietThu: () => import('./pages/MoiThauBoLoc/HangMucThauBietThu'),
  KhiNguoiDanLamChuKhongGianChung: () => import('./pages/BaiViet/KhiNguoiDanLamChuKhongGianChung'),
  KhuVucHaNoi: () => import('./pages/KhuVuc/KhuVucHaNoi'),
  KhuVucTpHoChiMinh: () => import('./pages/KhuVuc/KhuVucTpHoChiMinh'),
  MauSacNauGo: () => import('./pages/DuAnBoLoc/MauSacNauGo'),
  MauThietKe: () => import('./pages/MauThietKe/MauThietKe'),
  MauThietKeKienTruc: () => import('./pages/MauThietKe/MauThietKeKienTruc'),
  KhachSanHienNgoiDatNung: () => import('./pages/MauThietKeChiTiet/KhachSanHienNgoiDatNung'),
  KhachSanSanhVomDoiXung: () => import('./pages/MauThietKeChiTiet/KhachSanSanhVomDoiXung'),
  MoiThau: () => import('./pages/MoiThau/MoiThau'),
  NhaCungCapHoChiMinh: () => import('./pages/NhaCungCap/NhaCungCapHoChiMinh'),
  NhaThau: () => import('./pages/NhaThau/NhaThau'),
  Design365: () => import('./pages/NhaThauChiTiet/Design365'),
  NhaThauDuAnMoi: () => import('./pages/NhaThau/NhaThauDuAnMoi'),
  NhaThauLoaiNhaO: () => import('./pages/NhaThau/NhaThauLoaiNhaO'),
  NhaThauTiemNang: () => import('./pages/NhaThau/NhaThauTiemNang'),
  PartnerDesignCompany: () => import('./pages/StudioBoLoc/PartnerDesignCompany'),
  PhongCachBacAu: () => import('./pages/DuAnBoLoc/PhongCachBacAu'),
  PhongDuAn: () => import('./pages/PhongDuAn/PhongDuAn'),
  PhongKhach: () => import('./pages/DuAnBoLoc/PhongKhach'),
  Planning: () => import('./pages/Planning/Planning'),
  DezonPodcast07: () => import('./pages/PodcastChiTiet/DezonPodcast07'),
  DezonPodcast08: () => import('./pages/PodcastChiTiet/DezonPodcast08'),
  Podcast: () => import('./pages/Podcast/Podcast'),
  QuocGiaAnDo: () => import('./pages/DuAnBoLoc/QuocGiaAnDo'),
  SaintGobain: () => import('./pages/SaintGobain/SaintGobain'),
  StudioCaiTaoNoiThat: () => import('./pages/StudioBoLoc/StudioCaiTaoNoiThat'),
  StudioBacLieu: () => import('./pages/StudioBoLoc/StudioBacLieu'),
  Studio: () => import('./pages/Studio/Studio'),
  EdgDesign: () => import('./pages/StudioChiTiet/EdgDesign'),
  StudioTho: () => import('./pages/StudioChiTiet/StudioTho'),
  NhaCungCap: () => import('./pages/NhaCungCap/NhaCungCap'),
  TagBaKieuLoGia: () => import('./pages/DuAnBoLoc/TagBaKieuLoGia'),
  TimKiem: () => import('./pages/TimKiem/TimKiem'),
  TinTuc: () => import('./pages/TinTuc/TinTuc'),
  TpBenhVien: () => import('./pages/DuAnBoLoc/TpBenhVien'),
  TpCaiTao: () => import('./pages/DuAnBoLoc/TpCaiTao'),
  TrangThaiDangMoiThau: () => import('./pages/MoiThauBoLoc/TrangThaiDangMoiThau'),
  TuVanDongHanh: () => import('./pages/TuVanDongHanh/TuVanDongHanh'),
  VatLieuBeTong: () => import('./pages/DuAnBoLoc/VatLieuBeTong'),
  YeuThich: () => import('./pages/YeuThich/YeuThich'),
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
const TrangChu = lazyPage(LOAD.TrangChu)
const CoVan = lazyPage(LOAD.CoVan)
const RileyKim = lazyPage(LOAD.RileyKim)
const ArturoMoreno = lazyPage(LOAD.ArturoMoreno)
const AdminDecox = lazyPage(LOAD.AdminDecox)
const ThuongHieu = lazyPage(LOAD.ThuongHieu)
const Business = lazyPage(LOAD.Business)
const ForContractors = lazyPage(LOAD.ForContractors)
const ForCreators = lazyPage(LOAD.ForCreators)
const ForProject = lazyPage(LOAD.ForProject)
const BusinessRegister = lazyPage(LOAD.BusinessRegister)
const ForStudios = lazyPage(LOAD.ForStudios)
const ForSuppliers = lazyPage(LOAD.ForSuppliers)
const CapNhat = lazyPage(LOAD.CapNhat)
const ChuyenMucMauThietKe = lazyPage(LOAD.ChuyenMucMauThietKe)
const ChinhSachBaoMat = lazyPage(LOAD.ChinhSachBaoMat)
const ChonThau = lazyPage(LOAD.ChonThau)
const CongTyBenhVien = lazyPage(LOAD.CongTyBenhVien)
const ContentCreatorDaNang = lazyPage(LOAD.ContentCreatorDaNang)
const NhaThauBacGiang = lazyPage(LOAD.NhaThauBacGiang)
const CreatorDaNang = lazyPage(LOAD.CreatorDaNang)
const Creator = lazyPage(LOAD.Creator)
const NguyenVanQuang = lazyPage(LOAD.NguyenVanQuang)
const TranHuy = lazyPage(LOAD.TranHuy)
const DezonAiSafety = lazyPage(LOAD.DezonAiSafety)
const DieuKhoanNhaCungCap = lazyPage(LOAD.DieuKhoanNhaCungCap)
const DiaDiemThauBacNinh = lazyPage(LOAD.DiaDiemThauBacNinh)
const DieuKhoanSuDung = lazyPage(LOAD.DieuKhoanSuDung)
const PodcastVideoDoc = lazyPage(LOAD.PodcastVideoDoc)
const DuAnMoiThau = lazyPage(LOAD.DuAnMoiThau)
const NhaPhoCanHoDichVuHaNoi = lazyPage(LOAD.NhaPhoCanHoDichVuHaNoi)
const DuAn = lazyPage(LOAD.DuAn)
const AppellationHealdsburgResort = lazyPage(LOAD.AppellationHealdsburgResort)
const ScadLuxeSavannah = lazyPage(LOAD.ScadLuxeSavannah)
const SuKien = lazyPage(LOAD.SuKien)
const SeeDesignFair2025 = lazyPage(LOAD.SeeDesignFair2025)
const ChuyenGia = lazyPage(LOAD.ChuyenGia)
const FeedDuAn = lazyPage(LOAD.FeedDuAn)
const GioiThieu = lazyPage(LOAD.GioiThieu)
const HangMucThauBietThu = lazyPage(LOAD.HangMucThauBietThu)
const KhiNguoiDanLamChuKhongGianChung = lazyPage(LOAD.KhiNguoiDanLamChuKhongGianChung)
const KhuVucHaNoi = lazyPage(LOAD.KhuVucHaNoi)
const KhuVucTpHoChiMinh = lazyPage(LOAD.KhuVucTpHoChiMinh)
const MauSacNauGo = lazyPage(LOAD.MauSacNauGo)
const MauThietKe = lazyPage(LOAD.MauThietKe)
const MauThietKeKienTruc = lazyPage(LOAD.MauThietKeKienTruc)
const KhachSanHienNgoiDatNung = lazyPage(LOAD.KhachSanHienNgoiDatNung)
const KhachSanSanhVomDoiXung = lazyPage(LOAD.KhachSanSanhVomDoiXung)
const MoiThau = lazyPage(LOAD.MoiThau)
const NhaCungCapHoChiMinh = lazyPage(LOAD.NhaCungCapHoChiMinh)
const NhaThau = lazyPage(LOAD.NhaThau)
const Design365 = lazyPage(LOAD.Design365)
const NhaThauDuAnMoi = lazyPage(LOAD.NhaThauDuAnMoi)
const NhaThauLoaiNhaO = lazyPage(LOAD.NhaThauLoaiNhaO)
const NhaThauTiemNang = lazyPage(LOAD.NhaThauTiemNang)
const PartnerDesignCompany = lazyPage(LOAD.PartnerDesignCompany)
const PhongCachBacAu = lazyPage(LOAD.PhongCachBacAu)
const PhongDuAn = lazyPage(LOAD.PhongDuAn)
const PhongKhach = lazyPage(LOAD.PhongKhach)
const Planning = lazyPage(LOAD.Planning)
const DezonPodcast07 = lazyPage(LOAD.DezonPodcast07)
const DezonPodcast08 = lazyPage(LOAD.DezonPodcast08)
const Podcast = lazyPage(LOAD.Podcast)
const QuocGiaAnDo = lazyPage(LOAD.QuocGiaAnDo)
const SaintGobain = lazyPage(LOAD.SaintGobain)
const StudioCaiTaoNoiThat = lazyPage(LOAD.StudioCaiTaoNoiThat)
const StudioBacLieu = lazyPage(LOAD.StudioBacLieu)
const Studio = lazyPage(LOAD.Studio)
const EdgDesign = lazyPage(LOAD.EdgDesign)
const StudioTho = lazyPage(LOAD.StudioTho)
const NhaCungCap = lazyPage(LOAD.NhaCungCap)
const TagBaKieuLoGia = lazyPage(LOAD.TagBaKieuLoGia)
const TimKiem = lazyPage(LOAD.TimKiem)
const TinTuc = lazyPage(LOAD.TinTuc)
const TpBenhVien = lazyPage(LOAD.TpBenhVien)
const TpCaiTao = lazyPage(LOAD.TpCaiTao)
const TrangThaiDangMoiThau = lazyPage(LOAD.TrangThaiDangMoiThau)
const TuVanDongHanh = lazyPage(LOAD.TuVanDongHanh)
const VatLieuBeTong = lazyPage(LOAD.VatLieuBeTong)
const YeuThich = lazyPage(LOAD.YeuThich)

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route index element={<TrangChu />} />
        <Route path="advisory-board" element={<CoVan />} />
        <Route path="advisory-board/riley-kim" element={<RileyKim />} />
        <Route path="architects/arturo-moreno" element={<ArturoMoreno />} />
        <Route path="author/admindecox" element={<AdminDecox />} />
        <Route path="brands" element={<ThuongHieu />} />
        <Route path="business" element={<Business />} />
        <Route path="business/contractor" element={<ForContractors />} />
        <Route path="business/creator" element={<ForCreators />} />
        <Route path="business/project" element={<ForProject />} />
        <Route path="business/register" element={<BusinessRegister />} />
        <Route path="business/studio" element={<ForStudios />} />
        <Route path="business/supplier" element={<ForSuppliers />} />
        <Route path="cap-nhat" element={<CapNhat />} />
        <Route path="category/mau-thiet-ke" element={<ChuyenMucMauThietKe />} />
        <Route path="chinh-sach-bao-mat-va-quyen-rieng-tu" element={<ChinhSachBaoMat />} />
        <Route path="chon-thau" element={<ChonThau />} />
        <Route path="cong-ty-thiet-ke-thi-cong/benh-vien" element={<CongTyBenhVien />} />
        <Route path="content-creator-location/da-nang" element={<ContentCreatorDaNang />} />
        <Route path="contractor/bac-giang" element={<NhaThauBacGiang />} />
        <Route path="creator-location/da-nang" element={<CreatorDaNang />} />
        <Route path="creator" element={<Creator />} />
        <Route path="creator/nguyen-van-quang" element={<NguyenVanQuang />} />
        <Route path="creator/tran-huy" element={<TranHuy />} />
        <Route path="dezon-ai-safety" element={<DezonAiSafety />} />
        <Route path="dezon-supplier-terms-partner-policy" element={<DieuKhoanNhaCungCap />} />
        <Route path="dia-diem-thau/bac-ninh" element={<DiaDiemThauBacNinh />} />
        <Route path="dieu-khoan-su-dung-dich-vu" element={<DieuKhoanSuDung />} />
        <Route path="dinh-dang-podcast/video-doc" element={<PodcastVideoDoc />} />
        <Route path="du-an-moi-thau" element={<DuAnMoiThau />} />
        <Route path="du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi" element={<NhaPhoCanHoDichVuHaNoi />} />
        <Route path="du-an" element={<DuAn />} />
        <Route path="du-an/appellation-healdsburg-resort" element={<AppellationHealdsburgResort />} />
        <Route path="du-an/scad-luxe-savannah" element={<ScadLuxeSavannah />} />
        <Route path="events" element={<SuKien />} />
        <Route path="events/see-design-fair-2025-con-nguoi-trong-thiet-ke-human-in-design" element={<SeeDesignFair2025 />} />
        <Route path="expert" element={<ChuyenGia />} />
        <Route path="feed-du-an" element={<FeedDuAn />} />
        <Route path="gioi-thieu" element={<GioiThieu />} />
        <Route path="hang-muc-thau/biet-thu" element={<HangMucThauBietThu />} />
        <Route path="khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york" element={<KhiNguoiDanLamChuKhongGianChung />} />
        <Route path="khu-vuc/ha-noi" element={<KhuVucHaNoi />} />
        <Route path="khu-vuc/tp-ho-chi-minh" element={<KhuVucTpHoChiMinh />} />
        <Route path="mau-sac/nau-go" element={<MauSacNauGo />} />
        <Route path="mau-thiet-ke" element={<MauThietKe />} />
        <Route path="mau-thiet-ke/kien-truc" element={<MauThietKeKienTruc />} />
        <Route path="mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang" element={<KhachSanHienNgoiDatNung />} />
        <Route path="mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh" element={<KhachSanSanhVomDoiXung />} />
        <Route path="moi-thau" element={<MoiThau />} />
        <Route path="nha-cung-cap/ho-chi-minh" element={<NhaCungCapHoChiMinh />} />
        <Route path="nha-thau" element={<NhaThau />} />
        <Route path="nha-thau/365-design" element={<Design365 />} />
        <Route path="nha-thau/du-an-moi" element={<NhaThauDuAnMoi />} />
        <Route path="nha-thau/loai/nha-o" element={<NhaThauLoaiNhaO />} />
        <Route path="nha-thau/tiem-nang" element={<NhaThauTiemNang />} />
        <Route path="partner-type/design-company" element={<PartnerDesignCompany />} />
        <Route path="phong-cach/bac-au" element={<PhongCachBacAu />} />
        <Route path="phong-du-an" element={<PhongDuAn />} />
        <Route path="phong/phong-khach" element={<PhongKhach />} />
        <Route path="planning" element={<Planning />} />
        <Route path="podcast/dezon-podcast-07-nha-hang-nuoc-dong-chay-van-hoa-trong-khong-gian-am-thuc-viet" element={<DezonPodcast07 />} />
        <Route path="podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc" element={<DezonPodcast08 />} />
        <Route path="podcasts" element={<Podcast />} />
        <Route path="quoc-gia/an-do" element={<QuocGiaAnDo />} />
        <Route path="saint-gobain" element={<SaintGobain />} />
        <Route path="studio-expertise/cai-tao-noi-that" element={<StudioCaiTaoNoiThat />} />
        <Route path="studio-location/bac-lieu" element={<StudioBacLieu />} />
        <Route path="studio" element={<Studio />} />
        <Route path="studio/edg-design" element={<EdgDesign />} />
        <Route path="studio/studio-tho" element={<StudioTho />} />
        <Route path="supplier" element={<NhaCungCap />} />
        <Route path="tag/ba-kieu-lo-gia" element={<TagBaKieuLoGia />} />
        <Route path="tim-kiem" element={<TimKiem />} />
        <Route path="tin-tuc" element={<TinTuc />} />
        <Route path="tp/benh-vien" element={<TpBenhVien />} />
        <Route path="tp/cai-tao" element={<TpCaiTao />} />
        <Route path="trang-thai-thau/dang-moi-thau" element={<TrangThaiDangMoiThau />} />
        <Route path="tu-van-dong-hanh" element={<TuVanDongHanh />} />
        <Route path="vat-lieu/be-tong" element={<VatLieuBeTong />} />
        <Route path="yeu-thich" element={<YeuThich />} />
        <Route path="*" element={<KhongTimThay />} />
      </Routes>
    </Suspense>
  )
}
