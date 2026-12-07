document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggleGalleryBtn');
    const galleryWrapper = document.getElementById('galleryWrapper');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const contactFull = document.querySelector('.nav-controls a.btn');
    const form = document.querySelector('form');

    navLinks.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link || !navLinks.contains(link)) return;

        const target = document.querySelector(link.hash);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });

    contactFull.addEventListener('click', (e) => {
        const target = document.querySelector('#kontakt');
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });

    toggleBtn.addEventListener('click', () => {
        const isOpen = galleryWrapper.classList.contains('open');

        if (!isOpen) {
            galleryWrapper.classList.add('open');
            toggleBtn.textContent = 'Skrýt galerii';
            galleryWrapper.previousElementSibling.scrollIntoView({ behavior: 'smooth' });
        } else {
            galleryWrapper.classList.remove('open');
            toggleBtn.textContent = 'Otevřít celou galerii';
            galleryWrapper.previousElementSibling.scrollIntoView({ behavior: 'smooth' });
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Zavření menu po výběru položky
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(this);
        await fetch("https://discord.com/api/webhooks/1579512765020635207/9BTPGHHiLKFIdEwPaRF-7J4KKHFNSLWrWGIORIM91HCvHmqPoBwaY0HdQFFHXl4u9_u4", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ formData.entries() })
        });
        alert("Odesláno");
        if (response.ok) {
            console.log("Message sent successfully");
        } else {
            console.error(`Error: ${response.status} ${response.statusText}`);
        }
    });
});
