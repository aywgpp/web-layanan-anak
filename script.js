// ================= PAGE TRANSITION =================
function goTo(url) {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = url;
    }, 200);
}

// efek masuk halaman
window.addEventListener("load", () => {
    document.body.classList.remove("fade-out");

    if (location.href.includes("laporan.html")) {
        if (localStorage.getItem("login") !== "true") {
            alert("Silakan login dulu");
            goTo("login.html");
        } else {
            tampilkanLaporan();
        }
    }
});


// ================= REGISTER =================
function register() {
    let u = document.getElementById("regUser").value;
    let p = document.getElementById("regPass").value;

    if (!u || !p) {
        alert("Isi semua data!");
        return;
    }

    localStorage.setItem("user", JSON.stringify({
        username: u,
        password: p
    }));

    alert("Daftar berhasil");
    goTo("login.html");
}


// ================= LOGIN =================
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    let data = JSON.parse(localStorage.getItem("user"));

    if (data && u === data.username && p === data.password) {
        localStorage.setItem("login", "true");

        goTo("home.html"); // 🔥 sekarang masuk HOME dulu
    } else {
        alert("Login gagal");
    }
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("login");
    goTo("index.html"); // balik ke landing page
}

// ================= KIRIM LAPORAN =================
function kirimLaporan() {
    let data = JSON.parse(localStorage.getItem("laporan")) || [];

    data.push({
        nama: document.getElementById("nama").value || "Anonim",
        jenis: document.getElementById("jenis").value,
        deskripsi: document.getElementById("deskripsi").value
    });

    localStorage.setItem("laporan", JSON.stringify(data));

    document.getElementById("deskripsi").value = "";

    tampilkanLaporan();
}


// ================= TAMPIL LAPORAN =================
function tampilkanLaporan() {
    let data = JSON.parse(localStorage.getItem("laporan")) || [];
    let list = document.getElementById("listLaporan");
    let filter = document.getElementById("filter")?.value || "Semua";

    list.innerHTML = "";

    let hasil = data.filter(i => filter === "Semua" || i.jenis === filter);

    hasil.forEach((item, index) => {
        list.innerHTML += `
            <div class="card">
                <b>${item.nama}</b> - ${item.jenis}
                <p>${item.deskripsi}</p>
                <button onclick="hapusLaporan(${index})">Hapus</button>
            </div>
        `;
    });

    updateDashboard(data);
}


// ================= DASHBOARD =================
function updateDashboard(data) {
    let bullying = data.filter(i => i.jenis === "Bullying").length;
    let kekerasan = data.filter(i => i.jenis === "Kekerasan").length;
    let mental = data.filter(i => i.jenis === "Kesehatan Mental").length;

    document.getElementById("total").innerText = data.length;
    document.getElementById("bullying").innerText = bullying;
    document.getElementById("kekerasan").innerText = kekerasan;
    document.getElementById("mental").innerText = mental;
}


// ================= HAPUS LAPORAN =================
function hapusLaporan(index) {
    let data = JSON.parse(localStorage.getItem("laporan")) || [];

    data.splice(index, 1);

    localStorage.setItem("laporan", JSON.stringify(data));

    tampilkanLaporan();
}

function toggleSidebar() {
    let sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("hide");
}

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("hide");
}

function showRegister() {
    document.getElementById("authWrapper").classList.add("register-mode");
}

function showLogin() {
    document.getElementById("authWrapper").classList.remove("register-mode");
}