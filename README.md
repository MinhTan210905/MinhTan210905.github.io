# Portfolio của Bùi Minh Tân

Mã nguồn trang cá nhân của mình: [minhtan210905.github.io](https://minhtan210905.github.io/)

Mình là sinh viên năm 4 song ngành **Công nghệ Thông tin** và **Sư phạm Tin học**, Trường Đại học Sư phạm TP. Hồ Chí Minh (HCMUE). Trang giới thiệu bài báo khoa học, các dự án, kỹ năng, chứng chỉ và cách liên hệ với mình.

## Cấu trúc

| Chỗ cần sửa | File |
| :--- | :--- |
| Toàn bộ chữ trên trang: giới thiệu, dự án, kỹ năng, chứng chỉ | `src/portfolio.js` (tiếng Việt), `src/portfolio.en.js` (tiếng Anh) |
| Cách chọn và đổi ngôn ngữ | `src/language.js` |
| Màu, cỡ chữ, bố cục | `src/styles.css` |
| Từng phần của trang | `src/components/` |
| Toạ độ các điểm sạc vẽ ở đầu trang, lấy từ dự án [VoltRoute](https://github.com/MinhTan210905/VoltRoute) | `src/data/stations.js` |
| Tiêu đề tab, mô tả và ảnh khi chia sẻ link | `public/index.html`, `public/og.png` |

Màu của trang nằm ở đầu file `src/styles.css`, chia thành hai bộ: nền sáng là Sài Gòn buổi sớm, nền tối là Sài Gòn về đêm trên màu bảng xanh. Hình thành phố nằm trong `src/components/Skyline.js`.

## Chạy trên máy

```bash
git clone https://github.com/MinhTan210905/MinhTan210905.github.io.git
cd MinhTan210905.github.io
npm install
npm start
```

Chạy kiểm thử bằng `npm test`, định dạng lại code bằng `npm run format`.

## Đưa lên mạng

Mỗi lần push lên nhánh `master`, GitHub Actions chạy `.github/workflows/deploy.yml` để kiểm định dạng, chạy kiểm thử, build rồi đưa kết quả sang nhánh `gh-pages`. GitHub Pages lấy trang từ nhánh đó.

## Ghi công

- Phông chữ Phudu và Be Vietnam Pro, giấy phép SIL Open Font License, nằm trong `src/fonts/`.
