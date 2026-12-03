const FOLDER = "assets/divisi/";
const EKSTENSI = ["jpg", "jpeg", "png", "webp"];
const NS = "http://www.w3.org/2000/svg";

const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
const layarSentuh = matchMedia("(hover: none)").matches;

const DATA = [
  {
    id: "kabinet",
    foto: "kabinet",
    nama: "Kabinet Nawadikara",
    level: "kabinet",
    label: "Kabinet",
    ringkas: "",
    info: "Kabinet Nawadikara adalah susunan pengurus KEMATIF periode ini yang bekerja bersama dalam satu struktur yang terarah.",
    tugas: [
      "Pimpinan: Kahim dan Wakahim",
      "Inti: Sekretaris dan Bendahara",
      "Divisi: PSDM, Humas, KWU, Kominfo",
    ],
  },
  {
    id: "kahim",
    foto: "kahim",
    nama: "Kahim dan Wakahim",
    level: "pimpinan",
    label: "Pimpinan",
    ringkas: "Memimpin dan mengarahkan seluruh kegiatan himpunan.",
    info: "Memimpin dan mengarahkan seluruh kegiatan organisasi serta mewakili himpunan.",
    tugas: [
      "Menetapkan arah dan program kerja",
      "Memimpin rapat pengurus",
      "Mewakili himpunan ke pihak luar",
    ],
  },
  {
    id: "sekre",
    foto: "sekretaris",
    nama: "Sekretaris",
    level: "inti",
    label: "Inti",
    ringkas: "Administrasi dan dokumentasi organisasi.",
    info: "Mengelola administrasi dan dokumentasi organisasi.",
    tugas: ["Surat-menyurat dan arsip", "Notulensi rapat", "Pendataan anggota"],
  },
  {
    id: "bendahara",
    foto: "bendahara",
    nama: "Bendahara",
    level: "inti",
    label: "Inti",
    ringkas: "Keuangan dan kas organisasi.",
    info: "Mengelola keuangan dan kas organisasi secara transparan.",
    tugas: [
      "Pencatatan pemasukan dan pengeluaran",
      "Penagihan iuran kas",
      "Laporan keuangan berkala",
    ],
  },
  {
    id: "psdm",
    foto: "psdm",
    nama: "PSDM",
    level: "divisi",
    label: "Divisi",
    ringkas: "Pembinaan dan pengembangan anggota.",
    info: "Pengembangan Sumber Daya Mahasiswa: membina dan mengembangkan anggota.",
    tugas: [
      "Pelatihan dan pembinaan",
      "Kaderisasi anggota",
      "Evaluasi kinerja pengurus",
    ],
  },
  {
    id: "humas",
    foto: "humas",
    nama: "Humas",
    level: "divisi",
    label: "Divisi",
    ringkas: "Relasi dengan pihak internal dan eksternal.",
    info: "Hubungan masyarakat: menjalin relasi dengan pihak internal dan eksternal.",
    tugas: [
      "Hubungan dengan jurusan dan himpunan lain",
      "Kerja sama dan kunjungan",
      "Penyambutan tamu kegiatan",
    ],
  },
  {
    id: "kwu",
    foto: "kwu",
    nama: "KWU",
    level: "divisi",
    label: "Divisi",
    ringkas: "Kewirausahaan untuk dana organisasi.",
    info: "Kewirausahaan: mengembangkan usaha untuk mendukung dana organisasi.",
    tugas: [
      "Perencanaan usaha himpunan",
      "Penjualan merchandise",
      "Kerja sama sponsor",
    ],
  },
  {
    id: "kominfo",
    foto: "kominfo",
    nama: "Kominfo",
    level: "divisi",
    label: "Divisi",
    ringkas: "Media, publikasi, dan dokumentasi.",
    info: "Komunikasi dan informasi: pengelolaan media dan publikasi.",
    tugas: [
      "Pengelolaan media sosial",
      "Desain publikasi",
      "Dokumentasi kegiatan",
    ],
  },
];
window.posisi = DATA;

