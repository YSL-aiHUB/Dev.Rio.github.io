# Rio (@Rioysl)

Trang cá nhân tĩnh chạy trên GitHub Pages, viết thuần bằng HTML, CSS và JavaScript. Thiết kế theo hướng tạp chí tối giản, kết hợp hai tông **Đêm ấm** (`#10100E`) và **Giấy sáng** (`#F5F2EB`) bù đắp xen kẽ nhau.

<div align="center">

  <!-- Nút chính: nổi bật ngay đầu trang -->
  <a href="https://ysl-aihub.github.io/Dev.Rio.github.io/#mini-terminal">
    <img src="https://img.shields.io/badge/LIVE_DEMO-XEM_TRUC_TIEP-2ea44f?style=for-the-badge&logo=github&logoColor=white" alt="Xem trực tiếp" />
  </a>

  <br />

  <!-- Thanh điều hướng nhanh -->
  <sub>
    <a href="https://ysl-aihub.github.io/Dev.Rio.github.io/#mini-terminal"><strong>Mở #mini-terminal</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/ysl-aihub/Dev.Rio.github.io">Mã nguồn</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/ysl-aihub/Dev.Rio.github.io/issues">Báo lỗi / Góp ý</a>
  </sub>

  <br />
  <br />

  <!-- Badge Developer riêng + các badge động của repo -->
  <a href="https://github.com/ysl-aihub">
    <img src="https://img.shields.io/badge/DEVELOPER-ysl--aihub-0969da?style=flat-square&logo=github&logoColor=white" alt="Developer ysl-aihub" />
  </a>
  <a href="https://github.com/ysl-aihub/Dev.Rio.github.io/stargazers">
    <img src="https://img.shields.io/github/stars/ysl-aihub/Dev.Rio.github.io?style=flat-square" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/ysl-aihub/Dev.Rio.github.io/commits">
    <img src="https://img.shields.io/github/last-commit/ysl-aihub/Dev.Rio.github.io?style=flat-square" alt="Last Commit" />
  </a>
  <a href="https://github.com/ysl-aihub/Dev.Rio.github.io/issues">
    <img src="https://img.shields.io/github/issues/ysl-aihub/Dev.Rio.github.io?style=flat-square" alt="Open Issues" />
  </a>
  <!-- Bỏ comment nếu repo đã có file LICENSE (đổi "main" nếu nhánh mặc định khác) -->
  <!--
  <a href="https://github.com/ysl-aihub/Dev.Rio.github.io/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/ysl-aihub/Dev.Rio.github.io?style=flat-square" alt="License" />
  </a>
  -->

  <br />
  <br />

  <!-- Ảnh preview -->
  <a href="https://ysl-aihub.github.io/Dev.Rio.github.io/#mini-terminal">
    <img src="assets/preview.jpg" alt="Preview giao diện web" width="900" />
  </a>

  <br />
  <sub><i>👆 Nhấn vào nút hoặc ảnh để trải nghiệm trực tiếp</i></sub>

</div>

## Build và triển khai bản bảo vệ

Mã nguồn trong `index.html`, `style.css` và `script.js` vẫn được giữ nguyên, dễ đọc để chỉnh sửa. Lệnh build tạo `dist/` riêng: HTML/CSS được thu gọn, JavaScript được thu gọn và obfuscate ở mức vừa phải, còn toàn bộ `assets/` và cấu hình PWA được giữ nguyên byte-for-byte.

```sh
npm ci --ignore-scripts
npm test
```

GitHub Actions chạy build và kiểm tra cho Pull Request và push lên `main`. Để đưa artifact đã build lên GitHub Pages:

1. Sau khi rà soát và merge Pull Request, vào **Settings → Pages** và chọn **GitHub Actions** làm nguồn triển khai.
2. Vào **Actions → Build and deploy protected site → Run workflow**, chọn nhánh `main` và chạy workflow. Job triển khai chỉ chạy khi được gọi thủ công trên `main`; push và Pull Request khác chỉ build, kiểm tra và tải artifact lên.

