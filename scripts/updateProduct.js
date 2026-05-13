let products = JSON.parse(localStorage.getItem("products")) || [] ;

// On page load: Grab the ID from the URL
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

let product = products.find((p) => (p.id == id)) ;

let form = document.querySelector("form")

document.addEventListener("DOMContentLoaded" , function() {
   
    document.querySelector("#productImageUrl").value = product.src;
    document.querySelector("#productName").value = product.name;
    document.querySelector("#productCode").value = product.code ;
    document.querySelector("#productType").value = product.type;
    document.querySelector("#quantity").value = product.quantity;
    document.querySelector("#price").value = product.price;

})

form.addEventListener("submit" , function(e) {
    e.preventDefault() ;

    let productImageUrl = document.querySelector("#productImageUrl").value;
    let productName = document.querySelector("#productName").value;
    let productCode = document.querySelector("#productCode").value ;
    let productType = document.querySelector("#productType").value ;
    let quantity = document.querySelector("#quantity").value ;
    let price = document.querySelector("#price").value ;

    
    if(!validateForm(productImageUrl, productName, productCode, productType, quantity, price)) {
        return ;
    }

    product.src = productImageUrl ;
    product.name = productName ;
    product.code = productCode ;
    product.type = productType ;
    product.quantity = quantity ;
    product.price = price ;

    saveToDB() ;
    
    alert("product has been successfully updated!! 🎉")
    //route to inventory
    switchToInventory();
})

document.querySelector("#cancelBtn").onclick = switchToInventory;


function switchToInventory() {
    window.parent.navigateTo("inventory.html");
}

function saveToDB() {
    localStorage.setItem("products" , JSON.stringify(products));
}


function validateForm(productImageUrl, productName, productCode, productType, quantity, price) {
    // 1. Basic Empty Check
    if (!productImageUrl || !productName || !productCode || !productType || !quantity || !price) {
        alert("All fields are required!");
        return false;
    }

    // 2. String Validations (Check if they aren't just whitespace)
    if (productName.trim().length < 3) {
        alert("Product Name must be at least 3 characters.");
        return false;
    }

    // 3. Number Validations
    // Convert strings to numbers for comparison
    const numQuantity = Number(quantity);
    const numPrice = Number(price);

    if (isNaN(numQuantity) || numQuantity < 0) {
        alert("Quantity must be a positive number.");
        return false;
    }

    if (isNaN(numPrice) || numPrice <= 0) {
        alert("Price must be greater than zero.");
        return false;
    }
    // Example check for Add Product
    const isDuplicate = products.some(p => (p.code === productCode && p != product));
    if (isDuplicate) {
        alert("This Product Code already exists!");
        return false;
    }

    return true; // All checks passed
}