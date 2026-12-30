// Kyma brand guidelines, page 20. Use white at the brightest points.
export const orange = "#FE7615";
export const yellow = "#FFD24A";
export const blue = "#ACD8F4";
export const violet = "#7775F0";

// Normalise the paths to keep the pulse timing independent of the layout.
export function pulse(d, delay, duration, width = 2) {
  return `<path class="ray-pulse" style="--delay:${delay}s;--duration:${duration}s" d="${d}" pathLength="100" fill="none" stroke="white" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="33 200" opacity="0"/>`;
}

export function suiteArt(label, diagram) {
  return `<figure class="optic suite-art" role="img" aria-label="${label}">
  ${diagram("wide")}${diagram("narrow")}
</figure>`;
}