Cho đến khi đổi nguồn Pages và chạy workflow thủ công, website đang triển khai từ `main`/`/` tiếp tục hoạt động theo cách cũ.

Quy trình không yêu cầu API key. IP counter gọi các dịch vụ công khai từ trình duyệt; namespace/key đếm lượt ở frontend không phải bí mật và không nên dùng để bảo vệ dữ liệu hay quyền truy cập. Không đặt private key, credential thanh toán hoặc secret server-side trong mã nguồn, build artifact hay biến frontend.

Obfuscation chỉ tăng công sức đọc mã, không thể ngăn sao chép hoặc trích xuất logic chạy trên trình duyệt. Nếu sau này cần cấp phép sản phẩm, giữ mã và khóa ký ở backend: máy chủ xác thực tài khoản/đơn hàng, cấp token quyền sử dụng ngắn hạn có chữ ký, giới hạn tần suất và thu hồi quyền khi cần. Frontend gửi token đến API; khóa riêng chỉ nằm ở máy chủ, trong khi mã quan trọng/tài nguyên được bảo vệ phải được phục vụ hoặc xác thực server-side. Không dựa vào kiểm tra cấp phép phía client làm ranh giới bảo mật.

## Điểm chính

- **Hai chế độ Đêm ấm / Giấy sáng:** Tự nhận theo giao diện hệ thống và lưu lại lựa chọn của người xem, đi kèm mảng liên kết đảo sắc để dễ đọc.
- **Tự thích ứng dọc và ngang:** Màn hình dọc hiển thị một cột gọn; xoay ngang chuyển sang lưới hai cột lệch kèm chuyển cảnh nhẹ.
- **Video hai phiên bản:** Tự nạp `hero-portrait.mp4` khi cầm dọc và `hero-landscape.mp4` khi xoay ngang. Nếu chưa tải video lên hoặc máy bật tiết kiệm pin, khung sẽ giữ ảnh bìa dự phòng.
- **Nhạc nền nhẹ:** Phát `assets/bgm.mp3` khi người dùng bấm bật, tự tạm dừng lúc chuyển tab và tự hạ nhỏ tiếng nếu bật âm thanh video.
- **Tiện ích vừa đủ:** Đếm lượt ghé theo IP (từ mốc 8.203), đồng hồ giờ Việt Nam, sao chép nhanh `@Rioysl`, chia sẻ trang bằng Web Share API và hỗ trợ thêm ra màn hình chính (`manifest.json`).

## Cấu trúc thư mục

```text
RioProfile/
├── index.html               # Cấu trúc trang và thẻ SEO / Open Graph
├── style.css                # Biến màu sáng/tối, lưới dọc/ngang và chuyển cảnh
├── script.js                # Đổi theme, video hai hướng, nhạc nền và đếm lượt ghé
├── manifest.json            # Cấu hình PWA thêm ra màn hình chính
├── scripts/                 # Build và kiểm tra artifact đã minify/obfuscate
├── .github/workflows/       # Kiểm thử Pull Request và xuất bản GitHub Pages
├── dist/                    # Artifact sinh ra; không chỉnh sửa thủ công
├── README.md                # Tài liệu giới thiệu dự án
└── assets/
    ├── hero-portrait.mp4    # Video dọc (H.264 + AAC, nên bật faststart)
    ├── hero-landscape.mp4   # Video ngang (H.264 + AAC, nên bật faststart)
    ├── poster-portrait.jpg  # Ảnh xem trước cho khung dọc
    ├── poster-landscape.jpg # Ảnh xem trước cho khung ngang
    ├── bgm.mp3              # Nhạc nền (nhạc tự làm hoặc không bản quyền)
    └── icon-192.png         # Icon ứng dụng khi lưu ra màn hình chính