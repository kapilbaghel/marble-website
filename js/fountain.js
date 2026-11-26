// =========================
// FOUNTAIN HERO
// =========================

fetch("./components/fountain-hero.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("fountainHero").innerHTML = data;

  })
  .catch(error => {

    console.error("Fountain hero component load error:", error);

  });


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

  // =========================
// FOOTER
// =========================

fetch("./components/footer.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("footer").innerHTML = data;

  })
  .catch(error => {

    console.error("Footer component load error:", error);

  });