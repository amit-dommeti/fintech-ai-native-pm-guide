// Small vector diagrams for the six chapter covers.
export function plate(index) {
  const strokes = [
    '<g transform="rotate(-15 92 55)"><rect x="37" y="11" width="100" height="66" rx="7" fill="currentColor"/><rect x="37" y="23" width="100" height="11" fill="var(--stock)"/><path d="M49 56h30" stroke="var(--stock)" stroke-width="5"/></g><circle cx="133" cy="75" r="23" fill="var(--stock)"/><path d="M120 75h26m-10-10 10 10-10 10" stroke-width="4"/>',
    [0, 1, 2, 3]
      .map((i) =>
        [0, 1, 2, 3]
          .map(
            (j) =>
              `<path stroke-width="1" d="M30 ${14 + i * 27} 90 ${14 + j * 27} 150 ${14 + i * 27}"/>`,
          )
          .join(""),
      )
      .join("") +
      [30, 90, 150]
        .map((x) =>
          [14, 41, 68, 95]
            .map(
              (y) => `<circle cx="${x}" cy="${y}" r="6" fill="currentColor"/>`,
            )
            .join(""),
        )
        .join(""),
    '<path d="M90 5 131 20v29q0 35-41 53Q49 84 49 49V20Z" fill="currentColor"/><path d="m69 50 14 14 26-27" stroke="var(--stock)" stroke-width="6"/><path stroke-dasharray="4 5" d="M5 35h38m94 0h38M5 72h35m100 0h35"/>',
    [39, 23, 7]
      .map(
        (y, i) =>
          `<path d="m90 ${y} 62 30-62 30-62-30Z" fill="${i === 2 ? "currentColor" : "var(--stock)"}"/>`,
      )
      .join("") + '<path d="m67 36 23 12 23-12-23-11Z" stroke="var(--stock)"/>',
    '<path stroke-dasharray="3 4" d="M21 20h140M21 57h140M21 94h140"/>' +
      [18, 38, 26, 57, 48, 82]
        .map(
          (h, i) =>
            `<rect x="${25 + i * 23}" y="${94 - h}" height="${h}" width="14" fill="${i === 5 ? "var(--stock)" : "currentColor"}"/>`,
        )
        .join(""),
    [24, 54, 84]
      .map(
        (y, i) =>
          `<path d="M26 ${y}h126"/><circle cx="${[115, 62, 132][i]}" cy="${y}" r="12" fill="currentColor"/><circle cx="${[115, 62, 132][i]}" cy="${y}" r="4" fill="var(--stock)"/>`,
      )
      .join(""),
  ];
  return `<svg viewBox="0 0 180 110" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linejoin="round">${strokes[index]}</svg>`;
}
