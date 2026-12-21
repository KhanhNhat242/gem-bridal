# GEM Bridal — Quy tắc dự án (bắt buộc)

Áp dụng cho **mọi** thay đổi: người viết code, AI agent (Claude, Codex, Cursor…), và mọi tính năng thêm sau này.
Nếu một yêu cầu mới mâu thuẫn với các quy tắc này hoặc với [REQUIREMENTS.md](./REQUIREMENTS.md) → **dừng lại và hỏi**, không tự quyết.

---

## R0. Trước khi làm bất cứ việc gì

1. Đọc [docs/REQUIREMENTS.md](./REQUIREMENTS.md). Đó là nguồn sự thật duy nhất về nội dung và phạm vi.
2. Next.js trong repo là **16.x** (có thay đổi phá vỡ). Trước khi viết code Next, đọc hướng dẫn tương ứng trong `node_modules/next/dist/docs/` và tuân theo cảnh báo deprecated. Không viết theo trí nhớ về Next 13/14/15.
3. Xem code hiện có và tái sử dụng component/token/tiện ích sẵn có trước khi tạo mới.

## R1. Nội dung — không bịa

- Mọi thông tin hiển thị (tên, SĐT, địa chỉ, email, dịch vụ, USP) phải lấy từ REQUIREMENTS.md.
- **Cấm** tự tạo: giá, gói dịch vụ, giờ mở cửa, số năm kinh nghiệm, số cặp đôi, giải thưởng, đánh giá sao, testimonial, tên nhân viên, chính sách.
- Thiếu nội dung → dùng CTA "Liên hệ để được tư vấn/báo giá" hoặc placeholder có `TODO(content):` trong code, rồi thêm câu hỏi vào mục 9 của REQUIREMENTS.md.
- Không dùng link/toạ độ Google Maps "GEM Wedding – Ho Chi Minh" cho tới khi sale xác nhận (Q1). Chỉ đường theo địa chỉ Cà Mau.
- Không sao chép nội dung, ảnh, code hay nhận diện từ site tham khảo (gaonauwedding.com, wedding.guustudio.vn).
- Không dùng ảnh stock và trình bày như tác phẩm của GEM Bridal. Ảnh thật lấy từ Drive của khách; ảnh tạm phải đặt tên có tiền tố `placeholder-`.

## R2. Ngôn ngữ & văn phong

- Toàn bộ nội dung hiển thị bằng **tiếng Việt có dấu**, chuẩn Unicode NFC. `<html lang="vi">`.
- Văn phong: sang trọng, ấm áp, ngắn gọn; xưng **"GEM Bridal"/"chúng tôi"**, gọi khách **"bạn"** hoặc **"cô dâu & chú rể"**. Không dùng ngôn ngữ phóng đại kiểu "số 1", "rẻ nhất", "tốt nhất".
- Định dạng: SĐT hiển thị `0946 949 456`; ngày `dd/mm/yyyy`.
- **Không để 1 chữ rớt xuống dòng cuối** ở mọi màn hình: mọi tiêu đề/đoạn văn hiển thị phải bọc qua `nw()` (`lib/text.ts`) — hàm này nối chữ cuối và giữ các cụm như "GEM Bridal", "Cà Mau", "cô dâu" trên một dòng. CSS đã đặt `text-wrap: balance` cho h1–h4 và `pretty` cho đoạn văn. Cụm từ ghép mới hay bị tách → thêm vào `KEEP_TOGETHER`.
- Code, tên biến, tên file: tiếng Anh. Comment có thể tiếng Việt.

## R3. Một nguồn dữ liệu (single source of truth trong code)

- Thông tin doanh nghiệp & liên hệ chỉ khai báo ở `lib/site-config.ts` (tên, SĐT, Zalo, Messenger, Facebook, email, địa chỉ, link Maps).
- Nội dung dài (dịch vụ, album, váy, makeup) đặt trong `content/` hoặc `lib/data/` dạng dữ liệu có kiểu TypeScript — **không** hard-code rải rác trong JSX.
- Đổi SĐT/địa chỉ/màu phải chỉ cần sửa **một chỗ**.

## R4. Thiết kế & giao diện

