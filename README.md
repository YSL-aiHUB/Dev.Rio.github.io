# Rio (@Rioysl)

Trang cá nhân tĩnh chạy trên GitHub Pages, viết thuần bằng HTML, CSS và JavaScript. Thiết kế theo hướng tạp chí tối giản, kết hợp hai tông **Đêm ấm** (`#10100E`) và **Giấy sáng** (`#F5F2EB`) bù đắp xen kẽ nhau.

**Xem trực tiếp:** [https://ysl-aihub.github.io/Dev.Rio.github.io/#mini-terminal](https://ysl-aihub.github.io/Dev.Rio.github.io/#mini-terminal)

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
├── README.md                # Tài liệu giới thiệu dự án
└── assets/
    ├── hero-portrait.mp4    # Video dọc (H.264 + AAC, nên bật faststart)
    ├── hero-landscape.mp4   # Video ngang (H.264 + AAC, nên bật faststart)
    ├── poster-portrait.jpg  # Ảnh xem trước cho khung dọc
    ├── poster-landscape.jpg # Ảnh xem trước cho khung ngang
    ├── bgm.mp3              # Nhạc nền (nhạc tự làm hoặc không bản quyền)
    └── icon-192.png         # Icon ứng dụng khi lưu ra màn hình chính