// =========================
// COMMON HERO SECTION
// =========================

const heroContainer = document.getElementById("heroSection");

if (heroContainer) {

    // =========================
    // GET PAGE HERO DATA
    // =========================

    const heroImage = heroContainer.dataset.image;
    const heroImage2 = heroContainer.dataset.image2;

    const heroAlt = heroContainer.dataset.alt;
    const heroBreadcrumb = heroContainer.dataset.breadcrumb;
    const heroEyebrow = heroContainer.dataset.eyebrow;
    const heroTitle = heroContainer.dataset.title;
    const heroDescription = heroContainer.dataset.description;
    const heroButton = heroContainer.dataset.button;
    const heroLink = heroContainer.dataset.link;


    // =========================
    // LOAD COMMON HERO
    // =========================

    fetch("./components/hero-section.html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Hero component not found.");
            }

            return response.text();

        })

        .then(data => {

            heroContainer.innerHTML = data;


            // =========================
            // FIND ELEMENTS
            // =========================

            const image1 =
                heroContainer.querySelector("[data-hero-image-1]");

            const image2 =
                heroContainer.querySelector("[data-hero-image-2]");

            const slide1 =
                heroContainer.querySelector("[data-hero-slide-1]");

            const slide2 =
                heroContainer.querySelector("[data-hero-slide-2]");

            const heroContent =
                heroContainer.querySelector("[data-hero-content]");

            const breadcrumb =
                heroContainer.querySelector("[data-hero-breadcrumb]");

            const breadcrumbWrapper =
                heroContainer.querySelector("[data-breadcrumb-wrapper]");

            const eyebrow =
                heroContainer.querySelector("[data-hero-eyebrow]");

            const title =
                heroContainer.querySelector("[data-hero-title]");

            const description =
                heroContainer.querySelector("[data-hero-description]");

            const button =
                heroContainer.querySelector("[data-hero-button]");

            const buttonText =
                heroContainer.querySelector("[data-hero-button-text]");


            // =========================
            // IMAGE 1
            // =========================

            if (image1) {

                image1.src = heroImage || "";
                image1.alt = heroAlt || "";

            }


            // =========================
            // IMAGE 2
            // =========================

            if (heroImage2) {

                if (image2) {

                    image2.src = heroImage2;
                    image2.alt = heroAlt || "";

                }

                if (slide2) {

                    slide2.classList.remove("hidden");

                }

            } else {

                if (slide2) {

                    slide2.classList.add("hidden");

                }

            }


            // =========================
            // BREADCRUMB
            // =========================

            if (heroBreadcrumb) {

                if (breadcrumb) {

                    breadcrumb.textContent = heroBreadcrumb;

                }

            } else {

                if (breadcrumbWrapper) {

                    breadcrumbWrapper.classList.add("hidden");

                }

            }


            // =========================
            // EYEBROW
            // =========================

            if (eyebrow) {

                if (heroEyebrow) {

                    eyebrow.textContent = heroEyebrow;

                } else {

                    eyebrow.classList.add("hidden");

                }

            }


            // =========================
            // TITLE
            // =========================

            if (title) {

                title.innerHTML = heroTitle || "";

            }


            // =========================
            // DESCRIPTION
            // =========================

            if (description) {

                if (heroDescription) {

                    description.textContent = heroDescription;

                } else {

                    description.classList.add("hidden");

                }

            }


            // =========================
            // CTA BUTTON
            // =========================

            if (heroButton && heroLink) {

                if (button) {

                    button.href = heroLink;

                }

                if (buttonText) {

                    buttonText.textContent = heroButton;

                }

            } else {

                if (button) {

                    button.classList.add("hidden");

                }

            }


            // =========================
            // START HERO ANIMATION
            // =========================

 setTimeout(() => {

    // IMAGE 1 → ZOOM OUT
    if (image1) {

        image1.classList.add(
            "hero-image-zoomout-show"
        );

    }

    // HERO CONTENT
    if (heroContent) {

        setTimeout(() => {

            heroContent.classList.add(
                "hero-content-show"
            );

        }, 300);

    }

}, 100);


            // =========================
            // HERO IMAGE SLIDER
            // =========================

            if (heroImage2 && slide1 && slide2) {

                let activeSlide = 0;


                setInterval(() => {

                    if (activeSlide === 0) {

                        // IMAGE 1 OUT

                        slide1.classList.remove(
                            "opacity-100"
                        );

                        slide1.classList.add(
                            "opacity-0"
                        );


                        // IMAGE 2 IN

                        slide2.classList.remove(
                            "opacity-0"
                        );

                        slide2.classList.add(
                            "opacity-100"
                        );


                        // Zoom animation restart

                        if (image2) {

                    image2.classList.remove(
                      "hero-image-zoomout-show"
                            );

                    void image2.offsetWidth;

                    image2.classList.add(
                     "hero-image-zoomout-show"
                            );

                        }


                        activeSlide = 1;

                    } else {


                        // IMAGE 2 OUT

                        slide2.classList.remove(
                            "opacity-100"
                        );

                        slide2.classList.add(
                            "opacity-0"
                        );


                        // IMAGE 1 IN

                        slide1.classList.remove(
                            "opacity-0"
                        );

                        slide1.classList.add(
                            "opacity-100"
                        );


                        // Zoom animation restart

                        if (image1) {

                           image1.classList.remove(
    "hero-image-zoomout-show"
);

void image1.offsetWidth;

image1.classList.add(
    "hero-image-zoomout-show"
);
                        }


                        activeSlide = 0;

                    }

                }, 5000);

            }

        })

        .catch(error => {

            console.error(
                "Hero component load error:",
                error
            );

        });

}