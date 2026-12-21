/**
 * Danh mục ảnh thật của GEM Bridal (public/images/library, nguồn: Drive khách).
 * Toàn bộ ảnh gốc là 1366×2048 (dọc 2:3), riêng ảnh hero ngang 2048×1366.
 */

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
  concept?: string
}

const lib = (id: string) => `/images/library/${id}_n.jpg`

const portrait = (id: string, alt: string, concept?: string): Photo => ({
  src: lib(id),
  alt,
  width: 1366,
  height: 2048,
  concept,
})

export const photos = {
  heroDesktop: {
    src: lib('912570953_1189769083384774_8336165660612621632'),
    alt: 'Cô dâu trong váy cưới satin xòe bồng dưới ánh đèn studio vàng ấm',
    width: 2048,
    height: 1366,
  } satisfies Photo,
  heroMobile: portrait(
    '911058374_1188529733508709_1582267796036506506',
    'Cô dâu trong váy cưới ren xòe bồng dưới ánh đèn studio vàng ấm',
  ),

  aboutMain: portrait(
    '915192710_1191781239850225_707949563582431299',
    'Cô dâu nâng khăn voan ren, váy satin cúp ngực',
  ),
  aboutDetail: portrait(
    '920542599_1193468623014820_4171522376703385713',
    'Cận cảnh lớp trang điểm và thân váy đính hoa ren',
  ),
}

export const servicePhotos = {
  shoot: portrait('910539487_1189769226718093_7798868247770045438', 'Buổi chụp ảnh cưới tại studio GEM Bridal'),
  album: portrait('934144600_1210787187949630_3312188142693680019', 'Trang album cưới phong cách Luxury Bride'),
  dress: portrait('932594332_1215773380784344_8611423007637576127', 'Váy cưới ren xòe cao cấp trên nền đen'),
  makeup: portrait('929284973_1208588328169516_4748992572723892016', 'Trang điểm cô dâu trong trẻo với khăn voan'),
  concept: portrait('933240852_1203182288710120_7397878913394056269', 'Concept áo dài cưới cùng hoa lan đỏ'),
}

/** Album Studio: 9 ảnh hiển thị lưới + ảnh thêm trong lightbox */
export const studioAlbum: Photo[] = [
  portrait('914576234_1191781273183555_8581040253228758266', 'Cô dâu khoác khăn voan dài, váy satin xòe', 'Satin cổ điển'),
  portrait('934356062_1215760077452341_6333414380227711441', 'Cô dâu váy organza hoa hồng lớn, cài hoa lan', 'Organza nghệ thuật'),
  portrait('929942760_1203182298710119_5736850441391090536', 'Chân dung cô dâu áo dài ren cùng mấn đội đầu', 'Áo dài cưới'),
  portrait('938411031_1215773370784345_6424465163652784906', 'Cô dâu váy ren đính đá, vòng cổ pha lê', 'Ren hoàng gia'),
  portrait('916589114_1193468749681474_3470739214655301963', 'Váy satin đính pha lê dọc thân trên nền nâu ấm', 'Satin cổ điển'),
  portrait('931037799_1210787181282964_849780236837865124', 'Cô dâu váy trễ vai đính sequin trong phòng studio', 'Trễ vai đính đá'),
  portrait('935412810_1214377107590638_6218422657536737407', 'Váy ren công chúa với găng tay voan', 'Ren hoàng gia'),
  portrait('936197503_1215760210785661_8278420295641198838', 'Cận cảnh cô dâu cùng tà váy organza', 'Organza nghệ thuật'),
  portrait('922545398_1193468576348158_4123301768233222114', 'Cô dâu váy satin cúp ngực đính đá', 'Satin cổ điển'),
  // — Ảnh thêm, xem trong lightbox —
  portrait('913376765_1191781283183554_7074179427772702599', 'Cô dâu cùng khăn voan ren hoa', 'Satin cổ điển'),
  portrait('914837355_1193468546348161_7223037118653333279', 'Cô dâu váy satin tạo dáng nghiêng', 'Satin cổ điển'),
  portrait('920286247_1193468643014818_8491852138367172162', 'Váy satin đính đá thân trước', 'Satin cổ điển'),
  portrait('924770570_1193468679681481_5969419950394811221', 'Toàn thân váy satin đuôi dài', 'Satin cổ điển'),
  portrait('932369353_1214377160923966_4851115180638507294', 'Váy ren xòe với găng tay ren', 'Ren hoàng gia'),
  portrait('932009458_1210787267949622_1871811839111220417', 'Cô dâu váy trễ vai và trang sức', 'Trễ vai đính đá'),
  portrait('933410777_1210787261282956_4484435779238063173', 'Kiểu tóc búi thấp và lưng váy trễ vai', 'Trễ vai đính đá'),
  portrait('936683005_1219192297109119_4062503241614288244', 'Váy ren công chúa trên nền đen', 'Ren hoàng gia'),
  portrait('937871944_1215760344118981_1311557228483412568', 'Cô dâu váy organza hoa hồng nhìn nghiêng', 'Organza nghệ thuật'),
  portrait('935915233_1219188370442845_4284005790779910205', 'Váy satin champagne xếp nếp', 'Satin champagne'),
  portrait('914576251_1191781256516890_5699557114046530447', 'Toàn cảnh cô dâu với khăn voan trải dài', 'Satin cổ điển'),
]

