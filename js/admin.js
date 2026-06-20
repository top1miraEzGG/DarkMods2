// admin.js - Админ-панель

const ADMIN_PASSWORD = 'darkmods2026';

document.addEventListener('DOMContentLoaded', function () {

    const loginScreen = document.getElementById('login-screen');
    const adminPanel = document.getElementById('admin-panel');

    if (sessionStorage.getItem('admin-auth') === 'true') showPanel();

    document.getElementById('login-btn').addEventListener('click', function () {
        if (document.getElementById('admin-password').value === ADMIN_PASSWORD) {
            sessionStorage.setItem('admin-auth', 'true');
            showPanel();
        } else {
            document.getElementById('login-error').textContent = 'Неверный пароль';
        }
    });

    document.getElementById('logout-btn').addEventListener('click', function () {
        sessionStorage.removeItem('admin-auth');
        location.reload();
    });

    document.getElementById('admin-password').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') document.getElementById('login-btn').click();
    });

    function showPanel() {
        loginScreen.style.display = 'none';
        adminPanel.style.display = 'block';
    }

    // ===== ПОДКАТЕГОРИИ =====
    const subMap = {
        'redux': ['privat', 'free-privat'],
        'gunpack': ['privat', 'free-privat', 'revolver', 'carbine', 'sounds'],
        'clothes': ['privat', 'free-privat', 'tattoo', 'gloves', 'top', 'bottom', 'backpacks'],
        'world': ['free-privat', 'roads', 'grass', 'map'],
        'builds': ['privat', 'free-privat', 'full', 'minimal'],
        'other': ['settings', 'programs', 'publishers', 'services', 'order', 'upload']
    };

    document.getElementById('mod-category').addEventListener('change', function () {
        const subSelect = document.getElementById('mod-subcategory');
        subSelect.innerHTML = '<option value="">Выберите...</option>';
        (subMap[this.value] || []).forEach(sub => {
            subSelect.innerHTML += `<option value="${sub}">${sub}</option>`;
        });
    });

    // ===== УМНЫЙ ПАРСЕР =====
    document.getElementById('smart-parse-btn').addEventListener('click', function () {
        const raw = document.getElementById('smart-paste').value.trim();
        if (!raw) return;

        const lines = raw.split('\n').map(l => l.trim()).filter(l => l);
        let title = '', author = 'Не указан', description = '', server = 'RAGE MP', size = '', category = 'redux';

        // Ищем название (обычно самая длинная строка в начале или со спецсимволами)
        for (let line of lines) {
            const cleaned = line.replace(/^[🔥⚡💎🌟⭐🆕🎯🧨💣🎮]+/, '').trim();
            if (cleaned.length > 10 && cleaned.length < 80 && !cleaned.includes('http') && title.length < cleaned.length) {
                title = cleaned;
                break;
            }
        }

        // Ищем автора
        const authorMatch = raw.match(/(?:by|от|автор|author)[:\s]+([^\n,]+)/i);
        if (authorMatch) author = authorMatch[1].trim();

        // Ищем описание
        for (let line of lines) {
            if (line.length > 20 && line !== title && !line.includes('http') && !line.startsWith('by') && !line.startsWith('от')) {
                description = line;
                break;
            }
        }

        // Ищем сервер
        if (raw.match(/majestic/i)) server = 'MAJESTIC RP';
        if (raw.match(/gta\s*5\s*rp|gta5rp/i)) server = 'GTA 5RP';
        if (raw.match(/rage\s*mp/i)) server = 'RAGE MP';
        if (raw.match(/majestic/i) && raw.match(/gta/i)) server = 'RAGE MP / MAJESTIC RP';

        // Ищем размер
        const sizeMatch = raw.match(/(\d+[\.,]?\d*)\s*(ГБ|GB|МБ|MB|мб|гб)/i);
        if (sizeMatch) size = sizeMatch[1].replace(',', '.') + ' ' + sizeMatch[2].toUpperCase().replace('ГБ', 'ГБ').replace('GB', 'ГБ').replace('МБ', 'МБ').replace('MB', 'МБ');

        // Определяем категорию
        if (raw.match(/ганпак|gunpack|оружие|gun/i)) category = 'gunpack';
        if (raw.match(/редукс|redux|график/i)) category = 'redux';
        if (raw.match(/одежд|clothes|тату|перчат|рюкзак/i)) category = 'clothes';
        if (raw.match(/дорог|трава|карт|roads|grass|map/i)) category = 'world';
        if (raw.match(/сборк|build|пак/i)) category = 'builds';
        if (raw.match(/конфиг|settings|програм|program/i)) category = 'other';

        // Заполняем поля
        document.getElementById('mod-title').value = title;
        document.getElementById('mod-author').value = author;
        document.getElementById('mod-description').value = description;
        document.getElementById('mod-server').value = server;
        document.getElementById('mod-size').value = size;
        document.getElementById('mod-category').value = category;
        document.getElementById('mod-category').dispatchEvent(new Event('change'));

        // Прокручиваем к форме
        document.getElementById('mod-title').scrollIntoView({ behavior: 'smooth' });
    });

    // ===== ЗАГРУЗКА ИЗОБРАЖЕНИЯ =====
    const fileInput = document.getElementById('mod-image-file');
    const imagePreview = document.getElementById('image-preview');
    const imagePlaceholder = document.querySelector('.image-upload-placeholder');
    const imagePathInput = document.getElementById('mod-image');
    const imageNameInput = document.getElementById('mod-image-name');
    const downloadImageBtn = document.getElementById('download-image-btn');
    let currentImageFile = null;

    document.getElementById('image-upload-area').onclick = () => fileInput.click();

    fileInput.onchange = function () {
        const file = this.files[0];
        if (!file || file.size > 5 * 1024 * 1024) { alert('Файл слишком большой!'); return; }
        currentImageFile = file;
        const reader = new FileReader();
        reader.onload = function (e) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            imagePlaceholder.style.display = 'none';
            imageNameInput.value = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
            imagePathInput.value = 'img/mods/' + imageNameInput.value;
            downloadImageBtn.style.display = 'inline-block';
        };
        reader.readAsDataURL(file);
    };

    imageNameInput.oninput = function () {
        const ext = currentImageFile ? currentImageFile.name.split('.').pop() : 'jpg';
        let name = this.value.trim() || 'mod-image';
        if (!name.includes('.')) name += '.' + ext;
        imagePathInput.value = 'img/mods/' + name;
    };

    downloadImageBtn.onclick = function () {
        if (!currentImageFile) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(currentImageFile);
        a.download = imageNameInput.value.trim() || 'mod-image.jpg';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
    };

    const ua = document.getElementById('image-upload-area');
    ua.ondragover = e => { e.preventDefault(); ua.classList.add('dragover'); };
    ua.ondragleave = () => ua.classList.remove('dragover');
    ua.ondrop = e => {
        e.preventDefault(); ua.classList.remove('dragover');
        const f = e.dataTransfer.files[0];
        if (f) { const d = new DataTransfer(); d.items.add(f); fileInput.files = d.files; fileInput.onchange(); }
    };

    document.onpaste = function (e) {
        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
        const f = e.clipboardData.files[0];
        if (f) { e.preventDefault(); const d = new DataTransfer(); d.items.add(f); fileInput.files = d.files; fileInput.onchange(); }
    };

    // ===== ДОБАВЛЕНИЕ МОДА =====
    document.getElementById('add-mod-btn').addEventListener('click', function () {
        const title = document.getElementById('mod-title').value.trim();
        const category = document.getElementById('mod-category').value;
        if (!title || !category) { alert('Заполните название и категорию'); return; }

        const mod = {
            id: Date.now(), title, category,
            subcategory: document.getElementById('mod-subcategory').value || 'privat',
            author: document.getElementById('mod-author').value.trim() || 'Не указан',
            server: document.getElementById('mod-server').value.trim() || 'RAGE MP',
            description: document.getElementById('mod-description').value.trim() || 'Описание отсутствует',
            image: document.getElementById('mod-image').value.trim() || 'img/mods/default.jpg',
            downloads: 0, rating: 0,
            date: new Date().toISOString().split('T')[0],
            verified: document.getElementById('mod-verified').checked,
            size: document.getElementById('mod-size').value.trim() || 'Не указан'
        };

        const json = JSON.stringify(mod, null, 4);
        const old = document.getElementById('export-block');
        if (old) old.remove();

        const block = document.createElement('div');
        block.id = 'export-block';
        block.style.cssText = 'margin-top:15px;text-align:left;';
        block.innerHTML = `<p style="color:var(--spotify-green);margin-bottom:8px;"><i class="fas fa-check"></i> Скопируй и вставь в <strong>mods-loader.js</strong>:</p><textarea readonly>${json},</textarea><button class="admin-btn" style="margin-top:8px;" onclick="var t=this.previousElementSibling;t.select();document.execCommand('copy');this.textContent='Скопировано!';setTimeout(()=>this.textContent='Копировать код',1500)">Копировать код</button>`;
        this.parentNode.appendChild(block);
        block.scrollIntoView({ behavior: 'smooth' });

        ['mod-title', 'mod-author', 'mod-description', 'mod-image', 'mod-size', 'mod-server'].forEach(id => document.getElementById(id).value = '');
        imagePreview.style.display = 'none'; imagePlaceholder.style.display = '';
        downloadImageBtn.style.display = 'none'; imageNameInput.value = ''; currentImageFile = null;
    });
});