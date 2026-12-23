import React from "react";
import {plot} from "../portfolio";
import {
  width,
  height,
  total,
  total150,
  cities,
  slow,
  fast
} from "../data/stations";

// Chỗ đặt tên thành phố, tính từ chấm của thành phố đó ra phía biển.
const labelOffset = {
  "Hà Nội": [110, 62],
  "Đà Nẵng": [34, -34],
  "TP.HCM": [66, 66]
};

const format = number => number.toLocaleString("vi-VN");

export default function StationPlot() {
  return (
    <figure className="plot">
      <svg
        viewBox={`0 0 ${width + 40} ${height}`}
        role="img"
        aria-label="Các điểm sạc xe điện từ Bắc vào Nam, vẽ theo toạ độ"
      >
        <path className="slow" d={slow} />
        <path className="fast" d={fast} />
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
      </svg>
      <figcaption>{plot.caption(format(total), format(total150))}</figcaption>
    </figure>
  );
}
