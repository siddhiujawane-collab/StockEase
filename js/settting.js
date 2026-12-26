
// Load saved settings when page opens

function loadSettings() {

    document.getElementById("storeName").value =
        localStorage.getItem("storeName") || "StockMate Store";

    document.getElementById("ownerName").value =
        localStorage.getItem("ownerName") || "";

    document.getElementById("storeMobile").value =
        localStorage.getItem("storeMobile") || "";

    document.getElementById("storeEmail").value =
        localStorage.getItem("storeEmail") || "";

    document.getElementById("storeAddress").value =
        localStorage.getItem("storeAddress") || "";

    document.getElementById("gstin").value =
        localStorage.getItem("gstin") || "";

    document.getElementById("defaultGST").value =
        localStorage.getItem("defaultGST") || "5";

    document.getElementById("invoicePrefix").value =
        localStorage.getItem("invoicePrefix") || "INV";

    document.getElementById("stockLimit").value =
        localStorage.getItem("stockLimit") || "5";

    document.getElementById("accountUsername").value =
        localStorage.getItem("accountUsername") || "Admin";
}


// Save all store settings

function saveSettings() {

    let storeName = document.getElementById("storeName").value.trim();

    if (!storeName) {
        alert("Please enter store name.");
        return;
    }

    localStorage.setItem("storeName", storeName);
    localStorage.setItem("ownerName",
        document.getElementById("ownerName").value);

    localStorage.setItem("storeMobile",
        document.getElementById("storeMobile").value);

    localStorage.setItem("storeEmail",
        document.getElementById("storeEmail").value);

    localStorage.setItem("storeAddress",
        document.getElementById("storeAddress").value);

    localStorage.setItem("gstin",
        document.getElementById("gstin").value);

    localStorage.setItem("defaultGST",
        document.getElementById("defaultGST").value);

    localStorage.setItem("invoicePrefix",
        document.getElementById("invoicePrefix").value.trim() || "INV");

    localStorage.setItem("stockLimit",
        document.getElementById("stockLimit").value);

    document.getElementById("settingMessage").innerText =
        "All settings saved successfully!";
}


// Save account settings

function saveAccount() {

    let username =
        document.getElementById("accountUsername").value.trim();

    let password =
        document.getElementById("accountPassword").value;

    if (!username) {
        alert("Please enter username.");
        return;
    }

    localStorage.setItem("accountUsername", username);

    if (password) {
        localStorage.setItem("accountPassword", password);
    }

    document.getElementById("accountPassword").value = "";

    document.getElementById("accountMessage").innerText =
        "Account settings saved successfully!";
}


// Download products and invoices backup

function exportData() {

    let backup = {
        storeSettings: {
            storeName: localStorage.getItem("storeName"),
            ownerName: localStorage.getItem("ownerName"),
            storeMobile: localStorage.getItem("storeMobile"),
            storeEmail: localStorage.getItem("storeEmail"),
            storeAddress: localStorage.getItem("storeAddress"),
            gstin: localStorage.getItem("gstin")
        },

        products: getProducts(),
        invoices: getInvoices()
    };

    let file = new Blob(
        [JSON.stringify(backup, null, 4)],
        { type: "application/json" }
    );

    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "StockMate_Backup.json";

    link.click();

    URL.revokeObjectURL(link.href);
}


// Reset sample data

function resetData() {

    if (!confirm(
        "This will delete all products and invoices. Continue?"
    )) {
        return;
    }

    localStorage.removeItem("products");
    localStorage.removeItem("invoices");

    alert("Sample data restored successfully!");

    window.location.href = "index.html";
}


// Run when page loads

loadSettings();
