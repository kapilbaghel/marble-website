// =========================
// PRODUCT COLLECTION
// =========================

const collection = document.getElementById("productCollection");

if (collection) {

    // Get page settings
    const category = collection.dataset.category;
    const limit = Number(collection.dataset.limit);

    // Get page-specific heading content
    const collectionLabel = collection.dataset.label;
    const collectionTitle = collection.dataset.title;
    const collectionDescription = collection.dataset.description;

    // Load products collection component
    fetch("./components/products-collection.html")
        .then(response => response.text())
        .then(data => {

            // Insert component into page
            collection.innerHTML = data;


            // =========================
            // SET DYNAMIC COLLECTION CONTENT
            // =========================

            const labelElement =
                collection.querySelector("[data-collection-label]");

            const titleElement =
                collection.querySelector("[data-collection-title]");

            const descriptionElement =
                collection.querySelector("[data-collection-description]");


            if (labelElement && collectionLabel) {
                labelElement.textContent = collectionLabel;
            }

            if (titleElement && collectionTitle) {
                titleElement.innerHTML = collectionTitle;
            }

            if (descriptionElement && collectionDescription) {
                descriptionElement.textContent = collectionDescription;
            }


            // =========================
            // FIND PRODUCT GRID
            // =========================

            const productGrid =
                document.getElementById("productGrid");

            if (!productGrid) {
                console.error("Product grid not found.");
                return;
            }


            // =========================
            // FILTER PRODUCTS BY CATEGORY
            // =========================

            const filteredProducts = category === "all"
                ? products.filter(product => product.id <= 3)
                : products.filter(
                    product =>
                        product.category === category &&
                        product.id !== 2 &&
                        product.id !== 3
                );


            // =========================
            // SELECT REQUIRED PRODUCTS
            // =========================

            const selectedProducts =
                filteredProducts.slice(0, limit);


            // =========================
            // GENERATE PRODUCT CARDS
            // =========================

            productGrid.innerHTML = selectedProducts.map((product, index) => {

                return `
                    <a
                        href="${product.link}"
                       class="product-card group relative flex flex-col overflow-hidden rounded-[28px] bg-white border border-black/5
                      opacity-0 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl"
                    >

                        <div class="relative aspect-[4/3] overflow-hidden">

                            <img
                                src="${product.image}"
                                alt="${product.name}"
                               class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            >

                           <div class="absolute top-5 left-5 rounded-full border border-white/40 bg-black/50 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                            ${product.label}
                            </div>

                         <div class="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/50 text-xs font-medium text-white backdrop-blur-sm">
                             ${String(index + 1).padStart(2, "0")}
                            </div>
                        </div>

                   <div class="flex flex-1 flex-col border-t border-black/5 p-7">

                          <h3 class="mb-3 font-serif text-2xl font-normal transition-transform duration-300 group-hover:translate-x-1">
                            ${product.name}
                                </h3>

                            <p class="mb-5 text-sm leading-7 text-gray-500">
                                ${product.description}
                            </p>

                            <span <span class="mt-auto inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#171717]">
                             ${product.buttonText}
                                <span class="text-lg transition-transform duration-300 group-hover:translate-x-2">
                                  →
                            </span>
                            </span>

                        </div>

                    </a>
                `;

            }).join("");


            // =========================
            // CARD DIRECTION ANIMATION
            // =========================

            const productCards =
                document.querySelectorAll(".product-card");

            productCards.forEach((card, index) => {

                // 1st, 4th card → LEFT
                if (index % 3 === 0) {

                    card.classList.add("-translate-x-20");

                }

                // 2nd, 5th card → MIDDLE / BOTTOM
                else if (index % 3 === 1) {

                    card.classList.add("translate-y-20");

                }

                // 3rd, 6th card → RIGHT
                else if (index % 3 === 2) {

                    card.classList.add("translate-x-20");

                }

            });


            // =========================
            // START ANIMATION
            // =========================

            const cardObserver = new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.remove(
                                "-translate-x-20",
                                "translate-y-20",
                                "translate-x-20"
                            );

                            entry.target.classList.add(
                                "translate-x-0",
                                "translate-y-0",
                                "opacity-100"
                            );

                            cardObserver.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


            productCards.forEach((card) => {

                cardObserver.observe(card);

            });

        })
        .catch(error => {
            console.error(
                "Product collection load error:",
                error
            );
        });
}