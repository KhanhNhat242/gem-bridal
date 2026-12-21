/**
 * Nội dung trang chủ — mọi câu chữ đều truy được về docs/REQUIREMENTS.md.
 * KHÔNG thêm giá, số liệu, đánh giá, giải thưởng (docs/RULES.md R1).
 */

export const hero = {
  eyebrow: 'GEM Bridal · Studio ảnh cưới Cà Mau',
  titleAccent: 'Luxury Bride',
  title: 'Sang trọng nhưng tự nhiên',
  lead: 'Váy cưới cao cấp, trang điểm cô dâu và album ảnh cưới studio – ngoại cảnh mang dấu ấn riêng của bạn.',
  primaryCta: 'Đặt lịch tư vấn',
  secondaryCta: 'Xem Album cưới',
}

export const about = {
  title: 'Đồng hành từ chiếc váy đến từng khung hình',
  body: 'GEM Bridal theo đuổi định hướng Luxury Bride: ảnh cưới sang trọng nhưng tự nhiên, cùng ekip chụp ảnh và makeup đồng hành từ chọn váy, lên concept đến từng khung hình.',
  usps: [
    {
      title: 'Định hướng Luxury Bride',
      text: 'Ảnh cưới sang trọng nhưng tự nhiên, giữ trọn cảm xúc thật của hai bạn.',
    },
    {
      title: 'Váy cưới đa dạng phong cách',
      text: 'Từ satin xòe bồng đến ren cổ điển, chọn mẫu váy hợp dáng và cá tính.',
    },
    {
      title: 'Ekip đồng hành tạo dáng',
      text: 'Ekip chụp ảnh và makeup hỗ trợ tạo dáng, phối concept trong suốt buổi chụp.',
    },
    {
      title: 'Studio & ngoại cảnh',
      text: 'Chụp tại studio hoặc ngoại cảnh, linh hoạt theo concept và câu chuyện của hai bạn.',
    },
  ],
}

export const services = {
  title: 'Dịch vụ cưới tại GEM Bridal',
  items: [
    {
      key: 'shoot',
      name: 'Chụp ảnh cưới studio & ngoại cảnh',
      text: 'Concept studio sang trọng hoặc ngoại cảnh tự nhiên, ekip hỗ trợ trọn buổi chụp.',
    },
    {
      key: 'album',
      name: 'Album cưới Luxury Bride',
      text: 'Album phong cách Luxury Bride hiện đại, lưu giữ khoảnh khắc mang dấu ấn riêng.',
    },
    {
      key: 'dress',
      name: 'Váy cưới cao cấp',
      text: 'Bộ sưu tập váy satin, ren đa dạng phong cách, tôn phom dáng cô dâu.',
    },
    {
      key: 'makeup',
      name: 'Trang điểm cô dâu',
      text: 'Lớp makeup trong trẻo, sang trọng, tôn nét đẹp tự nhiên của cô dâu.',
    },
    {
      key: 'concept',
      name: 'Tư vấn concept, tạo dáng & phối trang phục',
      text: 'Cùng hai bạn lên concept, gợi ý tạo dáng và phối trang phục hài hòa.',
    },
  ],
  cta: 'Đặt lịch tư vấn dịch vụ',
} as const

export const gallery = {
  title: 'Album ảnh cưới theo từng concept',
  text: 'Ảnh chụp tại studio GEM Bridal và bộ sưu tập váy cưới satin, ren, organza nhiều phong cách.',
  tabs: { studio: 'Studio', outdoor: 'Ngoại cảnh', dress: 'Váy cưới' },
  viewMore: 'Xem thêm',
  modalTitle: { studio: 'Album Studio', outdoor: 'Album Ngoại cảnh', dress: 'Bộ sưu tập váy cưới' },
  // Không hiển thị giá váy (REQUIREMENTS F4) → dẫn về form đặt lịch
  dressCta: 'Hẹn lịch thử váy',
}

export const makeup = {
  title: 'Trang điểm cô dâu trong trẻo, sang trọng',
  text: 'Lớp makeup mỏng nhẹ, trong trẻo, tôn đường nét tự nhiên; phối cùng phụ kiện hợp concept váy cưới hoặc áo dài.',
  cta: 'Đặt lịch trang điểm',
}

export const booking = {
  title: 'Đặt lịch tư vấn cùng GEM Bridal',
  text: 'Để lại thông tin, GEM Bridal sẽ liên hệ tư vấn concept, váy cưới và lịch chụp phù hợp.',
  needs: [
    'Chụp ảnh cưới studio',
    'Chụp ngoại cảnh',
    'Thuê váy cưới',
    'Trang điểm cô dâu',
    'Tư vấn concept',
    'Chụp thử',
  ],
  quickContact: 'Cần tư vấn ngay?',
  consent: 'Tôi đồng ý để GEM Bridal liên hệ xác nhận lịch; thông tin được bảo mật.',
}

export const location = {
  title: 'Ghé thăm GEM Bridal tại Cà Mau',
  text: 'Hẹn lịch trước để được tư vấn và thử váy trực tiếp cùng ekip GEM Bridal.',
  directions: 'Chỉ đường',
  call: 'Gọi ngay',
}

export const finalCta = {
  title: 'Hẹn một buổi thử váy tại studio',
  text: 'Thử váy, trao đổi concept và chụp thử trực tiếp cùng ekip GEM Bridal.',
  primary: 'Đặt lịch tư vấn',
}

export const footer = {
  about: 'GEM Bridal – chụp ảnh cưới studio và ngoại cảnh, váy cưới cao cấp, trang điểm cô dâu theo phong cách Luxury Bride tại Cà Mau.',
  copyright: '© GEM Bridal · Cà Mau. Bảo lưu mọi quyền.',
}
