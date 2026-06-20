// mods.js - Поиск и фильтрация модов

document.addEventListener('DOMContentLoaded', function() {

    const searchInput = document.getElementById('mods-search-input');
    const searchClear = document.getElementById('search-clear');
    const modItems = document.querySelectorAll('.mod-item');
    const filterOptions = document.querySelectorAll('.filter-option');
    const filterTags = document.querySelectorAll('.filter-tag-main');

    // ===== ПОИСК =====
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            
            modItems.forEach(item => {
                const title = item.querySelector('h3')?.textContent.toLowerCase() || '';
                const desc = item.querySelector('.mod-item-desc')?.textContent.toLowerCase() || '';
                const author = item.querySelector('.mod-item-author')?.textContent.toLowerCase() || '';
                
                if (title.includes(query) || desc.includes(query) || author.includes(query)) {
                    item.classList.remove('hidden-by-search');
                } else {
                    item.classList.add('hidden-by-search');
                }
            });

            searchClear.style.display = query ? 'flex' : 'none';
        });

        searchClear.addEventListener('click', function() {
            searchInput.value = '';
            modItems.forEach(item => item.classList.remove('hidden-by-search'));
            searchClear.style.display = 'none';
            searchInput.focus();
        });
    }

    // ===== ФИЛЬТРЫ =====
    filterOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdown = this.closest('.filter-dropdown');
            const options = dropdown.querySelectorAll('.filter-option');
            
            // Обновляем активную опцию
            options.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Закрытие dropdown при клике вне
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.filter-dropdown')) {
            // Не закрываем, оставляем hover-поведениеф
        }
    });

});