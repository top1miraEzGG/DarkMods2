// mod-detail.js - Страница мода

document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const modId = parseInt(params.get('id'));
    if (!modId) { document.getElementById('mod-detail').innerHTML = '<p style="color:#888;text-align:center;padding:60px;">Мод не найден</p>'; return; }

    const allMods = typeof window.MODS_DATA !== 'undefined' ? window.MODS_DATA : [];
    const mod = allMods.find(m => m.id === modId);
    if (!mod) { document.getElementById('mod-detail').innerHTML = '<p style="color:#888;text-align:center;padding:60px;">Мод не найден</p>'; return; }

    const colors = { redux: ['rgba(224,6,166,0.15)', '#e006a6', 'Редукс'], gunpack: ['rgba(254,206,49,0.15)', '#fece31', 'Ганпак'], clothes: ['rgba(155,89,182,0.15)', '#9b59b6', 'Одежда'], world: ['rgba(52,152,219,0.15)', '#3498db', 'Мир'], builds: ['rgba(46,204,113,0.15)', '#2ecc71', 'Сборка'], other: ['rgba(149,165,166,0.15)', '#95a5a6', 'Другое'] };
    const [bg, color, name] = colors[mod.category] || colors.other;

    const user = JSON.parse(sessionStorage.getItem('darkmods-current-user') || 'null');
    const favs = user ? JSON.parse(localStorage.getItem('darkmods-favs-' + user.username) || '[]') : [];
    const isFav = favs.includes(modId);

    document.getElementById('mod-detail').innerHTML = `
        <div class="mod-detail-header fade-in-element">
            <div class="mod-detail-img" style="background-image:url('../${mod.image}')"></div>
            <div class="mod-detail-info">
                <div class="mod-item-tags" style="margin-bottom:12px;"><span class="mod-item-tag" style="background:${bg};color:${color}">${name}</span>${mod.verified ? '<span class="mod-item-tag verified"><i class="fas fa-shield-alt"></i> Проверено</span>' : ''}</div>
                <h1>${mod.title}</h1>
                <p class="author">от <strong>${mod.author}</strong> • для ${mod.server}</p>
                <p class="desc">${mod.description}</p>
                <div class="mod-detail-meta"><span><i class="fas fa-calendar"></i> ${mod.date.split('-').reverse().join('.')}</span><span><i class="fas fa-star"></i> ${mod.rating}</span><span><i class="fas fa-download"></i> ${mod.downloads >= 1000 ? (mod.downloads / 1000).toFixed(1) + 'k' : mod.downloads}</span><span><i class="fas fa-hdd"></i> ${mod.size}</span></div>
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <button class="fav-btn" data-mod-id="${modId}" onclick="toggleFavorite(${modId})" style="background:#0f0f0f;border:1px solid #2a2a2a;border-radius:10px;padding:12px 18px;color:${isFav ? '#e74c3c' : '#b3b3b3'};cursor:pointer;font-size:1rem;transition:all 0.3s ease;"><i class="fas ${isFav ? 'fa-heart-crack' : 'fa-heart'}" style="color:${isFav ? '#e74c3c' : ''};"></i> ${isFav ? 'В избранном' : 'В избранное'}</button>
                    <a href="#" class="mod-detail-btn"><i class="fas fa-download"></i> Скачать (${mod.size})</a>
                </div>
            </div>
        </div>
        <div class="mod-detail-section fade-in-element"><h2>Описание</h2><p>${mod.description}</p><p style="margin-top:15px;color:#888;">Категория: <strong style="color:#b3b3b3;">${name}</strong> • Подкатегория: <strong style="color:#b3b3b3;">${mod.subcategory}</strong> • Сервер: <strong style="color:#b3b3b3;">${mod.server}</strong></p></div>`;

    setTimeout(() => { document.querySelectorAll('.fade-in-element').forEach(el => el.classList.add('is-visible')); }, 100);
});