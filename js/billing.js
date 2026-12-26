
let products = getProducts();
let cart = [];
let selectedProduct = null;
let lastInvoice = null;


// Load last invoice after refreshing
function loadLastInvoice() {
    let invoices = getInvoices();

    if (invoices.length > 0) {
        lastInvoice = invoices[invoices.length - 1];

        let printButton = document.getElementById("printBillButton");

        if (printButton) {
            printButton.style.display = "inline-block";
        }
    }
}


// Show all available products
function showAvailableProducts(search = "") {

    products = getProducts();

    let box = document.getElementById("availableProducts");

    if (!box) return;

    box.innerHTML = "";

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    filtered.forEach(p => {

        let disabled = p.stock <= 0;

        box.innerHTML += `
            <div class="product"
                 style="${disabled ? 'opacity:0.5; cursor:not-allowed;' : ''}"
                 ${disabled ? '' : `onclick="selectProduct(${p.id})"`}>

                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: <b>${money(p.price)}</b></p>
                <p>Stock: ${p.stock}</p>
                <p>GST: ${p.gst}%</p>

                ${disabled
                    ? '<span class="status out">Out of Stock</span>'
                    : '<span class="status good">Available</span>'}

            </div>
        `;
    });

    if (!filtered.length) {
        box.innerHTML = "No products found.";
    }
}


// Select product
function selectProduct(id) {

    products = getProducts();

    selectedProduct = products.find(p => p.id === id);

    if (!selectedProduct || selectedProduct.stock <= 0) return;

    document.getElementById("selectedName").value =
        selectedProduct.name;

    document.getElementById("selectedPrice").value =
        selectedProduct.price;

    document.getElementById("selectedGST").value =
        selectedProduct.gst + "%";

    document.getElementById("availableStock").value =
        selectedProduct.stock;

    document.getElementById("quantity").value = 1;

    document.getElementById("quantityMessage").innerText =
        "1 item selected";
}


// Increase or decrease quantity
function changeQuantity(change) {

    if (!selectedProduct) {
        alert("Please select a product first.");
        return;
    }

    let quantityInput = document.getElementById("quantity");

    let quantity = Number(quantityInput.value);
    let newQuantity = quantity + change;

    if (newQuantity < 1) return;

    let existing = cart.find(item =>
        item.id === selectedProduct.id
    );

    let alreadyAdded = existing ? existing.qty : 0;

    if (newQuantity + alreadyAdded > selectedProduct.stock) {

        alert("Only " +
            (selectedProduct.stock - alreadyAdded) +
            " more items can be added!");

        return;
    }

    quantityInput.value = newQuantity;

    document.getElementById("quantityMessage").innerText =
        newQuantity + " item(s) selected";
}


// Add product to cart
document.getElementById("addButton").addEventListener("click", function() {

    if (!selectedProduct) {
        alert("Please select a product first.");
        return;
    }

    let quantity = Number(
        document.getElementById("quantity").value
    );

    if (!Number.isInteger(quantity) || quantity <= 0) {
        alert("Enter a valid quantity.");
        return;
    }

    products = getProducts();

    let currentProduct = products.find(p =>
        p.id === selectedProduct.id
    );

    if (!currentProduct || currentProduct.stock <= 0) {
        alert("Product is out of stock!");
        return;
    }

    let existing = cart.find(item =>
        item.id === selectedProduct.id
    );

    let alreadyAdded = existing ? existing.qty : 0;

    if (quantity + alreadyAdded > currentProduct.stock) {
        alert("Not enough stock available!");
        return;
    }

    if (existing) {

        existing.qty += quantity;

    } else {

        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: Number(selectedProduct.price),
            gst: Number(selectedProduct.gst),
            qty: quantity
        });
    }

    showCart();
});


