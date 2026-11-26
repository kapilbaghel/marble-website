 window.addEventListener("load", () => {


  const contactInfo = document.querySelector(".contact-info-reveal");

  if (contactInfo) {
    const contactInfoObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("contact-info-show");
            contactInfoObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.2
      }
    );

    contactInfoObserver.observe(contactInfo);
  }

    const contactForm = document.querySelector(".contact-form-reveal");

  if (contactForm) {
    const contactFormObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("contact-form-show");
            contactFormObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.2
      }
    );

    contactFormObserver.observe(contactForm);
  }

    const showroomImages = document.querySelectorAll(
    ".showroom-mandir-image, .showroom-fountain-image"
  );

  const showroomImageObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          const image = entry.target;
          const index = [...showroomImages].indexOf(image);

          setTimeout(() => {
            image.classList.add("showroom-image-show");
          }, index * 200);

          showroomImageObserver.unobserve(image);
        }

      });

    },
    {
      threshold: 0.2
    }
  );

  showroomImages.forEach((image) => {
    showroomImageObserver.observe(image);
  });

  const showroomContent = document.querySelector(".showroom-content-reveal");

  if (showroomContent) {
    const showroomContentObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("showroom-content-show");
            showroomContentObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.2
      }
    );

    showroomContentObserver.observe(showroomContent);
  }

  const locationBox = document.querySelector(".location-box-reveal");

  if (locationBox) {
    const locationBoxObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("location-box-show");
            locationBoxObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.2
      }
    );

    locationBoxObserver.observe(locationBox);
  }

  });