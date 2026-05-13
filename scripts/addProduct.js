let products = JSON.parse(localStorage.getItem("products")) || [] ;

let form = document.querySelector("form")

//adding field validations - phase2

form.addEventListener("submit" , function(e) {
    e.preventDefault() ;

    let productImageUrl = document.querySelector("#productImageUrl").value ;
    let productName = document.querySelector("#productName").value ;
    let productCode = document.querySelector("#productCode").value ;
    let productType = document.querySelector("#productType").value ;
    let quantity = document.querySelector("#quantity").value ;
    let price = document.querySelector("#price").value ;

    if(!validateForm(productImageUrl , productName ,productCode ,productType , quantity , price)){
        return;
    }

    let newProduct = {
        "id" : crypto.randomUUID(),
        "src" : productImageUrl,
        "name" : productName.trim(),
        "code" : productCode.trim(),
        "type" : productType,
        "quantity" : Number(quantity), // Save as Number
        "price" : Number(price)         // Save as Number
    };

    addNewProduct(newProduct) ;
})

function addNewProduct(newProduct) {
    products.push(newProduct);
    saveToDB() ;
    alert("new product has been successfully added!! 🎉")
    switchToInventory() ;
}

function saveToDB() {
    localStorage.setItem("products" , JSON.stringify(products));
}

function switchToInventory(){
    window.parent.navigateTo("inventory.html") ;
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
    const isDuplicate = products.some(p => p.code === productCode);
    if (isDuplicate) {
        alert("This Product Code already exists!");
        return false;
    }

    return true; // All checks passed
}