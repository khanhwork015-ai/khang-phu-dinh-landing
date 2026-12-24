// Đường dẫn gốc: để trống khi chạy ở tên miền riêng, là "/ten-repo" khi chạy trên GitHub Pages.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Toàn bộ nội dung có thể sửa nằm ở đây.
export const company = {
  name: "Khang Phú Dinh",
  legal: "Công ty TNHH Đầu tư Xây dựng Khang Phú Dinh",
  phone: "0839397959",
  phoneText: "0839 39 79 59",
  zalo: "https://zalo.me/0839397959",
  address: "03 Đỗ Thừa Luông, phường An Xuyên, tỉnh Cà Mau",
  email: "contacts@khangphudinh.com",
  facebook: "https://www.facebook.com/khangphudinh.ktxd",
};

export type Shot = { id: string; alt: string };
export type Room = { name: string; note: string; focus?: string; shots: Shot[] };

export const rooms: Room[] = [
  { name: "Sân trong", note: "Ba dãy nhà mái ngói ôm lấy khoảng sân lát đá.", focus: "30% 50%", shots: [
    { id: "p05", alt: "Dãy nhà mái ngói nhìn từ sân, cổng vòm có hoa giấy" },
    { id: "p04", alt: "Sân lát đá nhìn thẳng vào phòng sinh hoạt" },
    { id: "p06", alt: "Góc sân và giàn gỗ che chỗ để xe" },
    { id: "p03", alt: "Mặt tiền nhà nhìn từ đường, tường trắng và hoa giấy" } ] },
  { name: "Phòng sinh hoạt", note: "Mái ngói để lộ, lò sưởi đá, mở thẳng ra sân.", focus: "78% 50%", shots: [
    { id: "p09", alt: "Phòng sinh hoạt với lò sưởi đá và bàn ghế gỗ" },
    { id: "p08", alt: "Phòng sinh hoạt nhìn từ ngoài sân" },
    { id: "p10", alt: "Phòng sinh hoạt nhìn về phía cửa ra sân" } ] },
  { name: "Bếp và phòng giặt", note: "Mặt bếp chữ U, nền gạch đất nung dễ lau.", focus: "60% 50%", shots: [
    { id: "p12", alt: "Bếp chữ U nhìn từ trên xuống" },
    { id: "p13", alt: "Phòng giặt với kệ cao và thang" } ] },
  { name: "Phòng ngủ VIP", note: "Trần cao, cửa kính lớn mở ra hồ nước riêng.", focus: "35% 50%", shots: [
    { id: "p16", alt: "Phòng ngủ VIP với giường gỗ và cửa sổ lớn" },
    { id: "p17", alt: "Cửa kính phòng ngủ VIP mở ra hồ nước" },
    { id: "p15", alt: "Phòng ngủ VIP nhìn về phía tủ áo" } ] },
  { name: "Hồ nước riêng", note: "Hồ nhỏ dưới giàn gỗ, tường đá và xương rồng.", focus: "25% 50%", shots: [
    { id: "p21", alt: "Hồ nước cạnh tường đá, ghế mây dưới giàn gỗ" },
    { id: "p20", alt: "Hồ nước nhìn vào phòng ngủ VIP" },
    { id: "p18", alt: "Hiên lát gạch đất nung cạnh hồ nước" },
    { id: "p19", alt: "Ghế mây nhìn ra hồ nước và vườn xương rồng" } ] },
  { name: "Phòng ngủ", note: "Giường màn rủ, đèn vàng và nền gạch đất nung.", focus: "62% 50%", shots: [
    { id: "p26", alt: "Phòng ngủ điển hình với màn rủ quanh giường" },
    { id: "p25", alt: "Phòng ngủ nhìn về phía cửa gỗ trượt" },
    { id: "p27", alt: "Góc bàn làm việc trong phòng ngủ" } ] },
  { name: "Phòng tắm", note: "Tường vữa mịn, chậu đá, cửa gỗ ghép xương cá.", focus: "50% 50%", shots: [
    { id: "p28", alt: "Phòng tắm với vách bo cong và chậu đá" },
    { id: "p22", alt: "Bàn rửa mặt và cửa gỗ xương cá" },
    { id: "p23", alt: "Lối vào phòng tắm của phòng VIP" } ] },
  { name: "Phòng quản gia", note: "Đủ giường, tủ và bàn học cho cả gia đình nhỏ.", focus: "50% 50%", shots: [
    { id: "p31", alt: "Phòng quản gia với giường tầng và hai bàn học" },
    { id: "p30", alt: "Phòng quản gia nhìn về phía tủ áo" },
    { id: "p32", alt: "Phòng vệ sinh của phòng quản gia" } ] },
];

