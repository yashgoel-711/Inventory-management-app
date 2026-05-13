//search functionality - phase2
//scroll functionality - phase2

let products = JSON.parse(localStorage.getItem("products")) || [] ;



window.addEventListener("DOMContentLoaded" , function() {
    displayProducts(products) ;
})

let productList = document.querySelector("#product-list");

productList.addEventListener("click" , function(e) {
    
    if(e.target.name == "updateBtn") {
        updateProduct(e) ;
    }
    else if(e.target.name == "deleteBtn") {
        deleteProduct(e) ;
    }
})

function displayProducts(productsToDisplay) {
    productList.innerHTML = "" ;

    if (productsToDisplay.length === 0) {
        productList.innerHTML = `
            <div style="padding: 2rem; color: #666;">
                No products found.
            </div>`;
        return;
    }

    let table = document.createElement("table") ;
    table.style.width = "100%"

    let tr = document.createElement("tr")
    tr.innerHTML = `
                <th >Select</th>
                <th >Name</th>
                <th >Code</th>
                <th >Type</th>
                <th >Price</th>
                <th >Quantity</th>                
                <th >Image</th>                
                <th >Edit</th>                
                <th >Delete</th> `
    
    table.appendChild(tr);
    for(product of productsToDisplay) {
        let tr = document.createElement("tr")
        tr.innerHTML = `
                    <td name="product_checkbox">
                        <input type="checkbox"></input>
                    </td>
                    <td name="name">${product.name}</td>
                    <td name="code">${product.code}</td>
                    <td name="type">${product.type}</td>
                    <td name="price">&#8377 ${product.price}</td>
                    <td name="quantity">${product.quantity}</td>
                    <td name="product_img">
                    <img src="${product.src}" alt="product_img"/>
                    </td>
                    <td >
                        <button name="updateBtn" id="updateBtn">edit</button>
                    </td>
                    <td>
                        <button name="deleteBtn" id="deleteBtn">delete</button>
                    </td>
                `
        tr.setAttribute("id" , product.id ) ;
        table.appendChild(tr);
    }
    productList.appendChild(table);
}

function updateProduct(e) {
    //route to update product page along with this product details 
    let id = e.target.closest("tr").getAttribute("id") ;
   
    // Talk to the parent to change the view
    const targetUrl = `updateProduct.html?id=${id}`;
    window.parent.navigateTo(targetUrl);

}

function deleteProduct(e) {
    let flag = confirm("do you want to delete this product?⚠️");
    if(!flag) return ;
    let id = e.target.closest("tr").getAttribute("id") ;
    products = products.filter((p)=>{
        if(p.id != id) return p ;
    })
    saveToDB() ;
    displayProducts(products);
}

function saveToDB() {
    localStorage.setItem("products" , JSON.stringify(products));
}


let searchBar = document.querySelector("#search-bar") ;

searchBar.addEventListener("input" , function(e) {
    let query = e.target.value.toLowerCase().trim() ;

    let filteredProducts = products.filter((p) => {
        return (p.name.toLowerCase().includes(query) || p.code.includes(query)) ;           
    })

    displayProducts(filteredProducts);
})
