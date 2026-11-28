
// =========================================
// 1. MOBILE MENU
// =========================================

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");


function openMenu() {
    navMenu.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
}


function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
}


if (navToggle && navMenu) {

    navToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.contains("open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function(link) {
        link.addEventListener("click", closeMenu);
    });

}



// =========================================
// 2. FOOTER CURRENT YEAR
// =========================================

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



// =========================================
// 3. ARTIFACTS GALLERY
// =========================================


// Sample artifacts data
// Member 3 will connect this data to MongoDB APIs later.

const artifacts = [

    {
        id: "tutankhamun-mask",
        name: "Mask of Tutankhamun",
        category: "funerary",
        categoryName: "Funerary Objects",
        period: "new-kingdom",
        periodName: "New Kingdom",
        year: "1323 BC",
        location: "Valley of the Kings",
        description: "A magnificent golden funerary mask belonging to Pharaoh Tutankhamun.",
        image: "../images/artifacts/tutankhamun-mask.jpg"
    },

    {
        id: "rosetta-stone",
        name: "Rosetta Stone",
        category: "tools",
        categoryName: "Historical Objects",
        period: "ptolemaic",
        periodName: "Ptolemaic Period",
        year: "196 BC",
        location: "Rosetta, Egypt",
        description: "An ancient stone inscribed with three scripts that helped decode Egyptian hieroglyphs.",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rosetta_Stone.JPG"
    },

    {
        id: "bust-nefertiti",
        name: "Bust of Nefertiti",
        category: "statues",
        categoryName: "Statues",
        period: "new-kingdom",
        periodName: "New Kingdom",
        year: "1345 BC",
        location: "Amarna, Egypt",
        description: "A famous painted limestone bust representing Queen Nefertiti.",
        image:  "../images/artifacts/bust-nefertiti.jpg"
    },

    {
        id: "narmer-palette",
        name: "Narmer Palette",
        category: "tools",
        categoryName: "Historical Objects",
        period: "early-dynastic",
        periodName: "Early Dynastic Period",
        year: "3100 BC",
        location: "Hierakonpolis, Egypt",
        description: "An important ceremonial palette associated with King Narmer and the unification of Egypt.",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Narmer_Palette.jpg"
    },

    {
        id: "canopic-jars",
        name: "Canopic Jars",
        category: "funerary",
        categoryName: "Funerary Objects",
        period: "middle-kingdom",
        periodName: "Middle Kingdom",
        year: "2055–1650 BC",
        location: "Ancient Egypt",
        description: "Special containers used during mummification to preserve the organs of the deceased.",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Canopic_jars.jpg"
    },

    {
        id: "scarab-amulet",
        name: "Scarab Amulet",
        category: "jewelry",
        categoryName: "Jewelry",
        period: "new-kingdom",
        periodName: "New Kingdom",
        year: "1550–1070 BC",
        location: "Ancient Egypt",
        description: "A symbolic amulet representing rebirth, protection, and regeneration.",
        image: "../images/artifacts/scarab-amulet.jpg"
    }

];



// =========================================
// 4. GET HTML ELEMENTS
// =========================================

const artifactsGrid = document.getElementById("artifacts-grid");

const artifactSearch = document.getElementById("artifact-search");

const categoryFilter = document.getElementById("category-filter");

const periodFilter = document.getElementById("period-filter");

const sortFilter = document.getElementById("sort-filter");

const noResults = document.getElementById("no-results");



// =========================================
// 5. DISPLAY ARTIFACTS
// =========================================

