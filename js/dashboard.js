
// Get products and invoices
let products = getProducts();
let invoices = getInvoices();


// Username
let userName = localStorage.getItem("userName") || "Admin";

document.getElementById("userName").innerText = userName;


// Dashboard calculations

// Total sales
let totalSales = invoices.reduce((sum, bill) => {
    return sum + Number(bill.total || 0);
}, 0);

document.getElementById("sales").innerText = money(totalSales);


// Total products
document.getElementById("products").innerText = products.length;


// Total invoices
document.getElementById("bills").innerText = invoices.length;


// Low stock products
let lowProducts = products.filter(p => Number(p.stock) <= 5);

document.getElementById("lowStock").innerText =
    lowProducts.length;


// Recent invoices
let recent = invoices.slice().reverse().slice(0, 5);

let recentHTML = "";

recent.forEach(bill => {

    recentHTML += `
        <tr>
            <td>${bill.id}</td>
            <td>${bill.customer}</td>
            <td>${bill.date}</td>
            <td>${money(Number(bill.total || 0))}</td>
        </tr>
    `;
});

document.getElementById("recentInvoices").innerHTML =
    recentHTML ||
    `<tr><td colspan="4">No invoices available.</td></tr>`;


// Detailed stock list
let stockHTML = "";

lowProducts.forEach(p => {

    let status = Number(p.stock) === 0

        ? `<span class="status out">Out of Stock</span>`

        : `<span class="status low">Low Stock</span>`;

    stockHTML += `
        <tr>

            <td>${p.name}</td>

            <td>${p.category}</td>

            <td>
                <b>${p.stock} items remaining</b>
            </td>

            <td>${status}</td>

        </tr>
    `;
});

document.getElementById("stockAlerts").innerHTML =
    stockHTML ||
    `<tr><td colspan="4">All products have sufficient stock.</td></tr>`;


// Click low stock card
function showLowStock() {

    let section = document.getElementById("lowStockSection");

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}
