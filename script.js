// Menunggu seluruh dokumen selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

    // 1. Fitur Smooth Scroll untuk Navigasi
    const links = document.querySelectorAll('nav a, header a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Pastikan link memiliki tujuan anchor (#)
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. Interaksi saat Paket Sewa diklik
    const cards = document.querySelectorAll('.package-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const packageName = this.querySelector('h3').innerText;
            console.log("User tertarik pada: " + packageName);
            // Anda bisa menambahkan aksi seperti membuka popup atau langsung chat WA
        });
    });

    // 3. Efek sederhana pada Navbar saat di-scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('opacity-90');
        } else {
            navbar.classList.remove('opacity-90');
        }
    });

});