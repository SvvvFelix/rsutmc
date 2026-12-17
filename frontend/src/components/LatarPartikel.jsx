import { useEffect, useRef } from "react";

const WARNA = "13, 148, 136"; // sama dengan --aksen
const KEPADATAN = 1 / 3500; // lebih kecil = lebih rapat
const MAKS_PARTIKEL = 600;
const JARAK_GARIS = 90;
const GAMBAR_GARIS = true; // ubah ke false jika ingin titik saja (paling ringan)

function buatPartikel(w, h) {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.5 + Math.random() * 3,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -0.1 - Math.random() * 0.3, // naik perlahan
    a: 0.15 + Math.random() * 0.35,
    plus: Math.random() < 0.12, // sebagian berbentuk "+"
  };
}

export default function LatarPartikel() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const kurangiGerak = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let partikel = [];
    let frame = 0;
    let terakhir = 0;

    function ukur() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const jumlah = Math.min(MAKS_PARTIKEL, Math.round(w * h * KEPADATAN));
      partikel = Array.from({ length: jumlah }, () => buatPartikel(w, h));
      gambar();
    }

    function gambarGaris() {
      // bagi layar jadi sel seukuran JARAK_GARIS: cukup cek sel tetangga
      const kolom = Math.ceil(w / JARAK_GARIS) + 1;
      const baris = Math.ceil(h / JARAK_GARIS) + 1;
      const sel = Array.from({ length: kolom * baris }, () => []);

      const indeksSel = (p) => {
        const cx = Math.min(kolom - 1, Math.max(0, Math.floor(p.x / JARAK_GARIS)));
        const cy = Math.min(baris - 1, Math.max(0, Math.floor(p.y / JARAK_GARIS)));
        return [cx, cy];
      };

      for (let i = 0; i < partikel.length; i++) {
        const [cx, cy] = indeksSel(partikel[i]);
        sel[cy * kolom + cx].push(i);
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < partikel.length; i++) {
        const p = partikel[i];
        const [cx, cy] = indeksSel(p);

        for (let oy = -1; oy <= 1; oy++) {
          for (let ox = -1; ox <= 1; ox++) {
            const nx = cx + ox;
            const ny = cy + oy;
            if (nx < 0 || ny < 0 || nx >= kolom || ny >= baris) continue;

            for (const j of sel[ny * kolom + nx]) {
              if (j <= i) continue; // hindari garis ganda
              const q = partikel[j];
              const jarak = Math.hypot(p.x - q.x, p.y - q.y);
              if (jarak < JARAK_GARIS) {
                ctx.strokeStyle = `rgba(${WARNA}, ${(1 - jarak / JARAK_GARIS) * 0.18})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }
          }
        }
      }
    }

    function gambar() {
      ctx.clearRect(0, 0, w, h);

      if (GAMBAR_GARIS) gambarGaris();

      // titik dan simbol "+"
      for (const p of partikel) {
        ctx.fillStyle = `rgba(${WARNA}, ${p.a})`;
        ctx.strokeStyle = `rgba(${WARNA}, ${p.a})`;
        if (p.plus) {
          const s = p.r * 2.2;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x - s, p.y);
          ctx.lineTo(p.x + s, p.y);
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x, p.y + s);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function gerak(waktu) {
      const dt = Math.min((waktu - terakhir) / 16.67 || 1, 3);
      terakhir = waktu;

      for (const p of partikel) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // keluar layar → muncul lagi dari sisi seberang
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }

      gambar();
      frame = requestAnimationFrame(gerak);
    }

    const pengamat = new ResizeObserver(ukur);
    pengamat.observe(canvas);
    ukur();

    // pengguna yang mengurangi animasi: gambar diam saja
    if (!kurangiGerak) frame = requestAnimationFrame(gerak);

    return () => {
      cancelAnimationFrame(frame);
      pengamat.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="antrian__latar" aria-hidden="true" />;
}