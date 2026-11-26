const workTabs = document.querySelectorAll('.work-tab');
const workPanels = document.querySelectorAll('.work-panel');

let switching = false;

workTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        const nextPanel = [...workPanels].find(p => p.dataset.panel === target);
        const activePanel = [...workPanels].find(p => !p.classList.contains('hidden'));

        if (switching || !nextPanel || activePanel === nextPanel) return;
        switching = true;

        workTabs.forEach(t => {
            const active = t === tab;
            t.classList.toggle('bg-gradient-to-r', active);
            t.classList.toggle('from-cyan-500', active);
            t.classList.toggle('to-blue-600', active);
            t.classList.toggle('text-white', active);
            t.classList.toggle('shadow-[0_0_15px_rgba(0,240,255,0.3)]', active);
            t.classList.toggle('text-slate-400', !active);
        });

        activePanel.classList.add('opacity-0');

        setTimeout(() => {
            activePanel.classList.add('hidden');
            nextPanel.classList.remove('hidden');
            nextPanel.classList.add('opacity-0');

            void nextPanel.offsetWidth;

            nextPanel.classList.remove('opacity-0');
            switching = false;
        }, 250);
    });
});

// Horizontal carousel scrolling controls
const btnLeft = document.getElementById('work-scroll-left');
const btnRight = document.getElementById('work-scroll-right');

function getActiveScrollContainer() {
    const activePanel = [...workPanels].find(p => !p.classList.contains('hidden'));
    if (!activePanel) return null;
    return activePanel.querySelector('#projects-list') || activePanel.querySelector('#community-list');
}

if (btnLeft) {
    btnLeft.addEventListener('click', () => {
        const container = getActiveScrollContainer();
        if (container) {
            container.scrollBy({ left: -380, behavior: 'smooth' });
        }
    });
}

if (btnRight) {
    btnRight.addEventListener('click', () => {
        const container = getActiveScrollContainer();
        if (container) {
            container.scrollBy({ left: 380, behavior: 'smooth' });
        }
    });
}