function displayArtifacts(items) {

    // Stop if this page does not contain the gallery
    if (!artifactsGrid) return;

    // Clear previous cards
    artifactsGrid.innerHTML = "";


    // Check if there are no matching artifacts
    if (items.length === 0) {

        if (noResults) {
            noResults.hidden = false;
        }

        return;
    }


    if (noResults) {
        noResults.hidden = true;
    }


    // Create a card for each artifact
    items.forEach(function(artifact) {

        const card = document.createElement("article");

        card.className = "artifact-card";


        // Create image
        const image = document.createElement("img");

        image.src = artifact.image;

        image.alt = artifact.name;

        image.loading = "lazy";

        image.onerror = function() {
            image.onerror = null;
            image.src = "https://placehold.co/600x400/101820/C5A253?text=Ancient+Egyptian+Artifact";
        };


        // Create card information container
        const info = document.createElement("div");

        info.className = "artifact-info";


        // Create category
        const category = document.createElement("span");

        category.className = "artifact-category";

        category.textContent = artifact.categoryName;


        // Create artifact name
        const title = document.createElement("h3");

        title.textContent = artifact.name;


        // Create description
        const description = document.createElement("p");

        description.textContent = artifact.description;


        // Create historical period
        const period = document.createElement("span");

        period.className = "artifact-period";

        period.textContent = artifact.periodName;


        // Create details button
        const detailsLink = document.createElement("a");

        detailsLink.href = "artifact-details.html?id=" + encodeURIComponent(artifact.id);

        detailsLink.className = "artifact-details-btn";

        detailsLink.textContent = "View Details";


        // Add elements to the card
        info.appendChild(category);

        info.appendChild(title);

        info.appendChild(description);

        info.appendChild(period);

        info.appendChild(document.createElement("br"));

        info.appendChild(detailsLink);


        card.appendChild(image);

        card.appendChild(info);


        // Add card to the gallery
        artifactsGrid.appendChild(card);

    });

}



// =========================================
// 6. SEARCH AND FILTER ARTIFACTS
// =========================================

function filterArtifacts() {

    if (!artifactsGrid) return;


    // Get search value
    const searchText = artifactSearch
        ? artifactSearch.value.toLowerCase().trim()
        : "";


    // Get selected category
    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";


    // Get selected historical period
    const selectedPeriod = periodFilter
        ? periodFilter.value
        : "all";


    // Get selected sorting option
    const selectedSort = sortFilter
        ? sortFilter.value
        : "default";


    // Filter artifacts
    let filteredArtifacts = artifacts.filter(function(artifact) {

        const matchesSearch = artifact.name
            .toLowerCase()
            .includes(searchText);


        const matchesCategory =
            selectedCategory === "all" ||
            artifact.category === selectedCategory;


        const matchesPeriod =
            selectedPeriod === "all" ||
            artifact.period === selectedPeriod;


        return matchesSearch && matchesCategory && matchesPeriod;

    });


    // Sort artifacts by name
    if (selectedSort === "name-asc") {

        filteredArtifacts.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });

    }


    if (selectedSort === "name-desc") {

        filteredArtifacts.sort(function(a, b) {
            return b.name.localeCompare(a.name);
        });

    }


    // Display filtered and sorted artifacts
    displayArtifacts(filteredArtifacts);

}



// =========================================
// 7. EVENT LISTENERS
// =========================================


// Search when user types
if (artifactSearch) {

    artifactSearch.addEventListener("input", filterArtifacts);

}


// Filter when category changes
if (categoryFilter) {

    categoryFilter.addEventListener("change", filterArtifacts);

}


// Filter when historical period changes
if (periodFilter) {

    periodFilter.addEventListener("change", filterArtifacts);

}


// Sort when sorting option changes
if (sortFilter) {

    sortFilter.addEventListener("change", filterArtifacts);

}



// =========================================
// 8. INITIAL DISPLAY
// =========================================

if (artifactsGrid) {

    displayArtifacts(artifacts);

}

// =========================================
// 9. ARTIFACT DETAILS PAGE
// =========================================

const detailsContainer = document.getElementById(
    "artifact-details-container"
);

