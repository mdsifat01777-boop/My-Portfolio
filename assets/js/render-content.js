(function () {
    // Built-in fallback dataset matching assets/data/portfolio.json
    // Ensures the website works 100% even if offline, opened as file://, or on slow networks.
    const DEFAULT_DATA = {
        site: {
            name: "Md. Sifat",
            hero_badge: "Available for hire & collaboration",
            hero_heading: "Hi, I'm",
            hero_heading_highlight: "Md. Sifat",
            hero_bio: "Motivated Computer Engineering student with hands-on experience in software development, IoT, and cybersecurity. Passionate about building practical applications that solve real-world problems.",
            hero_button_text: "See Resume",
            hero_photo_url: "assets/images/myprofile.png",
            primary_cta_link: "https://github.com/mdsifat01777-boop",
            resume_url: "#resume",
            contact_email: "mdsifatmahmud01777@gmail.com",
            contact_phone: "+880 1623584110",
            contact_address: "Dhaka, Bangladesh",
            footer_name: "Sifat",
            footer_copyright: "© 2026 Md. Sifat. Built with precision."
        },
        projects: [
            {
                id: "one-stop-service",
                title: "University One-Stop Service App",
                description: "All-in-one university platform with Blood Donation, Maintenance Reporting, Doctor Availability, Bus Schedule, and University News.",
                tag: "CAPSTONE",
                section: "engineering",
                link_url: null,
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "school",
                gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20",
                accent: "#00f0ff",
                technologies: ["Web App", "MySQL", "Auth", "UI/UX"]
            },
            {
                id: "iot-rickshaw",
                title: "Smart IoT Rickshaw Monitoring",
                description: "ESP32-based smart rickshaw prototype with real-time speed monitoring, crash detection, temperature monitoring, and Blynk IoT.",
                tag: "IoT",
                section: "engineering",
                link_url: null,
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "sensors",
                gradient: "from-teal-500/20 via-emerald-500/10 to-cyan-500/20",
                accent: "#10b981",
                technologies: ["ESP32", "Arduino IDE", "Blynk IoT", "Sensors"]
            },
            {
                id: "blood-donation",
                title: "Blood Donation Website",
                description: "Web application connecting blood donors with recipients, featuring fast blood-group search and emergency request broadcasting.",
                tag: "WEB",
                section: "engineering",
                link_url: null,
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "favorite",
                gradient: "from-rose-500/20 via-red-500/10 to-pink-500/20",
                accent: "#f43f5e",
                technologies: ["HTML5/CSS3", "JavaScript", "MySQL", "PHP"]
            },
            {
                id: "portfolio-website",
                title: "Personal Portfolio Website",
                description: "Ultra-responsive personal portfolio with refractive liquid glassmorphism, interactive particle canvas, and seamless navigation.",
                tag: "WEB",
                section: "engineering",
                link_url: "https://www.sifatzayan.me/",
                github_url: "https://github.com/mdsifat01777-boop/My-Portfolio",
                image_url: null,
                icon: "devices",
                gradient: "from-violet-500/20 via-purple-500/10 to-indigo-500/20",
                accent: "#8b5cf6",
                technologies: ["Tailwind CSS", "Glassmorphism", "JavaScript", "Vercel"]
            },
            {
                id: "open-source",
                title: "Open Source Contributions",
                description: "Actively contributing to open-source developer tooling, learning modern best practices, and building utilities for developers and peers.",
                tag: "COMMUNITY",
                section: "community",
                link_url: "https://github.com/mdsifat01777-boop",
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "terminal",
                gradient: "from-indigo-500/20 via-blue-500/10 to-cyan-500/20",
                accent: "#6366f1",
                technologies: ["Git", "GitHub", "Collaboration", "Open Source"]
            },
            {
                id: "student-developer",
                title: "Student Developer at BUBT",
                description: "Active Computer Engineering student collaborating on academic software initiatives, lab projects, and hardware/software integration prototypes.",
                tag: "ACADEMIC",
                section: "community",
                link_url: null,
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "groups",
                gradient: "from-cyan-500/20 via-sky-500/10 to-blue-500/20",
                accent: "#0ea5e9",
                technologies: ["Computer Engineering", "Peer Collaboration", "Mentorship"]
            },
            {
                id: "cybersecurity-enthusiast",
                title: "Cybersecurity & Ethical Hacking",
                description: "Practicing hands-on cybersecurity fundamentals, security vulnerability audits, SQL injection defenses, and Linux system security.",
                tag: "SECURITY",
                section: "community",
                link_url: null,
                github_url: "https://github.com/mdsifat01777-boop",
                image_url: null,
                icon: "shield",
                gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
                accent: "#10b981",
                technologies: ["Web Security", "OWASP Top 10", "Linux", "Ethical Hacking"]
            }
        ],
        skills: [
            {
                category: "Programming Languages",
                icon: "code",
                names: ["C++", "Java", "Python", "HTML5", "CSS3", "JavaScript"]
            },
            {
                category: "Web Development",
                icon: "web",
                names: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Responsive Design", "MySQL"]
            },
            {
                category: "IoT & Embedded Systems",
                icon: "memory",
                names: ["ESP32", "Arduino IDE", "Blynk IoT", "Sensors & Actuators", "OLED/LCD Displays", "Motor Control"]
            },
            {
                category: "Cybersecurity",
                icon: "security",
                names: ["SQL Injection", "XSS", "CSRF", "Command Injection", "Linux Fundamentals", "Network Security"]
            }
        ],
        social_links: [
            { label: "GitHub", url: "https://github.com/mdsifat01777-boop" },
            { label: "Facebook", url: "https://www.facebook.com/share/1DAqN7Vrz1/" },
            { label: "WhatsApp", url: "https://wa.me/8801623584110" },
            { label: "Instagram", url: "https://www.instagram.com/sifat_zayan?igsh=MWMxcWVhenR3aXhpZA==" }
        ]
    };

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    // Modern card rendering with tech visual thumbnails
    function renderCards(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map((p) => {
            const hasCustomImage = Boolean(p.image_url);
            const iconName = p.icon || 'code';
            const gradientClass = p.gradient || 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20';

            const thumbHtml = hasCustomImage
                ? `<img src="${escapeHtml(p.image_url)}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">`
                : `<div class="w-full h-full bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center p-3 text-center relative overflow-hidden group-hover:brightness-110 transition-all duration-300">
                    <div class="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg mb-2">
                        <span class="material-symbols-outlined text-primary-container text-2xl">${escapeHtml(iconName)}</span>
                    </div>
                    <span class="text-[11px] font-bold tracking-wider uppercase text-cyan-300/90">${escapeHtml(p.tag || 'PROJECT')}</span>
                   </div>`;

            const linkButtons = [];
            if (p.github_url) {
                linkButtons.push(`<a href="${escapeHtml(p.github_url)}" target="_blank" rel="noopener noreferrer" aria-label="View source of ${escapeHtml(p.title)}" class="liquid-glass-refractive liquid-glass-interactive bounce-feedback w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all" title="View Source"><i class="fa-brands fa-github text-sm"></i></a>`);
            }
            if (p.link_url) {
                linkButtons.push(`<a href="${escapeHtml(p.link_url)}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHtml(p.title)}" class="liquid-glass-refractive liquid-glass-interactive bounce-feedback w-9 h-9 rounded-full flex items-center justify-center text-cyan-400 hover:border-cyan-400/50 hover:brightness-125 transition-all" title="Open Link"><span class="material-symbols-outlined text-base">open_in_new</span></a>`);
            }

            const linksHtml = linkButtons.length
                ? `<div class="mt-auto flex justify-end gap-2 pt-2">${linkButtons.join('')}</div>`
                : '';

            const techPills = (p.technologies || []).map(t => 
                `<span class="px-2 py-0.5 rounded-md bg-white/[0.04] text-[11px] text-slate-400 border border-white/[0.06]">${escapeHtml(t)}</span>`
            ).join('');

            return `<div class="group min-w-[85vw] sm:min-w-[420px] max-w-[440px] liquid-glass-refractive liquid-glass-interactive bounce-feedback rounded-4xl p-5 flex gap-4 transition-all duration-300 hover:border-cyan-400/40" style="will-change: transform;">
                <div class="w-28 sm:w-32 shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 relative shadow-inner" style="aspect-ratio: 4/5;">
                    ${thumbHtml}
                </div>
                <div class="flex flex-col flex-1 min-w-0 py-0.5">
                    <div class="flex items-center gap-2 mb-1.5">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">${escapeHtml(p.tag || 'DEV')}</span>
                    </div>
                    <h3 class="font-headline-lg text-base sm:text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1 mb-1.5">${escapeHtml(p.title)}</h3>
                    <p class="font-body-sm text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 mb-2.5">${escapeHtml(p.description)}</p>
                    <div class="flex flex-wrap gap-1.5 mb-2">${techPills}</div>
                    ${linksHtml}
                </div>
            </div>`;
        }).join('');
    }

    function renderMarquee(skills) {
        const set1 = document.getElementById('marquee-set-1');
        const set2 = document.getElementById('marquee-set-2');
        if (!set1 || !set2) return;

        const allNames = skills.flatMap((g) => g.names);
        const pillsHtml = allNames.map((n) => `<div class="px-6 py-2.5 liquid-glass-refractive flex items-center gap-2.5 rounded-full hover:border-cyan-400/30 transition-all">
            <span class="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.6)]"></span>
            <span class="font-body-md text-sm text-slate-200 font-medium">${escapeHtml(n)}</span>
        </div>`).join('');

        set1.innerHTML = pillsHtml;
        set2.innerHTML = pillsHtml;
    }

    function renderSkills(groups) {
        const container = document.getElementById('skills-list');
        if (!container) return;

        container.innerHTML = groups.map((g) => `<div class="liquid-glass-refractive liquid-glass-interactive p-6 rounded-4xl group transition-all duration-300 hover:border-cyan-400/40">
            <div class="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                <span class="material-symbols-outlined text-cyan-400 text-2xl">${escapeHtml(g.icon)}</span>
            </div>
            <h3 class="font-headline-lg text-lg font-bold text-slate-100 mb-4 group-hover:text-cyan-300 transition-colors">${escapeHtml(g.category)}</h3>
            <div class="flex flex-wrap gap-2">
                ${g.names.map((n) => `<span class="px-3 py-1 rounded-full bg-white/[0.04] text-slate-300 text-xs border border-white/[0.06] hover:border-cyan-400/40 hover:text-cyan-300 transition-colors">${escapeHtml(n)}</span>`).join('')}
            </div>
        </div>`).join('');
    }

    const SOCIAL_ICON_MAP = [
        [/github/i, { type: 'fa', cls: 'fa-brands fa-github' }],
        [/linkedin/i, { type: 'fa', cls: 'fa-brands fa-linkedin-in' }],
        [/twitter|\bx\b/i, { type: 'fa', cls: 'fa-brands fa-x-twitter' }],
        [/instagram/i, { type: 'fa', cls: 'fa-brands fa-instagram' }],
        [/facebook/i, { type: 'fa', cls: 'fa-brands fa-facebook-f' }],
        [/youtube/i, { type: 'fa', cls: 'fa-brands fa-youtube' }],
        [/telegram/i, { type: 'fa', cls: 'fa-brands fa-telegram' }],
        [/discord/i, { type: 'fa', cls: 'fa-brands fa-discord' }],
        [/whatsapp/i, { type: 'fa', cls: 'fa-brands fa-whatsapp' }],
        [/mail|email/i, { type: 'material', name: 'mail' }],
    ];

    function iconForLabel(label) {
        const match = SOCIAL_ICON_MAP.find(([re]) => re.test(label || ''));
        return match ? match[1] : { type: 'material', name: 'language' };
    }

    function renderHeroSocialIcons(rows) {
        const container = document.getElementById('hero-social-icons');
        if (!container || !rows) return;

        container.innerHTML = rows.map((s) => {
            const icon = iconForLabel(s.label);
            const iconHtml = icon.type === 'fa'
                ? `<i class="${icon.cls}"></i>`
                : `<span class="material-symbols-outlined text-lg">${icon.name}</span>`;
            return `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}" class="w-11 h-11 liquid-glass-refractive liquid-glass-interactive bounce-feedback flex items-center justify-center rounded-full text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 shadow-md transition-all">
                ${iconHtml}
            </a>`;
        }).join('');
    }

    function renderSocialLinks(rows) {
        const container = document.getElementById('footer-social-links');
        if (!container || !rows) return;

        container.innerHTML = rows.map((s) => 
            `<a class="font-label-md text-slate-400 hover:text-cyan-400 transition-colors" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
        ).join('');
    }

    function applySiteContent(site) {
        if (!site) return;

        const photo = document.getElementById('hero-photo-img');
        if (photo && site.hero_photo_url) {
            photo.src = site.hero_photo_url;
        }

        const badge = document.getElementById('hero-badge-text');
        if (badge && site.hero_badge) badge.textContent = site.hero_badge;

        const heading = document.getElementById('hero-heading');
        if (heading && site.hero_heading) heading.textContent = site.hero_heading;

        const highlight = document.getElementById('hero-heading-highlight');
        if (highlight && site.hero_heading_highlight) highlight.textContent = site.hero_heading_highlight;

        const bio = document.getElementById('hero-bio');
        if (bio && site.hero_bio) bio.textContent = site.hero_bio;

        const footerName = document.getElementById('footer-name');
        if (footerName && site.footer_name) footerName.textContent = site.footer_name;

        const footerCopy = document.getElementById('footer-copyright');
        if (footerCopy && site.footer_copyright) footerCopy.textContent = site.footer_copyright;
    }

    // Initialize content from static JSON with immediate fallback
    async function initPortfolio() {
        let data = DEFAULT_DATA;
        try {
            const res = await fetch('assets/data/portfolio.json');
            if (res.ok) {
                const json = await res.json();
                if (json && json.projects && json.skills) {
                    data = json;
                }
            }
        } catch (_err) {
            // Silently use DEFAULT_DATA on any fetch failure
        }

        applySiteContent(data.site);

        const engineering = (data.projects || []).filter(p => p.section !== 'community');
        const community = (data.projects || []).filter(p => p.section === 'community');

        renderCards('projects-list', engineering.length ? engineering : DEFAULT_DATA.projects.filter(p => p.section !== 'community'));
        renderCards('community-list', community.length ? community : DEFAULT_DATA.projects.filter(p => p.section === 'community'));
        renderSkills(data.skills || DEFAULT_DATA.skills);
        renderMarquee(data.skills || DEFAULT_DATA.skills);
        renderHeroSocialIcons(data.social_links || DEFAULT_DATA.social_links);
        renderSocialLinks(data.social_links || DEFAULT_DATA.social_links);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolio);
    } else {
        initPortfolio();
    }
})();
