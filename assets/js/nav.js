(function () {
    const nav = document.querySelector('nav.fixed.liquid-glass-refractive');
    const indicator = document.getElementById('nav-indicator');
    const linksNav = document.getElementById('nav-links');
    if (!nav || !linksNav) return;

    const links = [...linksNav.querySelectorAll('a')];
    if (!links.length) return;

    function moveIndicator(target) {
        if (!target || !indicator || !nav) return;
        const rect = target.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        indicator.style.width = `${rect.width}px`;
        indicator.style.left = `${rect.left - navRect.left}px`;
        indicator.style.opacity = '1';
    }

    function setActiveLink(target) {
        if (!target) return;
        links.forEach(link => {
            link.classList.remove('text-cyan-400', 'font-bold');
            link.classList.add('text-slate-300');
        });
        target.classList.remove('text-slate-300');
        target.classList.add('text-cyan-400', 'font-bold');
    }

    let activeLink = links[0];
    let hovering = false;

    links.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            hovering = true;
            moveIndicator(e.target);
        });
        link.addEventListener('click', (e) => {
            activeLink = e.currentTarget;
            setActiveLink(activeLink);
            moveIndicator(activeLink);
        });
    });

    nav.addEventListener('mouseleave', () => {
        hovering = false;
        if (activeLink) moveIndicator(activeLink);
    });

    // Scroll spy
    const sections = links
        .map(link => {
            const href = link.getAttribute('href');
            return href && href.startsWith('#') ? document.querySelector(href) : null;
        })
        .filter(Boolean);

    if (sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const link = links.find(l => l.getAttribute('href') === `#${entry.target.id}`);
                if (!link) return;
                activeLink = link;
                setActiveLink(link);
                if (!hovering) moveIndicator(link);
            });
        }, { rootMargin: '-100px 0px -70% 0px' });

        sections.forEach(section => observer.observe(section));
    }

    window.addEventListener('scroll', () => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
        if (!atBottom) return;
        const lastLink = links[links.length - 1];
        if (activeLink !== lastLink) {
            activeLink = lastLink;
            setActiveLink(lastLink);
        }
        if (!hovering) moveIndicator(lastLink);
    }, { passive: true });

    setActiveLink(activeLink);
    setTimeout(() => moveIndicator(activeLink), 150);
})();
