/* ==========================================
   ALEX STYLES PORTFOLIO
   PROJECT MODAL FUNCTIONALITY
========================================== */

// Project information

const projects = {
    1: {
        title: "Brand Identity",
        image: "project1.jpg",
        description:
            "This project explores creative brand identity " +
            "through logo design, typography, color selection, " +
            "and consistent visual communication."
    },

    2: {
        title: "Social Media Design",
        image: "project2.jpg",
        description:
            "This project focuses on creating engaging " +
            "social media graphics that communicate " +
            "brand messages clearly across digital platforms."
    },

    3: {
        title: "Poster Design",
        image: "project3.jpg",
        description:
            "This project showcases modern poster design " +
            "using typography, composition, and visual " +
            "hierarchy to communicate information effectively."
    }
};

// Get modal elements

const modal = document.getElementById("project-modal");

const modalTitle = document.getElementById("modal-title");

const modalImage = document.getElementById("modal-image");

const modalDescription =
    document.getElementById("modal-description");

const closeButton =
    document.querySelector(".modal-close");

// Open project details

document.querySelectorAll(".project-btn").forEach(button => {

    button.addEventListener("click", () => {

        const projectId = button.dataset.project;

        const project = projects[projectId];

        if (!project) return;

        modalTitle.textContent = project.title;

        modalImage.src = project.image;

        modalImage.alt = project.title;

        modalDescription.textContent =
            project.description;

        modal.showModal();

    });

});

// Close modal using close button

closeButton.addEventListener("click", () => {
    modal.close();
});

// Close modal when clicking outside its content

modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.close();
    }

});