- Phong cách: **sang trọng, tối giản, ảnh khổ lớn**; nhiều khoảng trắng; ảnh là nhân vật chính.
- Màu (đề xuất, chưa chốt) khai báo bằng CSS variable/`@theme` trong `app/globals.css`: ivory, đen, champagne (+ các sắc độ cần thiết). **Cấm** mã màu hex rải rác trong component — luôn dùng token.
- Font phải hỗ trợ **tiếng Việt** (`subsets: ["latin", "vietnamese"]` khi dùng `next/font/google`). Gợi ý: một font serif thanh lịch cho tiêu đề + một sans dễ đọc cho nội dung. Geist không có subset tiếng Việt → không dùng cho nội dung.
- Website một chủ đề sáng (light). Không tự bật dark mode theo `prefers-color-scheme` vì phá màu thương hiệu.
- **Mobile-first**: thiết kế từ 360px rồi mở rộng. Kiểm tra 360 / 768 / 1280px+.
- Nút liên hệ nổi (Gọi / Zalo / Messenger) luôn hiển thị trên mobile, không che nội dung quan trọng hay nút gửi form.
- Mỗi màn hình phải có đường dẫn tới hành động chính: **Đặt lịch tư vấn**.
- Hiệu ứng: dùng hệ thống `data-reveal` sẵn có trong `globals.css` (kích hoạt bởi `components/RevealObserver.tsx`, độ trễ qua `delay()` trong `lib/reveal.ts`); tôn trọng `prefers-reduced-motion`. Không thêm thư viện animation nặng khi chưa cần.

### R4.1 Hệ thống thiết kế landing page (Luxury Bridal Editorial) — đã chốt 21/12/2026

| Token (`app/globals.css`) | Mã | Dùng cho |
|---|---|---|
| `ivory` | #FAF8F5 | nền chính |
| `paper` | #FFFFFF | nền xen kẽ |
| `ink` | #141312 | khối nền tối (Hero, Makeup, Footer), nút |
| `ink-soft` | #1F1D1B | chữ chính |
| `muted` / `muted-light` | #6B655E / #B9B1A6 | chữ phụ trên nền sáng / tối |
| `line` | #E8E2D9 | viền mảnh |
| `champagne` | #C5A46D | màu nhấn, nút chính (chữ `ink`) — chỉ dùng cho chữ trên nền tối |
| `champagne-soft` | #E6D7BC | đường kẻ phân tách section |
| `champagne-deep` | #85683A | chữ champagne trên nền sáng (đạt tương phản AA) |

- **Font:** tiêu đề `font-display` = Cormorant Garamond; nội dung/form `font-sans` = Be Vietnam Pro; cả hai nạp `subsets: ['latin','vietnamese']`.
- **Khoảng cách dọc section (mobile / desktop):** Hero cao 1 màn hình (`h-svh`) nhưng từ lg tối đa `52rem` (≈ ½ bề ngang khi chữ co giãn ≥ 1680px) để màn lớn không bị Hero chiếm trọn; Giới thiệu không padding dọc (bố cục 3 cột sát hai đường kẻ phân tách); Makeup `py-16 lg:py-26`; Dịch vụ là khối ghim cao `100svh + 4 × 110svh` (nội dung `h-svh`); Form `py-18 lg:py-28`; Album `py-18 lg:py-30`; Bản đồ `py-15 lg:py-24`; Footer `py-12 lg:py-16`.
- **Tiêu đề → nội dung:** `mb-8 lg:mb-12`. **Khoảng cách lưới ảnh:** `gap-4` mobile, `gap-7`–`gap-8` desktop. **Bo góc ảnh:** 0–4px (`rounded-[2px]`), không bo tròn mạnh.
- **Token bổ sung:** `field` #928C83 (viền input/chip trên nền sáng, đạt 3:1 cho thành phần UI), `error` #A23B2A (chữ/viền lỗi form).
- **Thứ tự nền:** Hero ink → Giới thiệu ivory → Dịch vụ paper → Album ivory (gồm tab Váy cưới) → Makeup ink → Form ivory → Bản đồ paper → CTA cuối ink (`FinalCta`, `#cta-cuoi`) → Footer ink. Giữa 2 section nền sáng luôn đặt `<Divider bg=… />` (một đường kẻ champagne nhạt, không hoạ tiết), **không** đóng khung hộp.
- **Tiêu đề section:** luôn dùng `components/ui/SectionHeading.tsx`. **Nút:** luôn dùng `buttonClass()` / `ButtonLink` trong `components/ui/Button.tsx`.
- **Lưới không để ô trống:** số ảnh/thẻ phải chia hết cho số cột ở mọi breakpoint (vd. Album mosaic: 12 ô từ `lg` / masonry 2–3 cột dưới lg, tab ít hơn 12 ảnh thì masonry ở mọi màn hình; Dịch vụ: 1 ảnh lớn + dải ảnh nhỏ trong carousel).
- **Màn hình lớn:** từ 1680px trở lên toàn bộ bố cục phóng theo bề ngang (`html { font-size: calc(100vw / 105) }`) → không có khoảng trống thừa hai bên. Kích thước/khoảng cách dùng đơn vị Tailwind (rem), không dùng px cố định cho layout.
- **Nút nổi Gọi/Zalo/Messenger** (`FloatingContact`): trên mobile/tablet tự ẩn ở Hero, carousel Dịch vụ, form đặt lịch, CTA cuối và footer; không hiệu ứng pulse; không đặt nội dung tương tác quan trọng sát mép phải-dưới trên desktop.

