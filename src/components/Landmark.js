import React from "react";

// Đèn Landmark 81 ban đêm: phần trên đỏ có ngôi sao vàng, phần dưới là các
// dải đèn trắng chạy dọc. Chỉ hiện ở nền tối, đè lên hình toà nhà có sẵn.
const crown = "M925 28V8h2V2h2v6h2v20h5V48h12V88h12V116H896V104h12V66h12V28z";
const body = "M896 116h64v14h12V250H884V150h12z";
const floors =
  "M925 14h6M925 20h6M920 28h16M920 34h16M920 40h16M920 46h16M920 52h28M920 58h28M920 64h28M908 70h40M908 76h40M908 82h40M908 88h52M908 94h52M908 100h52M896 106h64M896 112h64";

// Mỗi dải đèn: vị trí ngang và chỗ bắt đầu, thấp dần về giữa như toà nhà thật.
const strips = [
  [886, 154],
  [890, 154],
  [894, 154],
  [898, 121],
  [902, 121],
  [906, 121],
  [910, 121],
  [914, 121],
  [918, 142],
  [922, 142],
  [926, 160],
  [930, 160],
  [934, 142],
  [938, 142],
  [942, 121],
  [946, 121],
  [950, 121],
  [954, 121],
  [958, 121],
  [962, 134],
  [966, 134],
  [970, 134]
]
  .map(([x, y]) => `M${x} ${y}V213`)
  .join("");

const star = `M${Array.from({length: 10}, (_, i) => {
  const reach = i % 2 ? 5 : 13;
  const angle = (Math.PI * i) / 5 - Math.PI / 2;
  const x = 928 + reach * Math.cos(angle);
  const y = 83 + reach * Math.sin(angle);
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
}).join("L")}Z`;

export default function Landmark() {
  return (
    <g className="landmark">
      <radialGradient id="landmark-glow">
        <stop offset="0" stopColor="#ff4a3a" stopOpacity="0.42" />
        <stop offset="1" stopColor="#ff4a3a" stopOpacity="0" />
      </radialGradient>
      <ellipse cx="928" cy="75" rx="74" ry="75" fill="url(#landmark-glow)" />
      <path className="landmark-body" d={body} />
      <path className="landmark-strips" d={strips} />
      <path className="landmark-crown" d={crown} />
      <path className="landmark-floors" d={floors} />
      <path className="landmark-star" d={star} />
    </g>
  );
}
