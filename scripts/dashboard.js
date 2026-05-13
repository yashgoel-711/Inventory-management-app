//navigation functionality - phase2

let nav = document.querySelector("nav");
nav.addEventListener("click" , function(e) {
    // 1. Create a map of names to URLs
    const routes = {
        "switchToAddProductBtn": "addProduct.html",
        "switchToInventoryBtn": "inventory.html", // Easy to add new ones!
    };

    // 2. Check if the clicked button's name exists in our routes
    const destination = routes[e.target.closest("button").name]; //ensures to always get button name as there can be an icon in the button

    if (destination) {
        navigateTo(destination);
    }
});
function navigateTo(pageUrl) {
    const mainIframe = document.querySelector("#main-iframe"); // Use your actual iframe ID
    mainIframe.src = pageUrl;
}