// mods-loader.js - Загрузка модов (встроенный JSON)

// Делаем MODS_DATA глобальной переменной (для страницы мода)
window.MODS_DATA = [
    {
        "id": 1, "title": "GUCCI V3 LEAK", "category": "redux", "subcategory": "privat",
        "author": "Mirz", "server": "RAGE MP",
        "description": "Свежий редукс с уникальной цветокоррекцией и текстурами высокого разрешения.",
        "image": "img/mods/gucci-v3.jpg", "downloads": 673, "rating": 4.8,
        "date": "2026-04-24", "verified": true, "size": "2.1 ГБ"
    },
    {
        "id": 2, "title": "LUV REDUX #4YEARS", "category": "redux", "subcategory": "free-privat",
        "author": "Не указан", "server": "RAGE MP",
        "description": "Юбилейная версия популярного редукса. Насыщенные цвета и мягкие тени.",
        "image": "img/mods/luv-redux.jpg", "downloads": 301, "rating": 4.7,
        "date": "2026-04-23", "verified": true, "size": "1.8 ГБ"
    },
    {
        "id": 3, "title": "РИВАТЕРЕГА MAFIA REDUX", "category": "redux", "subcategory": "free-privat",
        "author": "Не указан", "server": "MAJESTIC RP",
        "description": "Атмосферный редукс в стиле мафии.",
        "image": "img/mods/privaterega.jpg", "downloads": 285, "rating": 4.6,
        "date": "2026-04-24", "verified": true, "size": "1.5 ГБ"
    },
    {
        "id": 4, "title": "ALLEGRI REDUX v3", "category": "redux", "subcategory": "privat",
        "author": "Allegri Team", "server": "MAJESTIC RP",
        "description": "Топовый редукс для Majestic RP. Яркие краски и оптимизация.",
        "image": "img/allegrireduxv3.jpg", "downloads": 1200, "rating": 4.9,
        "date": "2026-04-22", "verified": true, "size": "2.3 ГБ"
    },
    {
        "id": 5, "title": "HYSTERIA REDUX for GTA 5 RP", "category": "redux", "subcategory": "privat",
        "author": "Hysteria Team", "server": "RAGE MP",
        "description": "Безумно красивый редукс с кинематографичной графикой.",
        "image": "img/hysteriaredux.jpg", "downloads": 2100, "rating": 5.0,
        "date": "2026-04-24", "verified": true, "size": "2.8 ГБ"
    },
    {
        "id": 6, "title": "KOROLEVSKY V2 REDUX", "category": "redux", "subcategory": "privat",
        "author": "Korolevsky", "server": "MAJESTIC RP",
        "description": "Королевский редукс с премиальной цветокоррекцией.",
        "image": "img/KOROLEVSKYV2.jpg", "downloads": 445, "rating": 4.5,
        "date": "2026-04-15", "verified": true, "size": "2.4 ГБ"
    },
    {
        "id": 7, "title": "Detection V2 GP", "category": "gunpack", "subcategory": "privat",
        "author": "Detection Team", "server": "RAGE MP / MAJESTIC RP",
        "description": "Обновлённый ганпак с уникальными скинами на всё оружие.",
        "image": "img/detectionv2gunpack.png", "downloads": 890, "rating": 4.8,
        "date": "2026-04-20", "verified": true, "size": "890 МБ"
    },
    {
        "id": 8, "title": "Allegri Gunpack", "category": "gunpack", "subcategory": "free-privat",
        "author": "Allegri Team", "server": "MAJESTIC RP",
        "description": "Качественный ганпак с проработанными текстурами оружия.",
        "image": "img/allegrigp.png", "downloads": 520, "rating": 4.6,
        "date": "2026-04-18", "verified": true, "size": "650 МБ"
    },
    {
        "id": 9, "title": "Halloween Gunpack", "category": "gunpack", "subcategory": "privat",
        "author": "DarkStyle", "server": "RAGE MP",
        "description": "Мрачный стиль с тёмными текстурами и неоновыми вставками.",
        "image": "img/mods/halloween-gp.jpg", "downloads": 340, "rating": 4.9,
        "date": "2025-10-31", "verified": true, "size": "420 МБ"
    },
    {
        "id": 10, "title": "CHROME GUNPACK", "category": "gunpack", "subcategory": "privat",
        "author": "ChromeMods", "server": "RAGE MP / MAJESTIC RP",
        "description": "Хромированное оружие с уникальными узорами.",
        "image": "img/mods/chrome-gp.jpg", "downloads": 410, "rating": 4.7,
        "date": "2026-03-12", "verified": true, "size": "380 МБ"
    },
    {
        "id": 11, "title": "Tattoo Pack 2026", "category": "clothes", "subcategory": "tattoo",
        "author": "InkMaster", "server": "MAJESTIC RP",
        "description": "Большой набор татуировок для мужских и женских персонажей.",
        "image": "img/mods/tattoo-pack.jpg", "downloads": 560, "rating": 4.8,
        "date": "2026-04-20", "verified": true, "size": "95 МБ"
    },
    {
        "id": 12, "title": "Designer Gloves Pack", "category": "clothes", "subcategory": "gloves",
        "author": "FashionRP", "server": "RAGE MP",
        "description": "Брендовые перчатки для стильных образов на RP серверах.",
        "image": "img/mods/gloves-pack.jpg", "downloads": 320, "rating": 4.5,
        "date": "2026-04-15", "verified": true, "size": "45 МБ"
    },
    {
        "id": 13, "title": "Streetwear Top Pack", "category": "clothes", "subcategory": "top",
        "author": "UrbanStyle", "server": "GTA 5RP",
        "description": "Подборка верхней одежды в стиле стритвир.",
        "image": "img/mods/top-pack.jpg", "downloads": 780, "rating": 4.9,
        "date": "2026-04-10", "verified": true, "size": "180 МБ"
    },
    {
        "id": 14, "title": "Tactical Backpacks", "category": "clothes", "subcategory": "backpacks",
        "author": "GearUp", "server": "MAJESTIC RP",
        "description": "Тактические рюкзаки и сумки для военных RP сценариев.",
        "image": "img/mods/backpack-pack.jpg", "downloads": 450, "rating": 4.6,
        "date": "2026-04-05", "verified": true, "size": "120 МБ"
    },
    {
        "id": 15, "title": "Vector map MAJESTIC RP", "category": "world", "subcategory": "map",
        "author": "Vector Team", "server": "MAJESTIC RP",
        "description": "Кастомная карта с новыми локациями для Majestic RP.",
        "image": "img/vectormapdinero.png", "downloads": 630, "rating": 4.7,
        "date": "2026-04-18", "verified": true, "size": "1.2 ГБ"
    },
    {
        "id": 16, "title": "LA Roads", "category": "world", "subcategory": "roads",
        "author": "RoadWorks", "server": "RAGE MP",
        "description": "Переработанные дороги Лос-Сантоса с высоким разрешением текстур.",
        "image": "img/LARoads.png", "downloads": 1500, "rating": 4.9,
        "date": "2026-04-10", "verified": true, "size": "2.5 ГБ"
    },
    {
        "id": 17, "title": "Realistic Grass", "category": "world", "subcategory": "grass",
        "author": "NatureMods", "server": "GTA 5RP",
        "description": "Реалистичная трава с настройкой под любую погоду.",
        "image": "img/mods/grass-mod.jpg", "downloads": 380, "rating": 4.4,
        "date": "2026-04-01", "verified": true, "size": "210 МБ"
    },
    {
        "id": 18, "title": "11 РЕДУКСОВ ДЛЯ GTA 5 RP | ПАК GRAFF", "category": "builds", "subcategory": "full",
        "author": "Graff Team", "server": "RAGE MP / MAJESTIC RP",
        "description": "Полное преображение графики. 11 проверенных редуксов в одном паке.",
        "image": "img/packgraff11.jpg", "downloads": 3400, "rating": 5.0,
        "date": "2026-03-23", "verified": true, "size": "12 ГБ"
    },
    {
        "id": 19, "title": "Minimal FPS Pack", "category": "builds", "subcategory": "minimal",
        "author": "FPSBoost", "server": "RAGE MP",
        "description": "Лёгкая сборка для слабых ПК. Максимальный FPS без потери качества.",
        "image": "img/mods/minimal-pack.jpg", "downloads": 1800, "rating": 4.7,
        "date": "2026-03-15", "verified": true, "size": "3.5 ГБ"
    },
    {
        "id": 20, "title": "FPS Boost settings.xml", "category": "other", "subcategory": "settings",
        "author": "OptiGTA", "server": "Все сервера",
        "description": "Готовый конфиг для максимального FPS на слабых ПК.",
        "image": "img/mods/settings-xml.jpg", "downloads": 920, "rating": 4.6,
        "date": "2026-04-01", "verified": true, "size": "2 КБ"
    },
    {
        "id": 21, "title": "OpenIV + ArchiveFix Pack", "category": "other", "subcategory": "programs",
        "author": "ToolsPack", "server": "Все сервера",
        "description": "Набор необходимых программ для установки любых модов.",
        "image": "img/mods/progs.jpg", "downloads": 670, "rating": 4.8,
        "date": "2026-03-20", "verified": true, "size": "45 МБ"
    },
    {
        "id": 1488,
        "title": "6777",
        "category": "world",
        "subcategory": "map",
        "author": "67",
        "server": "RAGE MP",
        "description": "67676767",
        "image": "img/mods/default.jpg",
        "downloads": 0,
        "rating": 0,
        "date": "2026-05-03",
        "verified": true,
        "size": "67"
    },

];

