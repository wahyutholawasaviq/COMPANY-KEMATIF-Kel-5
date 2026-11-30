const header = document.querySelector("header");
let tinggiHeader = header.offsetHeight;

window.addEventListener("resize", () => {
  tinggiHeader = header.offsetHeight;
});

window.addEventListener("scroll", () => {
  const posisiScroll = window.scrollY;

  if (posisiScroll <= tinggiHeader) {
    header.style.transition = "none";
    header.style.transform = `translateY(-${posisiScroll}px)`;
    header.classList.remove("muncul");
  } else {
    header.style.transition = "transform 0.35s ease, box-shadow 0.35s ease";
    header.style.transform = "translateY(0)";
    header.classList.add("muncul");
  }
});

/* ===== Hamburger menu ===== */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function setMenu(buka) {
  navMenu.classList.toggle("active", buka);
  menuToggle.textContent = buka ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", buka);
  tinggiHeader = header.offsetHeight;
}

menuToggle.addEventListener("click", () => {
  setMenu(!navMenu.classList.contains("active"));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) setMenu(false);
});
const FOLDER = "assets/divisi/";
const EKSTENSI = ["jpg", "jpeg", "png", "webp"];

const posisi = [
  {
    id: "kahim",
    foto: "kahim",
    nama: "Kahim dan Wakahim",
    x: 380,
    y: 78,
    cls: "top",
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
    x: 565,
    y: 245,
    cls: "mid",
    info: "Mengelola administrasi dan dokumentasi organisasi.",
    tugas: ["Surat-menyurat dan arsip", "Notulensi rapat", "Pendataan anggota"],
  },
  {
    id: "bendahara",
    foto: "bendahara",
    nama: "Bendahara",
    x: 195,
    y: 245,
    cls: "mid",
    info: "Mengelola keuangan dan kas organisasi secara transparan.",
    tugas: [
      "Pencatatan pemasukan dan pengeluaran",
      "Penagihan iuran kas",
      "Laporan keuangan berkala",
    ],
  },
  {
    id: "kwu",
    foto: "kwu",
    nama: "KWU",
    x: 565,
    y: 405,
    cls: "mid",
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
    x: 195,
    y: 405,
    cls: "mid",
    info: "Komunikasi dan informasi: pengelolaan media dan publikasi.",
    tugas: [
      "Pengelolaan media sosial",
      "Desain publikasi",
      "Dokumentasi kegiatan",
    ],
  },
  {
    id: "psdm",
    foto: "psdm",
    nama: "PSDM",
    x: 290,
    y: 565,
    cls: "mid",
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
    x: 470,
    y: 565,
    cls: "mid",
    info: "Hubungan masyarakat: menjalin relasi dengan pihak internal dan eksternal.",
    tugas: [
      "Hubungan dengan jurusan dan himpunan lain",
      "Kerja sama dan kunjungan",
      "Penyambutan tamu kegiatan",
    ],
  },
  {
    id: "kabinet",
    foto: "kabinet",
    nama: "Kabinet Nawadikara",
    x: 380,
    y: 322,
    cls: "center",
    info: "Kabinet Nawadikara adalah susunan pengurus KEMATIF periode ini yang bekerja bersama dalam satu struktur yang terarah.",
    tugas: [
      "Pimpinan: Kahim dan Wakahim",
      "Inti: Sekretaris dan Bendahara",
      "Divisi: PSDM, Humas, KWU, Kominfo",
    ],
  },
];

// Pasang gambar dengan mencoba beberapa ekstensi; panggil onFail jika semuanya gagal.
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

const chart = document.getElementById("chart");
const svg = document.getElementById("lines");
const pusat = posisi.find((p) => p.id === "kabinet");

// Garis radial dari pusat ke setiap bagian
posisi
  .filter((p) => p !== pusat)
  .forEach((p) => {
    const l = document.createElementNS("http://www.w3.org/2000/svg", "path");
    l.setAttribute("d", `M${pusat.x} ${pusat.y} L${p.x} ${p.y}`);
    svg.append(l);
  });

posisi.forEach((p) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "node " + p.cls;
  b.style.left = (p.x / 760) * 100 + "%";
  b.style.top = (p.y / 640) * 100 + "%";
  b.setAttribute("aria-label", "Lihat divisi " + p.nama);
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = p.nama;
  b.append(label);
  pasangFoto(
    p.foto,
    (img) => b.prepend(img),
    () => b.classList.add("nofoto"),
  );
  b.addEventListener("click", () => buka(p, b));
  chart.append(b);
});

// Modal
const overlay = document.getElementById("overlay");
const mPhoto = document.getElementById("m-photo");
let pemicu = null;

function buka(p, tombol) {
  pemicu = tombol;
  document.getElementById("m-tag").textContent =
    p.id === "kabinet" ? "Kabinet" : "Divisi";
  document.getElementById("m-judul").textContent = p.nama;
  document.getElementById("m-desc").textContent = p.info;
  const ul = document.getElementById("m-tugas");
  ul.replaceChildren();
  p.tugas.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    ul.append(li);
  });

  mPhoto.replaceChildren();
  const big = document.createElement("div");
  big.className = "big";
  big.textContent = p.nama;
  mPhoto.append(big);
  pasangFoto(
    p.foto,
    (img) => {
      big.remove();
      mPhoto.append(img);
    },
    () => {},
  );

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  document.getElementById("close").focus();
}

function tutup() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (pemicu) pemicu.focus();
}

document.getElementById("close").addEventListener("click", tutup);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) tutup();
});
document.addEventListener("keydown", (e) => {
  if (!overlay.classList.contains("open")) return;
  if (e.key === "Escape") tutup();
  if (e.key === "Tab") {
    e.preventDefault();
    document.getElementById("close").focus();
  }
});
