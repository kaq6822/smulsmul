/** 앱 themeColor에서 소개 페이지 색을 만든다. 글자 대비는 WCAG AA(4.5:1) 이상을 유지한다. */
const LIGHT = '#ffffff';
const DARK = '#1f2421';
const MIN_CONTRAST = 4.5;

type Rgb = [number, number, number];

const toRgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

const toHex = (rgb: Rgb) =>
  `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** 흰색과 검은색 중 더 잘 보이는 글자색을 고르고, 그래도 부족하면 배경을 조금씩 조정한다. */
export function brandColors(themeColor: string) {
  const useLight = contrast(themeColor, LIGHT) >= contrast(themeColor, DARK);
  const text = useLight ? LIGHT : DARK;
  let background = themeColor;
  while (contrast(background, text) < MIN_CONTRAST) {
    background = toHex(
      toRgb(background).map((v) => (useLight ? v * 0.98 : v + (255 - v) * 0.02)) as Rgb,
    );
  }
  return { background, text, inverse: useLight ? DARK : LIGHT };
}
