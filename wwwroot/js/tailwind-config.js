// Tailwind Play CDN configuration. No npm or CSS build step is required.
if (window.tailwind) {
    window.tailwind.config = {
        theme: {
            extend: {
                colors: {
                    canvas: '#fff9f4', surface: '#f6f1ff', raised: '#ffe9df',
                    line: '#e4d9f3', copy: '#2d2a44', muted: '#625d7a',
                    brand: '#6d5bd0', accent: '#5b4bc4'
                },
                fontFamily: { sans: ['Sora', 'Segoe UI', 'Arial', 'sans-serif'] }
            }
        }
    };
}