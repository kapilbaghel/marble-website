


// =========================
// WHY CHOOSE US
// =========================

fetch("./components/why-choose-us.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("productsWhyUs").innerHTML = data;
  })
  .catch(error => {
    console.error("Why Choose Us component load error:", error);
  });


// =========================
// FINAL CTA
// =========================

fetch("./components/final-cta.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("productsCta").innerHTML = data;
  })
  .catch(error => {
    console.error("Final CTA component load error:", error);
  });

