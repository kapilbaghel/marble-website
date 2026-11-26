// =========================
// BLOG SCROLL ANIMATION
// =========================

function addBlogAnimation(element, animationClass = "blog-reveal") {

  if (!element) return;

  element.classList.add(animationClass);

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("blog-show");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );

  observer.observe(element);
}


// =========================
// CATEGORY CARD ANIMATION
// =========================

function animateCategoryCards() {

const cards = document.querySelectorAll(".blog-card");

  cards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 200}ms`;

  });

  const cardObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("blog-card-show");

          cardObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );

  cards.forEach((card) => {

    cardObserver.observe(card);

  });

}

// =========================
// MUST READ CARD ANIMATION
// =========================

function animateMustReadCards() {

  const cards = document.querySelectorAll(".must-read-card");

  const cardObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("must-read-show");

          cardObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );

  cards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 180}ms`;

    cardObserver.observe(card);

  });

}


//featured story

fetch("./components/blog-featured.html")
  .then(response => response.text())
  .then(data => {
document.getElementById("blogFeatured").innerHTML = data;

addBlogAnimation(
  document.getElementById("blogFeatured"),
  "blog-reveal-left"
);
  })
  .catch(error => {
    console.error("Featured blog component load error:", error);
  });




  //blog categories

fetch("./components/blog-categories.html")

  .then(response => response.text())

  .then(data => {

    document.getElementById("blogCategories").innerHTML = data;

    animateCategoryCards();

  })

  .catch(error => {

    console.error("Blog categories component load error:", error);

  });


  // LATEST ARTICLES

fetch("./components/blog-latest.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("blogLatest").innerHTML = data;

    addBlogAnimation(
      document.getElementById("blogLatest"),
      "blog-reveal"
    );

    animateCategoryCards();
  })

  // =========================
// INSIDE OUR CRAFT
// =========================

fetch("./components/blog-craftsmanship.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("blogCraftsmanship").innerHTML = data;

addBlogAnimation(
  document.getElementById("blogCraftsmanship"),
  "blog-reveal-right"
);
  })
  .catch(error => {
    console.error("Craftsmanship component load error:", error);
  });

  // From Our Workshop
fetch("./components/blog-workshop.html")
  .then(response => response.text())
  .then(data => {
   document.getElementById("blogWorkshop").innerHTML = data;

addBlogAnimation(
  document.getElementById("blogWorkshop"),
  "blog-reveal-left"
);
  })
  .catch(error => {
    console.error("Workshop component load error:", error);
  });

// =========================
// MUST READ
// =========================

fetch("./components/blog-must-read.html")
  .then(response => response.text())
  .then(data => {
   document.getElementById("blogMustRead").innerHTML = data;

addBlogAnimation(
  document.getElementById("blogMustRead"),
  "blog-reveal"
);

  animateMustReadCards();
  })
  .catch(error => {
    console.error("Must Read component load error:", error);
  });

  // =========================
// FINAL CTA
// =========================

fetch("./components/final-cta.html")
  .then(response => response.text())
  .then(data => {
   document.getElementById("blogCta").innerHTML = data;

addBlogAnimation(
  document.getElementById("blogCta"),
  "blog-reveal-scale"
);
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