function displayArtifactDetails() {

    // Check if this is the details page
    if (!detailsContainer) return;

    // Get artifact ID from the URL
    const urlParams = new URLSearchParams(window.location.search);

    const artifactId = urlParams.get("id");

    // Find the selected artifact
    const selectedArtifact = artifacts.find(function(artifact) {
        return artifact.id === artifactId;
    });

    // If artifact does not exist
    if (!selectedArtifact) {

        detailsContainer.innerHTML = `
            <div class="artifact-not-found">
                <h2>Artifact Not Found</h2>
                <p>Sorry, the requested artifact could not be found.</p>
                <a href="artifacts.html" class="artifact-details-btn">
                    Back to Gallery
                </a>
            </div>
        `;

        return;
    }

    // Create details card
    const card = document.createElement("div");

    card.className = "artifact-details-card";

    // Create artifact image
    const image = document.createElement("img");

    image.className = "artifact-details-image";

    image.src = selectedArtifact.image;

    image.alt = selectedArtifact.name;

    image.onerror = function() {
        image.onerror = null;
        image.src = "https://placehold.co/600x450/101820/C5A253?text=Ancient+Egyptian+Artifact";
    };

    // Create information container
    const info = document.createElement("div");

    info.className = "artifact-details-info";

    // Create category
    const category = document.createElement("span");

    category.className = "details-category";

    category.textContent = selectedArtifact.categoryName;

    // Create artifact title
    const title = document.createElement("h1");

    title.textContent = selectedArtifact.name;

    // Create description
    const description = document.createElement("p");

    description.textContent = selectedArtifact.description;

    // Create metadata container
    const meta = document.createElement("div");

    meta.className = "artifact-meta";

    // Create historical period
    const period = document.createElement("p");

    const periodLabel = document.createElement("strong");

    periodLabel.textContent = "Historical Period: ";

    period.appendChild(periodLabel);

    period.appendChild(
        document.createTextNode(selectedArtifact.periodName)
    );

    // Create year
    const year = document.createElement("p");

    const yearLabel = document.createElement("strong");

    yearLabel.textContent = "Date: ";

    year.appendChild(yearLabel);

    year.appendChild(
        document.createTextNode(selectedArtifact.year)
    );

    // Create discovery location
    const location = document.createElement("p");

    const locationLabel = document.createElement("strong");

    locationLabel.textContent = "Location: ";

    location.appendChild(locationLabel);

    location.appendChild(
        document.createTextNode(selectedArtifact.location)
    );

    // Add information to metadata
    meta.appendChild(period);

    meta.appendChild(year);

    meta.appendChild(location);

    // Add all elements to information container
    info.appendChild(category);

    info.appendChild(title);

    info.appendChild(description);

    info.appendChild(meta);

    // Add image and information to card
    card.appendChild(image);

    card.appendChild(info);

    // Display card
    detailsContainer.innerHTML = "";

    detailsContainer.appendChild(card);

}


// Run details page function
displayArtifactDetails();

// =========================================
// 10. HISTORICAL TIMELINE
// =========================================

// Historical events data
// Member 3 can later replace this sample data with API data.

const historicalEvents = [

    {
        id: 1,
        title: "Unification of Upper and Lower Egypt",
        date: "Around 3100 BC",
        period: "early-dynastic",
        periodName: "Early Dynastic Period",
        pharaoh: "King Narmer",
        description: "King Narmer is traditionally associated with the unification of Upper and Lower Egypt, marking the beginning of dynastic rule."
    },

    {
        id: 2,
        title: "Construction of the Step Pyramid",
        date: "Around 2650 BC",
        period: "old-kingdom",
        periodName: "Old Kingdom",
        pharaoh: "King Djoser",
        description: "The Step Pyramid at Saqqara was built for King Djoser and is considered one of the earliest large-scale stone monuments in Egypt."
    },

    {
        id: 3,
        title: "Construction of the Great Pyramid of Giza",
        date: "Around 2560 BC",
        period: "old-kingdom",
        periodName: "Old Kingdom",
        pharaoh: "King Khufu",
        description: "The Great Pyramid of Giza was constructed as the royal tomb of Khufu and became one of the most remarkable achievements of ancient Egyptian architecture."
    },

    {
        id: 4,
        title: "Reunification of Egypt",
        date: "Around 2055 BC",
        period: "middle-kingdom",
        periodName: "Middle Kingdom",
        pharaoh: "Mentuhotep II",
        description: "Mentuhotep II reunited Egypt after a period of political division, establishing the foundation of the Middle Kingdom."
    },

    {
        id: 5,
        title: "Beginning of the New Kingdom",
        date: "Around 1550 BC",
        period: "new-kingdom",
        periodName: "New Kingdom",
        pharaoh: "Ahmose I",
        description: "Ahmose I defeated the Hyksos and reunited Egypt, beginning a period of great expansion and power."
    },

    {
        id: 6,
        title: "Reign of Queen Hatshepsut",
        date: "Around 1479–1458 BC",
        period: "new-kingdom",
        periodName: "New Kingdom",
        pharaoh: "Queen Hatshepsut",
        description: "Hatshepsut ruled Egypt and promoted trade, architecture, and major building projects, including her famous temple at Deir el-Bahari."
    },

    {
        id: 7,
        title: "Battle of Kadesh",
        date: "Around 1274 BC",
        period: "new-kingdom",
        periodName: "New Kingdom",
        pharaoh: "Ramesses II",
        description: "Ramesses II fought the Hittite Empire at the Battle of Kadesh, one of the best-documented battles of the ancient world."
    },

    {
        id: 8,
        title: "Beginning of the Saite Period",
        date: "Around 664 BC",
        period: "late-period",
        periodName: "Late Period",
        pharaoh: "Psamtik I",
        description: "Psamtik I reunited Egypt and established the Twenty-Sixth Dynasty, beginning a period of renewed stability and cultural activity."
    },

    {
        id: 9,
        title: "Alexander the Great Conquers Egypt",
        date: "332 BC",
        period: "ptolemaic",
        periodName: "Ptolemaic Period",
        pharaoh: "Alexander the Great",
        description: "Alexander the Great entered Egypt, ending Persian rule and establishing the beginning of the Macedonian period."
    },

    {
        id: 10,
        title: "Beginning of Ptolemaic Rule",
        date: "305 BC",
        period: "ptolemaic",
        periodName: "Ptolemaic Period",
        pharaoh: "Ptolemy I",
        description: "Ptolemy I established the Ptolemaic dynasty, which ruled Egypt for nearly three centuries."
    },

    {
        id: 11,
        title: "End of Ancient Egyptian Royal Rule",
        date: "30 BC",
        period: "ptolemaic",
        periodName: "Ptolemaic Period",
        pharaoh: "Cleopatra VII",
        description: "After the death of Cleopatra VII, Egypt became a Roman province, marking the end of the Ptolemaic dynasty."
    }

];


