
// ========================================
// PHARAOH'S LEGACY - PHARAOHS DATA
// Temporary data until Member 3 connects APIs
// ========================================

const pharaohs = [

    {
        id: "tutankhamun",
        name: "Tutankhamun",
        title: "The Boy King",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "1332–1323 BC",
        image: "../images/pharaohs/tutankhamun.jpg",
        description: "Tutankhamun became pharaoh at a very young age and is one of the most famous rulers of ancient Egypt.",
        achievements: [
            "Restored traditional Egyptian religious practices.",
            "Moved the royal court back to Thebes.",
            "Became famous after the discovery of his nearly intact tomb."
        ],
        location: "Valley of the Kings, Luxor",
        legacy: "His tomb, discovered by Howard Carter in 1922, revealed extraordinary treasures and provided valuable insight into ancient Egyptian royal life."
    },

    {
        id: "ramesses-ii",
        name: "Ramesses II",
        title: "Ramesses the Great",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "19",
        dynastyName: "19th Dynasty",
        reign: "1279–1213 BC",
        image: "../images/pharaohs/ramesses-ii.jpg",
        description: "Ramesses II was one of ancient Egypt's most powerful and celebrated pharaohs.",
        achievements: [
            "Led the Egyptian army at the Battle of Kadesh.",
            "Built the magnificent temples of Abu Simbel.",
            "Expanded and strengthened Egypt's influence."
        ],
        location: "Abu Simbel and Thebes",
        legacy: "He is remembered for his monumental architecture, long reign, and major influence on Egyptian history."
    },

    {
        id: "hatshepsut",
        name: "Hatshepsut",
        title: "The Female Pharaoh",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "1479–1458 BC",
        image: "../images/pharaohs/hatshepsut.jpg",
        description: "Hatshepsut was one of the most successful female rulers in ancient Egyptian history.",
        achievements: [
            "Organized a famous trading expedition to Punt.",
            "Constructed her magnificent mortuary temple at Deir el-Bahari.",
            "Promoted trade, architecture, and economic development."
        ],
        location: "Deir el-Bahari, Luxor",
        legacy: "Her reign was marked by prosperity, impressive construction projects, and successful international trade."
    },

    {
        id: "nefertiti",
        name: "Nefertiti",
        title: "The Beautiful One Has Come",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "c. 1353–1336 BC",
        image: "../images/pharaohs/nefertiti.jpg",
        description: "Queen Nefertiti was the wife of Akhenaten and an influential royal figure during the Amarna Period.",
        achievements: [
            "Played an important role in the religious changes of Akhenaten.",
            "Appeared prominently in royal art and monuments.",
            "Became one of the most recognizable figures of ancient Egypt."
        ],
        location: "Amarna, Egypt",
        legacy: "Her famous painted bust is one of the most celebrated works of ancient Egyptian art."
    },

    {
        id: "khufu",
        name: "Khufu",
        title: "The Builder of the Great Pyramid",
        period: "old-kingdom",
        periodName: "Old Kingdom",
        dynasty: "4",
        dynastyName: "4th Dynasty",
        reign: "c. 2589–2566 BC",
        image: "../images/pharaohs/khufu.jpg",
        description: "Khufu was an important Old Kingdom ruler best known for commissioning the Great Pyramid of Giza.",
        achievements: [
            "Commissioned the Great Pyramid of Giza.",
            "Organized large-scale construction projects.",
            "Strengthened royal authority during the Fourth Dynasty."
        ],
        location: "Giza, Egypt",
        legacy: "The Great Pyramid remains one of the most extraordinary achievements of ancient Egyptian civilization."
    },

    {
        id: "senusret-iii",
        name: "Senusret III",
        title: "The Powerful King",
        period: "middle-kingdom",
        periodName: "Middle Kingdom",
        dynasty: "12",
        dynastyName: "12th Dynasty",
        reign: "c. 1878–1839 BC",
        image: "../images/pharaohs/senusret-iii.jpg",
        description: "Senusret III was a powerful ruler who strengthened Egypt's administration and expanded its influence into Nubia.",
        achievements: [
            "Led military campaigns in Nubia.",
            "Strengthened Egypt's southern borders.",
            "Reorganized parts of the Egyptian administration."
        ],
        location: "Nubia and Egypt",
        legacy: "He became known for his strong leadership and distinctive royal statues."
    },

    {
        id: "ramesses-iii",
        name: "Ramesses III",
        title: "The Defender of Egypt",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "20",
        dynastyName: "20th Dynasty",
        reign: "c. 1186–1155 BC",
        image: "../images/pharaohs/ramesses-iii.jpg",
        description: "Ramesses III was one of the last great warrior pharaohs of the New Kingdom.",
        achievements: [
            "Defeated invasions by the Sea Peoples.",
            "Protected Egypt from external threats.",
            "Built the impressive temple complex at Medinet Habu."
        ],
        location: "Medinet Habu, Luxor",
        legacy: "His military achievements helped preserve Egypt during a period of major regional instability."
    },

    {
        id: "cleopatra",
        name: "Cleopatra VII",
        title: "The Last Pharaoh",
        period: "late-period",
        periodName: "Ptolemaic Period",
        dynasty: "ptolemaic",
        dynastyName: "Ptolemaic Dynasty",
        reign: "51–30 BC",
        image: "../images/pharaohs/cleopatra.jpg",
        description: "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt.",
        achievements: [
            "Maintained Egypt's independence for much of her reign.",
            "Established important political alliances with Rome.",
            "Was known for her political intelligence and leadership."
        ],
        location: "Alexandria, Egypt",
        legacy: "Her death in 30 BC marked the end of Ptolemaic rule and the beginning of Roman control over Egypt."
    }

];


