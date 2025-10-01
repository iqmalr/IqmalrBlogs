export function renderRichText(content: string) {
    try {
        const data = JSON.parse(content);
        return data.root.children
            .map((p: any) => {
                if (p.type === 'paragraph') {
                    const text = p.children
                        .map((c: any) => {
                            let textContent = c.text || '';
                            if (c.format === 1) textContent = `<strong>${textContent}</strong>`;
                            if (c.format === 2) textContent = `<em>${textContent}</em>`;
                            return textContent;
                        })
                        .join('');
                    return `<p class="mb-6 leading-relaxed">${text}</p>`;
                }
                return '';
            })
            .join('');
    } catch (err) {
        console.error("Failed to parse content JSON:", err);
        return `<p class="mb-6 leading-relaxed">${content}</p>`;
    }
}