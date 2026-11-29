
// =========================================
// PHARAOHS GALLERY
// Sample data - Member 3 can connect APIs later.
// =========================================

const pharaohs = [

    // 1. NARMER
    {
        id: "narmer",
        name: "Narmer",
        period: "early-dynastic",
        periodName: "Early Dynastic Period",
        dynasty: "1",
        dynastyName: "1st Dynasty",
        reign: "Around 3100 BC",
        title: "King of Upper and Lower Egypt",
        image: "../images/pharaohs/narmer.jpg",

        shortDescription:
            "Traditionally associated with the unification of Upper and Lower Egypt.",

        biography:
            "Narmer is one of the earliest known ancient Egyptian rulers. He is traditionally identified with the king who unified Upper and Lower Egypt, an event associated with the beginning of the Early Dynastic Period.",

        achievements: [
            "Traditionally associated with the unification of Upper and Lower Egypt.",
            "Connected with the famous Narmer Palette.",
            "Associated with the beginnings of dynastic kingship in Egypt."
        ]
    },


    // 2. DJOSER
    {
        id: "djoser",
        name: "Djoser",
        period: "old-kingdom",
        periodName: "Old Kingdom",
        dynasty: "3",
        dynastyName: "3rd Dynasty",
        reign: "Around 2670–2650 BC",
        title: "King of the 3rd Dynasty",
        image: "../images/pharaohs/djoser.jpg",

        shortDescription:
            "Remembered for the Step Pyramid at Saqqara.",

        biography:
            "Djoser was a ruler of the Third Dynasty. His funerary complex at Saqqara, especially the Step Pyramid, represents a major development in ancient Egyptian architecture.",

        achievements: [
            "Commissioned the Step Pyramid at Saqqara.",
            "Developed a large stone funerary complex.",
            "His reign represents an important stage in Old Kingdom architecture."
        ]
    },


    // 3. KHUFU
    {
        id: "khufu",
        name: "Khufu",
        period: "old-kingdom",
        periodName: "Old Kingdom",
        dynasty: "4",
        dynastyName: "4th Dynasty",
        reign: "Around 2589–2566 BC",
        title: "King of the 4th Dynasty",
        image: "../images/pharaohs/khufu.jpg",

        shortDescription:
            "Best known for commissioning the Great Pyramid of Giza.",

        biography:
            "Khufu was a Fourth Dynasty ruler of the Old Kingdom. He is best known for the Great Pyramid at Giza, one of the most famous monuments of ancient Egypt.",

        achievements: [
            "Commissioned the Great Pyramid of Giza.",
            "Oversaw one of the largest royal building projects in ancient Egypt.",
            "His pyramid became the only surviving wonder of the ancient world's original Seven Wonders."
        ]
    },


    // 4. HATSHEPSUT
    {
        id: "hatshepsut",
        name: "Hatshepsut",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "Around 1479–1458 BC",
        title: "Pharaoh of the 18th Dynasty",
        image: "../images/pharaohs/hatshepsut.jpg",

        shortDescription:
            "Known for major building projects and expanding trade.",

        biography:
            "Hatshepsut was one of ancient Egypt's most successful female pharaohs. Her reign was marked by prosperity, trade, and ambitious construction projects, including her mortuary temple at Deir el-Bahari.",

        achievements: [
            "Commissioned the mortuary temple at Deir el-Bahari.",
            "Supported a major trading expedition to the land of Punt.",
            "Expanded and restored temples and monuments."
        ]
    },


    // 5. AKHENATEN
    {
        id: "akhenaten",
        name: "Akhenaten",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "Around 1353–1336 BC",
        title: "King of the 18th Dynasty",
        image: "../images/pharaohs/akhenaten.jpg",

        shortDescription:
            "Introduced major religious changes centered on Aten.",

        biography:
            "Akhenaten is known for major religious and artistic changes during the Eighteenth Dynasty. He promoted the worship of Aten and established a new capital at Akhetaten, now known as Amarna.",

        achievements: [
            "Promoted the worship of Aten.",
            "Established the capital city of Akhetaten.",
            "Inspired a distinctive artistic style known as Amarna art."
        ]
    },


    // 6. TUTANKHAMUN
    {
        id: "tutankhamun",
        name: "Tutankhamun",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "18",
        dynastyName: "18th Dynasty",
        reign: "Around 1332–1323 BC",
        title: "King of the 18th Dynasty",
        image: "../images/pharaohs/tutankhamun.jpg",

        shortDescription:
            "Famous for his largely intact tomb discovered in the Valley of the Kings.",

        biography:
            "Tutankhamun became pharaoh as a child. During his reign, traditional religious practices were restored. His tomb was discovered by Howard Carter in 1922.",

        achievements: [
            "Restored traditional religious practices and temples.",
            "His tomb was discovered in the Valley of the Kings in 1922.",
            "His funerary treasures became among the best-known objects from ancient Egypt."
        ]
    },


    // 7. RAMESSES II
    {
        id: "ramesses-ii",
        name: "Ramesses II",
        period: "new-kingdom",
        periodName: "New Kingdom",
        dynasty: "19",
        dynastyName: "19th Dynasty",
        reign: "Around 1279–1213 BC",
        title: "King of the 19th Dynasty",
        image: "../images/pharaohs/ramesses-ii.jpg",

        shortDescription:
            "Known for monumental building projects and the Battle of Kadesh.",

        biography:
            "Ramesses II was one of the most prominent rulers of the New Kingdom. His long reign included extensive building projects and the famous conflict with the Hittites at the Battle of Kadesh.",

        achievements: [
            "Commissioned major monuments, including Abu Simbel.",
            "Fought the Hittites at the Battle of Kadesh.",
            "Concluded a well-known peace treaty with the Hittite Empire."
        ]
    },


    // 8. CLEOPATRA VII
    {
        id: "cleopatra-vii",
        name: "Cleopatra VII",
        period: "ptolemaic",
        periodName: "Ptolemaic Period",
        dynasty: "ptolemaic",
        dynastyName: "Ptolemaic Dynasty",
        reign: "51–30 BC",
        title: "Queen of the Ptolemaic Kingdom",
        image: "../images/pharaohs/cleopatra-vii.jpg",

        shortDescription:
            "The last active ruler of the Ptolemaic Kingdom of Egypt.",

        biography:
            "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom. She worked to preserve Egypt's independence during a period of growing Roman influence. After her death in 30 BC, Egypt became a Roman province.",

        achievements: [
            "Maintained Egypt's rule during a period of Roman expansion.",
            "Was known for her political and diplomatic activity.",
            "Her death marked the end of the Ptolemaic dynasty."
        ]
    }

];


