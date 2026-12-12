/* ----------------------------------
   1. FIND ELEMENTERNE I HTML
---------------------------------- */

// Finder modalvinduet
const modal = document.getElementById("filterModal");

// Finder modalens overskrift
const modalTitle = document.getElementById("modalTitle");

// Finder området med filtermuligheder
const modalOptions = document.getElementById("modalOptions");

// Finder luk-knappen
const closeModal = document.getElementById("closeModal");

// Finder alle filterknapper
const filterButtons = document.querySelectorAll(".filter-button");

// Finder alle idékort
const ideaCards = document.querySelectorAll(".idea-card");


// Gemmer de valgte filtre
let activeFilters = {
    profile: "all",
    format: "all",
    concept: "all"
};


/* ----------------------------------
   2. FILTERMULIGHEDER
---------------------------------- */

// Her bestemmes mulighederne i hvert filter

const filters = {

    profile: {
        title: "Filtrér idéer efter profil",
        options: [
            ["all", "Alle profiler"],
            ["main", "Salling.dk"],
            ["aarhus", "Salling Aarhus"],
            ["aalborg", "Salling Aalborg"],
            ["kultorvet", "Salling Kultorvet"],
            ["rødovre", "Salling Rødovre"]
        ]
    },

    format: {
        title: "Filtrér idéer efter format",
        options: [
            ["all", "Alle formater"],
            ["video", "Video"],
            ["reel", "Reel"],
            ["carousel", "Carousel"],
            ["story", "Story"]
        ]
    },

    concept: {
        title: "Vælg koncept",
        options: [
            ["all", "Alle ideer"],
            ["recurring", "Tilbagevendende koncept på tværs"]
        ]
    }

};


/* ----------------------------------
   3. ÅBN MODALVINDUE
---------------------------------- */

// Åbner det rigtige filter, når man klikker på en knap

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filterType = button.dataset.filter;

        // Nulstil-knappen
        if (!filterType) {
            resetFilters();
            return;
        }

        // Skift overskrift i modalvinduet
        modalTitle.textContent = filters[filterType].title;

        // Fjern gamle filtermuligheder
        modalOptions.innerHTML = "";

        // Opret de nye filtermuligheder
        filters[filterType].options.forEach(option => {

            const newButton = document.createElement("button");

            newButton.classList.add("modal-option");

            newButton.textContent = option[1];

            // Når man vælger en mulighed
            newButton.addEventListener("click", () => {

                activeFilters[filterType] = option[0];

                applyFilters();

                modal.classList.remove("active");

            });

            modalOptions.appendChild(newButton);

        });

        // Vis modalvinduet
        modal.classList.add("active");

    });

});


/* ----------------------------------
   4. FILTRÉR IDÉKORT
---------------------------------- */

// Sammenligner de valgte filtre med idékortets oplysninger

function applyFilters() {

    ideaCards.forEach(card => {

        const profileMatch =
            activeFilters.profile === "all" ||
            card.dataset.profile === activeFilters.profile;

        const formatMatch =
            activeFilters.format === "all" ||
            card.dataset.format === activeFilters.format;

        const conceptMatch =
            activeFilters.concept === "all" ||
            card.dataset.concept === activeFilters.concept;

        // Viser kun kort, der passer til alle filtre
        if (profileMatch && formatMatch && conceptMatch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}


/* ----------------------------------
   5. NULSTIL FILTRE
---------------------------------- */

// Sætter alle filtre tilbage til standard

function resetFilters() {

    activeFilters = {
        profile: "all",
        format: "all",
        concept: "all"
    };

    applyFilters();

}


/* ----------------------------------
   6. LUK MODALVINDUE
---------------------------------- */

// Lukker modalvinduet med luk-knappen

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});


// Lukker modalvinduet, hvis man klikker udenfor indholdet

modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.classList.remove("active");
    }

});


// Lukker modalvinduet med Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        modal.classList.remove("active");
    }

});