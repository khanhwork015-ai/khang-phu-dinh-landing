import { base } from "./data";
/** hi: thêm bản 2200px cho ảnh phối cảnh (p03..p32); ảnh khác lớn nhất là 1600px. */
export function Pic({ id, alt, sizes, eager, focus, hi }: { id: string; alt: string; sizes: string; eager?: boolean; focus?: string; hi?: boolean }) {
  const big = hi && /^p\d\d$/.test(id) ? `, ${base}/img/${id}-2200.webp 2200w` : "";
  return (
    <img src={`${base}/img/${id}-800.webp`} srcSet={`${base}/img/${id}-800.webp 800w, ${base}/img/${id}-1600.webp 1600w${big}`} sizes={sizes}
      alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false}
      style={focus ? { objectPosition: focus } : undefined} />
  );
}
