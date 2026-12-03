const header = document.querySelector("header");
let tinggiHeader = header.offsetHeight; // Mengukur tinggi asli header secara otomatis

window.addEventListener("resize", () => {
  tinggiHeader = header.offsetHeight;
});

window.addEventListener("scroll", () => {
  const posisiScroll = window.scrollY;

  if (posisiScroll <= tinggiHeader) {
    // Tahap 1: Saat scroll belum melewati tinggi header,
    // header ikut terdorong ke atas seiring jarak scroll
    header.style.transition = "none";
    header.style.transform = `translateY(-${posisiScroll}px)`;
    header.classList.remove("muncul");
  } else {
    // Tahap 2: Setelah header habis ter-scroll,
    // munculkan kembali ke posisi atas (0) dengan animasi halus
    header.style.transition = "transform 0.35s ease, box-shadow 0.35s ease";
    header.style.transform = "translateY(0)";
    header.classList.add("muncul");
  }
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function setMenu(buka) {
  navMenu.classList.toggle("active", buka);
  menuToggle.textContent = buka ? "X" : "☰";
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

/* Animasi muncul halus saat elemen masuk layar */
const itemReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const pengamat = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("tampil");
          pengamat.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  itemReveal.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    pengamat.observe(el);
  });
} else {
  itemReveal.forEach((el) => el.classList.add("tampil"));
}

//* ===== FOOTER ===== */
const footer = document.getElementById("footer");

if (footer) {
  // Lampu sorot mengikuti kursor
  footer.addEventListener("mousemove", (e) => {
    const kotak = footer.getBoundingClientRect();
    footer.style.setProperty("--mx", `${e.clientX - kotak.left}px`);
    footer.style.setProperty("--my", `${e.clientY - kotak.top}px`);
    footer.classList.add("sorot");
  });

  footer.addEventListener("mouseleave", () => {
    footer.classList.remove("sorot");
  });

  // Tombol salin email
  const tombolSalin = document.getElementById("ftSalin");
  const teksSalin = document.getElementById("ftSalinTeks");
  const ikonSalin = tombolSalin.querySelector("i");

  tombolSalin.addEventListener("click", async () => {
    const email = document.getElementById("ftEmail").textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Cadangan untuk browser yang menolak Clipboard API
      const sementara = document.createElement("textarea");
      sementara.value = email;
      document.body.appendChild(sementara);
      sementara.select();
      document.execCommand("copy");
      sementara.remove();
    }

    tombolSalin.classList.add("berhasil");
    ikonSalin.className = "ti ti-check";
    teksSalin.textContent = "Tersalin";

    setTimeout(() => {
      tombolSalin.classList.remove("berhasil");
      ikonSalin.className = "ti ti-copy";
      teksSalin.textContent = "Salin";
    }, 1600);
  });

  // Jam WIB langsung
  const elemenJam = document.getElementById("ftJam");
  const formatJam = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });

  function perbaruiJam() {
    elemenJam.textContent = `${formatJam.format(new Date()).replace(/:/g, ".")} WIB`;
  }

  perbaruiJam();
  setInterval(perbaruiJam, 1000);

  // Kembali ke atas
  document.getElementById("ftAtas").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}