document.addEventListener('DOMContentLoaded', function () {

    const modsPage = document.querySelector('.mods-page');
    if (!modsPage) return;

    const category = modsPage.dataset.category || 'all';
    const subcategory = modsPage.dataset.subcategory || 'all';

    let mods = window.MODS_DATA;
    if (category !== 'all') mods = mods.filter(m => m.category === category);
    if (subcategory !== 'all') mods = mods.filter(m => m.subcategory === subcategory);

    mods.sort((a, b) => new Date(b.date) - new Date(a.date));

    const path = window.location.pathname;
    let imgPrefix = '';
    if (path.includes('/html/mods/') && path.split('/html/mods/')[1].includes('/')) imgPrefix = '../../../';
    else if (path.includes('/html/mods/')) imgPrefix = '../../';
    else if (path.includes('/html/')) imgPrefix = '../';

    renderMods(mods, imgPrefix);
    setupSearch();
    setupSorting();
    setupCategoryFilters();

    setTimeout(() => {
        document.querySelectorAll('.mod-item.dynamic').forEach(card => card.classList.add('is-visible'));
    }, 100);
});

// ===== ФИЛЬТРАЦИЯ ПО КАТЕГОРИЯМ =====
function setupCategoryFilters() {
    const filterTags = document.querySelectorAll('.filter-tag[data-filter]');
    const filterOptions = document.querySelectorAll('.filter-option[data-cat]');
    if (!filterTags.length) return;

    let activeFilter = 'all';
    let activeSubFilter = 'all';

    // Клик по категории
    filterTags.forEach(tag => {
        tag.addEventListener('click', function (e) {
            // Не обрабатываем если клик был по стрелочке 
            if (this.closest('.filter-dropdown') && !this.classList.contains('filter-tag-main')) return;

            filterTags.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Сбрасываем подкатегории в других dropdown
            document.querySelectorAll('.filter-dropdown-menu .filter-option').forEach(opt => opt.classList.remove('active'));
            document.querySelectorAll('.filter-dropdown-menu .filter-option[data-sub="all"]').forEach(opt => opt.classList.add('active'));

            activeFilter = this.dataset.filter;
            activeSubFilter = 'all';
            applyFilters();
        });
    });

    // Клик по подкатегории
    filterOptions.forEach(option => {
        option.addEventListener('click', function (e) {
            e.stopPropagation();

            // Активируем эту опцию
            const menu = this.closest('.filter-dropdown-menu');
            menu.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');

            // Активируем родительскую категорию
            const cat = this.dataset.cat;
            filterTags.forEach(t => t.classList.remove('active'));
            const parentTag = document.querySelector(`.filter-tag-main[data-filter="${cat}"]`);
            if (parentTag) parentTag.classList.add('active');

            activeFilter = cat;
            activeSubFilter = this.dataset.sub;
            applyFilters();
        });
    });

    function applyFilters() {
        const allCards = document.querySelectorAll('.mod-item');
        allCards.forEach(card => {
            const cat = card.dataset.category;
            const sub = card.dataset.subcategory;
            let show = true;
            if (activeFilter !== 'all' && cat !== activeFilter) show = false;
            if (show && activeSubFilter !== 'all' && sub !== activeSubFilter) show = false;
            card.classList.toggle('hidden-by-search', !show);
        });
    }
}

