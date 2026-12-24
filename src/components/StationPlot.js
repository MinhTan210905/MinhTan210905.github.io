import React from "react";
import {cities, slow, fast} from "../data/stations";
import {hoangSa, truongSa, islands, islandsWithStations} from "../data/islands";

// Chỗ đặt tên thành phố, tính từ chấm của thành phố đó ra phía biển.
const labelOffset = {
  "Hà Nội": [104, 116],
  "Đà Nẵng": [34, -34],
  "TP.HCM": [66, 66]
};

// Hai đảo phía tây nam ghi tên bên trái để không đè lên đất liền.
const labelOnLeft = ["Phú Quốc", "Thổ Chu"];

// Ngôi sao năm cánh có tâm ở (x, y), r là khoảng cách từ tâm tới đỉnh cánh.
function star(x, y, r) {
  const points = Array.from({length: 10}, (_, i) => {
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const reach = i % 2 ? r * 0.45 : r;
    const px = x + reach * Math.cos(angle);
    const py = y + reach * Math.sin(angle);
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

const group = list =>
  list.map(({x, y}, i) => star(x, y, i === 0 ? 17 : 9)).join("");

export default function StationPlot() {
  return (
    <svg
      className="plot"
      viewBox="-14 0 850 1064"
      role="img"
      aria-label="Các điểm sạc xe điện từ Bắc vào Nam và các đảo của Việt Nam, có Hoàng Sa và Trường Sa, vẽ theo toạ độ"
    >
      <path className="slow" d={slow} />
      <path className="fast" d={fast} />
      <path className="star" d={group(hoangSa)} />
      <path className="star" d={group(truongSa)} />
      <path
        className="star"
        d={islands.map(({x, y}) => star(x, y, 10)).join("")}
      />
      {cities.map(({name, x, y}) => {
        const [dx, dy] = labelOffset[name];
        return (
          <g key={name} className="city">
            <line x1={x} y1={y} x2={x + dx} y2={y + dy} />
            <text x={x + dx + 6} y={y + dy + 8}>
              {name}
            </text>
          </g>
        );
      })}
      <g className="city">
        <text x="640" y="408" textAnchor="middle">
          Hoàng Sa
        </text>
        <text x="650" y="942" textAnchor="middle">
          Trường Sa
        </text>
      </g>
      {[...islands, ...islandsWithStations].map(({name, x, y}) => {
        const left = labelOnLeft.includes(name);
        return (
          <text
            key={name}
            className="island"
            x={left ? x - 17 : x + 17}
            y={y + 8}
            textAnchor={left ? "end" : "start"}
          >
            {name}
          </text>
        );
      })}
    </svg>
  );
}
