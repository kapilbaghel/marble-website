fetch("./components/navbar.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("navbar-container").innerHTML = data;

    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const logoImage = document.getElementById("logoImage");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    menuBtn.style.visibility = "visible";


    // =========================
    // NAVBAR SCROLL EFFECT
    // =========================

    function updateNavbar() {

      if (window.scrollY > 50) {

        // Dark glass background
        navbar.style.backgroundColor =
          "rgba(10, 10, 10, 0.88)";

        // Glass blur
        navbar.style.backdropFilter =
          "blur(12px)";

        navbar.style.webkitBackdropFilter =
          "blur(12px)";

        // Subtle border
        navbar.style.borderBottom =
          "1px solid rgba(255,255,255,0.08)";

        // Shadow
        navbar.style.boxShadow =
          "0 8px 30px rgba(0,0,0,0.12)";

        // White navigation text
        navLinks.forEach(link => {
          link.style.color = "#ffffff";
        });

        // White logo
        logoImage.style.filter =
          "brightness(0) invert(1)";

        // White mobile menu
        menuBtn.style.color = "#ffffff";

      } else {

        // Transparent background
        navbar.style.backgroundColor =
          "transparent";

        // Remove blur
        navbar.style.backdropFilter =
          "none";

        navbar.style.webkitBackdropFilter =
          "none";

        // Remove border
        navbar.style.borderBottom =
          "none";

        // Remove shadow
        navbar.style.boxShadow =
          "none";

        // White navigation text
        navLinks.forEach(link => {
          link.style.color = "#ffffff";
        });

        // White logo
        logoImage.style.filter =
          "brightness(0) invert(1)";

        // White mobile menu
        menuBtn.style.color =
          "#ffffff";
      }
    }


    // Run when page loads
    updateNavbar();


    // Run when user scrolls
    window.addEventListener(
      "scroll",
      updateNavbar
    );


    // =========================
    // MOBILE MENU
    // =========================

    menuBtn.addEventListener(
      "click",
      function () {

        mobileMenu.classList.toggle(
          "hidden"
        );

      }
    );


    // =========================
    // MOBILE PRODUCTS DROPDOWN
    // =========================

    const productsBtn =
      document.getElementById(
        "productsBtn"
      );

    const productsMenu =
      document.getElementById(
        "productsMenu"
      );

    const productsArrow =
      document.getElementById(
        "productsArrow"
      );


    productsBtn.addEventListener(
      "click",
      function () {

        productsMenu.classList.toggle(
          "hidden"
        );

        productsArrow.classList.toggle(
          "rotate-180"
        );

      }
    );

  });