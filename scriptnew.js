document.addEventListener("DOMContentLoaded", function () {

    /* ── HAMBURGER ── */
    const menuBtn = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');
    menuBtn.addEventListener('click', () => navList.classList.toggle('active'));
    document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => navList.classList.remove('active')));

    /* ── FADE IN ── */
    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

    /* ── STATS COUNTER ── */
    const statCards = document.querySelectorAll('.stat-card');
    const statObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting && !e.target.dataset.done) {
                e.target.dataset.done = '1';
                e.target.classList.add('animated');
                const rawTarget = e.target.dataset.target.trim();
                const target = parseInt(rawTarget.replace(/[^0-9]/g, ''), 10);
                if (isNaN(target)) return;
                const countEl = e.target.querySelector('.count');
                const unitEl = e.target.querySelector('.unit');
                if (unitEl) unitEl.textContent = e.target.dataset.suffix || '';
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 60));
                const iv = setInterval(() => {
                    current = Math.min(current + step, target);
                    countEl.textContent = current.toLocaleString();
                    if (current >= target) clearInterval(iv);
                }, 25);
            }
        });
    }, { threshold: 0.3 });
    statCards.forEach(c => statObs.observe(c));

    /* ── PORTFOLIO ── */
    const projects = [
        { name: 'โรงเรียนวินิตศึกษา',              cat: 'outdoor', size: '200 × 100', client: '### ลูกค้า', year: '2026', icon: '🏙️', image: './photos/1.png' },
        { name: 'โรบินสันลพบุรี',                   cat: 'indoor',  size: '400 × 200', client: '### ลูกค้า', year: '2026', icon: '🏬', image: './photos/2.png' },
        { name: 'งานเปิดตัว BMW รุ่นใหม่',          cat: 'outdoor', size: '600 × 200', client: '### ลูกค้า', year: '2026', icon: '🌴', image: './photos/3.png' },
        { name: 'คริสจักร์ Bright Romance Pattaya',  cat: 'retail',  size: '800 × 200', client: '### ลูกค้า', year: '2026', icon: '🛒', image: './photos/4.png' },
        { name: 'คริสจักร์ Hope Lopburi',            cat: 'indoor',  size: '400 × 200', client: '### ลูกค้า', year: '2026', icon: '🎤', image: './photos/5.png' },
        { name: 'คริสจักร์ Bright Romance BKK',      cat: 'indoor',  size: '500 × 200', client: '### ลูกค้า', year: '2026', icon: '🏨', image: './photos/6.png' },
    ];
    const catLabel = { outdoor:'Outdoor LED', indoor:'Indoor LED', retail:'Retail', event:'Event' };

    function renderPortfolio(filter) {
        const grid = document.getElementById('portfolio-grid');
        const countEl = document.getElementById('portfolio-count');
        grid.innerHTML = '';
        const filtered = filter === 'all' ? projects : projects.filter(p => p.cat === filter);
        filtered.forEach(p => {
            const div = document.createElement('div');
            div.className = 'portfolio-item';
            div.onclick = () => openModal(p);
            div.innerHTML = `
    <img class="portfolio-thumb" src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">
    <div class="portfolio-overlay">
        <div class="p-cat">${catLabel[p.cat]}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-size">${p.size}</div>
    </div>`;
            grid.appendChild(div);
        });
        countEl.textContent = `แสดง ${filtered.length} จาก ${projects.length} โครงการ`;
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPortfolio(btn.dataset.filter);
        });
    });

    renderPortfolio('all');

    /* ── INTERACTIVE MAP ── */
    const locations = [
        { id:0, name:'กรุงเทพมหานคร', desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:true },
        { id:1, name:'เชียงใหม่',      desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:false },
        { id:2, name:'ภูเก็ต',         desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:false },
        { id:3, name:'ขอนแก่น',        desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:false },
        { id:4, name:'พัทยา',          desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:false },
        { id:5, name:'หาดใหญ่',        desc:'### พื้นที่/ย่านที่ให้บริการ', screens:'###', active:false },
    ];

    function renderLocList() {
        const ul = document.getElementById('loc-list');
        ul.innerHTML = '';
        locations.forEach(loc => {
            const li = document.createElement('li');
            li.className = 'loc-item' + (loc.active ? ' active' : '');
            li.dataset.id = loc.id;
            li.onclick = () => selectLoc(loc.id);
            li.innerHTML = `
                <div class="loc-dot-sm" style="background:${loc.active ? '#00e5ff' : 'rgba(0,229,255,0.4)'};"></div>
                <div>
                    <div class="loc-name">${loc.name}</div>
                    <div class="loc-desc">${loc.desc}</div>
                    <span class="loc-tag" style="background:${loc.active ? 'rgba(0,229,255,0.1)' : '#111'};color:${loc.active ? '#00e5ff' : '#555'};border:1px solid ${loc.active ? 'rgba(0,229,255,0.3)' : '#222'};">
                        ${loc.screens} จอ
                    </span>
                </div>`;
            ul.appendChild(li);
        });
    }

    window.selectLoc = function(id) {
        locations.forEach(l => l.active = l.id === id);
        renderLocList();
        const item = document.querySelector(`.loc-item[data-id="${id}"]`);
        if (item) item.scrollIntoView({ behavior:'smooth', block:'nearest' });
        document.querySelectorAll('.map-pin').forEach(pin => {
            const pid = parseInt(pin.dataset.id);
            const circles = pin.querySelectorAll('circle');
            if (pid === id) {
                circles[0].setAttribute('opacity', '0.15');
                circles[1].setAttribute('fill', '#00e5ff');
                circles[1].setAttribute('opacity', '1');
            } else {
                circles[0].setAttribute('opacity', '0');
                circles[1].setAttribute('fill', '#00e5ff');
                circles[1].setAttribute('opacity', '0.4');
            }
        });
    };

    renderLocList();
});

/* ── MODAL ── */
function openModal(p) {
    const catLabel = { outdoor:'Outdoor LED', indoor:'Indoor LED', retail:'Retail', event:'Event' };
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-thumb').innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover; border-radius:4px;">`;
    document.getElementById('modal-meta').innerHTML = `
        <div class="modal-meta-item"><label>ประเภท</label><span>${catLabel[p.cat]}</span></div>
        <div class="modal-meta-item"><label>ขนาดจอ</label><span>${p.size}</span></div>
        <div class="modal-meta-item"><label>ลูกค้า</label><span>${p.client}</span></div>
        <div class="modal-meta-item"><label>ปี</label><span>${p.year}</span></div>`;
    document.getElementById('modal').classList.add('open');
}

function closeModal(e) {
    if (e.target.id === 'modal') document.getElementById('modal').classList.remove('open');
}
