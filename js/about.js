// =========================
// ABOUT PAGE ANIMATIONS
// =========================

document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // WHO WE ARE IMAGE
  // =========================


const storyImage =
  document.querySelector(".about-story-image");

if (storyImage) {

  const storyObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            storyImage.classList.add(
              "about-story-image-show"
            );

            storyObserver.unobserve(
              storyImage
            );

          }

        });

      },
      {
        threshold: 0.05
      }
    );

  storyObserver.observe(storyImage);

}


  // =========================
  // OUR STORY CARDS
  // =========================

  const storyCards =
    document.querySelectorAll(
      ".about-story-card"
    );

  if (storyCards.length) {

    const storyCardObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              const card =
                entry.target;

              const index =
                [...storyCards].indexOf(card);

              setTimeout(() => {

                card.classList.add(
                  "about-story-card-show"
                );

              }, index * 180);

              storyCardObserver.unobserve(
                card
              );

            }

          });

        },
        {
          threshold: 0.2
        }
      );


    storyCards.forEach((card) => {

      storyCardObserver.observe(card);

    });

  }


  // =========================
  // MISSION & VISION
  // =========================

  const missionCard =
    document.querySelector(
      ".about-mission-card"
    );

  const visionCard =
    document.querySelector(
      ".about-vision-card"
    );


  if (missionCard) {

    const missionVisionObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              if (missionCard) {

                missionCard.classList.add(
                  "about-mission-card-show"
                );

              }

              setTimeout(() => {

                if (visionCard) {

                  visionCard.classList.add(
                    "about-vision-card-show"
                  );

                }

              }, 200);


              missionVisionObserver.unobserve(
                entry.target
              );

            }

          });

        },
        {
          threshold: 0.2
        }
      );


    missionVisionObserver.observe(
      missionCard
    );

  }


  // =========================
  // WHY CHOOSE US IMAGE
  // =========================

  const whyImage =
    document.querySelector(
      ".about-why-image"
    );


  if (whyImage) {

    const whyImageObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                "about-why-image-show"
              );

              whyImageObserver.unobserve(
                entry.target
              );

            }

          });

        },
        {
          threshold: 0.2
        }
      );


    whyImageObserver.observe(
      whyImage
    );

  }

// =========================
// WHO WE ARE CONTENT
// =========================

// =========================
// WHO WE ARE CONTENT
// =========================

const whoContent =
  document.querySelector(".about-who-content");

if (whoContent) {

  const whoContentObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            whoContent.classList.add(
              "about-who-content-show"
            );

            whoContentObserver.unobserve(
              whoContent
            );

          }

        });

      },
      {
        threshold: 0.05
      }
    );

  whoContentObserver.observe(whoContent);

}
});