// ========================================
// GET HTML ELEMENTS
// ========================================

const pharaohsGrid = document.getElementById("pharaohs-grid");
const searchInput = document.getElementById("pharaoh-search");
const periodFilter = document.getElementById("period-filter");
const dynastyFilter = document.getElementById("dynasty-filter");
const sortFilter = document.getElementById("pharaoh-sort");
const noResults = document.getElementById("no-pharaohs");


// ========================================
// DISPLAY PHARAOHS GALLERY
// ========================================

function displayPharaohs(items) {

    if (!pharaohsGrid) return;

    pharaohsGrid.innerHTML = "";

    if (items.length === 0) {

        if (noResults) {
            noResults.hidden = false;
        }

        return;
    }

    if (noResults) {
        noResults.hidden = true;
    }

    items.forEach(function(pharaoh) {

        const card = document.createElement("article");

        card.className = "pharaoh-card";

        card.innerHTML = `

            <div class="pharaoh-image">
                <img
                    src="${pharaoh.image}"
                    alt="${pharaoh.name}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x700/101820/C5A253?text=${encodeURIComponent(pharaoh.name)}';"
                >

                <span class="pharaoh-period-badge">
                    ${pharaoh.periodName}
                </span>
            </div>

            <div class="pharaoh-info">

                <span class="pharaoh-dynasty">
                    ${pharaoh.dynastyName}
                </span>

                <h3>${pharaoh.name}</h3>

                <p class="pharaoh-title">
                    ${pharaoh.title}
                </p>

                <p class="pharaoh-description">
                    ${pharaoh.description}
                </p>

                <div class="pharaoh-reign">
                    <span>Reign:</span>
                    ${pharaoh.reign}
                </div>

                <a
                    href="pharaoh-details.html?id=${pharaoh.id}"
                    class="pharaoh-details-btn"
                >
                    Explore Pharaoh
                </a>

            </div>

        `;

        pharaohsGrid.appendChild(card);

    });

}


// ========================================
// SEARCH AND FILTER
// ========================================