// =========================================
// IMAGE FALLBACK
// =========================================

function setPharaohImageFallback(imageElement) {

    imageElement.onerror = function () {

        this.onerror = null;

        this.src ="https://placehold.co/700x500/101820/C5A253?text=Ancient+Egyptian+Ruler";};

}



// =========================================
// PHARAOHS GALLERY
// =========================================

const pharaohsGrid =
    document.getElementById("pharaohs-grid");


if (pharaohsGrid) {

    const searchInput =
        document.getElementById("pharaoh-search");

    const periodFilter =
        document.getElementById("pharaoh-period-filter");

    const dynastyFilter =
        document.getElementById("pharaoh-dynasty-filter");

    const sortFilter =
        document.getElementById("pharaoh-sort");

    const noResults =
        document.getElementById("pharaohs-no-results");

    const resultCount =
        document.getElementById("pharaoh-result-count");


    // DISPLAY PHARAOHS
    function displayPharaohs(items) {

        pharaohsGrid.innerHTML = "";

        resultCount.textContent =
            `${items.length} pharaoh${items.length === 1 ? "" : "s"} found`;


        // No results
        if (items.length === 0) {

            noResults.hidden = false;

            return;

        }

        noResults.hidden = true;


        // Create a card for each pharaoh
        items.forEach(function (pharaoh) {

            const card =
                document.createElement("article");

            card.className = "pharaoh-card";


            // Image container
            const imageWrap =
                document.createElement("div");

            imageWrap.className =
                "pharaoh-card-image-wrap";


            // Image
            const image =
                document.createElement("img");

            image.className =
                "pharaoh-card-image";

            image.src = pharaoh.image;

            image.alt = pharaoh.name;

            image.loading = "lazy";

            setPharaohImageFallback(image);


            // Card information
            const content =
                document.createElement("div");

            content.className =
                "pharaoh-card-content";


            // Period
            const period =
                document.createElement("span");

            period.className =
                "pharaoh-period";

            period.textContent =
                pharaoh.periodName;


            // Name
            const name =
                document.createElement("h3");

            name.textContent =
                pharaoh.name;


            // Dynasty and reign
            const meta =
                document.createElement("p");

            meta.className =
                "pharaoh-card-meta";

            meta.textContent =
                `${pharaoh.dynastyName} • ${pharaoh.reign}`;


            // Description
            const description =
                document.createElement("p");

            description.className =
                "pharaoh-card-description";

            description.textContent =
                pharaoh.shortDescription;


            // Details link
            const link =
                document.createElement("a");

            link.className =
                "pharaoh-details-btn";

            link.href =
                `pharaoh-details.html?id=${encodeURIComponent(pharaoh.id)}`;

            link.textContent =
                "View Details";


            // Add elements together
            imageWrap.appendChild(image);

            content.append(
                period,
                name,
                meta,
                description,
                link
            );

            card.append(
                imageWrap,
                content
            );

            pharaohsGrid.appendChild(card);

        });

    }



    // =========================================
    // SEARCH AND FILTERS
    // =========================================

    function filterPharaohs() {

        const searchText =
            searchInput.value.toLowerCase().trim();

        const selectedPeriod =
            periodFilter.value;

        const selectedDynasty =
            dynastyFilter.value;

        const selectedSort =
            sortFilter.value;


        // Filter the data
        let filtered = pharaohs.filter(function (pharaoh) {

            const searchableText = [

                pharaoh.name,
                pharaoh.shortDescription,
                pharaoh.biography,
                pharaoh.periodName,
                pharaoh.dynastyName,
                pharaoh.title

            ].join(" ").toLowerCase();


            const matchesSearch =
                searchableText.includes(searchText);


            const matchesPeriod =
                selectedPeriod === "all" ||
                pharaoh.period === selectedPeriod;


            const matchesDynasty =
                selectedDynasty === "all" ||
                pharaoh.dynasty === selectedDynasty;


            return (
                matchesSearch &&
                matchesPeriod &&
                matchesDynasty
            );

        });


        // SORTING
        if (selectedSort === "name-asc") {

            filtered.sort(function (a, b) {

                return a.name.localeCompare(b.name);

            });

        }


        if (selectedSort === "name-desc") {

            filtered.sort(function (a, b) {

                return b.name.localeCompare(a.name);

            });

        }


        // Display filtered results
        displayPharaohs(filtered);

    }



    // Listen for user interactions

    searchInput.addEventListener(
        "input",
        filterPharaohs
    );

    periodFilter.addEventListener(
        "change",
        filterPharaohs
    );

    dynastyFilter.addEventListener(
        "change",
        filterPharaohs
    );

    sortFilter.addEventListener(
        "change",
        filterPharaohs
    );


    // Display all pharaohs when page loads
    displayPharaohs(pharaohs);

}



