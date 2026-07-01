// Select Elements
const images = document.querySelectorAll(".gallery .image img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const buttons = document.querySelectorAll(".buttons button");

let currentImage = 0;

// ============================
// Open Lightbox
// ============================

images.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentImage = index;
        showImage();

        lightbox.style.display = "flex";

    });

});

// ============================
// Show Current Image
// ============================

function showImage(){

    lightboxImg.src = images[currentImage].src;

}

// ============================
// Next Image
// ============================

nextBtn.addEventListener("click", () => {

    currentImage++;

    if(currentImage >= images.length){

        currentImage = 0;

    }

    showImage();

});

// ============================
// Previous Image
// ============================

prevBtn.addEventListener("click", () => {

    currentImage--;

    if(currentImage < 0){

        currentImage = images.length - 1;

    }

    showImage();

});

// ============================
// Close Lightbox
// ============================

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// Close on Outside Click

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

// ============================
// Keyboard Support
// ============================

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display !== "flex") return;

    if(e.key === "ArrowRight"){

        nextBtn.click();

    }

    if(e.key === "ArrowLeft"){

        prevBtn.click();

    }

    if(e.key === "Escape"){

        lightbox.style.display = "none";

    }

});

// ============================
// Filter Images
// ============================

function filterSelection(category){

    const items = document.querySelectorAll(".gallery .image");

    items.forEach(item => {

        if(category === "all"){

            item.style.display = "block";

        }

        else if(item.classList.contains(category)){

            item.style.display = "block";

        }

        else{

            item.style.display = "none";

        }

    });

}

// ============================
// Active Button
// ============================

buttons.forEach(button => {

    button.addEventListener("click", function(){

        buttons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

    });

});