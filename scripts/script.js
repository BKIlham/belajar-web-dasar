const header = document.getElementById('navbar-container');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { // Kalau scroll lebih dari 50px
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.getElementById('nav-list');
    const navbar = document.getElementById('navbar-container');

    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');

        // Tambah/hapus class scrolled kalau menu aktif
        if (navList.classList.contains('active')) {
            navbar.classList.add('scrolled');
        } else {
            // Hanya hapus scrolled kalau posisi scroll masih di atas
            if (window.scrollY <= 50) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Event scroll normal
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            if (!navList.classList.contains('active')) {
                navbar.classList.remove('scrolled');
            }
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const aside = document.getElementById("aside-info");
    const toggleBtn = document.getElementById("toggle-aside");

    toggleBtn.addEventListener("click", () => {
        aside.classList.toggle("hidden");

        if (aside.classList.contains("hidden")) {
            toggleBtn.innerHTML = "<";
        } else {
            toggleBtn.innerHTML = ">";
        }
    });
});
