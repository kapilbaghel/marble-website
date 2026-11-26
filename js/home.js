

//featured-categories


fetch("./components/featured-categories.html")

  .then(response => response.text())

  .then(data => {

    document.getElementById("featured-categories-container").innerHTML = data;


    // Featured Categories Animation

    const categoryCards = document.querySelectorAll(".category-card");

    const categoryObserver = new IntersectionObserver(

      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            // Card ka number find karo
            const index = [...categoryCards].indexOf(entry.target);

            // Har card ke beech 300ms ka delay
           entry.target.style.transitionDelay = `${index * 300}ms`;


            // Starting animation classes remove karo
            entry.target.classList.remove(
              "translate-x-[-100px]",
              "translate-y-[70px]",
              "translate-x-[100px]",
              "opacity-0"
            );


            // Final position classes add karo
            entry.target.classList.add(
              "translate-x-0",
              "translate-y-0",
              "opacity-100"
            );


            // Ek baar animation hone ke baad observe karna band
            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.2
      }

    );


    // Har card ko observe karo
    categoryCards.forEach((card) => {

      categoryObserver.observe(card);

    });

  });

// craftsmanship


fetch("./components/craftsmanship.html")

  .then(response => response.text())

  .then(data => {

    document.getElementById("craftsmanship-container").innerHTML = data;


    // Craftsmanship Animation

    const craftImage = document.querySelector(".craft-image");
    const craftContent = document.querySelector(".craft-content");
    const craftImageElement = document.querySelector(".craft-image-element");
    const craftsmanshipSection = document.getElementById("craftsmanship");


    const craftObserver = new IntersectionObserver(

      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            // Image animation
            craftImage.classList.remove(
              "-translate-x-[100px]",
              "opacity-0"
            );

            craftImage.classList.add(
              "translate-x-0",
              "opacity-100"
            );


            // Content animation
            setTimeout(() => {

              craftContent.classList.remove(
                "translate-x-[100px]",
                "opacity-0"
              );

              craftContent.classList.add(
                "translate-x-0",
                "opacity-100"
              );

            }, 250);


            // Image zoom
            craftImageElement.classList.remove(
              "scale-[1.05]"
            );

            craftImageElement.classList.add(
              "scale-100"
            );


            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.2
      }

    );


    // Section ko observe karo
    if (craftsmanshipSection) {
      craftObserver.observe(craftsmanshipSection);
    }

  });

  //marble
 fetch("./components/marble-collection.html")
  .then(response => {
    if (!response.ok) {
      throw new Error("Marble collection component not found.");
    }
    return response.text();
  })
  .then(data => {
    document.getElementById("marble-collection-container").innerHTML = data;
  })
  .catch(error => {
    console.error("Marble collection load error:", error);
  });
 


  //temple-fountain-showcase


fetch("./components/temple-fountain-showcase.html")

  .then(response => response.text())

  .then(data => {

    document.getElementById("signature-work-container").innerHTML = data;


    // Signature Work Animation

    const signatureCards = document.querySelectorAll(".signature-card");

    const signatureObserver = new IntersectionObserver(

      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            // Card ka number
            const index = [...signatureCards].indexOf(entry.target);

            // Stagger delay
            entry.target.style.transitionDelay = `${index * 150}ms`;


            // Starting position remove
            entry.target.classList.remove(
              "translate-y-[70px]",
              "opacity-0"
            );


            // Final position
            entry.target.classList.add(
              "translate-y-0",
              "opacity-100"
            );


            // Sirf ek baar animation
            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.2
      }

    );


    // Dono cards observe karo
    signatureCards.forEach((card) => {

      signatureObserver.observe(card);

    });

  });

  //why-choose-us
  fetch("./components/why-choose-us.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("why-choose-us-container").innerHTML = data;
  });

  //final cta
  fetch("./components/final-cta.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("final-cta-container").innerHTML = data;
  });

  // Footer
fetch("./components/footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("footer-container").innerHTML = data;
  });