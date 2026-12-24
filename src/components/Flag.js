import React from "react";

// Cờ Việt Nam tỉ lệ 3:2 ở mép sân bay trực thăng Bitexco. Gốc toạ độ là góc trên của lá cờ,
// sát cán. Mỗi khung hình là cả lá cờ uốn theo một nhịp của sóng, trình duyệt
// tự nối các khung nên cờ bay liên tục.
const width = 30;
const height = 20;
const frames = 12;
const seconds = 1.6;

// Độ lệch lên xuống của một điểm cách cán x, ở nhịp t từ 0 tới 1. Sát cán cờ
// đứng yên, ra ngoài sóng cao đều.
const lift = (x, t) =>
  2.1 * (1 - Math.exp(-x / 7)) * Math.sin(2 * Math.PI * (x / 31 - t));

const range = count => Array.from({length: count}, (_, i) => i);

const edge = range(21).map(i => (i * width) / 20);
const cloth = [
  ...edge.map(x => [x, 0]),
  ...[...edge].reverse().map(x => [x, height])
];

// Ngôi sao năm cánh ở giữa cờ, thêm điểm giữa mỗi cạnh để uốn cho mượt.
const corners = range(10).map(i => {
  const reach = i % 2 ? 2.3 : 6;
  const angle = (Math.PI * i) / 5 - Math.PI / 2;
  return [
    width / 2 + reach * Math.cos(angle),
    height / 2 + reach * Math.sin(angle)
  ];
});
const star = corners.flatMap(([x, y], i) => {
  const [nextX, nextY] = corners[(i + 1) % corners.length];
  return [
    [x, y],
    [(x + nextX) / 2, (y + nextY) / 2]
  ];
});

const draw = (points, t) =>
  `M${points
    .map(([x, y]) => `${x.toFixed(2)} ${(y + lift(x, t)).toFixed(2)}`)
    .join("L")}Z`;

const wave = points =>
  range(frames + 1)
    .map(i => draw(points, i / frames))
    .join(";");

const shapes = [
  {name: "flag", still: draw(cloth, 0), values: wave(cloth)},
  {name: "flag-star", still: draw(star, 0), values: wave(star)}
];

const wantsStill = () =>
  Boolean(window.matchMedia) &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Flag() {
  const still = wantsStill();
  return (
    <g transform="translate(733 68)">
      <path className="flag-pole" d="M-1 37V-2" />
      {shapes.map(shape => (
        <path key={shape.name} className={shape.name} d={shape.still}>
          {!still && (
            <animate
              attributeName="d"
              values={shape.values}
              dur={`${seconds}s`}
              repeatCount="indefinite"
            />
          )}
        </path>
      ))}
    </g>
  );
}