function filterPharaohs() {

    if (!pharaohsGrid) return;

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedPeriod = periodFilter
        ? periodFilter.value
        : "all";

    const selectedDynasty = dynastyFilter
        ? dynastyFilter.value
        : "all";

    const selectedSort = sortFilter
        ? sortFilter.value
        : "default";


    let filtered = pharaohs.filter(function(pharaoh) {

        const searchableText = (
            pharaoh.name + " " +
            pharaoh.title + " " +
            pharaoh.description + " " +
            pharaoh.periodName + " " +
            pharaoh.dynastyName
        ).toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesPeriod =
            selectedPeriod === "all" ||
            pharaoh.period === selectedPeriod;

        const matchesDynasty =
            selectedDynasty === "all" ||
            pharaoh.dynasty === selectedDynasty;

        return matchesSearch && matchesPeriod && matchesDynasty;

    });


    if (selectedSort === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    else if (selectedSort === "name-desc") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayPharaohs(filtered);

}


// ========================================
// EVENT LISTENERS
// ========================================

if (searchInput) {
    searchInput.addEventListener("input", filterPharaohs);
}

if (periodFilter) {
    periodFilter.addEventListener("change", filterPharaohs);
}

if (dynastyFilter) {
    dynastyFilter.addEventListener("change", filterPharaohs);
}

if (sortFilter) {
    sortFilter.addEventListener("change", filterPharaohs);
}


// ========================================
// PHARAOH DETAILS PAGE
// ========================================

function displayPharaohDetails() {

    const detailsContainer = document.getElementById("pharaoh-details");

    if (!detailsContainer) return;

    const params = new URLSearchParams(window.location.search);

    const pharaohId = params.get("id");

    const pharaoh = pharaohs.find(function(item) {
        return item.id === pharaohId;
    });


    if (!pharaoh) {

        detailsContainer.innerHTML = `
            <div class="pharaoh-not-found">
                <h2>Pharaoh Not Found</h2>
                <p>Sorry, we could not find this pharaoh.</p>
                <a href="pharaohs.html" class="pharaoh-details-btn">
                    Back to Gallery
                </a>
            </div>
        `;

        return;
    }


    document.title = pharaoh.name + " | Pharaoh's Legacy";


    detailsContainer.innerHTML = `

        <div class="pharaoh-details-card">

            <div class="details-image">

                <img
                    src="${pharaoh.image}"
                    alt="${pharaoh.name}"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x800/101820/C5A253?text=${encodeURIComponent(pharaoh.name)}';"
                >

            </div>

            <div class="details-content">

                <span class="details-label">
                    ${pharaoh.periodName} | ${pharaoh.dynastyName}
                </span>

                <h1>${pharaoh.name}</h1>

                <h2>${pharaoh.title}</h2>

                <p class="details-description">
                    ${pharaoh.description}
                </p>

                <div class="details-meta">

                    <p><strong>Reign:</strong> ${pharaoh.reign}</p>

                    <p><strong>Historical Period:</strong> ${pharaoh.periodName}</p>

                    <p><strong>Dynasty:</strong> ${pharaoh.dynastyName}</p>

                    <p><strong>Important Location:</strong> ${pharaoh.location}</p>

                </div>

                <section class="details-section">

                    <h3>Major Achievements</h3>

                    <ul>
                        ${pharaoh.achievements.map(function(item) {
                            return `<li>${item}</li>`;
                        }).join("")}
                    </ul>

                </section>

                <section class="details-section">

                    <h3>Historical Legacy</h3>

                    <p>${pharaoh.legacy}</p>

                </section>

                <a href="pharaohs.html" class="back-gallery-btn">
                    ← Back to Pharaohs Gallery
                </a>

            </div>

        </div>

    `;

}


// ========================================
// INITIALIZE PAGE
// ========================================

if (pharaohsGrid) {
    displayPharaohs(pharaohs);
}

displayPharaohDetails();
