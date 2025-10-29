# Website: Thầy Lê Xuân Kỷ — Giáo viên Tin học THCS Tân Thanh

Trang web tĩnh, có thể triển khai nhanh trên GitHub Pages hoặc Vercel.

## Cấu trúc

```
.
├─ index.html
├─ styles.css
├─ server.js        # server proxy gọi OpenAI (Node.js)
├─ package.json     # khai báo phụ thuộc và scripts
└─ README.md
```

## Chạy cục bộ (có Trợ lý AI)

Có 2 cách:

- Cách nhanh (không AI): mở trực tiếp `index.html` bằng trình duyệt.
- Cách đầy đủ (có AI): chạy server Node.js làm proxy đến OpenAI (an toàn API key).

### 1) Cài Node.js (>= 18)
- Tải từ trang chủ: `https://nodejs.org/`

### 2) Cài dependencies
```powershell
cd C:\Users\Administrator\Desktop\test
npm install
```

### 3) Thiết lập biến môi trường `OPENAI_API_KEY`
- PowerShell (chỉ cho phiên hiện tại):
```powershell
$env:OPENAI_API_KEY = "<dán_api_key_của_bạn_vào_đây>"
```
- Hoặc đặt vĩnh viễn (cần mở cửa sổ PowerShell mới sau khi chạy):
```powershell
setx OPENAI_API_KEY "<dán_api_key_của_bạn_vào_đây>"
```

Lưu ý: Không nhúng API key trực tiếp vào mã front-end.

### 4) Chạy server
```powershell
npm start
```
Mặc định server chạy tại `http://localhost:3000`. Mở trình duyệt vào địa chỉ đó để sử dụng mục "Trợ lý AI đơn giản".

## Triển khai lên GitHub Pages

1. Tạo repository mới trên GitHub, ví dụ: `le-xuan-ky-site`.
2. Đưa mã nguồn lên:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: site Thay Le Xuan Ky"
   git branch -M main
   git remote add origin https://github.com/<username>/le-xuan-ky-site.git
   git push -u origin main
   ```
3. Trong GitHub repo → Settings → Pages → Source chọn `Deploy from a branch`, Branch chọn `main` và thư mục `/root`.
4. Chờ vài phút, trang sẽ có tại: `https://<username>.github.io/le-xuan-ky-site/`.

## Triển khai lên Vercel

1. Đăng nhập `https://vercel.com/`.
2. Import dự án trực tiếp từ GitHub repository vừa tạo.
3. Framework preset: chọn `Other` (vì đây là site tĩnh).
4. Nhấn Deploy. Sau ~1 phút sẽ có URL dạng `https://<project>.vercel.app`.

### Tuỳ chọn: Cấu hình domain tùy chỉnh
- Trên Vercel: vào `Settings → Domains` và thêm domain.
- Trên GitHub Pages: thêm DNS `CNAME` trỏ về GitHub Pages theo hướng dẫn của GitHub.

## Ghi chú bản quyền hình ảnh

Hình ảnh AI trong trang lấy từ Unsplash theo giấy phép tự do sử dụng. Bạn có thể thay bằng hình của trường hoặc ảnh cá nhân nếu có quyền sử dụng.