// Get HTML elements
const timelineContainer = document.getElementById("timeline-events");

const timelineSearch = document.getElementById("timeline-search");

const timelinePeriodFilter = document.getElementById(
    "timeline-period-filter"
);

const timelineNoResults = document.getElementById(
    "timeline-no-results"
);


// Display timeline events
function displayTimelineEvents(events) {

    if (!timelineContainer) return;

    timelineContainer.innerHTML = "";

    // Check if there are no matching events
    if (events.length === 0) {

        if (timelineNoResults) {
            timelineNoResults.hidden = false;
        }

        return;
    }

    if (timelineNoResults) {
        timelineNoResults.hidden = true;
    }


    // Create a card for every event
    events.forEach(function(event) {

        const eventElement = document.createElement("article");

        eventElement.className = "timeline-event";

        const card = document.createElement("div");

        card.className = "timeline-event-card";


        // Event date
        const date = document.createElement("span");

        date.className = "timeline-event-date";

        date.textContent = event.date;


        // Event title
        const title = document.createElement("h3");

        title.textContent = event.title;


        // Event description
        const description = document.createElement("p");

        description.textContent = event.description;


        // Pharaoh name
        const pharaoh = document.createElement("p");

        const pharaohLabel = document.createElement("strong");

        pharaohLabel.textContent = "Ruler: ";

        pharaoh.appendChild(pharaohLabel);

        pharaoh.appendChild(
            document.createTextNode(event.pharaoh)
        );


        // Historical period
        const period = document.createElement("span");

        period.className = "timeline-event-period";

        period.textContent = event.periodName;


        // Add elements to card
        card.appendChild(date);

        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(pharaoh);

        card.appendChild(period);


        eventElement.appendChild(card);

        timelineContainer.appendChild(eventElement);

    });

}


// Search and filter timeline events
function filterTimelineEvents() {

    if (!timelineContainer) return;

    const searchText = timelineSearch
        ? timelineSearch.value.toLowerCase().trim()
        : "";

    const selectedPeriod = timelinePeriodFilter
        ? timelinePeriodFilter.value
        : "all";


    const filteredEvents = historicalEvents.filter(function(event) {

        const matchesSearch =
            event.title.toLowerCase().includes(searchText) ||
            event.description.toLowerCase().includes(searchText) ||
            event.pharaoh.toLowerCase().includes(searchText) ||
            event.periodName.toLowerCase().includes(searchText);

        const matchesPeriod =
            selectedPeriod === "all" ||
            event.period === selectedPeriod;

        return matchesSearch && matchesPeriod;

    });


    displayTimelineEvents(filteredEvents);

}


// Search event listener
if (timelineSearch) {

    timelineSearch.addEventListener(
        "input",
        filterTimelineEvents
    );

}


// Period filter listener
if (timelinePeriodFilter) {

    timelinePeriodFilter.addEventListener(
        "change",
        filterTimelineEvents
    );

}


// Display all events when page loads
if (timelineContainer) {

    displayTimelineEvents(historicalEvents);

}
