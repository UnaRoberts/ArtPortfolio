const images = document.querySelectorAll(".defaultcontainer img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxDescription = document.getElementById("lightbox-description");

let currentIndex = 0;

function showImage(index) {
    lightboxImg.src = images[index].src;

    lightboxDescription.textContent =
        images[index].dataset.description || "";
}

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        lightbox.style.display = "flex";
        showImage(currentIndex);
    });
});

document.getElementById("next").addEventListener("click", (e) => {
    e.stopPropagation();

    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
});

document.getElementById("prev").addEventListener("click", (e) => {
    e.stopPropagation();

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});

document.addEventListener("keydown", (e) => {
    if (lightbox.style.display !== "flex") return;

    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    if (e.key === "ArrowLeft") {
        currentIndex =
            (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    if (e.key === "Escape") {
        lightbox.style.display = "none";
    }
});


/*this is for lioghtboxes that flip through  */


