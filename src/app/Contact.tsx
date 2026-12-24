"use client";
import { useRef, useState } from "react";
import { company, needs } from "./data";

export function Contact() {
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name")).trim();
    const phone = String(f.get("phone")).replace(/[\s.\-]/g, "").replace(/^\+84/, "0");
    const x: typeof err = {};
    if (!name) x.name = "Nhập tên để chúng tôi tiện xưng hô.";
    if (!/^0\d{9}$/.test(phone)) x.phone = "Số điện thoại cần đủ 10 số, bắt đầu bằng 0.";
    setErr(x);
    if (x.name || x.phone) { form.querySelector<HTMLInputElement>(x.name ? "#name" : "#phone")?.focus(); return; }
    const note = String(f.get("note")).trim();
    setMsg(`Chào ${company.name}, tôi là ${name}, số ${phone}. Tôi cần tư vấn: ${f.get("need")}.${note ? ` ${note}` : ""}`);
    setCopied(false);
    requestAnimationFrame(() => done.current?.focus());
  };

  const zalo = async () => {
    try { await navigator.clipboard.writeText(msg); setCopied(true); } catch { setCopied(false); }
    window.open(company.zalo, "_blank", "noopener");
  };

  if (msg) return (
    <div className="card" ref={done} tabIndex={-1}>
      <h3>Tin nhắn đã soạn xong</h3>
      <p className="msg">{msg}</p>
      <p>Chọn cách gửi cho chúng tôi:</p>
      <a className="btn btn-block" href={`sms:${company.phone}?&body=${encodeURIComponent(msg)}`}>Gửi bằng tin nhắn SMS</a>
      <button type="button" className="btn btn-line btn-block" onClick={zalo}>Chép nội dung và mở Zalo</button>
      {copied && <p role="status">Đã chép. Trong Zalo, nhấn giữ khung chat rồi chọn Dán.</p>}
      <button type="button" className="link" onClick={() => setMsg("")}>Sửa lại thông tin</button>
    </div>
  );

  return (
    <form className="card" onSubmit={submit} noValidate>
      <label htmlFor="name">Tên của bạn</label>
      <input id="name" name="name" autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? "e-name" : undefined} />
      {err.name && <p className="err" id="e-name">{err.name}</p>}
      <label htmlFor="phone">Số điện thoại</label>
      <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={err.phone ? "e-phone" : undefined} />
      {err.phone && <p className="err" id="e-phone">{err.phone}</p>}
      <fieldset>
        <legend>Bạn đang cần</legend>
        <div className="chips">
          {needs.map((n, i) => <label key={n}><input type="radio" name="need" value={n} defaultChecked={i === 0} /><span>{n}</span></label>)}
        </div>
      </fieldset>
      <label htmlFor="note">Vài dòng về ngôi nhà (không bắt buộc)</label>
      <textarea id="note" name="note" rows={3} placeholder="Ví dụ: đất 5x20 ở Cà Mau, nhà 5 người" />
      <button className="btn btn-block" type="submit">Soạn tin nhắn</button>
    </form>
  );
}
