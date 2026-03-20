/**
 * SlidesKit Block Showcase — demonstrates every block type
 */

const blockShowcasePresentation = {
    meta: {
        title: "SlidesKit Block Showcase",
        slug: "block-showcase",
        description: "All block types in one presentation.",
    },
    options: {
        showProgress: true,
        showFullScreen: true,
        allowKeyboard: true,
        allowScroll: false,
        showNotes: true,
    },
    defaults: {
        theme: "docs",
        alignVertically: "center",
    },
    themes: [
        {
            name: "docs",
            colors: {
                primary: "#0ea5e9",
                background: "#0f172a",
                text: "#f8fafc",
                cardBackground: "#1e293b",
                cardText: "#f8fafc",
            },
            fonts: {
                headline: "var(--font-geist-sans), system-ui, sans-serif",
                body: "var(--font-geist-sans), system-ui, sans-serif",
            },
        },
    ],
    slides: [
        {
            layout: "full",
            alignVertically: "center",
            showDivider: true,
            style: {
                background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 45%, #0c4a6e 100%)",
            },
            notes: "Welcome to the SlidesKit block showcase. This deck demonstrates every block type. Use arrows or the toolbar to navigate. Click the notes icon in the toolbar to open speaker notes in a separate window — each slide has notes!",
            content: [
                {
                    type: "title",
                    content: {
                        title: "SlidesKit",
                        subtitle: "Build slides from JSON. 16+ block types. Themes, speaker notes, keyboard nav.",
                        showDivider: true,
                    },
                },
                {
                    type: "text",
                    content: "Use arrows or the toolbar to navigate.",
                    size: "lg",
                },
            ],
        },
        {
            title: "Speaker Notes",
            subtitle: "Click the notes icon in the toolbar",
            layout: "full",
            alignVertically: "center",
            notes: "Speaker notes open in a separate window that stays in sync with the presentation. Perfect for presenter view — your audience sees the slides while you see your talking points. Each slide in this showcase has notes to demonstrate the feature.",
            content: [
                {
                    type: "text",
                    content: "Each slide has notes. Open the notes window via the toolbar to see them sync as you advance.",
                    size: "lg",
                },
                {
                    type: "list",
                    content: {
                        style: "bullet",
                        items: [
                            "Notes open in a separate window",
                            "Stays in sync with current slide",
                            "Add notes to any slide in your presentation",
                        ],
                    },
                },
            ],
        },
        {
            title: "Research & Dense Layouts",
            subtitle: "Packed slides for reports, findings, and data-heavy content",
            layout: "full",
            alignVertically: "top",
            notes: "SlidesKit handles dense, research-style layouts. Combine columns, tables, lists, cards, and text to create information-rich slides. Perfect for quarterly reports, research findings, or technical documentation.",
            content: [
                {
                    type: "columns",
                    content: {
                        left: [
                            {
                                type: "title",
                                content: {
                                    title: "Key Findings",
                                    subtitle: "Q4 2024",
                                    showDivider: true,
                                },
                            },
                            {
                                type: "list",
                                content: {
                                    style: "check",
                                    items: [
                                        { text: "Conversion up 23%", checked: true },
                                        { text: "NPS score +12 pts", checked: true },
                                        { text: "Churn reduced 8%", checked: true },
                                    ],
                                },
                            },
                            {
                                type: "text",
                                content: "Primary drivers: onboarding flow and support response time.",
                                size: "sm",
                            },
                        ],
                        right: [
                            {
                                type: "table",
                                content: {
                                    headers: ["Metric", "Target", "Actual"],
                                    rows: [
                                        ["Revenue", "1.2M", "1.34M"],
                                        ["Users", "50k", "58k"],
                                        ["Retention", "85%", "91%"],
                                    ],
                                },
                            },
                            {
                                type: "quote",
                                content: {
                                    text: "The data speaks for itself.",
                                    attribution: "Research Team",
                                    role: "Analytics",
                                },
                            },
                        ],
                    },
                },
                {
                    type: "card",
                    content: {
                        opaque: true,
                        blocks: [
                            {
                                type: "text",
                                content: "Combine blocks freely: columns, grids, cards, tables, lists, quotes. Nest cards inside grids. Layer content over images. Build slides from JSON.",
                                size: "sm",
                            },
                        ],
                    },
                },
            ],
        },
        {
            title: "Text",
            subtitle: "size: xs, sm, md, lg, xl, xxl",
            layout: "full",
            alignVertically: "center",
            notes: "Text block: content (string) + optional size. Sizes: xs, sm, md (default), lg, xl, xxl. Can also use custom sizes if defined in theme/defaults.sizes.texts.",
            content: [
                { type: "text", content: "xs", size: "xs" },
                { type: "text", content: "sm", size: "sm" },
                { type: "text", content: "md (default)", size: "md" },
                { type: "text", content: "lg", size: "lg" },
                { type: "text", content: "xl", size: "xl" },
                { type: "text", content: "xxl", size: "xxl" },
            ],
        },
        {
            title: "Title Block",
            subtitle: "Standalone title with optional divider",
            layout: "full",
            alignVertically: "center",
            notes: "Title block: content.title, content.subtitle, content.showDivider. Use when you need a title as a content block (e.g. inside a card or layered overlay) rather than slide-level title.",
            content: [
                {
                    type: "title",
                    content: {
                        title: "Block Title",
                        subtitle: "Optional subtitle",
                        showDivider: true,
                    },
                },
            ],
        },
        {
            title: "Image",
            subtitle: "With caption and aspect",
            layout: "full",
            alignVertically: "center",
            notes: "Image block: src, alt, caption, aspect (video/square/portrait), slanted, standing. Use expand: true to fill available space. Caption appears below the image.",
            content: [
                {
                    type: "image",
                    content: {
                        src: "/images/pitches/sole_search/logo.png",
                        alt: "Example",
                        caption: "Image with caption",
                        aspect: "square",
                    },
                },
            ],
        },
        {
            title: "List",
            subtitle: "bullet, number, check",
            layout: "full",
            alignVertically: "center",
            notes: "List block: style (bullet, number, check), items (string[] or {text, checked?}[]). Check style supports checked/unchecked for todo lists.",
            content: [
                {
                    type: "list",
                    content: {
                        style: "bullet",
                        items: ["Bullet one", "Bullet two"],
                    },
                },
                {
                    type: "list",
                    content: {
                        style: "number",
                        items: ["First", "Second", "Third"],
                    },
                },
                {
                    type: "list",
                    content: {
                        style: "check",
                        items: [
                            { text: "Done", checked: true },
                            { text: "Todo", checked: false },
                        ],
                    },
                },
            ],
        },
        {
            title: "Table",
            subtitle: "Headers + rows",
            layout: "full",
            alignVertically: "center",
            notes: "Table block: headers (string[]), rows (string[][]). Renders a styled table with theme colors. Good for metrics, comparisons, data.",
            content: [
                {
                    type: "table",
                    content: {
                        headers: ["Col A", "Col B"],
                        rows: [
                            ["Row 1", "Data"],
                            ["Row 2", "Data"],
                        ],
                    },
                },
            ],
        },
        {
            title: "Columns",
            subtitle: "Left + right split",
            layout: "full",
            alignVertically: "center",
            notes: "Columns block: content.left and content.right arrays of blocks. 50/50 split on desktop, stacked on mobile. Classic image + text split layout.",
            content: [
                {
                    type: "columns",
                    content: {
                        left: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/sole_search/3.png",
                                    alt: "Left",
                                    caption: "Image",
                                },
                            },
                        ],
                        right: [
                            {
                                type: "text",
                                content: "Text on the right.",
                                size: "md",
                            },
                            {
                                type: "list",
                                content: {
                                    style: "bullet",
                                    items: ["Item 1", "Item 2"],
                                },
                            },
                        ],
                    },
                },
            ],
        },
        {
            title: "Card",
            subtitle: "Opaque and semi-transparent",
            layout: "full",
            alignVertically: "center",
            notes: "Card block: blocks (array of any content), opaque (true = solid bg, false = semi-transparent). Nests any block types. Great for callouts.",
            content: [
                {
                    type: "card",
                    content: {
                        blocks: [
                            {
                                type: "text",
                                content: "Card with nested blocks.",
                                size: "md",
                            },
                            {
                                type: "list",
                                content: {
                                    style: "check",
                                    items: [{ text: "Works", checked: true }],
                                },
                            },
                        ],
                        opaque: true,
                    },
                },
            ],
        },
        {
            title: "Grid",
            subtitle: "Rows × columns layout",
            layout: "full",
            alignVertically: "center",
            notes: "Grid block: rows, columns, cells (row-major order). cells[i] = blocks for cell at row floor(i/cols), col i % cols. Flexible layout for dashboards.",
            content: [
                {
                    type: "grid",
                    content: {
                        rows: 2,
                        columns: 3,
                        cells: [
                            [{ type: "text", content: "A1" }],
                            [{ type: "text", content: "A2" }],
                            [{ type: "text", content: "A3" }],
                            [{ type: "text", content: "B1" }],
                            [{ type: "text", content: "B2" }],
                            [{ type: "text", content: "B3" }],
                        ],
                    },
                },
            ],
        },
        {
            title: "Layered",
            subtitle: "Base + overlay",
            layout: "full",
            alignVertically: "center",
            notes: "Layered block: content (base block, e.g. image), layer (overlay block or string), layerPosition (center, top, bottom, corners). Base fills; overlay floats on top.",
            content: [
                {
                    type: "layered",
                    content: {
                        content: {
                            type: "image",
                            content: {
                                src: "/images/pitches/sole_search/6.png",
                                alt: "Base",
                            },
                            expand: true,
                        },
                        layer: {
                            type: "card",
                            content: {
                                blocks: [
                                    {
                                        type: "text",
                                        content: "Overlay text",
                                        size: "lg",
                                    },
                                ],
                                opaque: true,
                            },
                        },
                        layerPosition: "center",
                    },
                },
            ],
        },
        {
            title: "Collage",
            subtitle: "moodBoard or grid",
            layout: "full",
            alignVertically: "center",
            notes: "Collage block: images array, layout (moodBoard = overlapping, grid = 3x3), optional layer overlay. moodBoard gives organic overlap; grid is structured.",
            content: [
                {
                    type: "collage",
                    content: {
                        images: [
                            "/images/pitches/sole_search/1.png",
                            "/images/pitches/sole_search/2.png",
                            "/images/pitches/sole_search/4.png",
                            "/images/pitches/sole_search/5.png",
                            "/images/pitches/sole_search/6.png",
                            "/images/pitches/sole_search/7.png",
                        ],
                        layout: "moodBoard",
                        overflow: true,
                        layer: {
                            type: "title",
                            content: {
                                title: "Collage + Layer",
                                subtitle: "Optional overlay",
                                showDivider: false,
                            },
                        },
                        layerPosition: "center",
                    },
                },
            ],
        },
        {
            title: "Html",
            subtitle: "Sanitized HTML",
            layout: "full",
            alignVertically: "center",
            notes: "Html block: content.html (string). Rendered via DOMPurify — inline tags like strong, em, a allowed; scripts and dangerous markup stripped.",
            content: [
                {
                    type: "html",
                    content: {
                        html: "<p>This is <strong>HTML</strong> with <em>inline</em> tags.</p>",
                    },
                },
            ],
        },
        {
            title: "Component",
            subtitle: "Custom React from registry",
            layout: "full",
            alignVertically: "center",
            notes: "Component block: name (string), props (object). Requires componentRegistry passed to Presentation. Use for custom React components (badges, charts, etc.).",
            content: [
                {
                    type: "component",
                    content: {
                        name: "DemoBadge",
                        props: { label: "Component Block" },
                    },
                },
            ],
        },
        {
            title: "StyleGuide",
            subtitle: "Colors + typography",
            layout: "full",
            alignVertically: "center",
            notes: "StyleGuide block: title, colors [{name, hex, label?}], typography {headline?, body?}. Displays color swatches and font samples. Good for design-system slides.",
            content: [
                {
                    type: "styleGuide",
                    content: {
                        title: "Theme",
                        colors: [
                            { name: "Primary", hex: "#0ea5e9", label: "Accent" },
                            { name: "Background", hex: "#0f172a" },
                            { name: "Text", hex: "#f8fafc" },
                        ],
                        typography: {
                            headline: "Headline sample",
                            body: "Body text sample.",
                        },
                    },
                },
            ],
        },
        {
            title: "Quote",
            subtitle: "Blockquote with attribution",
            layout: "full",
            alignVertically: "center",
            notes: "Quote block: text, attribution?, role?. Renders as blockquote with left border. Optional footer for attribution and role (e.g. CEO, Company).",
            content: [
                {
                    type: "quote",
                    content: {
                        text: "A quote block with optional attribution.",
                        attribution: "Author",
                        role: "Role",
                    },
                },
            ],
        },
        {
            title: "Code",
            subtitle: "Syntax highlighting (Shiki)",
            layout: "full",
            alignVertically: "center",
            notes: "Code block: code (string), lang (e.g. javascript, typescript), theme (e.g. github-dark). Requires codeBlockRegistry from @slideskit/code. Scrollable when long.",
            content: [
                {
                    type: "code",
                    content: {
                        code: `function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet("SlidesKit"));`,
                        lang: "javascript",
                        theme: "github-dark",
                    },
                },
            ],
        },
        {
            title: "Video",
            subtitle: "YouTube, Vimeo, files",
            layout: "full",
            alignVertically: "center",
            notes: "Video block: src (URL), controls, muted, aspect (video/square/portrait). Requires videoBlockRegistry from @slideskit/video. Uses react-player for playback.",
            content: [
                {
                    type: "video",
                    content: {
                        src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                        controls: true,
                        muted: true,
                        aspect: "video",
                    },
                },
            ],
        },
    ],
};

export default blockShowcasePresentation;