### R4.2 Phong cách theo section (áp dụng 21/12/2026)

| Section | Phong cách | Quy tắc |
|---|---|---|
| Toàn trang | Minimalist Monochrome | Nền ivory/paper/ink, champagne chỉ làm điểm nhấn; không gradient màu, không đổ bóng nặng |
| Hero + tiêu đề section | Exaggerated Minimalism + Hero-Centric | Tiêu đề Cormorant cỡ lớn (`SectionHeading`), không glow/pulse/blob sáng; Hero chỉ 1 màn hình. Dòng tiêu đề Hero "Sang trọng nhưng tự nhiên" dùng chữ nổi khối 3D `DepthText` (`components/ui/DepthText.tsx`, React Bits; dòng "Luxury Bride" để chữ phẳng): nghiêng nhẹ tự xoay + theo chuột, màu khối `champagne-deep`, không bóng đổ; lớp khối vẽ bằng `::before` (không nhân bản chữ trong DOM); reduced-motion đứng yên |
| Giới thiệu | Editorial 3 cột | Trái: khối nội dung nền paper (ảnh nhỏ bồng bềnh như trên mặt nước — `.float-water` — và dịch/nghiêng nhẹ theo chuột khi chuột trong section — `PointerFloat`, chỉ chuột/bút, tắt khi reduced-motion → tiêu đề → giới thiệu → đường kẻ → 4 USP, căn giữa trong cột); giữa: dải ảnh dọc tự cuộn từ dưới lên (`.marquee-up`, dừng khi hover/focus, tắt khi reduced-motion); phải: ảnh lớn. Ảnh giữ màu gốc, không chuyển đen trắng |
| Makeup | Carousel quỹ đạo tròn (desktop) / Editorial Grid (dự phòng) | Desktop > 1025px, không reduced motion: tiêu đề căn giữa chiều ngang phía trên, khung ghim sticky (~90svh/mục): tên 4 phong cách (trái, champagne khi active) và ảnh (phải) xoay trên hai quỹ đạo tròn ngược chiều (`MakeupRoll.tsx`, JS thuần). Thẻ chỉ có ảnh (chưa có mô tả phong cách — không bịa); `rounded-[2px]`, không bóng đổ. Màn nhỏ / reduced motion: ảnh bìa + lưới 4 phong cách. Không đặt `overflow-hidden` lên section (hỏng sticky) |
| Album (Studio / Váy cưới; Ngoại cảnh tự hiện khi có ảnh) | Mosaic rải tự do | Từ lg: 12 ảnh to nhỏ khác nhau đặt rải trên mặt bằng tỉ lệ 100:46 (vị trí % cố định trong `MOSAIC`, GalleryTabs.tsx), không chồng nhau, ảnh đầu danh sách vào ô lớn nhất; dưới lg: masonry 2–3 cột khung cao thấp xen kẽ. Không chấm tròn/hoạ tiết trang trí. Ô ảnh cách nhau bằng khe nền ivory, `rounded-[2px]`, **không** khung trắng/bóng đổ; ảnh còn lại xem qua nút "Xem thêm" → modal lưới đều → lightbox |
| Dịch vụ | Carousel cuộn-để-chuyển | Section ghim (sticky), mỗi dịch vụ ~110svh cuộn; trái: ảnh lớn = dịch vụ active (tên + mô tả + **một** nút đặt lịch dùng chung); phải: tiêu đề + dải ảnh nhỏ trượt sang trái, ảnh nhỏ ngoài cùng trượt + phóng to thành ảnh lớn; điều hướng 01 — 05 + mũi tên (cuộn trang tới dịch vụ). CSS nội suy từ `--p` (`.svc-*` trong globals.css); reduced-motion: chuyển thẳng không nội suy; bo góc `rounded-[2px]` |
| Modal "Xem thêm" | Lưới thẻ đồng đều | Ảnh còn lại của tab, bấm mở lightbox |
| Form, tab, lightbox, nút nổi | Micro-interactions | Chip chọn đổi **nền + dấu tick** (không chỉ đổi màu); spinner khi gửi; lỗi `fade-up` cạnh trường; thành công `check-pop` + `aria-live`; tab đổi bằng phím mũi tên; nhấn có `active:scale` |
| Khối tối (Makeup, CTA cuối) | — | Tiêu đề champagne trên nền ink |
| Mọi nơi | Accessible & Ethical | Vùng bấm ≥ 44px (`min-h-11`), `:focus-visible` viền champagne-deep, label thật cho input, alt tiếng Việt, tôn trọng reduced-motion |