// ===== СОРТИРОВКА =====
function setupSorting() {
    const sortSelect = document.querySelector('.sort-select');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', function () {
        const grid = document.querySelector('.mods-grid');
        const cards = Array.from(grid.querySelectorAll('.mod-item.dynamic'));
        const value = this.value;

        if (value === 'Сначала популярные') {
            cards.sort((a, b) => {
                const da = parseInt(a.querySelector('.mod-item-badge')?.textContent.replace(/\D/g, '') || 0);
                const db = parseInt(b.querySelector('.mod-item-badge')?.textContent.replace(/\D/g, '') || 0);
                return db - da;
            });
        } else if (value === 'По названию') {
            cards.sort((a, b) => {
                const ta = a.querySelector('h3')?.textContent || '';
                const tb = b.querySelector('h3')?.textContent || '';
                return ta.localeCompare(tb, 'ru');
            });
        } else {
            cards.sort((a, b) => {
                const da = a.querySelector('.fa-calendar')?.parentElement?.textContent?.trim() || '';
                const db = b.querySelector('.fa-calendar')?.parentElement?.textContent?.trim() || '';
                const dateA = da.split('.').reverse().join('-');
                const dateB = db.split('.').reverse().join('-');
                return dateB.localeCompare(dateA);
            });
        }

        cards.forEach(card => grid.appendChild(card));
    });
}

