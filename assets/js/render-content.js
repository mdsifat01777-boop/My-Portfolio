(function () {
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    // Modern clickable developer cards - NO photo preview, pure sleek code card
    function renderCards(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map((p) => {
            const githubUrl = p.github_url || 'https://github.com/mdsifat01777-boop';
            const langDotColor = p.language_color || '#00f0ff';
            const langName = p.language || 'Code';

            const techPills = (p.technologies || []).map(t => 
                `<span class="px-2.5 py-1 rounded-lg bg-white/[0.04] text-[11px] font-mono text-slate-300 border border-white/[0.08]">${escapeHtml(t)}</span>`
            ).join('');

            return `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" 
                class="group min-w-[85vw] sm:min-w-[380px] max-w-[420px] liquid-glass-refractive liquid-glass-interactive bounce-feedback rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(0,240,255,0.18)] cursor-pointer text-left no-underline block" 
                style="will-change: transform;">
                
                <div>
                    <!-- Card Top Header: Repo path + Tag -->
                    <div class="flex items-center justify-between gap-3 mb-4">
                        <div class="flex items-center gap-2 min-w-0">
                            <i class="fa-brands fa-github text-cyan-400 text-lg group-hover:scale-110 transition-transform"></i>
                            <span class="font-mono text-xs text-slate-400 group-hover:text-cyan-300 transition-colors truncate">${escapeHtml(p.repo_name || p.title)}</span>
                        </div>
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider uppercase bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 shrink-0">
                            ${escapeHtml(p.tag || 'REPO')}
                        </span>
                    </div>

                    <!-- Title -->
                    <h3 class="font-headline-lg text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2.5 flex items-center justify-between">
                        <span>${escapeHtml(p.title)}</span>
                        <span class="material-symbols-outlined text-base text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">north_east</span>
                    </h3>

                    <!-- Description -->
                    <p class="text-sm text-slate-400 leading-relaxed font-light mb-4 line-clamp-3">
                        ${escapeHtml(p.description)}
                    </p>
                </div>

                <div>
                    <!-- Technologies Pills -->
                    <div class="flex flex-wrap gap-1.5 mb-5 pt-1">
                        ${techPills}
                    </div>

                    <!-- Card Footer: Language indicator + Action Link -->
                    <div class="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-400">
                        <div class="flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${escapeHtml(langDotColor)}; box-shadow: 0 0 8px ${escapeHtml(langDotColor)}80;"></span>
                            <span class="text-slate-300 font-medium">${escapeHtml(langName)}</span>
                        </div>
                        <span class="text-cyan-400 font-medium flex items-center gap-1 group-hover:underline">
                            Open Repo <span class="material-symbols-outlined text-xs">arrow_forward</span>
                        </span>
                    </div>
                </div>
            </a>`;
        }).join('');
    }

    function renderMarquee(skills) {
        const set1 = document.getElementById('marquee-set-1');
        const set2 = document.getElementById('marquee-set-2');
        if (!set1 || !set2 || !skills) return;

        const allNames = skills.flatMap((g) => g.names);
        const pillsHtml = allNames.map((n) => `<div class="px-6 py-2.5 liquid-glass-refractive flex items-center gap-2.5 rounded-full hover:border-cyan-400/40 transition-all">
            <span class="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.7)]"></span>
            <span class="font-body-md text-sm text-slate-200 font-medium">${escapeHtml(n)}</span>
        </div>`).join('');

        set1.innerHTML = pillsHtml;
        set2.innerHTML = pillsHtml;
    }

    function renderSkills(groups) {
        const container = document.getElementById('skills-list');
        if (!container || !groups) return;

        container.innerHTML = groups.map((g) => `<div class="liquid-glass-refractive liquid-glass-interactive p-6 rounded-3xl group transition-all duration-300 hover:border-cyan-400/40 flex flex-col h-full">
            <div class="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                <span class="material-symbols-outlined text-cyan-400 text-2xl">${escapeHtml(g.icon)}</span>
            </div>
            <h3 class="font-headline-lg text-lg font-bold text-slate-100 mb-4 group-hover:text-cyan-300 transition-colors">${escapeHtml(g.category)}</h3>
            <div class="flex flex-wrap gap-2 mt-auto">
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

    async function initPortfolio() {
        try {
            const res = await fetch('assets/data/portfolio.json');
            if (res.ok) {
                const data = await res.json();
                if (data) {
                    applySiteContent(data.site);

                    const engineering = (data.projects || []).filter(p => p.section !== 'community');
                    const community = (data.projects || []).filter(p => p.section === 'community');

                    renderCards('projects-list', engineering);
                    renderCards('community-list', community);
                    renderSkills(data.skills);
                    renderMarquee(data.skills);
                    renderHeroSocialIcons(data.social_links);
                    renderSocialLinks(data.social_links);
                }
            }
        } catch (err) {
            console.warn('Using embedded portfolio data due to fetch error', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolio);
    } else {
        initPortfolio();
    }
})();
