
// =========================
// TEMPLE CRAFTSMANSHIP
// =========================

fetch("./components/temple-craftsmanship.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("templeCraftsmanship").innerHTML = data;

    const image = document.querySelector(".temple-craftsmanship-image");
    const content = document.querySelector(".temple-craftsmanship-content");

    const craftsmanshipObserver = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          image?.classList.add("show");
          content?.classList.add("show");

          craftsmanshipObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.15
    });

    const craftsmanshipSection = document.getElementById("templeCraftsmanship");

    if (craftsmanshipSection) {
      craftsmanshipObserver.observe(craftsmanshipSection);
    }

  })
  .catch(error => {

    console.error("Temple craftsmanship load error:", error);

  });

  


// =========================
// TEMPLE CUSTOMIZATION
// =========================

fetch("./components/temple-customization.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("templeCustomization").innerHTML = data;

    const content = document.querySelector(".temple-customization-content");
    const image = document.querySelector(".temple-customization-image");

    const customizationObserver = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          content?.classList.add("show");
          image?.classList.add("show");

          customizationObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.15
    });

    const customizationSection = document.getElementById("templeCustomization");

    if (customizationSection) {
      customizationObserver.observe(customizationSection);
    }

  })
  .catch(error => {

    console.error("Temple customization load error:", error);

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
    console.error("Final CTA load error:", error);
  });


