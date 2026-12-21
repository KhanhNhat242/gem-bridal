# GEM Bridal — Tài liệu yêu cầu website demo

> Nguồn: **Phiếu Dev 111 – GEM Bridal** (file `gem-bridal.pdf`, sale ghi).
> Đây là **nguồn sự thật duy nhất (single source of truth)** về nội dung và phạm vi dự án.
> Mọi thông tin trên website phải truy được về tài liệu này. Nếu tài liệu chưa có → **không tự bịa**, ghi vào mục [9. Câu hỏi mở](#9-câu-hỏi-mở--cần-xác-nhận).

Quy ước trạng thái dùng trong tài liệu:

| Nhãn | Ý nghĩa | Cách dùng trên web |
|---|---|---|
| ✅ **Đã xác nhận** | Sale ghi là dữ kiện | Dùng trực tiếp |
| 🌐 **Nguồn công khai** | Sale tự tìm trên mạng, khách chưa duyệt | Dùng được cho demo, phải dễ sửa (đặt trong file nội dung) |
| 💡 **Đề xuất** | Sale/dev đề xuất, **khách chưa xác nhận** | Dùng cho demo, không được trình bày như cam kết của khách |
| ❓ **Còn trống / mâu thuẫn** | Không có dữ liệu hoặc dữ liệu xung đột | Không bịa; dùng placeholder có đánh dấu, hỏi sale |

---

## 1. Thông tin phiếu

| Trường | Giá trị | Trạng thái |
|---|---|---|
| STT phiếu | **111** | ✅ |
| Ngày giao hồ sơ | **18/12/2026** | ✅ |
| Sale phụ trách | **Trọng Phúc** | ✅ |
| Mã DN (file sale) | **DN0023** | ✅ |
| Dev phụ trách | _(ô vàng – dev điền)_ | ❓ |
| Trạng thái demo | _(ô vàng – dev chọn)_ | ❓ |
| Link demo | _(ô vàng – dev dán link)_ | ❓ |
| Trạng thái gửi sale | _(ô vàng – chọn "Xong - chờ sale gửi" thì phiếu tự đóng)_ | ❓ |
| Ưu tiên (GĐ chọn) | _(trống)_ | ❓ |
| Hạn giao demo | _(trống — ghi chú phiếu: **"SALE GHI HẠN"**)_ | ❓ |
| Ngày gửi khách | _(trống)_ | ❓ |
| Phản hồi của khách | _(trống)_ | ❓ |

**Quy trình phiếu:** dev điền đủ 4 ô vàng (dev phụ trách, trạng thái demo, link demo, trạng thái gửi sale). Khi chọn **"Xong - chờ sale gửi"** phiếu tự đóng → chỉ chọn khi demo đã deploy, có link chạy được và đã tự kiểm tra theo [mục 8](#8-tiêu-chí-hoàn-thành-definition-of-done).

---

## 2. Thông tin doanh nghiệp

| Trường | Giá trị | Trạng thái |
|---|---|---|
| Tên doanh nghiệp | **GEM Bridal** | ✅ |
| Ngành | Studio ảnh cưới / áo cưới (phiếu ghi "Sudio" — lỗi chính tả của *Studio*) | ✅ |
| Tỉnh / TP | **Cà Mau** | ✅ |
| Người liên hệ | **Duy Gem** | ✅ |
| SĐT / Zalo | **0946 949 456** (dạng số: `0946949456`) | ✅ |
| Facebook Page | https://www.facebook.com/gembridal/ | ✅ |
| Địa chỉ | **56 Trần Văn Bỉnh, phường Tân Thành, Cà Mau** | 🌐 |
| Hotline | **0946 949 456** (trùng SĐT liên hệ) | 🌐 |
| Email | **gemstudio93@gmail.com** | 🌐 |
| Website hiện tại | _(trống — khách chưa có website)_ | ❓ |
| Google Maps | Xem cảnh báo bên dưới | ❓ **mâu thuẫn** |

### ⚠️ Mâu thuẫn Google Maps (bắt buộc xử lý trước khi gửi demo)

Link Google Maps trong phiếu trỏ tới **"GEM Wedding – Ho Chi Minh"**, toạ độ `10.8290089, 106.670104` (khu vực **TP. Hồ Chí Minh**), **không phải Cà Mau**:

```
https://www.google.com/maps/place/GEM+Wedding+-+Ho+Chi+Minh/@10.8290089,106.670104,17z/data=!3m1!4b1!4m6!3m5!1s0x317529ffd8466dd9:0xd9583ac39bfc98a4!8m2!3d10.8290089!4d106.670104!16s%2Fg%2F11fl7_xh7c?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D
```

Trong khi địa chỉ, tỉnh/TP và khách hàng mục tiêu đều là **Cà Mau**. Có thể đây là một doanh nghiệp/chi nhánh khác.

**Cách xử lý cho demo:** **không** nhúng link/toạ độ HCM này. Nút "Chỉ đường" và bản đồ dùng truy vấn theo địa chỉ Cà Mau:
`https://www.google.com/maps/search/?api=1&query=56+Trần+Văn+Bỉnh,+Tân+Thành,+Cà+Mau` (URL-encode khi dùng). Báo sale xác nhận link Maps đúng.

---

## 3. Mục tiêu & đối tượng

| Trường | Nội dung | Trạng thái |
|---|---|---|
| Khách đồng ý xem demo? (bắt buộc) | _(trống)_ | ❓ — hỏi sale trước khi gửi |
| **Mục tiêu website** | **Đặt lịch / nhận tư vấn** → mọi trang phải dẫn về hành động đặt lịch/liên hệ | ✅ |
| Khách hàng mục tiêu | Các cặp đôi chuẩn bị kết hôn tại **Cà Mau và khu vực lân cận**; cô dâu ưu tiên **váy cưới cao cấp, makeup sang trọng, album ảnh hiện đại, có dấu ấn riêng** | 💡 |
| Ngôn ngữ | **Tiếng Việt** (chỉ một ngôn ngữ) | ✅ |

---

## 4. Sản phẩm / dịch vụ chính

Đúng 5 nhóm dịch vụ theo phiếu (✅). Không thêm dịch vụ khác khi chưa có xác nhận:

1. **Chụp ảnh cưới tại studio và ngoại cảnh**
2. **Album cưới phong cách Luxury Bride**
3. **Váy cưới cao cấp**
4. **Trang điểm cô dâu**
5. **Tư vấn concept, tạo dáng và phối trang phục**

### Điểm mạnh / khác biệt (USP) — 🌐 theo nguồn công khai

- Định hướng **Luxury Bride**: ảnh cưới **sang trọng nhưng tự nhiên**.
- **Váy cưới đa dạng phong cách**.
- **Ekip chụp ảnh và makeup hỗ trợ tạo dáng, phối concept**.
- Có chụp **studio và ngoại cảnh**.

> Không được bổ sung số liệu "thành tích" (số cặp đôi, năm kinh nghiệm, giải thưởng, đánh giá sao, testimonial…) khi phiếu không cung cấp.

---

## 5. Chức năng cần có

| # | Chức năng | Ghi chú triển khai |
|---|---|---|
| F1 | **Trang chủ** | Hero ảnh lớn + thông điệp Luxury Bride + CTA "Đặt lịch tư vấn" ngay màn hình đầu |
| F2 | **Giới thiệu GEM Bridal** | Dựa trên USP ở mục 4, không bịa lịch sử/con số |
| F3 | **Album / gallery ảnh cưới theo concept** | Tab **Studio** / **Váy cưới** (tab **Ngoại cảnh** tạm ẩn tới khi có ảnh — Q9); bố cục mosaic rải tự do (12 ô, ảnh to nhỏ xen kẽ); ảnh vượt số ô → nút "Xem thêm" mở modal lưới ảnh còn lại; xem ảnh lớn (lightbox) |
| F4 | **Bộ sưu tập váy cưới** | Gộp vào section Album (F3) dưới dạng tab "Váy cưới" (`#vay-cuoi` mở đúng tab); xem ảnh lớn; **không hiển thị giá** (chưa có bảng giá) |
| F5 | **Dịch vụ makeup** | Trang/section riêng cho trang điểm cô dâu |
| F6 | **Form đặt lịch tư vấn / chụp thử** | Xem đặc tả F6 bên dưới |
| F7 | **Nút Gọi / Zalo / Messenger** | Nút nổi (floating), luôn thấy trên mobile |
| F8 | **Chỉ đường Google Maps** | Theo địa chỉ Cà Mau (xem cảnh báo mục 2) |
| F9 | **Giao diện mobile** | Mobile-first; phần lớn khách vào từ điện thoại/Facebook |

### Đặc tả F6 — Form đặt lịch

Trường đề xuất (tối giản để tăng tỉ lệ gửi):

| Trường | Bắt buộc | Kiểm tra |
|---|---|---|
| Họ tên | ✔ | không rỗng |
| Số điện thoại | ✔ | SĐT Việt Nam 10 số, bắt đầu bằng `0` (cho phép `+84`) |
| Nhu cầu | ✔ | chọn 1+ trong: Chụp ảnh cưới studio / Chụp ngoại cảnh / Thuê váy cưới / Trang điểm cô dâu / Tư vấn concept / Chụp thử |
| Ngày dự kiến | ✘ | không chọn ngày trong quá khứ |
| Ghi chú | ✘ | — |
| Đồng ý liên hệ: "Tôi đồng ý để GEM Bridal liên hệ xác nhận lịch; thông tin được bảo mật." | ✔ | phải tick mới gửi được |

- Sau khi gửi: hiện thông báo thành công rõ ràng + gợi ý nhắn Zalo để được phản hồi nhanh.
- **Nơi nhận dữ liệu form chưa được xác định** (❓). Với demo: xử lý qua một điểm duy nhất (server action / route handler) có `TODO` rõ ràng; **không** gửi dữ liệu tới dịch vụ bên thứ ba nào khi chưa được duyệt.

### Liên kết liên hệ chuẩn

| Kênh | Link |
|---|---|
| Gọi | `tel:0946949456` |
| Zalo | `https://zalo.me/0946949456` |
| Messenger | `https://m.me/gembridal` |
| Facebook | `https://www.facebook.com/gembridal/` |
| Email | `mailto:gemstudio93@gmail.com` |

---

## 6. Nhận diện & phong cách — 💡 đề xuất, chưa xác nhận với khách

- **Màu chủ đạo:** trắng ngà (ivory), đen, champagne.
- **Phong cách:** sang trọng, tối giản, **gallery ảnh khổ lớn**.
- **Website tham khảo** (đề xuất, khách chưa xác nhận):
  - https://gaonauwedding.com/
  - https://wedding.guustudio.vn/
  → Chỉ tham khảo bố cục/cảm giác; **không sao chép** nội dung, hình ảnh, mã nguồn hay nhận diện của các site này.
- Bộ nhận diện/màu chính thức **chưa xác nhận** → mọi màu phải khai báo qua design token để đổi một chỗ là xong.

## 7. Tư liệu

| Loại | Link | Ghi chú |
|---|---|---|
| Logo (Drive) | https://drive.google.com/drive/folders/1ZPe_hfIusDQxc3SuKM-HlXLGb__IQhRa?usp=drive_link | Tải về `public/images/brand/` |
| Ảnh / tư liệu (Drive) | https://drive.google.com/drive/folders/1fNknwNqBkQvWm7cbWLLU8IAGpRhoQj23?usp=drive_link | Tải về `public/images/...` theo nhóm |

Đã có trong repo (21/12/2026):
- `public/images/main-logo.png` — logo gốc (nền trắng). Bản tách nền: `public/images/brand/gem-logo-dark.png` (chữ đen, dùng trên nền ngà) và `gem-logo-light.png` (chữ ngà, dùng trên nền đen).
- `public/images/library/` — 87 ảnh từ Drive (1 file trùng `(1)`), **toàn bộ là ảnh studio**, 1366×2048 dọc; riêng `912570953_…` là ảnh ngang 2048×1366 (dùng cho Hero desktop). Danh mục ảnh dùng trên web: `lib/images.ts`.
- **Chưa có ảnh ngoại cảnh** → tab "Ngoại cảnh" trong Album tạm ẩn; thêm ảnh vào `outdoorAlbum` (`lib/images.ts`) là tab tự hiện lại (Q9).

Ảnh của khách phải lấy từ Drive; không dùng ảnh stock hay ảnh AI rồi trình bày như tác phẩm của GEM Bridal.

**Nội dung chưa có** (❓): bảng giá, gói chụp, giờ mở cửa, giới thiệu chi tiết, đội ngũ, đánh giá khách hàng. → Không hiển thị giá/giờ mở cửa giả; nếu cần section thì dùng CTA "Liên hệ để nhận báo giá".

**Lưu ý / điều cần tránh** (từ phiếu): _(trống)_.

---

## 8. Tiêu chí hoàn thành (Definition of Done)

Demo chỉ được đánh dấu **"Xong - chờ sale gửi"** khi đạt tất cả:

- [ ] Đủ F1–F9 ở mục 5.
- [ ] Toàn bộ nội dung tiếng Việt có dấu, hiển thị đúng font (không lỗi dấu).
- [ ] Thông tin liên hệ khớp mục 2 (SĐT, Zalo, Messenger, email, địa chỉ) và **chỉ khai báo một chỗ**.
- [ ] Không có nội dung còn sót từ template (vd. "Booking Homestay", "Home page...", "Generated by create next app").
- [ ] Không có giá, số liệu, đánh giá, giải thưởng bịa.
- [ ] Bản đồ/chỉ đường trỏ về Cà Mau, không phải toạ độ HCM.
- [ ] Hiển thị tốt ở 360px, 768px, 1280px+; nút gọi/Zalo luôn bấm được trên mobile.
- [ ] Form kiểm tra dữ liệu đúng, có trạng thái loading / thành công / lỗi.
- [ ] Ảnh tối ưu qua `next/image`, có `alt` tiếng Việt.
- [ ] SEO cơ bản: `<html lang="vi">`, title/description riêng mỗi trang, Open Graph có ảnh.
- [ ] `npm run lint` và `npm run build` chạy sạch.
- [ ] Đã deploy, link demo dán vào phiếu.

---

## 9. Câu hỏi mở / cần xác nhận

| # | Câu hỏi | Hỏi ai | Ảnh hưởng |
|---|---|---|---|
| Q1 | Link Google Maps trỏ "GEM Wedding – HCM", không khớp địa chỉ Cà Mau. Link đúng là gì? | Sale (Trọng Phúc) | F8 |
| Q2 | Khách đã đồng ý xem demo chưa? (trường bắt buộc, đang trống) | Sale | Gửi demo |
| Q3 | Hạn giao demo? (phiếu ghi "SALE GHI HẠN") | Sale | Tiến độ |
| Q4 | Dữ liệu form đặt lịch gửi về đâu (email / Google Sheet / Zalo OA / CRM)? | Sale/GĐ | F6 |
| Q5 | Màu/nhận diện chính thức? Logo trên Drive đã là bản cuối? | Khách qua sale | Mục 6 |
| Q6 | Có bảng giá / gói chụp / giờ mở cửa muốn công khai không? | Khách qua sale | Nội dung |
| Q7 | Messenger dùng username `gembridal` có đúng không? | Sale | F7 |
| Q8 | Có lưu ý / điều cần tránh nào không? (đang trống) | Sale | Toàn bộ |
| Q9 | Xin bộ ảnh **ngoại cảnh** (Drive hiện chỉ có ảnh studio) để bật lại tab "Ngoại cảnh" của Album (đang ẩn) | Khách qua sale | F3 |
| Q10 | Tên chính thức các mẫu váy (web đang dùng tên mô tả theo ảnh, vd. "Ren hoa phủ toàn thân"; 27 mẫu lấy từ kho ảnh Drive) | Khách qua sale | F4 |

Khi một câu hỏi được trả lời: cập nhật bảng ở mục tương ứng, đổi trạng thái, xoá dòng khỏi mục 9 và ghi vào [Nhật ký thay đổi](#10-nhật-ký-thay-đổi).

## 10. Nhật ký thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 21/12/2026 | Tạo tài liệu từ Phiếu Dev 111 | gem-bridal.pdf |
| 21/12/2026 | Chốt định hướng thiết kế landing page 1 trang (Luxury Bridal Editorial, 9 section, token màu/font/khoảng cách) — xem RULES.md R4.1 | Mô tả thiết kế dev nhận ngày 21/12/2026 |
| 21/12/2026 | Ghi nhận kho ảnh thực tế (toàn ảnh studio), thêm Q9 – Q10 | public/images |
| 21/12/2026 | Áp dụng phong cách theo section (Bento cho Dịch vụ, Editorial Grid, micro-interactions form/tab, khối CTA cuối nền đen) — xem RULES.md R4.2. Không thêm nội dung mới ngoài mục 2–4 | Phân tích phong cách dev nhận ngày 21/12/2026 |
| 21/12/2026 | Rà soát chống "AI slop": bỏ eyebrow/đánh số/hoạ tiết thừa, gộp CTA lặp, viết lại tiêu đề Giới thiệu – Dịch vụ – CTA cuối cho cụ thể (nội dung vẫn từ mục 2–4) — xem RULES.md R4.3 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Gộp section Váy cưới vào Album: thêm tab "Váy cưới", cụm ảnh bố cục hình trái tim (20 ô desktop / 12 ô mobile), nút "Xem thêm" mở modal ảnh còn lại; bổ sung 21 ảnh váy chưa dùng từ kho Drive — xem RULES.md R4.1, R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Tạm ẩn tab "Ngoại cảnh" trong Album (chưa có ảnh); bỏ khối "đang cập nhật". Tab tự hiện lại khi `outdoorAlbum` có ảnh | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Làm lại section Giới thiệu bố cục 3 cột (nội dung / dải ảnh dọc tự cuộn, dừng khi hover / ảnh lớn); nội dung giữ nguyên từ mục 4 — xem RULES.md R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Đổi section Dịch vụ từ Bento sang carousel cuộn-để-chuyển (ảnh lớn active + dải ảnh nhỏ trượt trái, ảnh ngoài cùng phóng to thành ảnh lớn); vẫn đúng 5 dịch vụ mục 4 — xem RULES.md R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Section Trang điểm: thêm carousel quỹ đạo tròn ghim khi cuộn cho 4 phong cách makeup (desktop > 1025px), giữ bố cục cũ làm bản dự phòng; không thêm nội dung mới — xem RULES.md R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Tiêu đề Hero "Luxury Bride — Sang trọng nhưng tự nhiên": thêm hiệu ứng chữ nổi khối 3D (DepthText, React Bits — chuyển sang TypeScript, màu theo token); nội dung không đổi — xem RULES.md R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Bỏ hiệu ứng chữ nổi 3D ở dòng "Luxury Bride" (Hero), chỉ giữ ở dòng "Sang trọng nhưng tự nhiên" | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Section Giới thiệu: bỏ padding trên/dưới; ảnh nhỏ trong khối nội dung có hiệu ứng bồng bềnh như trên mặt nước + dịch nhẹ theo con trỏ chuột trong phạm vi section — xem RULES.md R4.1, R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Album: ảnh có thể khai báo điểm lấy nét (`focus`) để ô hẹp không cắt mặt cô dâu. Makeup (desktop có carousel): tiêu đề căn giữa chiều ngang | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Form đặt lịch (F6): thêm ô đồng ý bắt buộc "Tôi đồng ý để GEM Bridal liên hệ xác nhận lịch; thông tin được bảo mật." (kiểm tra cả client và server) | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Album: đổi cụm ảnh hình trái tim sang bố cục mosaic rải tự do (12 ảnh to nhỏ từ lg, masonry trên mobile). Hero: giới hạn chiều cao tối đa trên màn hình lớn — xem RULES.md R4.1, R4.2 | Yêu cầu dev nhận ngày 21/12/2026 |
| 21/12/2026 | Menu mobile: phủ toàn màn hình, nền ivory đặc (sửa lỗi menu bị trong suốt), khoá cuộn trang khi đang mở | Yêu cầu dev nhận ngày 21/12/2026 |