// Urutan tampil per tingkatan, dan urutan navigasi di modal
const BARIS = {
  pimpinan: ["kahim"],
  inti: ["sekre", "bendahara"],
  divisi: ["psdm", "humas", "kwu", "kominfo"],
};
const WADAH = { pimpinan: "bgL1", inti: "bgL2", divisi: "bgL3" };
const URUTAN = [
  "kabinet",
  "kahim",
  "sekre",
  "bendahara",
  "psdm",
  "humas",
  "kwu",
  "kominfo",
];

const peta = new Map(DATA.map((d) => [d.id, d]));
const chart = document.getElementById("bgChart");
const svg = document.getElementById("bgGaris");
const node = {}; // id -> elemen pembungkus kartu
let seg = {}; // nama segmen garis -> elemen <path>

/* ---------- Foto (coba beberapa ekstensi) ---------- */
function pasangFoto(base, onOk, onFail) {
  let i = 0;
  const img = new Image();
  img.alt = "";
  img.onload = () => onOk(img);
  img.onerror = () => {
    i++;
    if (i < EKSTENSI.length) img.src = FOLDER + base + "." + EKSTENSI[i];
    else onFail();
  };
  img.src = FOLDER + base + "." + EKSTENSI[0];
}

function inisial(nama) {
  const kata = nama.split(/\s+/).filter((k) => k.toLowerCase() !== "dan");
  return kata.length > 1
    ? (kata[0][0] + kata[1][0]).toUpperCase()
    : nama.slice(0, 2).toUpperCase();
}

/* ---------- Membuat kartu ---------- */
function buatNode(d, urut) {
  const w = document.createElement("div");
  w.className = "bg-node";
  w.dataset.id = d.id;
  w.dataset.level = d.level;
  w.style.setProperty("--d", `${urut * 0.12}s`);

  const b = document.createElement("button");
  b.type = "button";
  b.className = "bg-card bg-" + d.level;
  b.setAttribute("aria-label", "Lihat detail " + d.nama);
  b.innerHTML = `
    <span class="bg-foto"><span class="bg-cincin"></span><span class="bg-isi-foto"></span></span>
    <span class="bg-chip">${d.label}</span>
    <span class="bg-nama">${d.nama}</span>
    <span class="bg-ringkas">${d.ringkas}</span>
    <span class="bg-lihat">Lihat detail <i class="ti ti-arrow-up-right" aria-hidden="true"></i></span>`;

  const slot = b.querySelector(".bg-isi-foto");
  slot.textContent = inisial(d.nama);
  pasangFoto(d.foto, (img) => slot.replaceChildren(img), () => {});

  b.addEventListener("click", () => buka(d.id, b));
  b.addEventListener("pointerenter", () => sorot(d.id));
  b.addEventListener("pointerleave", hapusSorot);
  b.addEventListener("focus", () => sorot(d.id));
  b.addEventListener("blur", hapusSorot);
  pasangTilt(b, w);

  w.append(b);
  return w;
}

/* ---------- Efek miring + cahaya mengikuti kursor ---------- */
function pasangTilt(tombol, pembungkus) {
  if (layarSentuh || kurangiGerak) return;

  tombol.addEventListener("pointermove", (e) => {
    const r = pembungkus.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    tombol.style.setProperty("--gx", px * 100 + "%");
    tombol.style.setProperty("--gy", py * 100 + "%");
    tombol.style.transform = `perspective(800px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-6px)`;
  });

  tombol.addEventListener("pointerleave", () => {
    tombol.style.transform = "";
  });
}

let urut = 0;
Object.entries(BARIS).forEach(([level, ids]) => {
  const wadah = document.getElementById(WADAH[level]);
  ids.forEach((id) => {
    const w = buatNode(peta.get(id), urut++);
    wadah.append(w);
    node[id] = w;
  });
});

