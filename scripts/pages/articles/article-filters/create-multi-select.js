export function createMultiSelect({ placeholder, searchPlaceholder, emptyMessage, onChange }) {
    const container = document.createElement('div');
    container.className = 'multi-select';
    
    const trigger = document.createElement('div');
    trigger.className = 'multi-select__trigger';
    trigger.tabIndex = 0;
    trigger.innerHTML = `
        <span class="multi-select__placeholder">${placeholder}</span>
        <svg 
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-chevron-down-icon lucide-chevron-down multi-select__arrow"
        >
            <path d="m6 9 6 6 6-6"/>
        </svg>
    `;
    
    const dropdown = document.createElement('div');
    dropdown.className = 'multi-select__dropdown';
    dropdown.style.display = 'none';
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'multi-select__search';
    searchInput.placeholder = searchPlaceholder || 'Поиск...';
    
    const optionsList = document.createElement('div');
    optionsList.className = 'multi-select__options';
    
    if (emptyMessage) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'multi-select__empty';
        emptyEl.textContent = emptyMessage;
        optionsList.appendChild(emptyEl);
    }
    
    dropdown.appendChild(searchInput);
    dropdown.appendChild(optionsList);
    container.appendChild(trigger);
    container.appendChild(dropdown);
    
    let options = [];
    let selectedValues = new Set();
    let isOpen = false;
    
    function toggleDropdown() {
        isOpen = !isOpen;
        dropdown.style.display = isOpen ? 'block' : 'none';
        container.classList.toggle('multi-select--open', isOpen);
        if (isOpen) {
            searchInput.focus();
        }
    }
    
    function closeDropdown() {
        isOpen = false;
        dropdown.style.display = 'none';
        container.classList.remove('multi-select--open');
        searchInput.value = '';
        renderOptions(options);
    }
    
    function updateTrigger() {
        const selectedCount = selectedValues.size;
        trigger.querySelector('.multi-select__placeholder').textContent = 
            selectedCount > 0 ? `Выбрано: ${selectedCount}` : placeholder;
    }
    
    function renderOptions(opts) {
        const searchQuery = searchInput.value.toLowerCase();
        const filtered = opts.filter(opt => 
            opt.label.toLowerCase().includes(searchQuery)
        );
        
        optionsList.innerHTML = '';
        
        if (filtered.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'multi-select__empty';
            emptyEl.textContent = emptyMessage || 'Ничего не найдено';
            optionsList.appendChild(emptyEl);
            return;
        }
        
        filtered.forEach(option => {
            const optionEl = document.createElement('div');
            optionEl.className = `multi-select__option ${selectedValues.has(option.value) ? 'multi-select__option--selected' : ''}`;
            
            const checkbox = document.createElement('div');
            checkbox.className = 'multi-select__checkbox';
            
            const label = document.createElement('span');
            label.className = 'multi-select__option-label';
            label.textContent = option.label;
            
            optionEl.appendChild(checkbox);
            optionEl.appendChild(label);
            
            optionEl.addEventListener('click', (e) => {
                e.stopPropagation();
                if (selectedValues.has(option.value)) {
                    selectedValues.delete(option.value);
                } else {
                    selectedValues.add(option.value);
                }
                renderOptions(opts);
                updateTrigger();
                if (onChange) onChange(Array.from(selectedValues));
            });
            
            optionsList.appendChild(optionEl);
        });
    }
    
    container.setOptions = (opts, selected) => {
        options = opts.map(opt => typeof opt === 'string' ? { value: opt, label: opt } : opt);
        selectedValues = new Set(selected || []);
        renderOptions(options);
        updateTrigger();
    };
    
    trigger.addEventListener('click', toggleDropdown);
    
    searchInput.addEventListener('input', () => {
        renderOptions(options);
    });
    
    searchInput.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    document.addEventListener('click', (e) => {
        if (!container.contains(e.target) && isOpen) {
            closeDropdown();
        }
    });
    
    container.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDropdown();
        }
    });
    
    return container;
}