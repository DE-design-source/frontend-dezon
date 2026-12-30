import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './assets/styles/global.css'

// Không bọc StrictMode: StrictMode chạy effect 2 lần khi dev, script của theme (jQuery, slider...) sẽ khởi tạo 2 lần
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
