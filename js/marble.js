// =========================
// FINAL CTA
// =========================

fetch("./components/final-cta.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("productsCta").innerHTML = data;
  })
  .catch(error => {
    console.error("Final CTA load error:", error);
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
    console.error("Footer load error:", error);
  });