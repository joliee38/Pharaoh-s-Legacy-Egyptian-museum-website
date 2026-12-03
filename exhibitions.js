
// =========================================
// EXHIBITIONS PAGE
// Sample data for now.
// Later, this array will be replaced with data
// received from the MongoDB/Express API.
// =========================================

const exhibitions = [
    {
        id: "tutankhamun-treasures",
        title: "The Treasures of Tutankhamun",
        status: "current",
        category: "Royal Treasures",
        dates: "Currently on display",
        location: "Royal Treasures Gallery",
        image: "../images/exhibitions/tutankhamun treasures.jpg",
        shortDescription: "Discover the extraordinary objects found inside the tomb of the young pharaoh Tutankhamun.",
        description: "Explore the story of Tutankhamun and the remarkable funerary objects associated with his tomb. This exhibition introduces the craftsmanship, beliefs, and royal traditions of the New Kingdom.",
        featured: true
    },
    {
        id: "gods-and-beliefs",
        title: "Gods and Ancient Egyptian Beliefs",
        status: "current",
        category: "Religion and Culture",
        dates: "Currently on display",
        location: "Beliefs and Rituals Gallery",
        image: "../images/exhibitions/eygptian gods.jpg",
        shortDescription: "Learn about the gods, rituals, and beliefs that shaped everyday life in ancient Egypt.",
        description: "This exhibition explores the role of religion in ancient Egyptian society, from the major deities and temple rituals to ideas about the afterlife and the journey of the soul.",
        featured: false
    },
    {
        id: "queens-of-egypt",
        title: "Queens of Ancient Egypt",
        status: "upcoming",
        category: "Royal History",
        dates: "Coming soon",
        location: "Royal History Gallery",
        image: "../images/exhibitions/Egyptian-Queens.jpg",
        shortDescription: "Meet the influential queens who shaped Egypt's political, cultural, and royal history.",
        description: "Discover the lives and legacies of influential royal women, including Hatshepsut, Nefertiti, and Cleopatra VII, and explore their roles in leadership, diplomacy, religion, and culture.",
        featured: false
    },
    {
        id: "art-of-mummification",
        title: "The Art of Mummification",
        status: "upcoming",
        category: "Funerary Practices",
        dates: "Coming soon",
        location: "Life and Afterlife Gallery",
        image: "../images/exhibitions/mummification.jpg",
        shortDescription: "Explore the methods, objects, and beliefs connected with ancient Egyptian mummification.",
        description: "Learn why ancient Egyptians preserved the body, how the mummification process worked, and what funerary objects tell us about their understanding of life after death.",
        featured: false
    },
    {
        id: "writing-and-hieroglyphs",
        title: "Writing and Hieroglyphs",
        status: "past",
        category: "Language and Knowledge",
        dates: "Past exhibition",
        location: "Knowledge Gallery",
        image: "../images/exhibitions/hieroglyphs.jpg",
        shortDescription: "Discover how hieroglyphs recorded the language, history, and ideas of ancient Egypt.",
        description: "This exhibition introduces the development of Egyptian writing, the different writing systems used by scribes, and the importance of the Rosetta Stone in understanding hieroglyphs.",
        featured: false
    },
    {
        id: "life-along-the-nile",
        title: "Life Along the Nile",
        status: "past",
        category: "Daily Life",
        dates: "Past exhibition",
        location: "Daily Life Gallery",
        image: "../images/exhibitions/life-along-nile.jpg",
        shortDescription: "See how the Nile shaped farming, trade, transport, and daily life in ancient Egypt.",
        description: "Explore the importance of the Nile River and how its annual flood supported agriculture, connected communities, and influenced the growth of ancient Egyptian civilization.",
        featured: false
    }
];

// Get page elements
const featuredExhibitionContainer = document.getElementById("featured-exhibition");
const exhibitionsGrid = document.getElementById("exhibitions-grid");
const exhibitionSearch = document.getElementById("exhibition-search");
const exhibitionStatusFilter = document.getElementById("exhibition-status-filter");
const exhibitionSort = document.getElementById("exhibition-sort");
const exhibitionCount = document.getElementById("exhibition-count");
const exhibitionsNoResults = document.getElementById("exhibitions-no-results");

const exhibitionDialog = document.getElementById("exhibition-dialog");
const dialogContent = document.getElementById("dialog-content");
const dialogClose = document.getElementById("dialog-close");

// Return a readable status label
function getStatusLabel(status) {
    const labels = {
        current: "Current",
        upcoming: "Upcoming",
        past: "Past"
    };

    return labels[status] || "Exhibition";
}

// Add a fallback if an exhibition image is not found
function addExhibitionImageFallback(imageElement) {
    imageElement.addEventListener("error", function () {
        this.onerror = null;
        this.src = "https://placehold.co/900x600/101820/C5A253?text=Pharaoh%27s+Legacy+Exhibition";
    });
}

