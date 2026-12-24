"use client";
import { useState } from "react";
import { rooms } from "./data";
import { Pic } from "./Pic";
import { Arrow, useSnap, Viewer } from "./Viewer";

export function Rooms() {
  const list = useSnap(rooms.length);
  const [active, setActive] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="rooms" id="xem-nha">
      <div className="wrap rooms-head">
        <h2>Đi xem từng phòng</h2>
        <p>Chọn một phòng để xem ảnh lớn và các góc khác.</p>
      </div>
      <div className="strip" ref={list.ref} onScroll={list.onScroll}>
        {rooms.map((r, n) => (
          <button key={r.name} type="button" className="room" data-active={n === active} aria-haspopup="dialog"
            onMouseEnter={() => setActive(n)} onFocus={() => setActive(n)} onClick={() => setOpen(n)}>
            <Pic id={r.shots[0].id} alt="" sizes="(max-width: 700px) 150vw, 70vw" focus={r.focus} hi />
            <span className="room-side" aria-hidden="true">{r.name}</span>
            <span className="room-text"><strong>{r.name}</strong><span>{r.note}</span><em>Xem {r.shots.length} góc</em></span>
          </button>
        ))}
      </div>
      <div className="wrap strip-nav">
        <button type="button" className="round" onClick={() => list.go(list.i - 1)} disabled={list.i === 0} aria-label="Phòng trước"><Arrow back /></button>
        <p aria-live="polite">{rooms[list.i].name}<span>{list.i + 1} trên {rooms.length}</span></p>
        <button type="button" className="round" onClick={() => list.go(list.i + 1)} disabled={list.i === rooms.length - 1} aria-label="Phòng kế tiếp"><Arrow /></button>
      </div>
      {open !== null && <Viewer item={rooms[open]} onClose={() => setOpen(null)} />}
    </section>
  );
}
