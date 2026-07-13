document.addEventListener("DOMContentLoaded", () => {

    const productTab = document.getElementById("product-tab");
    const imagesTab = document.getElementById("images-tab");

    const productContent = document.getElementById("product-content");
    const imagesContent = document.getElementById("images-content");

    productTab.addEventListener("click", () => {

        productContent.classList.remove("hidden");
        imagesContent.classList.add("hidden");

        productTab.classList.add("bg-blue-600","text-white");
        productTab.classList.remove("bg-gray-100","text-gray-700");

        imagesTab.classList.remove("bg-blue-600","text-white");
        imagesTab.classList.add("bg-gray-100","text-gray-700");

    });

    imagesTab.addEventListener("click", () => {

        productContent.classList.add("hidden");
        imagesContent.classList.remove("hidden");

        imagesTab.classList.add("bg-blue-600","text-white");
        imagesTab.classList.remove("bg-gray-100","text-gray-700");

        productTab.classList.remove("bg-blue-600","text-white");
        productTab.classList.add("bg-gray-100","text-gray-700");

    });

});