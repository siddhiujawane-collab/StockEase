
// Get saved products or create sample products
function getProducts() {

    let products;

    try {
        products = JSON.parse(localStorage.getItem("products"));
    } catch (error) {
        products = null;
    }

    if (!Array.isArray(products)) {

        products = [
            { id: 1, name: "Rice 5kg", category: "Grocery", price: 350, stock: 25, gst: 5 },
            { id: 2, name: "Cooking Oil 1L", category: "Grocery", price: 150, stock: 30, gst: 5 },
            { id: 3, name: "Sugar 1kg", category: "Grocery", price: 50, stock: 40, gst: 5 },
            { id: 4, name: "Soap", category: "Personal Care", price: 40, stock: 15, gst: 18 },
            { id: 5, name: "Shampoo", category: "Personal Care", price: 120, stock: 12, gst: 18 },
            { id: 6, name: "Notebook", category: "Stationery", price: 60, stock: 20, gst: 12 },
            { id: 7, name: "Pen Pack", category: "Stationery", price: 30, stock: 50, gst: 12 },
            { id: 8, name: "LED Bulb", category: "Electronics", price: 100, stock: 3, gst: 18 }
        ];

        saveProducts(products);
    }

    return products;
}


// Save products
function saveProducts(products) {

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );
}


// Get invoices
function getInvoices() {

    try {

        let invoices = JSON.parse(
            localStorage.getItem("invoices")
        );

        return Array.isArray(invoices) ? invoices : [];

    } catch (error) {

        return [];

    }
}


// Save invoices
function saveInvoices(invoices) {

    localStorage.setItem(
        "invoices",
        JSON.stringify(invoices)
    );
}


// Format money
function money(amount) {

    return "₹" + Number(amount || 0).toFixed(2);

}


// Shared sidebar
function showSidebar(activePage) {

    document.write(`

        <div class="sidebar">
<div class="logo">
    <img src="assets/images/StockEase_Logo.png" alt="StockEase Logo">
    <p>Manage Smart. Grow Fast.</p>
</div>


            <p>MAIN MENU</p>


            <a href="index.html"
               class="${activePage === 'dashboard' ? 'active' : ''}">

               ▦ Dashboard

            </a>


            <a href="inventory.html"
               class="${activePage === 'inventory' ? 'active' : ''}">

               📦 Inventory

            </a>


            <a href="billing.html"
               class="${activePage === 'billing' ? 'active' : ''}">

               🧾 Create Bill

            </a>


            <a href="invoices.html"
               class="${activePage === 'invoices' ? 'active' : ''}">

               📄 Invoices

            </a>


            <p>ACCOUNT</p>


            <a href="profile.html"
               class="${activePage === 'profile' ? 'active' : ''}">

               👤 My Profile

            </a>


            <a href="settings.html"
               class="${activePage === 'settings' ? 'active' : ''}">

               ⚙ Settings

            </a>


        </div>

    `);

}
