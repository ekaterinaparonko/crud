export async function buildArticleData({ form, editor, authorsField, tagsField }) {
    const content = await editor.save();

    return {
        title: form.elements.titleInput.value.trim(),
        description: form.elements.descriptionTextarea.value.trim(),
        date: form.elements.dateInput.value,

        authors: authorsField.getValues(),
        tags: tagsField.getValues(),

        content
    };
}