// Phần "Bật đèn". Ảnh do tools/build_lights.py tạo; at là vị trí bóng đèn (phần trăm của ảnh), xếp theo thứ tự sáng khi cuộn tới.
export const scenes: { id: string; name: string; w: number; h: number; focus: [number, number]; lamps: { name: string; at: [number, number] }[] }[] = [
  { id: "ngu", name: "Phòng ngủ", w: 1731, h: 1442, focus: [0.72, 0.42], lamps: [
    { name: "Đèn đầu giường bên phải", at: [87, 47.5] }, { name: "Đèn đầu giường bên trái", at: [56.3, 48.3] }, { name: "Đèn tường cạnh cửa", at: [30.8, 35.5] } ] },
  { id: "tam", name: "Phòng tắm", w: 1215, h: 1429, focus: [0.4, 0.42], lamps: [
    { name: "Đèn bên trái gương", at: [3.7, 36.3] }, { name: "Đèn bên phải gương", at: [30.2, 38.8] } ] },
  { id: "quangia", name: "Phòng quản gia", w: 2007, h: 1434, focus: [0.45, 0.4], lamps: [
    { name: "Đèn trần trên tủ áo", at: [5, 7] }, { name: "Đèn trần giữa phòng", at: [37, 19] }, { name: "Đèn trần trên giường tầng", at: [59.7, 13.1] }, { name: "Đèn bàn học", at: [28.5, 57] } ] },
  { id: "nha", name: "Cả căn nhà", w: 2224, h: 1251, focus: [0.49, 0.62], lamps: [
    { name: "Dãy phòng bên trái", at: [15.5, 64.5] }, { name: "Bếp", at: [32, 65.5] }, { name: "Phòng sinh hoạt", at: [48.8, 66] }, { name: "Phòng bên phải", at: [64.5, 66] }, { name: "Dãy phòng bên phải", at: [84, 65] } ] },
];

export const services = [
  { name: "Kiến trúc", text: "Bố trí mặt bằng, mặt tiền, ánh sáng và lối gió theo khu đất và cách gia đình bạn sinh hoạt." },
  { name: "Nội thất", text: "Chọn vật liệu, màu sắc, đồ gỗ cho từng phòng, thể hiện rõ trên phối cảnh 3D." },
  { name: "Thi công", text: "Xây dựng theo đúng bản vẽ và phối cảnh bạn đã duyệt." },
];

// Mỗi bước ứng với một ảnh public/img/buoc-1..4
export const steps = [
  { name: "Lắng nghe và phác thảo", text: "Bạn kể về khu đất, số người ở, ngân sách và kiểu nhà mình thích. Chúng tôi vẽ những nét đầu tiên." },
  { name: "Dựng khối", text: "Mặt bằng, chiều cao, lối gió và ánh sáng được dựng thành khối để bạn thấy không gian thật." },
  { name: "Chọn vật liệu, thi công", text: "Gạch, gỗ, đá, màu tường hiện đủ trên phối cảnh 3D. Bạn ưng rồi mới xây." },
  { name: "Lên đèn, nhận nhà", text: "Cùng bạn kiểm tra từng hạng mục, rồi bật đèn đón cả nhà về." },
];

// Tên và địa điểm lấy từ fanpage Khang Phú Dinh
export const works: { name: string; place: string; note: string; focus?: string; shots: Shot[] }[] = [
  { name: "Mộc Miên Villa", place: "Cà Mau", note: "Ban ngày ngập nắng, ban đêm sáng đèn.", focus: "60% 50%", shots: [
    { id: "mocmien-night", alt: "Mộc Miên Villa lên đèn buổi tối" },
    { id: "mocmien-day", alt: "Phòng nhìn ra sân vườn có thác nước, Mộc Miên Villa" } ] },
  { name: "Drinkery Gastro Bar", place: "Đà Lạt", note: "Gạch mộc, gỗ và cây xanh giữa trung tâm Đà Lạt.", focus: "50% 75%", shots: [
    { id: "drinkery-1", alt: "Mặt tiền Drinkery Gastro Bar buổi tối" },
    { id: "drinkery-2", alt: "Bàn gỗ cạnh cửa sổ, Drinkery Gastro Bar" } ] },
  { name: "Nhà KDC Minh Thắng", place: "Cà Mau", note: "Nhà phố có vườn tùng và giàn gỗ trên sân thượng.", focus: "45% 50%", shots: [
    { id: "nha-pho", alt: "Nhà ở KDC Minh Thắng nhìn từ trên cao" },
    { id: "san-vuon", alt: "Sân vườn trên sân thượng, nhà ở KDC Minh Thắng" } ] },
  { name: "Gemination Eatery & Bar", place: "Đà Lạt", note: "Quầy gỗ nguyên tấm, tường đá và ánh đèn vàng.", focus: "30% 50%", shots: [
    { id: "quay-bar", alt: "Quầy bar gỗ dài, Gemination Eatery & Bar" } ] },
  { name: "Biệt thự Minh Thắng", place: "Cà Mau", note: "155 m² xây dựng, 335 m² sân vườn.", focus: "40% 50%", shots: [
    { id: "bietthu-1", alt: "Phối cảnh 3D biệt thự KDC Minh Thắng" },
    { id: "bietthu-2", alt: "Biệt thự KDC Minh Thắng khi đang thi công" } ] },
  { name: "Nhà ở Long Bình", place: "An Giang", note: "Thiết kế và thi công trọn gói ngay vùng cửa khẩu.", focus: "50% 60%", shots: [
    { id: "longbinh-3", alt: "Giếng trời trên cầu thang, nhà ở Long Bình" },
    { id: "longbinh-1", alt: "Nhà ở Long Bình sau khi hoàn thiện" },
    { id: "longbinh-2", alt: "Nhà ở Long Bình buổi tối khi đang thi công" } ] },
];

export const needs = ["Xây nhà mới", "Thiết kế kiến trúc", "Làm nội thất", "Sửa nhà"];
