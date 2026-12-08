
// =========================
// ATMa - AKAR TEKNIK MANDIRI
// Main JavaScript
// =========================

// Menampilkan tahun otomatis pada footer
const footer = document.querySelector("footer p");

if (footer) {
  footer.textContent = `© ${new Date().getFullYear()} ATMa — Akar Teknik Mandiri.`;
}

// Menandai navigasi yang sedang dipilih
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

console.log("Website ATMa berhasil dimuat.");
