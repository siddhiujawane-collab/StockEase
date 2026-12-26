
// Get saved products
let products = getProducts();


// Show all products
function showProducts(searchText = "") {

    // Get latest products
    products = getProducts();

    let list = document.getElementById("productList");

    if (!list) return;

    list.innerHTML = "";

    let filtered = products.filter(p =>

        p.name.toLowerCase().includes(searchText.toLowerCase()) ||

        p.category.toLowerCase().includes(searchText.toLowerCase())

    );


    filtered.forEach(p => {

        let status = Number(p.stock) === 0

            ? `<span class="status out">Out of Stock</span>`

            : Number(p.stock) <= 5

            ? `<span class="status low">Low Stock</span>`

            : `<span class="status good">Available</span>`;


        list.innerHTML += `

            <tr>

                <td>${p.id}</td>

                <td>${p.name}</td>

                <td>${p.category}</td>

                <td>${money(p.price)}</td>

                <td>${p.stock}</td>

                <td>${p.gst}%</td>

                <td>${status}</td>

                <td>

                    <button class="edit-btn"
                        onclick="editProduct(${p.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${p.id})">
                        Delete
                    </button>

                </td>

            </tr>

        `;

    });


    if (filtered.length === 0) {

        list.innerHTML = `
            <tr>
                <td colspan="8">No products found.</td>
            </tr>
        `;

    }

}


// Add new product
document.getElementById("productForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();

    let category = document.getElementById("category").value;

    let price = Number(document.getElementById("price").value);

    let stock = Number(document.getElementById("stock").value);

    let gst = Number(document.getElementById("gst").value);


    // Validation
    if (!name) {
        alert("Please enter product name.");
        return;
    }

    if (!category) {
        alert("Please select a category.");
        return;
    }

    if (!Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
        alert("Please enter a valid stock quantity.");
        return;
    }

    if (!Number.isFinite(gst) || gst < 0) {
        alert("Please enter a valid GST percentage.");
        return;
    }


    // Get latest products
    products = getProducts();


    // Create new product
    let product = {

        id: products.length

            ? Math.max(...products.map(p => Number(p.id))) + 1

            : 1,

        name: name,

        category: category,

        price: price,

        stock: stock,

        gst: gst

    };


    // Save product
    products.push(product);

    saveProducts(products);


    // Reset form
    this.reset();


    // Refresh product list
    showProducts(document.getElementById("search").value);


    // Success message
    let message = document.getElementById("message");

    message.innerText = "Product added successfully!";

    message.style.display = "block";


    setTimeout(() => {

        message.style.display = "none";

    }, 3000);

});


// Edit product
function editProduct(id) {

    products = getProducts();

    let product = products.find(p => p.id === id);

    if (!product) {
        alert("Product not found.");
        return;
    }


    // Edit name
    let name = prompt("Enter product name:", product.name);

    if (name === null) return;

    if (!name.trim()) {
        alert("Product name cannot be empty.");
        return;
    }


    // Edit price
    let price = prompt("Enter new price:", product.price);

    if (price === null) return;

    if (
        price.trim() === "" ||
        !Number.isFinite(Number(price)) ||
        Number(price) <= 0
    ) {

        alert("Enter a valid price.");

        return;

    }


    // Edit stock
    let stock = prompt("Enter new stock:", product.stock);

    if (stock === null) return;

    if (
        stock.trim() === "" ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
    ) {

        alert("Enter a valid stock quantity.");

        return;

    }


    // Edit GST
    let gst = prompt("Enter GST percentage:", product.gst);

    if (gst === null) return;

    if (
        gst.trim() === "" ||
        !Number.isFinite(Number(gst)) ||
        Number(gst) < 0
    ) {

        alert("Enter a valid GST percentage.");

        return;

    }


    // Update product
    product.name = name.trim();

    product.price = Number(price);

    product.stock = Number(stock);

    product.gst = Number(gst);


    // Save changes
    saveProducts(products);


    // Refresh list
    showProducts(document.getElementById("search").value);


    alert("Product updated successfully!");

}


// Delete product
function deleteProduct(id) {

    products = getProducts();

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }


    products = products.filter(p => p.id !== id);


    saveProducts(products);


    // Refresh list
    showProducts(document.getElementById("search").value);


    alert("Product deleted successfully!");

}


// Search products
document.getElementById("search").addEventListener("input", function() {

    showProducts(this.value);

});


// Initial display
showProducts();
