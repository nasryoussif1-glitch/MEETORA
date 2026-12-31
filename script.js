// ADMIN SETTINGS
const ADMIN_PASSWORD = "MEETORA2026";

// SAMPLE DATA
let data = JSON.parse(localStorage.getItem("meetoraData")) || [
    {
        id: 1,
        title: "Welcome to MEETORA",
        category: "General",
        description: "مرحباً بك في منصة MEETORA."
    },
    {
        id: 2,
        title: "Discover New Things",
        category: "Discover",
        description: "اكتشف أحدث المعلومات والبيانات."
    },
    {
        id: 3,
        title: "Connect With Us",
        category: "Community",
        description: "منصة تجمع البيانات في مكان واحد."
    }
];

function saveData() {
    localStorage.setItem("meetoraData", JSON.stringify(data));
}

// DISPLAY DATA
function displayData() {

    const grid = document.getElementById("dataGrid");

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    grid.innerHTML = "";

    const filtered = data.filter(item =>
        item.title.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        grid.innerHTML = "<p>لا توجد بيانات مطابقة للبحث.</p>";
        return;
    }

    filtered.forEach(item => {

        grid.innerHTML += `
            <div class="data-card">

                <small>${item.category}</small>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>
        `;

    });

}

// LOGIN
function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function login() {

    const password = document.getElementById("adminPassword").value;

    if (password === ADMIN_PASSWORD) {

        sessionStorage.setItem("meetoraAdmin", "true");

        closeLogin();

        document.getElementById("dashboard").style.display = "block";

        updateDashboard();

    } else {

        document.getElementById("loginError").innerText =
            "كلمة المرور غير صحيحة!";

    }

}

// LOGOUT
function logout() {

    sessionStorage.removeItem("meetoraAdmin");

    document.getElementById("dashboard").style.display = "none";

}

// ADD DATA
function addData() {

    const title = document.getElementById("dataTitle").value.trim();

    const category = document.getElementById("dataCategory").value.trim();

    const description = document.getElementById("dataDescription").value.trim();

    if (!title || !category || !description) {

        alert("من فضلك أكمل جميع البيانات.");

        return;

    }

    const newData = {

        id: Date.now(),

        title: title,

        category: category,

        description: description

    };

    data.unshift(newData);

    saveData();

    document.getElementById("dataTitle").value = "";

    document.getElementById("dataCategory").value = "";

    document.getElementById("dataDescription").value = "";

    updateDashboard();

    displayData();

    alert("تمت إضافة البيانات بنجاح!");

}

// DELETE DATA
function deleteData(id) {

    if (!confirm("هل تريد حذف هذه البيانات؟")) return;

    data = data.filter(item => item.id !== id);

    saveData();

    updateDashboard();

    displayData();

}

// DASHBOARD UPDATE
function updateDashboard() {

    document.getElementById("totalData").innerText = data.length;

    const categories = new Set(data.map(item => item.category));

    document.getElementById("totalCategories").innerText =
        categories.size;

    const adminData = document.getElementById("adminData");

    adminData.innerHTML = "";

    data.forEach(item => {

        adminData.innerHTML += `

            <div class="admin-item">

                <div>
                    <strong>${escapeHTML(item.title)}</strong>
                    <p>${escapeHTML(item.category)}</p>
                </div>

                <button class="delete-btn"
                onclick="deleteData(${item.id})">
                    حذف
                </button>

            </div>

        `;

    });

}

// PREVENT HTML INJECTION
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}

// INITIALIZE
displayData();

// RESTORE ADMIN SESSION
if (sessionStorage.getItem("meetoraAdmin") === "true") {

    document.getElementById("dashboard").style.display = "block";

    updateDashboard();

}