// Display the featured exhibition
function displayFeaturedExhibition() {
    if (!featuredExhibitionContainer) return;

    const featured = exhibitions.find(function (exhibition) {
        return exhibition.featured;
    });

    if (!featured) {
        featuredExhibitionContainer.hidden = true;
        return;
    }

    featuredExhibitionContainer.innerHTML = `
        <img
            class="featured-exhibition-image"
            src="${featured.image}"
            alt="${featured.title}"
        >

        <div class="featured-exhibition-content">
            <span class="featured-label">Featured Exhibition</span>
            <h2>${featured.title}</h2>
            <p>${featured.shortDescription}</p>
            <p class="featured-meta">
                ${getStatusLabel(featured.status)} &nbsp; | &nbsp;
                ${featured.location}
            </p>
            <button class="btn btn-primary" type="button" data-exhibition-id="${featured.id}">
                Discover Exhibition
            </button>
        </div>
    `;

    const featuredImage = featuredExhibitionContainer.querySelector("img");
    addExhibitionImageFallback(featuredImage);
}

// Display exhibition cards
function displayExhibitions(items) {
    if (!exhibitionsGrid) return;

    exhibitionsGrid.innerHTML = "";

    if (exhibitionCount) {
        exhibitionCount.textContent =
            `${items.length} exhibition${items.length === 1 ? "" : "s"} found`;
    }

    if (items.length === 0) {
        if (exhibitionsNoResults) {
            exhibitionsNoResults.hidden = false;
        }
        return;
    }

    if (exhibitionsNoResults) {
        exhibitionsNoResults.hidden = true;
    }

    items.forEach(function (exhibition) {
        const card = document.createElement("article");
        card.className = "exhibition-card";

        card.innerHTML = `
            <img
                class="exhibition-card-image"
                src="${exhibition.image}"
                alt="${exhibition.title}"
                loading="lazy"
            >

            <div class="exhibition-card-content">
                <span class="exhibition-status ${exhibition.status}">
                    ${getStatusLabel(exhibition.status)}
                </span>

                <h3>${exhibition.title}</h3>
                <p>${exhibition.shortDescription}</p>

                <div class="exhibition-card-meta">
                    <div>${exhibition.dates}</div>
                    <div>${exhibition.category}</div>
                </div>

                <button
                    class="exhibition-details-button"
                    type="button"
                    data-exhibition-id="${exhibition.id}"
                >
                    View Details
                </button>
            </div>
        `;

        const cardImage = card.querySelector("img");
        addExhibitionImageFallback(cardImage);

        exhibitionsGrid.appendChild(card);
    });
}

// Search, filter, and sort exhibitions
function filterExhibitions() {
    if (!exhibitionsGrid) return;

    const searchText = exhibitionSearch
        ? exhibitionSearch.value.toLowerCase().trim()
        : "";

    const selectedStatus = exhibitionStatusFilter
        ? exhibitionStatusFilter.value
        : "all";

    const selectedSort = exhibitionSort
        ? exhibitionSort.value
        : "default";

    let filteredExhibitions = exhibitions.filter(function (exhibition) {
        const searchableText = [
            exhibition.title,
            exhibition.category,
            exhibition.shortDescription,
            exhibition.description,
            exhibition.location
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            exhibition.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    if (selectedSort === "title-asc") {
        filteredExhibitions.sort(function (a, b) {
            return a.title.localeCompare(b.title);
        });
    }

    if (selectedSort === "title-desc") {
        filteredExhibitions.sort(function (a, b) {
            return b.title.localeCompare(a.title);
        });
    }

    displayExhibitions(filteredExhibitions);
}

// Open exhibition details
function openExhibitionDetails(exhibitionId) {
    const selectedExhibition = exhibitions.find(function (exhibition) {
        return exhibition.id === exhibitionId;
    });

    if (!selectedExhibition || !exhibitionDialog || !dialogContent) return;

    dialogContent.innerHTML = `
        <img
            class="dialog-image"
            src="${selectedExhibition.image}"
            alt="${selectedExhibition.title}"
        >

        <div class="dialog-body">
            <span class="exhibition-status ${selectedExhibition.status}">
                ${getStatusLabel(selectedExhibition.status)}
            </span>

            <h2 id="dialog-title">${selectedExhibition.title}</h2>
            <p>${selectedExhibition.description}</p>

            <div class="dialog-information">
                <p><strong>Category:</strong> ${selectedExhibition.category}</p>
                <p><strong>Dates:</strong> ${selectedExhibition.dates}</p>
                <p><strong>Location:</strong> ${selectedExhibition.location}</p>
            </div>
        </div>
    `;

    const dialogImage = dialogContent.querySelector("img");
    addExhibitionImageFallback(dialogImage);

    exhibitionDialog.showModal();
}

// Event delegation for the details buttons
document.addEventListener("click", function (event) {
    const detailsButton = event.target.closest("[data-exhibition-id]");

    if (!detailsButton) return;

    openExhibitionDetails(detailsButton.dataset.exhibitionId);
});

// Close dialog
if (dialogClose && exhibitionDialog) {
    dialogClose.addEventListener("click", function () {
        exhibitionDialog.close();
    });

    exhibitionDialog.addEventListener("click", function (event) {
        if (event.target === exhibitionDialog) {
            exhibitionDialog.close();
        }
    });
}

// Search and filter event listeners
if (exhibitionSearch) {
    exhibitionSearch.addEventListener("input", filterExhibitions);
}

if (exhibitionStatusFilter) {
    exhibitionStatusFilter.addEventListener("change", filterExhibitions);
}

if (exhibitionSort) {
    exhibitionSort.addEventListener("change", filterExhibitions);
}

// Initial page display
displayFeaturedExhibition();
displayExhibitions(exhibitions);