/** TODO(content): bộ ảnh hiện chỉ có ảnh studio — cần ảnh Ngoại cảnh từ Drive khách */
export const outdoorAlbum: Photo[] = []

/** Váy cưới: tên mô tả theo ảnh, chưa phải tên mẫu chính thức */
// TODO(content): xin tên mẫu váy chính thức từ khách
export const dresses: (Photo & { name: string })[] = [
  { ...portrait('910027885_1188529740175375_8880085789566904422', 'Váy cưới ren hoa phủ toàn thân, dáng xòe'), name: 'Ren hoa phủ toàn thân' },
  { ...portrait('910228648_1189769096718106_7282136756376358098', 'Váy cưới satin xòe bồng cúp ngực'), name: 'Satin xòe bồng cúp ngực' },
  { ...portrait('912570943_1190657486629267_9172278353501382916', 'Váy cưới corset đính pha lê'), name: 'Corset đính pha lê' },
  { ...portrait('935470677_1219188363776179_4384250882438240881', 'Váy cưới satin màu champagne xếp nếp'), name: 'Satin champagne xếp nếp' },
  { ...portrait('931845903_1208588341502848_1171962321305496056', 'Váy cưới ren tay dài cổ điển'), name: 'Ren tay dài cổ điển' },
  { ...portrait('937482981_1221466746881674_1441286201821078208', 'Váy cưới ren công chúa đính đá'), name: 'Ren công chúa đính đá' },
]

export const makeupPhotos = {
  feature: portrait('936888716_1215760090785673_4893526046625425433', 'Trang điểm cô dâu phong cách high-fashion với hoa lan trắng'),
  styles: [
    { ...portrait('933391791_1210787234616292_3760071004945657825', 'Makeup tự nhiên trong trẻo cho cô dâu'), label: 'Trong trẻo tự nhiên' },
    { ...portrait('933597783_1203182252043457_5858342726472766350', 'Trang điểm cô dâu với áo dài và mấn truyền thống'), label: 'Áo dài truyền thống' },
    { ...portrait('935657901_1208588378169511_7711199188057171371', 'Cô dâu váy ren cổ điển cùng khăn voan'), label: 'Ren cổ điển' },
    { ...portrait('934073518_1203182242043458_8839276507100745466', 'Cô dâu áo dài ôm bó hoa lan đỏ'), label: 'Sang trọng nền tối' },
  ],
}

export const bookingPhoto = portrait(
  '936120575_1215760257452323_8126792237090656956',
  'Cô dâu váy organza hoa hồng, cài hoa lan trắng',
)
