export function createGroupedMultiSelect({ groups, placeholder, onChange, initialSelected }) {
    const container = document.createElement('div');
    container.className = 'multi-select multi-select--grouped';
    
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
    
    const optionsList = document.createElement('div');
    optionsList.className = 'multi-select__options';
    
    dropdown.appendChild(optionsList);
    container.appendChild(trigger);
    container.appendChild(dropdown);
    
    let selectedValues = new Set(initialSelected || []);
    let isOpen = false;
    
    function toggleDropdown() {
        isOpen = !isOpen;
        dropdown.style.display = isOpen ? 'block' : 'none';
        container.classList.toggle('multi-select--open', isOpen);
    }
    
    function closeDropdown() {
        isOpen = false;
        dropdown.style.display = 'none';
        container.classList.remove('multi-select--open');
    }
    
    function updateTrigger() {
        const selectedLabels = [];
        groups.forEach(group => {
            group.options.forEach(opt => {
                if (selectedValues.has(opt.value)) {
                    selectedLabels.push(opt.label);
                }
            });
        });
        
        trigger.querySelector('.multi-select__placeholder').textContent = 
            selectedLabels.length > 0 ? selectedLabels.join(', ') : placeholder;
    }
    
    function renderGroupedOptions() {
        optionsList.innerHTML = '';
        
        groups.forEach(group => {
            const groupEl = document.createElement('div');
            groupEl.className = 'multi-select__group';
            
            const groupLabel = document.createElement('div');
            groupLabel.className = 'multi-select__group-label';
            groupLabel.textContent = group.name;
            
            groupEl.appendChild(groupLabel);
            
            group.options.forEach(option => {
                const optionEl = document.createElement('div');
                optionEl.className = `multi-select__option ${selectedValues.has(option.value) ? 'multi-select__option--selected' : ''}`;
                
                const radio = document.createElement('div');
                radio.className = 'multi-select__radio';
                
                const label = document.createElement('span');
                label.className = 'multi-select__option-label';
                label.textContent = option.label;
                
                optionEl.appendChild(radio);
                optionEl.appendChild(label);
                
                optionEl.addEventListener('click', (e) => {
                    e.stopPropagation();
                    
                    const otherOptionsInGroup = group.options
                        .map(opt => opt.value)
                        .filter(val => val !== option.value);
                    
                    otherOptionsInGroup.forEach(val => selectedValues.delete(val));
                    
                    if (selectedValues.has(option.value)) {
                        selectedValues.delete(option.value);
                    } else {
                        selectedValues.add(option.value);
                    }
                    
                    renderGroupedOptions();
                    updateTrigger();
                    if (onChange) onChange(Array.from(selectedValues));
                });
                
                groupEl.appendChild(optionEl);
            });
            
            optionsList.appendChild(groupEl);
        });
    }
    
    renderGroupedOptions();
    updateTrigger();
    
    trigger.addEventListener('click', toggleDropdown);
    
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
    
    container.setOptions = (groupsData, selected) => {
        groups = groupsData;
        selectedValues = new Set(selected || []);
        renderGroupedOptions();
        updateTrigger();
    };
    
    return container;
}