"use client";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "./data";
import { Pic } from "./Pic";

/** Danh sách vuốt ngang bằng cuộn gốc của trình duyệt, kèm nút lớn cho người không quen vuốt. */
export function useSnap(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const items = () => Array.from(ref.current?.children ?? []) as HTMLElement[];
  const go = (n: number, smooth = true) => {
    const el = ref.current, it = items()[Math.max(0, Math.min(count - 1, n))];
    if (!el || !it) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2, behavior: smooth && !calm ? "smooth" : "instant" });
  };
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    const d = items().map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid));
    // Ở hai đầu, thẻ đầu/cuối không thể nằm giữa màn hình
    if (el.scrollLeft < 4) setI(0);
    else if (el.scrollLeft > el.scrollWidth - el.clientWidth - 4) setI(count - 1);
    else setI(d.indexOf(Math.min(...d)));
  };
  return { ref, i, go, onScroll, setI };
}

export function Arrow({ back }: { back?: boolean }) {
  return <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Viewer({ item: r, onClose }: { item: { name: string; shots: Shot[] }; onClose: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const s = useSnap(r.shots.length);

  useEffect(() => {
    const d = dlg.current!;
    d.showModal();
    document.documentElement.classList.add("locked");
    return () => { document.documentElement.classList.remove("locked"); d.close(); };
  }, []);

  return (
    <dialog ref={dlg} className="viewer" aria-label={r.name} onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); s.go(s.i + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); s.go(s.i - 1); } }}>
      <div className="viewer-top">
        <h3>{r.name}</h3>
        <button type="button" className="btn btn-light" onClick={onClose}>Đóng</button>
      </div>
      <div className="viewer-strip" ref={s.ref} onScroll={s.onScroll}>
        {r.shots.map((x, n) => <figure key={x.id}><Pic id={x.id} alt={x.alt} sizes="100vw" hi eager={n < 2} /></figure>)}
      </div>
      <p className="turn">Xoay ngang điện thoại để xem ảnh lớn hơn.</p>
      <div className="viewer-nav">
        <button type="button" className="round" onClick={() => s.go(s.i - 1)} disabled={s.i === 0} aria-label="Ảnh trước"><Arrow back /></button>
        <p aria-live="polite">{r.shots[s.i].alt}<span>Ảnh {s.i + 1} trên {r.shots.length}</span></p>
        <button type="button" className="round" onClick={() => s.go(s.i + 1)} disabled={s.i === r.shots.length - 1} aria-label="Ảnh kế tiếp"><Arrow /></button>
      </div>
    </dialog>
  );
}
