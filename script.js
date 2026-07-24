// Yıl bilgisini otomatik güncelle
document.getElementById("year").textContent = new Date().getFullYear();

// Mobil menü aç/kapat
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => links.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach((link) =>
  link.addEventListener("click", () => links.classList.remove("open"))
);

// Rakamların animasyonlu sayması
function animateCount(el) {
  const target = +el.dataset.count;
  const isYear = target === 2011;
  let current = isYear ? 2000 : 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString("az-AZ");
  }, 25);
}
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { animateCount(e.target); observer.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach((el) => observer.observe(el));

// Şehir tıklaması → Google Maps
const mapFrame = document.getElementById("mapFrame");
const mapHeading = document.getElementById("mapHeading");
const mapLink = document.getElementById("mapLink");
const cities = document.getElementById("cities");

function showCity(city) {
  const q = encodeURIComponent("Araz supermarket " + city + " Azerbaijan");
  mapFrame.src = "https://maps.google.com/maps?q=" + q + "&output=embed";
  mapLink.href = "https://www.google.com/maps/search/" + q;
  mapHeading.textContent = "Xəritədə: " + city;
}

cities.addEventListener("click", (e) => {
  const span = e.target.closest("span[data-city]");
  if (!span) return;
  cities.querySelectorAll("span").forEach((s) => s.classList.remove("active"));
  span.classList.add("active");
  showCity(span.dataset.city);
  document.getElementById("mapHeading").scrollIntoView({ behavior: "smooth", block: "center" });
});

// İletişim formu (demo)
function handleSubmit(event) {
  event.preventDefault();
  const note = document.getElementById("formNote");
  note.textContent = "Təşəkkürlər! Mesajınız qəbul edildi. (Bu nümunə formadır.)";
  event.target.reset();
  return false;
}
