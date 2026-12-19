// Project the kit's two light-detail layers once at build time (engine-crossing.ts).
// Inline the three paths for first paint even while the next module is downloading.
// The Airlock never needs a second WebGL context behind a permission prompt.
export function particleField() {
  const fract = (n) => n - Math.floor(n);
  const paths = ["", "", ""];
  for (let layer = 0; layer < 2; layer++) {
    const count = 70 + layer * 40;
    for (let cell = 0; cell < count; cell++) {
      const h = fract(Math.sin((cell + layer * 101) * 12.9898) * 43758.5453);
      if (h < .35) continue;
      const angle = ((cell + .5) / count - .5) * 2 * Math.PI;
      const x = Math.cos(angle), y = Math.sin(angle);
      const point = (r, w = 0) => `${(r * x - w * y).toFixed(1)} ${(r * y + w * x).toFixed(1)}`;
      const scale = (1.5 + layer * .75) * 465 * (.07 + .05 * h);
      for (let k = 1; k <= 4; k++) {
        const phase = k - fract(9 * h) + .03;
        const head = Math.min(710, scale / phase);
        const tail = scale / (phase + .31);
        if (tail > 700) continue;
        const width = head * .36 / count;
        const tint = k > 1 || h < .54 ? 0 : h < .85 ? 1 : 2;
        paths[tint] += `M${point(tail)}L${point(head, width)}L${point(head, -width)}Z`;
      }
    }
  }
  const stars = ["#3668ad", "#73baff", "#d7edff"].map((fill, i) =>
    `<path fill="${fill}" d="${paths[i]}"/>`).join("");
  return `<svg class="transit-field" aria-hidden="true" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">${stars}</svg>`;
}
