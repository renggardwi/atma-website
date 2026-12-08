/* =========================
   ATMa - Booking via WhatsApp
========================= */

// Isi dengan nomor WhatsApp ATMa, format 62 tanpa "+" dan tanpa spasi.
// Contoh: "6281234567890"
const WA_NUMBER = "6281249636056";

// Klik "Pesan layanan" di kartu -> otomatis memilih layanan di formulir
document.querySelectorAll("[data-layanan]").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("layanan-select").value = link.dataset.layanan;
  });
});

// Kirim formulir ke WhatsApp
const form = document.getElementById("form-booking");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!WA_NUMBER) {
    alert("Mohon maaf, nomor WhatsApp ATMa belum tersedia. Silakan coba lagi nanti.");
    return;
  }

  const data = new FormData(form);

  const pesan = [
    "Halo ATMa, saya ingin memesan layanan.",
    "",
    `Nama: ${data.get("nama")}`,
    `Layanan: ${data.get("layanan")}`,
    `Lokasi: ${data.get("lokasi")}`,
    `Jadwal: ${data.get("jadwal") || "Fleksibel"}`,
    "",
    `Kebutuhan: ${data.get("pesan")}`,
  ].join("\n");

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
});

// Tombol WhatsApp melayang (muncul otomatis jika WA_NUMBER sudah diisi)
const waFloat = document.getElementById("wa-float");

if (WA_NUMBER && waFloat) {
  const sapaan = "Halo ATMa, saya ingin bertanya tentang layanan.";
  waFloat.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(sapaan)}`;
  waFloat.hidden = false;
}
