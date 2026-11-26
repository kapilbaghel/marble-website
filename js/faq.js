// =========================
// FAQ PAGE
// =========================

fetch("./components/faq.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("faqPage").innerHTML = data;


    // =========================
    // FAQ QUESTIONS & ANSWERS
    // =========================

    const faqData = [

      {
        question: "What types of marble products do you offer?",
        answer:
          "We offer a wide range of marble products, including natural marble, marble temples, marble fountains, marble decorative items, marble pots, pooja items and other handcrafted marble products."
      },

      {
        question: "Do you provide customised marble designs?",
        answer:
          "Yes. We work with skilled craftsmen to create customised marble designs according to your requirements, including marble temples, decorative items, pooja products, pots and other handcrafted pieces."
      },

      {
        question: "Do you make marble temples and mandirs?",
        answer:
          "Yes. We offer handcrafted marble temples and mandirs in different designs, sizes and finishes. Custom designs and dimensions can also be discussed according to your requirements."
      },

      {
        question: "Do you make marble fountains?",
        answer:
          "Yes. We offer marble fountains in different designs and styles. Custom requirements can also be discussed depending on the design and specifications."
      },

      {
        question: "Are your marble products handmade?",
        answer:
          "Many of our customised and decorative marble products are handcrafted by skilled craftsmen. Handmade craftsmanship may result in slight variations in finish, pattern and appearance, making each piece unique."
      },

      {
        question: "Can I request a custom size or design?",
        answer:
          "Yes. Custom sizes and designs may be available for selected products. You can contact us and share your requirements so that our team can discuss the available options with you."
      },

      {
        question: "Does natural marble have colour or pattern variations?",
        answer:
          "Yes. Natural marble can have variations in colour, veins, texture and patterns. These natural characteristics are part of the beauty and uniqueness of genuine marble."
      },

      {
        question: "How long does a customised marble product take?",
        answer:
          "The production time depends on the product, size, design, level of customisation and craftsmanship involved. The expected timeline can be discussed when your order requirements are confirmed."
      },

      {
        question: "How is delivery handled for marble products?",
        answer:
          "Delivery arrangements depend on the product, location, size, weight and transportation requirements. Delivery and transportation details can be discussed before the order is confirmed."
      },

      {
        question: "How can I enquire about a marble product?",
        answer:
          "You can contact Shree Marbles through the contact details provided on our website. Share the product you are interested in along with your requirements, and our team can assist you."
      }

    ];


    // =========================
    // FAQ CONTAINER
    // =========================

    const faqContainer = document.getElementById("faqList");


    // =========================
    // CREATE FAQ ITEMS
    // =========================

    faqData.forEach((faq) => {

      const faqItem = document.createElement("div");

      faqItem.className =
        "border-b border-[#d8d1c5]";


      faqItem.innerHTML = `

        <button
          type="button"
          class="faq-question flex w-full items-center justify-between gap-6 py-7 text-left"
        >

       <span
  class="font-serif text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-[#1c1b18] md:text-[22px]"
>
  ${faq.question}
</span>

       <span
  class="faq-icon flex-shrink-0 text-[24px] font-normal leading-none text-[#a3835a]"
>
  +
</span>

        </button>


      <div
class="faq-answer max-h-0 overflow-hidden opacity-0 pb-0 pr-2 text-base leading-7 text-[#6b6861] transition-all duration-500 ease-in-out md:pr-10 md:text-lg"
>
  ${faq.answer}
</div>

      `;


      // Add FAQ item to page
      faqContainer.appendChild(faqItem);


     // =========================
// SELECT FAQ ELEMENTS
// =========================

const question =
  faqItem.querySelector(".faq-question");

const answer =
  faqItem.querySelector(".faq-answer");

const icon =
  faqItem.querySelector(".faq-icon");


// =========================
// DESKTOP HOVER
// =========================

faqItem.addEventListener("mouseenter", function () {

  // Desktop / Laptop
  if (window.innerWidth >= 768) {

    answer.classList.remove(
      "max-h-0",
      "opacity-0",
      "pb-0"
    );

    answer.classList.add(
      "max-h-[500px]",
      "opacity-100",
      "pb-6"
    );

    icon.textContent = "−";

  }

});


faqItem.addEventListener("mouseleave", function () {

  // Desktop / Laptop
  if (window.innerWidth >= 768) {

    answer.classList.remove(
      "max-h-[500px]",
      "opacity-100",
      "pb-6"
    );

    answer.classList.add(
      "max-h-0",
      "opacity-0",
      "pb-0"
    );

    icon.textContent = "+";

  }

});


// =========================
// MOBILE CLICK
// =========================

question.addEventListener("click", function () {

  // Mobile / Tablet
  if (window.innerWidth < 768) {

    const isOpen =
      !answer.classList.contains("max-h-0");


    // Close all other FAQ answers
    document.querySelectorAll("#faqList .faq-answer").forEach((otherAnswer) => {

      if (otherAnswer !== answer) {

        otherAnswer.classList.remove(
          "max-h-[500px]",
          "opacity-100",
          "pb-6"
        );

        otherAnswer.classList.add(
          "max-h-0",
          "opacity-0",
          "pb-0"
        );

      }

    });


    // Reset all other icons
    document.querySelectorAll("#faqList .faq-icon").forEach((otherIcon) => {

      if (otherIcon !== icon) {

        otherIcon.textContent = "+";

      }

    });


    // Current FAQ
    if (isOpen) {

      // − click → Answer Hide

      answer.classList.remove(
        "max-h-[500px]",
        "opacity-100",
        "pb-6"
      );

      answer.classList.add(
        "max-h-0",
        "opacity-0",
        "pb-0"
      );

      icon.textContent = "+";

    } else {

      // + click → Answer Show

      answer.classList.remove(
        "max-h-0",
        "opacity-0",
        "pb-0"
      );

      answer.classList.add(
        "max-h-[500px]",
        "opacity-100",
        "pb-6"
      );

      icon.textContent = "−";

    }

  }

});

    });

  })
  .catch(error => {

    console.error("FAQ component load error:", error);

  });


// =========================
// FOOTER
// =========================

fetch("./components/footer.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("footer-container").innerHTML = data;

  })
  .catch(error => {

    console.error("Footer component load error:", error);

  });