/* ---------- Garis penghubung ---------- */
function tambahGaris(nama, d, tunda) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", d);
  p.setAttribute("pathLength", "1");
  p.setAttribute("class", "dasar");
  p.style.setProperty("--d", tunda + "s");
  svg.append(p);
  seg[nama] = p;

  // Titik cahaya yang mengalir di sepanjang garis
  if (!kurangiGerak) {
    const titik = document.createElementNS(NS, "circle");
    titik.setAttribute("r", "3.5");
    const gerak = document.createElementNS(NS, "animateMotion");
    gerak.setAttribute("dur", "3s");
    gerak.setAttribute("repeatCount", "indefinite");
    gerak.setAttribute("path", d);
    titik.append(gerak);
    svg.append(titik);
  }
}

function gambar() {
  svg.replaceChildren();
  seg = {};
  if (window.innerWidth <= 820) return; // versi HP memakai konektor CSS

  const c = chart.getBoundingClientRect();
  svg.setAttribute("width", c.width);
  svg.setAttribute("height", c.height);
  svg.setAttribute("viewBox", `0 0 ${c.width} ${c.height}`);

  const ukur = (id) => {
    const e = node[id].getBoundingClientRect();
    return {
      l: e.left - c.left,
      r: e.right - c.left,
      t: e.top - c.top,
      b: e.bottom - c.top,
      cx: e.left - c.left + e.width / 2,
      cy: e.top - c.top + e.height / 2,
    };
  };

  const akar = ukur("kahim");
  const s = ukur("sekre");
  const bd = ukur("bendahara");
  const divisi = BARIS.divisi.map((id) => ({ id, ...ukur(id) }));

  const busY = divisi[0].t - 30;
  const sambungY = s.cy;

  tambahGaris("trunkA", `M${akar.cx} ${akar.b} V${sambungY}`, 0.2);
  tambahGaris("brS", `M${akar.cx} ${sambungY} H${s.r}`, 0.5);
  tambahGaris("brB", `M${akar.cx} ${sambungY} H${bd.l}`, 0.5);
  tambahGaris("trunkB", `M${akar.cx} ${sambungY} V${busY}`, 0.6);
  tambahGaris(
    "bus",
    `M${divisi[0].cx} ${busY} H${divisi[divisi.length - 1].cx}`,
    1,
  );
  divisi.forEach((d, i) => {
    tambahGaris("drop-" + d.id, `M${d.cx} ${busY} V${d.t}`, 1.3 + i * 0.1);
  });
}

if ("ResizeObserver" in window) {
  new ResizeObserver(gambar).observe(chart);
} else {
  gambar();
  window.addEventListener("resize", gambar);
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(gambar);

/* ---------- Jalur menyala saat kartu disentuh ---------- */
function jalurUntuk(id) {
  if (id === "kahim") return Object.keys(seg);
  if (id === "sekre") return ["trunkA", "brS"];
  if (id === "bendahara") return ["trunkA", "brB"];
  return ["trunkA", "trunkB", "bus", "drop-" + id];
}

function sorot(id) {
  hapusSorot();
  jalurUntuk(id).forEach((n) => seg[n] && seg[n].classList.add("hidup"));
}

function hapusSorot() {
  svg.querySelectorAll(".hidup").forEach((p) => p.classList.remove("hidup"));
}

/* ---------- Animasi masuk saat bagan terlihat ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        chart.classList.add("tampil");
        io.disconnect();
      }
    },
    { threshold: 0.15 },
  );
  io.observe(chart);
} else {
  chart.classList.add("tampil");
}

/* ---------- Filter tingkatan ---------- */
const tombolFilter = document.querySelectorAll("#bgFilter button");

tombolFilter.forEach((btn) => {
  btn.addEventListener("click", () => {
    const level = btn.dataset.level;
    tombolFilter.forEach((x) => {
      const aktif = x === btn;
      x.classList.toggle("aktif", aktif);
      x.setAttribute("aria-pressed", aktif);
    });
    Object.values(node).forEach((n) => {
      n.classList.toggle("redup", level !== "semua" && n.dataset.level !== level);
    });
    chart.classList.toggle("terfilter", level !== "semua");
  });
});

/* ---------- Modal ---------- */
const overlay = document.getElementById("overlay");
const mPhoto = document.getElementById("m-photo");
const tombolTutup = document.getElementById("close");
const tombolPrev = document.getElementById("m-prev");
const tombolNext = document.getElementById("m-next");
const mProker = document.getElementById("m-proker");
const tombolLihat = document.getElementById("m-lihat");
const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
let idModal = "kabinet";

function prokerUntuk(id) {
  const semua = (window.KEGIATAN_KEMATIF || [])
    .slice()
    .sort((a, b) => (a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0));
  return id === "kabinet" ? semua : semua.filter((k) => k.divisi === id);
}
let pemicu = null;
let posisiModal = 0;
let tokenFoto = 0;

function isiModal(id) {
  const d = peta.get(id);
  posisiModal = URUTAN.indexOf(id);

  document.getElementById("m-tag").textContent = d.label;
  document.getElementById("m-judul").textContent = d.nama;
  document.getElementById("m-desc").textContent = d.info;
  document.getElementById("m-hitung").textContent =
    `${posisiModal + 1} / ${URUTAN.length}`;

  const ul = document.getElementById("m-tugas");
  ul.replaceChildren();
  d.tugas.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    ul.append(li);
  });
  idModal = id;