- **Cấm:** dark mode tự động, phong cách vintage, parallax theo cuộn trang (ngoại lệ đã duyệt: ảnh nhỏ section Giới thiệu dịch nhẹ theo chuột), social proof (đánh giá/số liệu), soft UI/neumorphism, glassmorphism — ngoại lệ duy nhất: header trong suốt trên Hero được `backdrop-blur` nhẹ.
- Chữ champagne (`text-champagne`) chỉ trên nền tối; chữ nhấn trên nền sáng dùng `text-champagne-deep`.

### R4.3 Chống "AI slop" (áp dụng 21/12/2026)

Mỗi chi tiết phải truyền tải thông tin hoặc phục vụ hành động; trang trí theo thói quen thì bỏ.

- **Không eyebrow trên tiêu đề section** (dòng chữ nhỏ + gạch ngang). `SectionHeading` chỉ có tiêu đề + mô tả. Ngoại lệ: dòng nhận diện ngắn trên Hero (`hero.eyebrow`), không kèm gạch.
- **Không đánh số** (01, 02, "Mẫu 01"…) khi nội dung không có thứ tự thật.
- **Không hoạ tiết theo thói quen:** góc khung/khung viền lồng trong ảnh, chữ xoay dọc, biểu tượng GEM làm dấu phân cách, đường kẻ có hoạ tiết giữa, vạch "cuộn xuống" chạy liên tục, ảnh tự phóng chậm (ken-burns), drop cap, bóng đổ mềm lớn, `backdrop-blur` ngoài header.
- **Không lặp CTA trên từng thẻ** (vd. "Nhận báo giá" ×6, "Tư vấn dịch vụ" ×5): mỗi section tối đa một CTA chính.
- **Tiêu đề cụ thể, không sáo rỗng:** cấm kiểu "Sẵn sàng cho…?", "Nơi … được tôn vinh", đếm số trong tiêu đề ("Năm dịch vụ…"). Tiêu đề nói đúng việc khách làm được ở section đó.
- **Không căn giữa mọi thứ:** khối CTA cuối và các section 2 cột dùng bố cục lệch trái/phải; chỉ căn giữa khi nội dung là một cột ngắn (Dịch vụ, Album, Form).
- **Cấp bậc chữ:** tiêu đề Hero luôn lớn nhất; `SectionHeading` nhỏ hơn một bậc (tối đa `xl:text-[3.875rem]`).
- **Không lặp khẩu hiệu** ("Luxury Bride · Sang trọng nhưng tự nhiên") ở nhiều nơi; dùng ở Hero là đủ.

## R5. Kỹ thuật

