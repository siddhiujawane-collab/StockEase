
// Get saved invoices
let invoices = getInvoices();


// Display all invoices
function displayInvoices(search = "") {

    // Get latest invoice data
    invoices = getInvoices();

    let list = document.getElementById("invoiceList");

    if (!list) return;

    list.innerHTML = "";

    let filtered = invoices.filter(bill =>

        String(bill.id || "").toLowerCase().includes(search.toLowerCase()) ||

        String(bill.customer || "").toLowerCase().includes(search.toLowerCase())

    );


    // Display latest invoices first
    filtered.slice().reverse().forEach(bill => {

        list.innerHTML += `

            <tr>

                <td>${bill.id}</td>

                <td>${bill.customer}</td>

                <td>${bill.mobile || "-"}</td>

                <td>${bill.date}</td>

                <td>${money(bill.tax)}</td>

                <td><b>${money(bill.total)}</b></td>

                <td>

                    <button onclick="viewInvoice('${bill.id}')">
                        View Bill
                    </button>

                </td>

            </tr>

        `;

    });


    if (!filtered.length) {

        list.innerHTML = `
            <tr>
                <td colspan="7">No invoices found.</td>
            </tr>
        `;

    }

}


// Update invoice summary
function updateSummary() {

    invoices = getInvoices();

    // Total invoices
    document.getElementById("totalInvoices").innerText =
        invoices.length;


    // Total revenue
    let revenue = invoices.reduce((sum, bill) => {

        return sum + Number(bill.total || 0);

    }, 0);


    document.getElementById("totalRevenue").innerText =
        money(revenue);

}


// View invoice
function viewInvoice(id) {

    invoices = getInvoices();

    let bill = invoices.find(b => String(b.id) === String(id));

    if (!bill) {

        alert("Invoice not found.");

        return;

    }


    let rows = "";


    bill.items.forEach(item => {

        let quantity = Number(item.quantity ?? item.qty ?? 0);

        let amount = Number(item.price) * quantity;

        let tax = item.tax !== undefined

            ? Number(item.tax)

            : amount * Number(item.gst) / 100;

        let total = item.total !== undefined

            ? Number(item.total)

            : amount + tax;


        rows += `

            <tr>

                <td>${item.name}</td>

                <td>${money(item.price)}</td>

                <td>${quantity}</td>

                <td>${item.gst}%</td>

                <td>${money(tax)}</td>

                <td>${money(total)}</td>

            </tr>

        `;

    });


    // Display invoice details
    document.getElementById("invoiceContent").innerHTML = `

        <div style="text-align:center; margin-bottom:25px;">

            <h1 style="color:#176b4c;">
                STOCKMATE STORE
            </h1>

            <p>Inventory & Billing Management</p>

            <h2 style="margin-top:15px;">
                TAX INVOICE
            </h2>

        </div>


        <hr><br>


        <div style="display:flex; justify-content:space-between; gap:20px;">

            <div>

                <b>Bill To:</b>

                <p>${bill.customer}</p>

                <p>Mobile: ${bill.mobile || "-"}</p>

            </div>


            <div>

                <b>Invoice Number:</b>

                <p>${bill.id}</p>

                <br>

                <b>Date:</b>

                <p>${bill.date}</p>

            </div>

        </div>


        <br>


        <table>

            <thead>

                <tr>

                    <th>Product</th>

                    <th>Price</th>

                    <th>Quantity</th>

                    <th>GST</th>

                    <th>Tax</th>

                    <th>Total</th>

                </tr>

            </thead>


            <tbody>

                ${rows}

            </tbody>

        </table>


        <div class="invoice-total">

            <p>
                Subtotal:
                <span>${money(bill.subtotal)}</span>
            </p>


            <p>
                Total GST:
                <span>${money(bill.tax)}</span>
            </p>


            <h2>
                Grand Total:
                <span>${money(bill.total)}</span>
            </h2>

        </div>


        <br>


        <p style="text-align:center;">
            Thank you for shopping with us!
        </p>

    `;


    // Show invoice details section
    document.getElementById("invoiceDetails").style.display =
        "block";


    // Scroll to invoice
    document.getElementById("invoiceDetails").scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// Close invoice details
function closeInvoice() {

    document.getElementById("invoiceDetails").style.display =
        "none";

}


// Search invoices
document.getElementById("searchInvoice").addEventListener("input", function() {

    displayInvoices(this.value);

});


// Initial display
updateSummary();

displayInvoices();