// =========================================
// PHARAOH DETAILS PAGE
// =========================================

const detailContainer =
    document.getElementById("pharaoh-detail-content");


if (detailContainer) {

    // Get ID from URL
    const params =
        new URLSearchParams(window.location.search);

    const pharaohId =
        params.get("id");


    // Find selected pharaoh
    const selectedPharaoh =
        pharaohs.find(function (item) {

            return item.id === pharaohId;

        });


    const notFoundMessage =
        document.getElementById("pharaoh-detail-not-found");


    // Check if pharaoh exists
    if (!selectedPharaoh) {

        detailContainer.hidden = true;

        if (notFoundMessage) {

            notFoundMessage.hidden = false;

        }

    }

    else {

        detailContainer.innerHTML = "";


        // Pharaoh image
        const image =
            document.createElement("img");

        image.className =
            "pharaoh-detail-image";

        image.src =
            selectedPharaoh.image;

        image.alt =
            selectedPharaoh.name;

        setPharaohImageFallback(image);


        // Information container
        const info =
            document.createElement("div");

        info.className =
            "pharaoh-detail-info";


        // Period
        const period =
            document.createElement("span");

        period.className =
            "pharaoh-period";

        period.textContent =
            selectedPharaoh.periodName;


        // Pharaoh name
        const title =
            document.createElement("h1");

        title.textContent =
            selectedPharaoh.name;


        // Biography
        const biography =
            document.createElement("p");

        biography.textContent =
            selectedPharaoh.biography;


        // Facts container
        const facts =
            document.createElement("div");

        facts.className =
            "pharaoh-detail-facts";


        // Facts data
        const factItems = [

            ["Reign", selectedPharaoh.reign],

            ["Dynasty", selectedPharaoh.dynastyName],

            ["Historical Period", selectedPharaoh.periodName],

            ["Royal Title", selectedPharaoh.title]

        ];


        // Create facts
        factItems.forEach(function (item) {

            const fact =
                document.createElement("div");

            fact.className =
                "pharaoh-fact";


            const label =
                document.createElement("strong");

            label.textContent =
                item[0];


            const value =
                document.createElement("span");

            value.textContent =
                item[1];


            fact.append(
                label,
                value
            );

            facts.appendChild(fact);

        });


        // Achievements heading
        const achievementsTitle =
            document.createElement("h2");

        achievementsTitle.textContent =
            "Major Achievements";


        // Achievements list
        const achievementsList =
            document.createElement("ul");

        achievementsList.className =
            "pharaoh-achievements";


        selectedPharaoh.achievements.forEach(
            function (achievement) {

                const item =
                    document.createElement("li");

                item.textContent =
                    achievement;

                achievementsList.appendChild(item);

            }
        );


        // Add everything to the page
        info.append(
            period,
            title,
            biography,
            facts,
            achievementsTitle,
            achievementsList
        );


        detailContainer.append(
            image,
            info
        );


        // Update browser title
        document.title =
            `${selectedPharaoh.name} | Pharaoh's Legacy`;

    }

}
