// Các đảo của Việt Nam vẽ thêm vào hình trạm sạc: [tên, vĩ độ, kinh độ].
// Toạ độ được đổi sang khung vẽ theo đúng tỉ lệ của stations.js.
const place = ([name, lat, lon]) => ({
  name,
  x: Math.round((lon - 102.1) * 64.73),
  y: Math.round((23.4 - lat) * 67.34)
});

// Đảo đứng đầu mỗi quần đảo được vẽ to hơn. Chỉ lấy một số đảo tiêu biểu,
// vì các đảo sát nhau sẽ chồng lên nhau ở tỉ lệ này.
export const hoangSa = [
  ["Hoàng Sa", 16.53, 111.61],
  ["Phú Lâm", 16.83, 112.33],
  ["Cây", 16.98, 112.27],
  ["Linh Côn", 16.67, 112.73],
  ["Bom Bay", 16.03, 112.5],
  ["Tri Tôn", 15.78, 111.2]
].map(place);

export const truongSa = [
  ["Trường Sa", 8.64, 111.92],
  ["Song Tử Tây", 11.43, 114.33],
  ["Thị Tứ", 11.05, 114.28],
  ["Loại Ta", 10.67, 114.42],
  ["Ba Bình", 10.38, 114.37],
  ["Nam Yết", 10.18, 114.37],
  ["Đá Lớn", 10.05, 113.85],
  ["Sinh Tồn", 9.89, 114.33],
  ["Trường Sa Đông", 8.93, 112.35],
  ["Phan Vinh", 8.97, 113.69],
  ["Tiên Nữ", 8.86, 114.65],
  ["An Bang", 7.89, 112.92]
].map(place);

// Đảo gần bờ chưa có trạm sạc nào trong dữ liệu.
export const islands = [
  ["Cô Tô", 20.98, 107.77],
  ["Bạch Long Vĩ", 20.13, 107.72],
  ["Cồn Cỏ", 17.16, 107.34],
  ["Lý Sơn", 15.38, 109.12],
  ["Phú Quý", 10.53, 108.94],
  ["Thổ Chu", 9.3, 103.47]
].map(place);

// Hai đảo này có trạm sạc nên đã có chấm, chỉ cần ghi tên.
export const islandsWithStations = [
  ["Phú Quốc", 10.22, 103.98],
  ["Côn Đảo", 8.69, 106.6]
].map(place);
