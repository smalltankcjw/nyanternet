const rows = [
  "...##..........##...",
  "...#o#........#o#...",
  "...#oo########oo#...",
  "...#opoooddoodop#...",
  "..#oppoooddoodppo#..",
  "..#ooooooddoooooo#..",
  ".#dooooooooooooood#.",
  ".#oooo#oooooo#oooo#.",
  ".#dooo#owwwwo#oood#.",
  ".#ooppwwwppwwwppoo#.",
  ".#oowwww#ww#wwwwoo#.",
  "..#wwwwww##wwwwww#..",
  "...##wwwwwwwwww##...",
  "....#ooowwwwooo#....",
  "...#doowwwwwwood#...",
  "...#ooowwwwwwooo#...",
  "...#oo#wwwwww#oo#...",
  "...#ww#wwwwww#ww#...",
  "....############....",
];
const colors = {
  "#": "#503639",
  o: "#ffa742",
  p: "#ff8881",
  w: "#fff8e9",
  d: "#dd682c",
};
export default function Cat({ sleep }) {
  return (
    <svg viewBox="0 0 26 20" shapeRendering="crispEdges" aria-hidden="true">
      <g className="tail" fill="#ffa742" stroke="#503639">
        <path d="M15 15h5v-4h1V9h3v2h1v5h-2v2h-8Z" />
        <path stroke="#dd682c" d="M21 12h3m-4 2h4" />
      </g>
      {rows.map((r, y) =>
        [...r].map(
          (c, x) =>
            colors[c] && (
              <rect
                key={y * 26 + x}
                x={x}
                y={y}
                width="1"
                height="1"
                fill={
                  sleep && y === 7 && (x === 6 || x === 13)
                    ? colors.o
                    : colors[c]
                }
              />
            ),
        ),
      )}
      {sleep && <path fill={colors["#"]} d="M5 8h3v1H5zm7 0h3v1h-3z" />}
    </svg>
  );
}
