// login.js - Выпадающее меню входа, регистрации, профиля

document.addEventListener('DOMContentLoaded', function () {
    const userProfile = document.querySelector('.user-profile');
    if (!userProfile) return;

    function getUsers() { return JSON.parse(localStorage.getItem('darkmods-users') || '[]'); }
    function saveUsers(users) { localStorage.setItem('darkmods-users', JSON.stringify(users)); }
    function getCurrentUser() { return JSON.parse(sessionStorage.getItem('darkmods-current-user') || 'null'); }
    function setCurrentUser(user) { sessionStorage.setItem('darkmods-current-user', JSON.stringify(user)); updateUI(); applyTheme(user.theme); }
    function logout() { sessionStorage.removeItem('darkmods-current-user'); updateUI(); applyTheme('default'); }
    function getFavorites() { return JSON.parse(localStorage.getItem('darkmods-favs-' + (getCurrentUser()?.username || '')) || '[]'); }
    function addFavorite(modId) { const user = getCurrentUser(); if (!user) return false; const favs = getFavorites(); if (!favs.includes(modId)) { favs.push(modId); localStorage.setItem('darkmods-favs-' + user.username, JSON.stringify(favs)); } return true; }
    function removeFavorite(modId) { const user = getCurrentUser(); if (!user) return; let favs = getFavorites(); favs = favs.filter(id => id !== modId); localStorage.setItem('darkmods-favs-' + user.username, JSON.stringify(favs)); }
    function isFavorite(modId) { return getFavorites().includes(modId); }

    window.toggleFavorite = function(modId) {
        const user = getCurrentUser();
        if (!user) { alert('⚠️ Чтобы добавить в избранное, войдите в аккаунт!'); return; }
        if (isFavorite(modId)) { removeFavorite(modId); } else { addFavorite(modId); }
        const favBtn = document.querySelector(`.fav-btn[data-mod-id="${modId}"]`);
        if (favBtn) {
            if (isFavorite(modId)) {
                favBtn.innerHTML = '<i class="fas fa-heart-crack" style="color:#e74c3c;"></i> В избранном';
            } else {
                favBtn.innerHTML = '<i class="fas fa-heart"></i> В избранное';
            }
            favBtn.style.color = isFavorite(modId) ? '#e74c3c' : '#b3b3b3';
        }
    };

    function applyTheme(theme) {
        document.body.classList.remove('theme-dots', 'theme-glow', 'theme-web');
        if (theme && theme !== 'default' && theme !== 'mist') {
            document.body.classList.add('theme-' + theme);
        }
    }

    function updateUI() {
        const user = getCurrentUser();
        const avatar = userProfile.querySelector('.avatar');
        const userName = userProfile.querySelector('span');
        if (user) {
            if (user.avatar) { avatar.innerHTML = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`; }
            else { avatar.innerHTML = '<i class="fas fa-user-check"></i>'; }
            avatar.style.background = user.avatar ? 'transparent' : 'rgba(29,185,84,0.2)';
            userName.textContent = user.username;
            userName.style.color = 'var(--spotify-green)';
        } else {
            avatar.innerHTML = '<i class="fas fa-user"></i>'; avatar.style.background = '#333';
            userName.textContent = 'Войти'; userName.style.color = '#b3b3b3';
        }
    }

    const dropdown = document.createElement('div');
    dropdown.className = 'login-dropdown fade-in-element';
    dropdown.innerHTML = `
    <div class="login-tabs" id="login-tabs"><button class="login-tab active" data-tab="login">Вход</button><button class="login-tab" data-tab="register">Регистрация</button></div>
    <div class="login-forms-wrapper">
        <div class="login-form active-form" id="login-form">
            <div class="login-field"><label for="login-username">Имя пользователя</label><input type="text" id="login-username" placeholder="Введите имя пользователя"></div>
            <div class="login-field login-field-icon"><label for="login-password">Пароль</label><div class="input-wrapper"><input type="password" id="login-password" placeholder="Введите пароль"><i class="fas fa-eye" id="toggle-login-password"></i></div></div>
            <button class="login-btn" id="login-submit"><i class="fas fa-arrow-right-to-bracket"></i> Войти</button>
            <div class="login-footer"><a href="#" id="forgot-password-link">Забыли пароль?</a></div>
        </div>
        <div class="register-form" id="register-form">
            <div class="login-field"><label for="reg-username">Имя пользователя</label><input type="text" id="reg-username" placeholder="Придумайте имя"></div>
            <div class="login-field"><label for="reg-email">Email</label><input type="email" id="reg-email" placeholder="Введите email"></div>
            <div class="login-field login-field-icon"><label for="reg-password">Пароль</label><div class="input-wrapper"><input type="password" id="reg-password" placeholder="Мин. 6 символов"><i class="fas fa-eye" id="toggle-reg-password"></i></div></div>
            <div class="login-field login-field-icon"><label for="reg-password-confirm">Подтвердите пароль</label><div class="input-wrapper"><input type="password" id="reg-password-confirm" placeholder="Повторите пароль"><i class="fas fa-eye" id="toggle-reg-password-confirm"></i></div></div>
            <div class="login-checkbox"><input type="checkbox" id="agree-terms"><label for="agree-terms">Я согласен с <a href="html/rules.html" target="_blank">правилами</a></label></div>
            <button class="login-btn" id="register-submit"><i class="fas fa-user-plus"></i> Зарегистрироваться</button>
            <div class="login-footer"><span>Уже есть аккаунт?</span><a href="#" id="switch-to-login">Войти</a></div>
        </div>
        <div class="forgot-form" id="forgot-form">
            <div class="login-header"><h3><i class="fas fa-key"></i> Восстановление пароля</h3><p>Введите имя пользователя и новый пароль</p></div>
            <div class="login-field"><label for="forgot-username">Имя пользователя</label><input type="text" id="forgot-username" placeholder="Введите имя"></div>
            <div class="login-field login-field-icon"><label for="forgot-new-password">Новый пароль</label><div class="input-wrapper"><input type="password" id="forgot-new-password" placeholder="Мин. 6 символов"><i class="fas fa-eye" id="toggle-forgot-password"></i></div></div>
            <button class="login-btn" id="forgot-submit"><i class="fas fa-save"></i> Сменить пароль</button>
            <div class="login-footer"><a href="#" id="back-to-login"><i class="fas fa-arrow-left"></i> Вернуться ко входу</a></div>
        </div>
        <div class="forgot-form" id="profile-form"></div>
        <div class="forgot-form" id="settings-form">
            <div class="login-header"><h3><i class="fas fa-cog"></i> Настройки профиля</h3></div>
            <div class="login-field" style="text-align:center;"><div class="avatar-upload" id="avatar-upload-area" style="width:70px;height:70px;border-radius:50%;background:#0f0f0f;border:2px dashed #2a2a2a;margin:0 auto 10px;cursor:pointer;display:flex;align-items:center;justify-content:center;overflow:hidden;"><i class="fas fa-camera" style="color:#555;font-size:1.5rem;" id="avatar-placeholder"></i><img id="avatar-preview" style="display:none;width:100%;height:100%;object-fit:cover;border-radius:50%;"><input type="file" id="avatar-file-input" accept="image/*" style="display:none;"></div><p style="font-size:0.75rem;color:#888;">Нажмите чтобы сменить аватар</p></div>
            <div class="login-field"><label for="settings-username">Новое имя пользователя</label><input type="text" id="settings-username" placeholder="Оставьте пустым чтобы не менять"></div>
            <div class="login-field login-field-icon"><label for="settings-password">Новый пароль</label><div class="input-wrapper"><input type="password" id="settings-password" placeholder="Оставьте пустым чтобы не менять"><i class="fas fa-eye" id="toggle-settings-password"></i></div></div>
            <div class="login-field" style="text-align:center;margin-top:15px;">
                <label style="text-align:center;margin-bottom:10px;">Фон сайта</label>
                <div class="theme-selector">
                    <div class="theme-option active" data-theme="default" style="background:radial-gradient(ellipse at 30% 30%, #1DB954, #0a0a0a);" title="Туман"><i class="fas fa-smog"></i></div>
                    <div class="theme-option" data-theme="dots" style="background:radial-gradient(circle, #1DB954 1px, #0a0a0a 1px); background-size:8px 8px;" title="Точки"><i class="fas fa-circle"></i></div>
                    <div class="theme-option" data-theme="glow" style="background:radial-gradient(circle at center, #1DB954, #000);" title="Свечение"><i class="fas fa-sun"></i></div>
                    <div class="theme-option" data-theme="web" style="background:linear-gradient(rgba(29,185,84,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(29,185,84,0.4) 1px, transparent 1px); background-size:10px 10px;" title="Паутина"><i class="fas fa-braille"></i></div>
                </div>
            </div>
            <button class="login-btn" id="settings-save"><i class="fas fa-save"></i> Сохранить</button>
            <div class="login-footer"><a href="#" id="settings-back"><i class="fas fa-arrow-left"></i> Назад</a></div>
        </div>
    </div>`;
    userProfile.appendChild(dropdown);

    const tabsContainer = dropdown.querySelector('#login-tabs');
    const tabs = dropdown.querySelectorAll('.login-tab');
    const loginForm = dropdown.querySelector('#login-form');
    const registerForm = dropdown.querySelector('#register-form');
    const forgotForm = dropdown.querySelector('#forgot-form');
    const profileForm = dropdown.querySelector('#profile-form');
    const settingsForm = dropdown.querySelector('#settings-form');
    let currentForm = 'login';
    let tempAvatar = null;

    function resetAllForms() {
        [loginForm, registerForm, forgotForm, profileForm, settingsForm].forEach(f => {
            f.classList.remove('active-form', 'slide-out-left', 'slide-out-right', 'slide-from-left', 'slide-from-right', 'slide-in-left', 'slide-in-right');
            f.style.position = '';
        });
    }

    function resetProfileHTML() {
        const user = getCurrentUser();
        if (!user) return;
        const favs = getFavorites();
        profileForm.innerHTML = `
            <div class="login-header"><h3><i class="fas fa-user-circle"></i> <span>${user.username}</span></h3><p>${user.email}</p></div>
            <a href="#" class="profile-menu-item fav-link"><i class="fas fa-heart"></i> Избранное <span>${favs.length ? '('+favs.length+')' : '(пусто)'}</span></a>
            <a href="#" class="profile-menu-item settings-link"><i class="fas fa-cog"></i> Настройки профиля</a>
            <button class="login-btn" id="profile-logout-btn"><i class="fas fa-sign-out-alt"></i> Выйти из аккаунта</button>
            <div class="login-footer"><a href="#" class="close-link">Закрыть</a></div>`;
        profileForm.querySelector('.fav-link').addEventListener('click', function(e) { e.preventDefault(); showFavorites(); });
        profileForm.querySelector('.settings-link').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); showForm('settings'); });
        profileForm.querySelector('#profile-logout-btn').addEventListener('click', function(e) { e.preventDefault(); logout(); closeDropdown(); });
        profileForm.querySelector('.close-link').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); closeDropdown(); });
    }

    function showFavorites() {
        const favs = getFavorites();
        if (!favs.length) { alert('У вас пока нет избранных модов.'); return; }
        const allMods = window.MODS_DATA || [];
        const favMods = allMods.filter(m => favs.includes(m.id));
        let favHTML = '<div style="max-height:300px;overflow-y:auto;text-align:left;">';
        favMods.forEach(mod => {
            favHTML += `<div style="display:flex;align-items:center;gap:10px;padding:8px;border-bottom:1px solid #1a1a1a;cursor:pointer;" onclick="window.location.href='mod.html?id=${mod.id}'"><div style="width:40px;height:40px;background-size:cover;background-position:center;border-radius:6px;flex-shrink:0;background-image:url('../${mod.image}')"></div><div style="flex:1;min-width:0;"><p style="color:#fff;font-size:0.85rem;margin:0;">${mod.title}</p><p style="color:#888;font-size:0.75rem;margin:0;">${mod.author}</p></div><button onclick="event.stopPropagation();toggleFavorite(${mod.id});" style="background:none;border:none;color:#e74c3c;cursor:pointer;font-size:0.9rem;"><i class="fas fa-times"></i></button></div>`;
        });
        favHTML += '</div>';
        profileForm.innerHTML = `<div class="login-header"><h3><i class="fas fa-heart"></i> Избранное (${favs.length})</h3></div>${favHTML}<div class="login-footer"><a href="#" class="back-link"><i class="fas fa-arrow-left"></i> Назад в профиль</a></div>`;
        profileForm.querySelector('.back-link').addEventListener('click', function(e) { e.preventDefault(); resetProfileHTML(); });
    }

    function showForm(formName) {
        if (formName === currentForm && formName !== 'profile') return;
        resetAllForms();
        const wrapper = dropdown.querySelector('.login-forms-wrapper');
        if (formName === 'profile') {
            if (!getCurrentUser()) { showForm('login'); return; }
            resetProfileHTML();
            profileForm.classList.add('active-form'); profileForm.style.position = 'relative';
            tabsContainer.style.display = 'none'; wrapper.style.minHeight = '270px';
            currentForm = 'profile'; return;
        }
        if (formName === 'settings') {
            settingsForm.classList.add('active-form'); settingsForm.style.position = 'relative';
            tabsContainer.style.display = 'none'; wrapper.style.minHeight = '450px';
            const user = getCurrentUser();
            if (user) {
                dropdown.querySelector('#settings-username').value = '';
                dropdown.querySelector('#settings-password').value = '';
                const preview = dropdown.querySelector('#avatar-preview');
                const placeholder = dropdown.querySelector('#avatar-placeholder');
                if (user.avatar) { preview.src = user.avatar; preview.style.display = 'block'; placeholder.style.display = 'none'; }
                else { preview.style.display = 'none'; placeholder.style.display = ''; }
                const theme = user.theme || 'default';
                document.querySelectorAll('.theme-option').forEach(opt => opt.classList.toggle('active', opt.dataset.theme === theme));
            }
            currentForm = 'settings'; return;
        }
        tabsContainer.style.display = 'flex';
        if (formName === 'register') {
            loginForm.classList.add('active-form'); loginForm.style.position = 'absolute';
            registerForm.classList.add('active-form'); registerForm.style.position = 'absolute';
            loginForm.classList.add('slide-out-left'); registerForm.classList.add('slide-from-right');
            requestAnimationFrame(() => { registerForm.classList.remove('slide-from-right'); registerForm.classList.add('slide-in-right'); });
            wrapper.style.minHeight = '480px';
        } else if (formName === 'login') {
            loginForm.classList.add('active-form'); loginForm.style.position = 'absolute';
            registerForm.classList.add('active-form'); registerForm.style.position = 'absolute';
            registerForm.classList.add('slide-out-right'); loginForm.classList.add('slide-from-left');
            requestAnimationFrame(() => { loginForm.classList.remove('slide-from-left'); loginForm.classList.add('slide-in-left'); });
            wrapper.style.minHeight = '320px';
        } else if (formName === 'forgot') {
            loginForm.classList.add('active-form'); loginForm.style.position = 'absolute';
            forgotForm.classList.add('active-form'); forgotForm.style.position = 'relative';
            loginForm.classList.add('slide-out-left');
            tabsContainer.style.display = 'none'; wrapper.style.minHeight = '300px';
        }
        tabs.forEach(t => { t.classList.remove('active'); if (t.dataset.tab === formName && formName !== 'forgot') t.classList.add('active'); });
        currentForm = formName;
        setTimeout(() => {
            if (formName === 'register') { loginForm.classList.remove('active-form'); registerForm.classList.remove('slide-in-right'); }
            else if (formName === 'login') { registerForm.classList.remove('active-form'); loginForm.classList.remove('slide-in-left'); }
            else if (formName === 'forgot') { loginForm.classList.remove('active-form'); }
        }, 400);
    }

    tabs.forEach(tab => tab.addEventListener('click', function(e) { e.stopPropagation(); showForm(this.dataset.tab); }));
    dropdown.querySelector('#forgot-password-link').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); showForm('forgot'); });
    dropdown.querySelector('#back-to-login').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); showForm('login'); });
    dropdown.querySelector('#switch-to-login').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); showForm('login'); });
    dropdown.querySelector('#settings-back').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); showForm('profile'); });

    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', function() {
            document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            applyTheme(this.dataset.theme);
        });
    });

    const avatarUpload = dropdown.querySelector('#avatar-upload-area');
    const avatarFileInput = dropdown.querySelector('#avatar-file-input');
    const avatarPreview = dropdown.querySelector('#avatar-preview');
    const avatarPlaceholder = dropdown.querySelector('#avatar-placeholder');
    avatarUpload.addEventListener('click', () => avatarFileInput.click());
    avatarFileInput.addEventListener('change', function() {
        const file = this.files[0];
        if (!file || file.size > 2*1024*1024) { alert('Файл слишком большой!'); return; }
        const reader = new FileReader();
        reader.onload = function(e) { tempAvatar = e.target.result; avatarPreview.src = tempAvatar; avatarPreview.style.display = 'block'; avatarPlaceholder.style.display = 'none'; };
        reader.readAsDataURL(file);
    });

    dropdown.querySelector('#settings-save').addEventListener('click', function() {
        const user = getCurrentUser(); if (!user) return;
        const nu = dropdown.querySelector('#settings-username').value.trim();
        const np = dropdown.querySelector('#settings-password').value;
        const theme = document.querySelector('.theme-option.active')?.dataset.theme || 'default';
        const users = getUsers(); const ui = users.findIndex(u => u.username === user.username);
        if (nu && nu !== user.username) {
            if (users.find(u => u.username.toLowerCase() === nu.toLowerCase())) { alert('Имя занято!'); return; }
            users[ui].username = nu;
            const favs = getFavorites(); localStorage.removeItem('darkmods-favs-' + user.username);
            if (favs.length) localStorage.setItem('darkmods-favs-' + nu, JSON.stringify(favs));
        }
        if (np && np.length >= 6) { users[ui].password = np; }
        if (tempAvatar) { users[ui].avatar = tempAvatar; }
        users[ui].theme = theme;
        saveUsers(users);
        setCurrentUser({ username: users[ui].username, email: users[ui].email, avatar: users[ui].avatar, theme: theme });
        alert('Сохранено!'); showForm('profile');
    });

    function setupToggle(tid, iid) { const t = dropdown.querySelector('#'+tid), i = dropdown.querySelector('#'+iid); if (t && i) { t.classList.add('fa-eye'); t.addEventListener('click', function(e) { e.stopPropagation(); if (i.type==='password') { i.type='text'; t.classList.replace('fa-eye','fa-eye-slash'); } else { i.type='password'; t.classList.replace('fa-eye-slash','fa-eye'); } }); } }
    setupToggle('toggle-login-password','login-password');
    setupToggle('toggle-reg-password','reg-password');
    setupToggle('toggle-reg-password-confirm','reg-password-confirm');
    setupToggle('toggle-forgot-password','forgot-new-password');
    setupToggle('toggle-settings-password','settings-password');

    userProfile.addEventListener('click', function(e) {
        e.stopPropagation();
        if (dropdown.classList.contains('active')) { closeDropdown(); return; }
        if (getCurrentUser()) {
            resetAllForms(); resetProfileHTML();
            profileForm.classList.add('active-form'); profileForm.style.position = 'relative';
            tabsContainer.style.display = 'none';
            dropdown.querySelector('.login-forms-wrapper').style.minHeight = '270px';
            currentForm = 'profile';
        } else {
            resetAllForms();
            loginForm.classList.add('active-form'); loginForm.style.position = 'absolute';
            currentForm = 'login';
            tabs.forEach(t => { t.classList.remove('active'); if (t.dataset.tab === 'login') t.classList.add('active'); });
            tabsContainer.style.display = 'flex';
            dropdown.querySelector('.login-forms-wrapper').style.minHeight = '320px';
        }
        dropdown.classList.add('active', 'is-visible');
        const chev = userProfile.querySelector('.fa-chevron-down');
        if (chev) { chev.style.transform = 'rotate(180deg)'; chev.style.transition = 'transform 0.3s ease'; }
        setTimeout(() => dropdown.querySelector('#login-username')?.focus(), 400);
    });

    document.addEventListener('click', function(e) { if (!userProfile.contains(e.target)) closeDropdown(); });
    dropdown.addEventListener('click', function(e) { e.stopPropagation(); });

    function closeDropdown() {
        dropdown.classList.remove('active', 'is-visible');
        const chev = userProfile.querySelector('.fa-chevron-down');
        if (chev) chev.style.transform = 'rotate(0deg)';
        clearErrors();
        resetProfileHTML();
    }

    function clearErrors() { dropdown.querySelectorAll('input.error').forEach(i=>i.classList.remove('error')); }
    function showError(id) { const el=dropdown.querySelector('#'+id); if(el){el.classList.add('error');setTimeout(()=>el.classList.remove('error'),1500);} }

    dropdown.querySelector('#login-submit').addEventListener('click', function() {
        const u=dropdown.querySelector('#login-username').value.trim(), p=dropdown.querySelector('#login-password').value;
        clearErrors(); if(!u){showError('login-username');return;} if(!p){showError('login-password');return;}
        const user=getUsers().find(x=>x.username.toLowerCase()===u.toLowerCase()&&x.password===p);
        if(!user){showError('login-username');showError('login-password');return;}
        this.innerHTML='<i class="fas fa-spinner fa-spin"></i>';this.disabled=true;
        setTimeout(()=>{setCurrentUser({username:user.username,email:user.email,avatar:user.avatar,theme:user.theme});closeDropdown();this.innerHTML='<i class="fas fa-arrow-right-to-bracket"></i> Войти';this.style.background='';this.disabled=false;},500);
    });

    dropdown.querySelector('#register-submit').addEventListener('click', function() {
        const u=dropdown.querySelector('#reg-username').value.trim(), e=dropdown.querySelector('#reg-email').value.trim(), p=dropdown.querySelector('#reg-password').value, pc=dropdown.querySelector('#reg-password-confirm').value;
        clearErrors(); if(!u){showError('reg-username');return;} if(!e){showError('reg-email');return;} if(!p||p.length<6){showError('reg-password');return;} if(p!==pc){showError('reg-password-confirm');return;} if(!dropdown.querySelector('#agree-terms').checked)return;
        const users=getUsers(); if(users.find(x=>x.username.toLowerCase()===u.toLowerCase())){showError('reg-username');return;}
        users.push({username:u,email:e,password:p,theme:'default'}); saveUsers(users);
        this.innerHTML='<i class="fas fa-spinner fa-spin"></i>';this.disabled=true;
        setTimeout(()=>{setCurrentUser({username:u,email:e,theme:'default'});closeDropdown();this.innerHTML='<i class="fas fa-user-plus"></i> Зарегистрироваться';this.style.background='';this.disabled=false;['reg-username','reg-email','reg-password','reg-password-confirm'].forEach(id=>dropdown.querySelector('#'+id).value='');dropdown.querySelector('#agree-terms').checked=false;},500);
    });

    dropdown.querySelector('#forgot-submit').addEventListener('click', function() {
        const u=dropdown.querySelector('#forgot-username').value.trim(), np=dropdown.querySelector('#forgot-new-password').value;
        clearErrors(); if(!u){showError('forgot-username');return;} if(!np||np.length<6){showError('forgot-new-password');return;}
        const users=getUsers(), idx=users.findIndex(x=>x.username.toLowerCase()===u.toLowerCase());
        if(idx===-1){showError('forgot-username');return;} users[idx].password=np; saveUsers(users);
        this.innerHTML='<i class="fas fa-check"></i> Готово!';this.style.background='#0d9142';
        setTimeout(()=>{showForm('login');this.innerHTML='<i class="fas fa-save"></i> Сменить пароль';this.style.background='';dropdown.querySelector('#forgot-username').value='';dropdown.querySelector('#forgot-new-password').value='';},1500);
    });

    updateUI();
    const savedUser = getCurrentUser();
    if (savedUser) applyTheme(savedUser.theme);
});