const proker = prokerUntuk(id);
mProker.replaceChildren();
if (!proker.length) {
  const li = document.createElement("li");
  li.className = "kosong";
  li.textContent = "Belum ada program kerja terjadwal.";
  mProker.append(li);
}
proker.forEach((k) => {
  const p = k.tanggal.split("-");
  const li = document.createElement("li");
  const judul = document.createElement("strong");
  judul.textContent = k.judul;
  const meta = document.createElement("small");
  meta.textContent = `${Number(p[2])} ${BULAN[Number(p[1]) - 1]} ${p[0]} · ${k.jam} · ${k.tempat}`;
  li.append(judul, meta);
  mProker.append(li);
});
tombolLihat.hidden = !proker.length;

  mPhoto.replaceChildren();
  const besar = document.createElement("div");
  besar.className = "big";
  besar.textContent = d.nama;
  mPhoto.append(besar);

  const token = ++tokenFoto; // cegah foto lama menimpa saat pindah cepat
  pasangFoto(
    d.foto,
    (img) => {
      if (token !== tokenFoto) return;
      besar.remove();
      mPhoto.append(img);
    },
    () => {},
  );
}

function buka(id, tombol) {
  pemicu = tombol;
  isiModal(id);
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  tombolTutup.focus();
}

function tutup() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (pemicu) pemicu.focus();
}

function pindah(arah) {
  const n = (posisiModal + arah + URUTAN.length) % URUTAN.length;
  isiModal(URUTAN[n]);
}

document.getElementById("bgKabinet").addEventListener("click", (e) => {
  buka("kabinet", e.currentTarget);
});

tombolTutup.addEventListener("click", tutup);
tombolLihat.addEventListener("click", () => {
  const id = idModal;
  tutup();
  if (window.pkSetFilter) window.pkSetFilter(id === "kabinet" ? "semua" : id, true);
});
tombolPrev.addEventListener("click", () => pindah(-1));
tombolNext.addEventListener("click", () => pindah(1));

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) tutup();
});

document.addEventListener("keydown", (e) => {
  if (!overlay.classList.contains("open")) return;

  if (e.key === "Escape") tutup();
  else if (e.key === "ArrowRight") pindah(1);
  else if (e.key === "ArrowLeft") pindah(-1);
  else if (e.key === "Tab") {
    // Fokus tetap berputar di dalam modal
    e.preventDefault();
    const fokusable = [tombolTutup, tombolLihat, tombolPrev, tombolNext].filter((b) => !b.hidden);
    const i = fokusable.indexOf(document.activeElement);
    const berikut = (i + (e.shiftKey ? -1 : 1) + fokusable.length) % fokusable.length;
    fokusable[berikut].focus();
  }
});