- Stack cố định: **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Ant Design 6**. Không thêm framework UI/CSS khác. Thêm dependency mới phải có lý do rõ ràng.
- Mặc định là **Server Component**. Chỉ dùng `'use client'` cho phần thật sự cần tương tác (form, lightbox, menu mobile, bộ lọc), và đặt ở component lá nhỏ nhất có thể.
- Ant Design: dùng cho thành phần form/feedback (Form, Input, DatePicker, Select, message, Modal) khi tiện; layout và trang trí dùng Tailwind. Theme AntD phải map về cùng token màu (ConfigProvider), không để màu xanh mặc định của AntD lộ ra.
- Ảnh: luôn dùng `next/image`, có `width/height` hoặc `fill` + `sizes`, `alt` tiếng Việt mô tả nội dung. Next 16: `priority` đã **deprecated** → dùng `preload` hoặc `fetchPriority="high"`; ảnh khác nhau theo thiết bị dùng `getImageProps` + `<picture>` (xem Hero). Mọi ảnh phải khai báo trong `lib/images.ts`, không viết đường dẫn ảnh trực tiếp trong component.
- Cache Components đang bật: không gọi `new Date()`, `Date.now()`, `Math.random()` khi render server/prerender (đưa vào effect phía client hoặc server action). Ảnh nguồn nén trước khi commit (≤ ~500KB/ảnh, ưu tiên WebP/AVIF).
- Cấu trúc thư mục:
  ```
  app/                 # route (App Router)
  components/          # UI dùng lại (ui/, sections/, layout/)
  content/ | lib/data/ # dữ liệu nội dung có kiểu
  lib/                 # site-config.ts, tiện ích, validation
  public/images/       # brand/ (logo đã tách nền), library/ (ảnh gốc từ Drive; khai báo dùng ở lib/images.ts)
  docs/                # REQUIREMENTS.md, RULES.md
  ```
- Đặt tên: component `PascalCase.tsx`, file khác `kebab-case.ts`, route segment tiếng Anh không dấu (vd. `/album`, `/vay-cuoi` hoặc `/wedding-dresses` — chọn một kiểu và giữ nhất quán; khuyến nghị slug tiếng Việt không dấu cho SEO: `/gioi-thieu`, `/album`, `/vay-cuoi`, `/trang-diem`, `/dat-lich`, `/lien-he`).
- TypeScript strict, không dùng `any` khi tránh được. Không để `console.log` thừa.

## R6. Form đặt lịch

- Ô đồng ý liên hệ (`consent`) là bắt buộc: chưa tick thì báo lỗi cạnh ô và không gửi.
- Validate cả client **và** server. SĐT Việt Nam: `^(0|\+84)\d{9}$` sau khi bỏ khoảng trắng/dấu chấm.
- Có trạng thái loading, thành công, lỗi; chặn gửi trùng (disable nút khi đang gửi).
- Xử lý submit tại **một** server action/route handler duy nhất. Khi chưa có nơi nhận (Q4), để `TODO(backend):` rõ ràng — **không** gửi dữ liệu khách ra dịch vụ bên thứ ba chưa được duyệt, không giả vờ đã gửi email/SMS.
- Không lưu bí mật (API key, token) trong code; dùng biến môi trường `.env.local` (không commit).

## R7. SEO & truy cập

- Mỗi trang có `metadata` riêng (title dạng `"<Trang> | GEM Bridal – Chụp ảnh cưới & Váy cưới Cà Mau"`, description tiếng Việt).
- Open Graph + ảnh chia sẻ (vì khách đến nhiều từ Facebook).
- Có JSON-LD `LocalBusiness` với dữ liệu từ `site-config.ts` (không thêm trường chưa xác nhận như giờ mở cửa).
- Một `<h1>` mỗi trang, heading theo thứ tự. Tương phản chữ đạt WCAG AA (cẩn thận chữ champagne trên nền ivory). Vùng bấm ≥ 44×44px. Link ngoài dùng `target="_blank" rel="noopener noreferrer"`.

## R8. Quy trình làm việc & kiểm tra

- Trước khi báo xong một thay đổi: chạy `npm run lint` và `npm run build`, xem thử trên kích thước mobile.
- Đối chiếu checklist **Definition of Done** (REQUIREMENTS.md mục 8) trước khi đổi trạng thái phiếu sang "Xong - chờ sale gửi".
- Khi nhận thông tin mới từ sale/khách: **cập nhật REQUIREMENTS.md trước**, rồi mới sửa code; ghi vào Nhật ký thay đổi.
- Khi thêm tính năng ngoài danh sách F1–F9: ghi vào REQUIREMENTS.md (mục 5) kèm nguồn yêu cầu trước khi làm.
- Quy tắc mới phát sinh → bổ sung vào file này, không để quy tắc chỉ nằm trong trí nhớ hay chat.
