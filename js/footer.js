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