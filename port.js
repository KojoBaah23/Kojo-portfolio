   // Portfolio dynamic data
    const portfolioItems = [
        { title: "Nebula Bank — Rebrand", category: "branding", icon: "fas fa-building", tag: "Brand identity", desc: "Full identity system & asset roll-out" },
        { title: "Flux Dashboard", category: "uiux", icon: "fas fa-chart-pie", tag: "UI/UX design", desc: "SaaS analytics platform with micro-interactions" },
        { title: "Helix Motion Reel", category: "motion", icon: "fas fa-play-circle", tag: "Motion design", desc: "3D animated brand intro for tech conference" },
        { title: "Bloom Cosmetics", category: "branding", icon: "fas fa-leaf", tag: "Visual identity", desc: "Eco-luxury packaging + digital assets" },
        { title: "Fintech Suite App", category: "uiux", icon: "fas fa-mobile-alt", tag: "Product design", desc: "Cross-platform mobile banking experience" },
        { title: "Metaverse Activation", category: "motion", icon: "fas fa-vr-cardboard", tag: "Motion graphics", desc: "Immersive 360° launch film" },
    ];

    const container = document.getElementById('portfolioContainer');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderPortfolio(category) {
        const filtered = category === 'all' ? portfolioItems : portfolioItems.filter(item => item.category === category);
        container.innerHTML = filtered.map(item => `
            <div class="portfolio-item" data-category="${item.category}">
                <div class="portfolio-img"><i class="${item.icon}" style="font-size: 3.5rem;"></i></div>
                <div class="portfolio-info">
                    <span class="portfolio-tag">${item.tag}</span>
                    <h4>${item.title}</h4>
                    <p style="color: #4b5563; margin-top: 0.4rem;">${item.desc}</p>
                </div>
            </div>
        `).join('');
    }

    renderPortfolio('all');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderPortfolio(category);
        });
    });