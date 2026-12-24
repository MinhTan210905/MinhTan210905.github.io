import React from "react";
import {useContent} from "../language";
import {cities, slow, fast} from "../data/stations";
import {hoangSa, truongSa, islands} from "../data/islands";

// Chỗ đặt tên thành phố, tính từ chấm của thành phố đó. Số âm là tên nằm bên
// trái: Đà Nẵng để phía đất liền cho khỏi chen với Hoàng Sa.
const labelOffset = {
  "Hà Nội": [104, 116],
  "Đà Nẵng": [-76, 30],
  "TP.HCM": [66, 66]
};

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
  const {plot} = useContent();

  return (
    <svg
      className="plot"
      viewBox="0 0 836 1064"
      role="img"
      aria-label={plot.label}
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
            <text
              x={x + dx + (dx < 0 ? -6 : 6)}
              y={y + dy + 8}
              textAnchor={dx < 0 ? "end" : "start"}
            >
              {plot.cityNames[name] || name}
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
    </svg>
  );
}