// Display cart and calculate GST
function showCart() {

    let list = document.getElementById("cartList");

    if (!list) return;

    list.innerHTML = "";

    let subtotal = 0;
    let totalTax = 0;

    cart.forEach(item => {

        let amount = item.price * item.qty;
        let tax = amount * item.gst / 100;
        let total = amount + tax;

        subtotal += amount;
        totalTax += tax;

        list.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${money(item.price)}</td>
                <td>${item.qty}</td>
                <td>${item.gst}%</td>
                <td>${money(tax)}</td>
                <td>${money(total)}</td>
                <td>
                    <button class="delete-btn"
                        onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    if (!cart.length) {

        list.innerHTML = `
            <tr>
                <td colspan="7">No products added yet.</td>
            </tr>
        `;
    }

    document.getElementById("subtotal").innerText =
        money(subtotal);

    document.getElementById("tax").innerText =
        money(totalTax);

    document.getElementById("grandTotal").innerText =
        money(subtotal + totalTax);
}


// Remove item from cart
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    showCart();
}


// Clear cart
function clearCart() {

    cart = [];
    selectedProduct = null;

    document.getElementById("selectedName").value = "";
    document.getElementById("selectedPrice").value = "";
    document.getElementById("selectedGST").value = "";
    document.getElementById("availableStock").value = "";
    document.getElementById("quantity").value = 1;

    document.getElementById("quantityMessage").innerText =
        "Select a product to start.";

    showCart();
}


// Generate invoice and update stock
document.getElementById("generateButton").addEventListener("click", function() {

    let customer = document.getElementById("customer").value.trim();
    let mobile = document.getElementById("mobile").value.trim();

    if (!customer) {
        alert("Please enter customer name.");
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!cart.length) {
        alert("Please add products to the bill.");
        return;
    }

    products = getProducts();

    // Check stock again before generating invoice
    for (let item of cart) {

        let product = products.find(p => p.id === item.id);

        if (!product || product.stock < item.qty) {
            alert("Stock changed for " + item.name +
                ". Please refresh the bill.");
            return;
        }
    }

    // Calculate totals
    let subtotal = 0;
    let totalTax = 0;

    cart.forEach(item => {

        let amount = item.price * item.qty;
        let tax = amount * item.gst / 100;

        subtotal += amount;
        totalTax += tax;
    });

    let total = subtotal + totalTax;

    // Create invoice
    let invoice = {

        id: "INV-" + Date.now(),

        customer: customer,

        mobile: mobile,

        date: new Date().toLocaleDateString("en-IN"),

        items: cart.map(item => {

            let amount = item.price * item.qty;
            let tax = amount * item.gst / 100;

            return {
                name: item.name,
                price: item.price,
                gst: item.gst,
                quantity: item.qty,
                tax: tax,
                total: amount + tax
            };
        }),

        subtotal: subtotal,
        tax: totalTax,
        total: total
    };

    // Save invoice
    let invoices = getInvoices();

    invoices.push(invoice);

    saveInvoices(invoices);

    // Keep invoice for printing
    lastInvoice = invoice;

    // Update stock
    cart.forEach(item => {

        let product = products.find(p => p.id === item.id);

        product.stock -= item.qty;
    });

    saveProducts(products);

    // Refresh products
    showAvailableProducts();

    // Show Print Bill button
    document.getElementById("printBillButton").style.display =
        "inline-block";

    // Clear cart
    clearCart();

    alert("Invoice generated successfully! Click Print Bill to print.");

});


// Print Bill
function printBill() {

    if (!lastInvoice) {
        alert("Please generate an invoice first.");
        return;
    }

    let printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print the bill.");
        return;
    }

    let invoice = lastInvoice;

    printWindow.document.write(`

        <!DOCTYPE html>
        <html>
        <head>

            <title>StockMate Bill</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #222;
                }

                .bill {
                    max-width: 750px;
                    margin: auto;
                }

                h2, .center {
                    text-align: center;
                }

                .details {
                    margin-top: 25px;
                    line-height: 1.8;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 12px;
                    text-align: center;
                }

                th {
                    background: #e8f5ee;
                }

                .total {
                    text-align: right;
                    margin-top: 25px;
                    line-height: 1.8;
                }

                .thank {
                    text-align: center;
                    margin-top: 40px;
                    color: #21865c;
                    font-weight: bold;
                }

                @media print {
                    body {
                        padding: 10px;
                    }

                    button {
                        display: none;
                    }
                }

            </style>

        </head>

        <body>

            <div class="bill">

                <h2>STOCKMATE STORE</h2>

                <p class="center">INVOICE / BILL</p>

                <hr>

                <div class="details">

                    <b>Invoice Number:</b> ${invoice.id}<br>

                    <b>Date:</b> ${invoice.date}<br>

                    <b>Customer Name:</b> ${invoice.customer}<br>

                    <b>Mobile Number:</b> ${invoice.mobile}

                </div>

                <table>

                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>GST</th>
                        <th>Total</th>
                    </tr>

                    ${invoice.items.map(item => `

                        <tr>

                            <td>${item.name}</td>

                            <td>₹${Number(item.price).toFixed(2)}</td>

                            <td>${item.quantity}</td>

                            <td>${item.gst}%</td>

                            <td>₹${Number(item.total).toFixed(2)}</td>

                        </tr>

                    `).join("")}

                </table>

                <div class="total">

                    <p>
                        Subtotal:
                        ₹${Number(invoice.subtotal).toFixed(2)}
                    </p>

                    <p>
                        GST:
                        ₹${Number(invoice.tax).toFixed(2)}
                    </p>

                    <h2>
                        Grand Total:
                        ₹${Number(invoice.total).toFixed(2)}
                    </h2>

                </div>

                <hr>

                <p class="thank">
                    Thank you for shopping with us!
                </p>

            </div>

            <script>

                window.onload = function() {
                    window.print();
                };

            <\/script>

        </body>
        </html>

    `);

    printWindow.document.close();
}


// Search products
document.getElementById("productSearch").addEventListener("input", function() {

    showAvailableProducts(this.value);

});


// Initial display
loadLastInvoice();
showAvailableProducts();
showCart();
