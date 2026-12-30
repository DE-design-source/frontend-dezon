import { useLocation } from 'react-router'
import PageShell from '../../components/layout/PageShell'

const META = { title: 'Không tìm thấy trang | Dezon', htmlAttrs: { lang: 'vi' }, bodyAttrs: {}, head: [], scripts: [] }

/** Trang chưa có trong bản clone: đưa người xem sang trang thật trên dezon.vn */
export default function KhongTimThay() {
  const { pathname, search } = useLocation()
  return (
    <PageShell meta={META}>
      <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 560, margin: '15vh auto', padding: '0 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Trang này chưa có trong bản clone</h1>
        <p style={{ color: '#555', marginBottom: 24 }}>
          <code>{pathname}</code> không nằm trong 80 trang đã clone.
        </p>
        <p>
          <a href={`https://dezon.vn${pathname}${search}`} style={{ marginRight: 16 }}>Mở trên dezon.vn</a>
          <a href="/">Về trang chủ</a>
        </p>
      </main>
    </PageShell>
  )
}