// ===== РЕНДЕР КАРТОЧЕК =====
function renderMods(mods, imgPrefix) {
    const grid = document.querySelector('.mods-grid');
    if (!grid) return;

    if (!mods.length) {
        grid.innerHTML = '<p style="color:#888;text-align:center;grid-column:1/-1;padding:40px;">В этой категории пока нет модов</p>';
        return;
    }

    grid.innerHTML = '';

    let modPagePath = 'html/mod.html?id=';
    const pathname = window.location.pathname;
    if (pathname.endsWith('/html/mods.html') || pathname.endsWith('/mods.html')) {
        modPagePath = 'mod.html?id=';
    } else if (pathname.includes('/html/mods/') && pathname.split('/html/mods/')[1].includes('/')) {
        modPagePath = '../../mod.html?id=';
    } else if (pathname.includes('/html/') && pathname.endsWith('.html')) {
        modPagePath = 'mod.html?id=';
    }

    const colors = {
        redux: ['rgba(224,6,166,0.15)', '#e006a6', 'Редукс'],
        gunpack: ['rgba(254,206,49,0.15)', '#fece31', 'Ганпак'],
        clothes: ['rgba(155,89,182,0.15)', '#9b59b6', 'Одежда'],
        world: ['rgba(52,152,219,0.15)', '#3498db', 'Мир'],
        builds: ['rgba(46,204,113,0.15)', '#2ecc71', 'Сборка'],
        other: ['rgba(149,165,166,0.15)', '#95a5a6', 'Другое']
    };

    mods.forEach((mod, i) => {
        const [bg, color, name] = colors[mod.category] || colors.other;

        const card = document.createElement('div');
        card.className = 'mod-item fade-in-element dynamic';
        card.setAttribute('data-subcategory', mod.subcategory);
        card.setAttribute('data-category', mod.category);
        card.style.transitionDelay = `${i * 0.05}s`;
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <div class="mod-item-badge"><i class="fas fa-download"></i> ${mod.downloads >= 1000 ? (mod.downloads / 1000).toFixed(1) + 'k' : mod.downloads}</div>
            <div class="mod-item-thumb" style="background-image:url('${imgPrefix}${mod.image}')"></div>
            <div class="mod-item-content">
                <div class="mod-item-tags">
                    <span class="mod-item-tag" style="background:${bg};color:${color}">${name}</span>
                    ${mod.verified ? '<span class="mod-item-tag verified"><i class="fas fa-shield-alt"></i> Проверено</span>' : ''}
                </div>
                <h3>${mod.title}</h3>
                <p class="mod-item-author">от <strong>${mod.author}</strong></p>
                <p class="mod-item-desc">${mod.description}</p>
                <div class="mod-item-meta">
                    <span><i class="fas fa-calendar"></i> ${mod.date.split('-').reverse().join('.')}</span>
                    <span><i class="fas fa-star"></i> ${mod.rating}</span>
                    ${mod.size ? `<span><i class="fas fa-hdd"></i> ${mod.size}</span>` : ''}
                </div>
                <a href="${modPagePath}${mod.id}" class="mod-item-btn"><i class="fas fa-download"></i> Скачать</a>
            </div>
        `;

        card.addEventListener('click', function (e) {
            if (!e.target.closest('.mod-item-btn')) {
                window.location.href = modPagePath + mod.id;
            }
        });

        grid.appendChild(card);
    });
}

// ===== ПОИСК =====
function setupSearch() {
    const input = document.getElementById('mods-search-input');
    const clear = document.getElementById('search-clear');
    if (!input) return;

    input.addEventListener('input', function () {
        const q = this.value.toLowerCase().trim();
        document.querySelectorAll('.mod-item').forEach(item => {
            const t = item.querySelector('h3')?.textContent.toLowerCase() || '';
            const d = item.querySelector('.mod-item-desc')?.textContent.toLowerCase() || '';
            item.classList.toggle('hidden-by-search', q && !t.includes(q) && !d.includes(q));
        });
        if (clear) clear.style.display = q ? 'flex' : 'none';
    });

    if (clear) {
        clear.addEventListener('click', () => {
            input.value = '';
            document.querySelectorAll('.mod-item').forEach(i => i.classList.remove('hidden-by-search'));
            clear.style.display = 'none';
            input.focus();
        });
    }
}