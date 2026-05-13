export function initEditor({ container, data = null }) {
    return new EditorJS({
        holder: container,
        placeholder: 'Текст...',
        data: data || undefined
    });
}