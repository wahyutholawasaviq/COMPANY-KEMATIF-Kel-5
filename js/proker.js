(function () {
    "use strict";

    if (typeof posisi === "undefined" || !window.KEGIATAN_KEMATIF) return;

    var DATA = window.KEGIATAN_KEMATIF.slice().sort(function (a, b) {
        return a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0;
    });
    var DIVISI = posisi.filter(function (p) { return p.id !== "kabinet"; });
    var BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

    // Warna penanda tiap divisi
    var WARNA = {
        kahim: "#0f4c81", sekre: "#2a85b8", bendahara: "#168b41", kwu: "#c8921f",
        kominfo: "#7a5cd6", psdm: "#0e8f8f", humas: "#d6577a"
    };

    function pad(n) { return String(n).padStart(2, "0"); }
    function el(tag, kelas, teks) {
        var e = document.createElement(tag);
        if (kelas) e.className = kelas;
        if (teks !== undefined) e.textContent = teks;
        return e;
    }
    function namaDivisi(id) {
        var d = DIVISI.filter(function (x) { return x.id === id; })[0];
        return d ? d.nama : id;
    }
    var n = new Date();
    var HARI_INI = n.getFullYear() + "-" + pad(n.getMonth() + 1) + "-" + pad(n.getDate());

    /* ============ TIMELINE ============ */
    var wTimeline = document.getElementById("pk-timeline");
    var wChip = document.getElementById("pk-chip");
    var filter = "semua";

    function gambarChip() {
        wChip.replaceChildren();
        [{ id: "semua", nama: "Semua divisi" }].concat(DIVISI).forEach(function (d) {
            var b = el("button", "pk-chip" + (d.id === filter ? " on" : ""), d.nama);
            b.type = "button";
            b.setAttribute("aria-pressed", d.id === filter);
            b.addEventListener("click", function () { setFilter(d.id, false); });
            wChip.appendChild(b);
        });
    }

    function setFilter(id, gulir) {
        filter = id;
        gambarChip();
        gambarTimeline();
        if (gulir) document.getElementById("pk-judul").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function gambarTimeline() {
        var daftar = DATA.filter(function (k) { return filter === "semua" || k.divisi === filter; });
        wTimeline.replaceChildren();

        if (!daftar.length) {
            wTimeline.appendChild(el("p", "pk-kosong", "Belum ada program kerja terjadwal untuk divisi ini."));
            return;
        }

        var jalur = el("ol", "pk-jalur");
        var berikutnya = daftar.filter(function (k) { return k.tanggal >= HARI_INI; })[0];
        var liBerikutnya = null;

        daftar.forEach(function (k) {
            var lalu = k.tanggal < HARI_INI;
            var li = el("li", "pk-item " + (lalu ? "lalu" : "depan"));
            li.style.setProperty("--w", WARNA[k.divisi] || "#0f4c81");
            li.appendChild(el("span", "pk-titik"));

            var p = k.tanggal.split("-");
            var tgl = el("div", "pk-tgl");
            tgl.append(el("b", "", String(Number(p[2]))), el("span", "", BULAN[Number(p[1]) - 1] + " " + p[0]));

            var kartu = el("article", "pk-kartu");
            if (k === berikutnya) {
                kartu.classList.add("berikutnya");
                kartu.appendChild(el("em", "pk-lencana", "Berikutnya"));
            }
            kartu.appendChild(el("span", "pk-divisi", namaDivisi(k.divisi)));
            kartu.appendChild(el("h4", "", k.judul));
            kartu.appendChild(el("p", "", k.ket));
            kartu.appendChild(el("small", "", k.jam + " · " + k.tempat));

            li.append(tgl, kartu);
            jalur.appendChild(li);
            if (k === berikutnya) liBerikutnya = li;
        });

        wTimeline.appendChild(jalur);

        // Mulai dari kegiatan terdekat; gulir hanya di dalam jalur, bukan halaman
        if (liBerikutnya) {
            wTimeline.scrollLeft = Math.max(liBerikutnya.offsetLeft - 24, 0);
        } else {
            wTimeline.scrollLeft = 0;
        }
        perbaruiPanah();
    }

    var btnKiri = document.getElementById("pk-kiri");
    var btnKanan = document.getElementById("pk-kanan");
    function perbaruiPanah() {
        var maks = wTimeline.scrollWidth - wTimeline.clientWidth - 2;
        btnKiri.disabled = wTimeline.scrollLeft <= 2;
        btnKanan.disabled = wTimeline.scrollLeft >= maks;
    }
    btnKiri.addEventListener("click", function () { wTimeline.scrollBy({ left: -320, behavior: "smooth" }); });
    btnKanan.addEventListener("click", function () { wTimeline.scrollBy({ left: 320, behavior: "smooth" }); });
    wTimeline.addEventListener("scroll", perbaruiPanah, { passive: true });
    window.addEventListener("resize", perbaruiPanah);

window.pkSetFilter = setFilter; // dipanggil dari modal struktur
    gambarChip();
    gambarTimeline();
})();
