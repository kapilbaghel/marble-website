// =========================
// LEGAL PAGE
// =========================

fetch("./components/legal-page.html")
  .then(response => response.text())
  .then(data => {

    document.getElementById("legalPage").innerHTML = data;


    // =========================
    // CHECK WHICH PAGE IS OPEN
    // =========================

    const currentPage = window.location.pathname;


    // =========================
    // TERMS & CONDITIONS
    // =========================

    if (currentPage.includes("terms.html")) {

      document.getElementById("legalLabel").textContent =
        "Terms & Conditions";

      document.getElementById("legalTitle").textContent =
        "Terms & Conditions";

      document.getElementById("legalContent").innerHTML = `

        <p>
          Welcome to Shree Marbles. These Terms & Conditions explain
          the terms that apply when you browse our website, enquire
          about our products, place an order, or purchase marble
          products and handcrafted items from us.
        </p>

        <p>
          By using this website or purchasing our products, you agree
          to follow these Terms & Conditions. Please read them
          carefully before making a purchase.
        </p>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            1. About Our Products
          </h2>

          <p>
            Shree Marbles deals in a wide range of marble products,
            including natural marble, marble temples, marble fountains,
            decorative marble items, pooja items, marble pots and
            other handcrafted marble products.
          </p>

          <p class="mt-4">
            Some of our products are handcrafted by skilled craftsmen.
            Because natural marble and handmade craftsmanship have
            their own characteristics, slight variations in colour,
            texture, pattern, finish, size or appearance may occur.
          </p>

          <p class="mt-4">
            Such natural and handmade variations are not necessarily
            considered defects and are a part of the uniqueness of
            the product.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            2. Product Information
          </h2>

          <p>
            We make reasonable efforts to provide accurate information
            about our products, including images, descriptions,
            dimensions, materials and other specifications.
          </p>

          <p class="mt-4">
            However, the actual product may have minor differences
            from photographs displayed on the website due to lighting,
            photography, screen settings, natural marble variation
            and handcrafted finishing.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            3. Customised & Handcrafted Products
          </h2>

          <p>
            We may provide customised marble designs based on customer
            requirements. These may include marble temples, decorative
            items, pooja products, pots, fountains and other
            handcrafted designs.
          </p>

          <p class="mt-4">
            Customised products may differ slightly from reference
            images or initial designs because the final product is
            created according to the agreed design, marble selection,
            dimensions and craftsmanship.
          </p>

          <p class="mt-4">
            Once a customised order has been approved for production,
            changes or cancellation may not be possible. Customers
            are advised to carefully confirm the design, dimensions,
            material and other requirements before production begins.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            4. Prices & Quotations
          </h2>

          <p>
            Product prices displayed on the website, where applicable,
            are subject to change without prior notice.
          </p>

          <p class="mt-4">
            For customised products, large orders, special marble
            requirements or specific designs, the final price may
            be provided separately after discussing the customer's
            requirements.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            5. Orders & Confirmation
          </h2>

          <p>
            An order will be considered confirmed only after the
            required order details and payment or advance payment,
            where applicable, have been received and confirmed by
            Shree Marbles.
          </p>

          <p class="mt-4">
            We reserve the right to decline or cancel an order in
            cases such as product unavailability, incorrect pricing,
            inability to fulfil a specific requirement, or other
            genuine operational reasons.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            6. Payment
          </h2>

          <p>
            Customers are responsible for making payments according
            to the payment terms communicated at the time of purchase.
          </p>

          <p class="mt-4">
            For customised or made-to-order products, an advance
            payment may be required before production begins.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            7. Delivery & Transportation
          </h2>

          <p>
            Delivery timelines may vary depending on the product,
            availability, customisation, production time, location
            and transportation arrangements.
          </p>

          <p class="mt-4">
            For handcrafted or customised marble products, additional
            production time may be required.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            8. Inspection at Delivery
          </h2>

          <p>
            Customers are advised to inspect the product carefully
            at the time of delivery, wherever reasonably possible.
          </p>

          <p class="mt-4">
            If there is visible damage or an issue with the product,
            customers should inform Shree Marbles as soon as possible
            and provide relevant photographs or other supporting
            information when requested.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            9. Returns & Refunds
          </h2>

          <p>
            Returns and refunds are subject to the applicable return
            and refund policy of Shree Marbles.
          </p>

          <p class="mt-4">
            Customised, personalised or made-to-order products may
            have different return or cancellation conditions because
            they are produced according to specific customer
            requirements.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            10. Website Use
          </h2>

          <p>
            The content available on this website, including text,
            photographs, product information, graphics, logos and
            other materials, is provided for informational and
            business purposes.
          </p>

          <p class="mt-4">
            Users must not copy, reproduce, modify, distribute or
            use website content for commercial purposes without
            prior permission from Shree Marbles.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            11. Intellectual Property
          </h2>

          <p>
            Unless otherwise stated, the website content, product
            photographs, designs, branding, text, graphics and
            other materials associated with Shree Marbles are
            protected by applicable intellectual property laws.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            12. Limitation of Liability
          </h2>

          <p>
            We take reasonable care to provide accurate product
            information and fulfil confirmed orders. However,
            Shree Marbles shall not be responsible for delays or
            issues caused by circumstances beyond our reasonable
            control, including transportation delays, natural
            events, supplier-related issues or other unforeseen
            circumstances.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            13. Changes to These Terms
          </h2>

          <p>
            Shree Marbles may update or modify these Terms &
            Conditions from time to time. Any updated version may
            be published on this website with the revised
            effective date.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            14. Contact Us
          </h2>

          <p>
            If you have any questions regarding these Terms &
            Conditions, our products, orders or customised marble
            work, you can contact Shree Marbles through the contact
            details provided on our website.
          </p>
        </div>

      `;
    }


    // =========================
    // PRIVACY POLICY
    // =========================

    else if (currentPage.includes("privacy-policy.html")) {

      document.getElementById("legalLabel").textContent =
        "Privacy Policy";

      document.getElementById("legalTitle").textContent =
        "Privacy Policy";

      document.getElementById("legalContent").innerHTML = `

        <p>
          At Shree Marbles, we respect your privacy and are committed
          to protecting the information you share with us while using
          our website and services.
        </p>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            1. Information We May Collect
          </h2>

          <p>
            When you contact us, submit an enquiry or place an order,
            we may collect information such as your name, phone number,
            email address, delivery details and information related to
            your product requirements.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            2. How We Use Your Information
          </h2>

          <p>
            The information provided by you may be used to respond to
            enquiries, process orders, communicate about products,
            arrange delivery and provide customer support.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            3. Protection of Information
          </h2>

          <p>
            We take reasonable steps to protect the information
            provided to us from unauthorised access, misuse or
            disclosure.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            4. Sharing of Information
          </h2>

          <p>
            We do not sell your personal information. Information may
            be shared with relevant service providers when reasonably
            necessary to fulfil an order or provide requested services.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            5. Cookies
          </h2>

          <p>
            Our website may use cookies or similar technologies to
            improve website functionality and user experience.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            6. Third-Party Services
          </h2>

          <p>
            Our website may contain links or services provided by
            third parties. Their privacy practices may be governed
            by their own policies.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            7. Changes to This Policy
          </h2>

          <p>
            Shree Marbles may update this Privacy Policy from time
            to time. Any changes will be reflected on this page.
          </p>
        </div>

        <div>
          <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
            8. Contact Us
          </h2>

          <p>
            If you have questions regarding this Privacy Policy or
            the information we handle, please contact Shree Marbles
            through the contact details provided on our website.
          </p>
        </div>

      `;
    }



    // =========================
// REFUND POLICY
// =========================

else if (currentPage.includes("refund-policy.html")) {

  document.getElementById("legalLabel").textContent =
    "Refund Policy";

  document.getElementById("legalTitle").textContent =
    "Refund Policy";

  document.getElementById("legalContent").innerHTML = `

    <p>
      At Shree Marbles, we aim to provide high-quality marble products
      and handcrafted items that meet the requirements discussed with
      our customers. This Refund Policy explains the general conditions
      applicable to cancellations, returns and refunds.
    </p>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        1. Product Returns
      </h2>

      <p>
        Return requests may be considered for products that are received
        damaged, defective or materially different from the confirmed
        order, subject to verification.
      </p>

      <p class="mt-4">
        Customers should contact Shree Marbles as soon as possible after
        receiving the product and provide photographs or other relevant
        information when requested.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        2. Damaged Products
      </h2>

      <p>
        Marble products can be fragile during transportation. If a
        product arrives with visible transportation damage, customers
        should report the issue promptly with clear photographs of the
        product and packaging.
      </p>

      <p class="mt-4">
        The reported issue may be reviewed before a return, replacement
        or refund is approved.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        3. Customised Products
      </h2>

      <p>
        Customised and made-to-order products are created according to
        the customer's requirements, including design, dimensions,
        marble selection and finishing.
      </p>

      <p class="mt-4">
        Because these products are specially created for an individual
        customer, cancellation, return or refund may not be available
        once production has started, except where required under
        applicable law or where otherwise agreed with the customer.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        4. Natural Marble Variation
      </h2>

      <p>
        Natural marble may contain variations in colour, veins, texture,
        pattern and surface appearance. Such characteristics are part
        of natural marble and are generally not considered grounds for
        a refund or return.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        5. Cancellation
      </h2>

      <p>
        Cancellation requests should be made as early as possible.
        Cancellation may not be possible after a customised or
        made-to-order product has entered production.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        6. Refund Processing
      </h2>

      <p>
        If a refund is approved, the applicable refund amount and
        processing method will be communicated to the customer.
      </p>

      <p class="mt-4">
        The time required for the refund to appear in the customer's
        account may depend on the payment method or financial
        institution involved.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        7. Non-Returnable Items
      </h2>

      <p>
        Customised, personalised or specially manufactured marble
        products may not be eligible for return or refund once
        production has started, unless otherwise agreed or required
        by applicable law.
      </p>
    </div>

    <div>
      <h2 class="mb-3 text-xl font-semibold text-[#1c1b18]">
        8. Contact Us
      </h2>

      <p>
        For questions regarding cancellations, returns or refunds,
        customers can contact Shree Marbles through the contact
        details provided on our website.
      </p>
    </div>

  `;
}



// =========================
// LEGAL QUICK NAVIGATION
// =========================

const legalNavigation = document.getElementById("legalNavigation");
const legalHeadings = document.querySelectorAll("#legalContent h2");

if (legalNavigation && legalHeadings.length) {

  const navigationButtons = [];

  legalHeadings.forEach((heading, index) => {

const sectionId = `legal-section-${index + 1}`;

heading.parentElement.id = sectionId;
heading.parentElement.style.scrollMarginTop = "100px";

    const button = document.createElement("a");

   button.href = `#${sectionId}`;

button.textContent = heading.textContent;

button.addEventListener("click", (event) => {

  event.preventDefault();

  const target = document.getElementById(sectionId);

  if (target) {

    const offset = 110;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });

    history.pushState(null, "", `#${sectionId}`);
  }

});

button.className =
      "rounded-full border border-black/10 bg-[#f7f5f0] px-4 py-2 text-xs text-[#5f5b54] transition-all duration-300 hover:bg-[#1c1b18] hover:text-white";

    legalNavigation.appendChild(button);
    navigationButtons.push(button);
  });

  // =========================
// ACTIVE LEGAL SECTION
// =========================

const legalSectionBlocks = Array.from(
  document.querySelectorAll("#legalContent > div")
);

const activeSectionObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const activeId = entry.target.id;

        navigationButtons.forEach((button) => {

          button.classList.remove(
            "bg-[#1c1b18]",
            "text-white"
          );

          button.classList.add(
            "bg-[#f7f5f0]",
            "text-[#5f5b54]"
          );

        });

        const activeButton = navigationButtons.find(
          (button) =>
            button.getAttribute("href") === `#${activeId}`
        );

        if (activeButton) {

          activeButton.classList.remove(
            "bg-[#f7f5f0]",
            "text-[#5f5b54]"
          );

          activeButton.classList.add(
            "bg-[#1c1b18]",
            "text-white"
          );

        }

      }

    });

  },
  {
    rootMargin: "-25% 0px -60% 0px",
    threshold: 0
  }
);

legalSectionBlocks.forEach((section) => {
  activeSectionObserver.observe(section);
});

}



    // =========================
    // LEGAL CONTENT ANIMATION
    // =========================

    const legalSections = document.querySelectorAll(
      "#legalContent > div"
    );

    legalSections.forEach(section => {
      section.classList.add(
        "opacity-0",
        "translate-y-8",
        "transition-all",
        "duration-700",
        "ease-out"
      );
    });

    const legalObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.remove(
              "opacity-0",
              "translate-y-8"
            );

            entry.target.classList.add(
              "opacity-100",
              "translate-y-0"
            );

            legalObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    legalSections.forEach(section => {
      legalObserver.observe(section);
    });


  })
  .catch(error => {

    console.error("Legal page component load error:", error);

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