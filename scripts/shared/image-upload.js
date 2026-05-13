export function initImageUpload({ input, preview, onImageChange }) {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    input.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target.result;
            preview.style.backgroundImage = `url(${base64})`;
            preview.dataset.image = base64;
            
            if (onImageChange) {
                onImageChange(true);
            }
        };
        reader.readAsDataURL(file);
    });

    return {
        getImage() {
            return preview.dataset.image || null;
        },
        setImage(base64) {
            if (base64) {
                preview.style.backgroundImage = `url(${base64})`;
                preview.dataset.image = base64;
                if (onImageChange) {
                    onImageChange(true);
                }
            }
        },
        removeImage() {
            preview.style.backgroundImage = 'none';
            delete preview.dataset.image;
            if (onImageChange) {
                onImageChange(false);
            }
        }
    };
}