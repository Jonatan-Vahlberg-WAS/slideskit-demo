/**
 * PLOT TWIST — Hyper-local plant-sharing app
 * Tagline: Propagate the Neighborhood.
 * Earth palette: off-whites, soft greens, organic and approachable
 */

const PLOT_TWIST_PALETTE = [
    { name: "The Mist", hex: "#fdfcf0", label: "Neutral Bg" },
    { name: "The Leaf", hex: "#588157", label: "Brand" },
    { name: "The Clay", hex: "#bc6c25", label: "Accent" },
];

const plotTwistPitch = {
    meta: {
        title: "PLOT TWIST",
        slug: "plot-twist-pitch",
        description:
            "A hyper-local plant-sharing app. Replace the big box store with a map of your neighbors' windowsills.",
        tags: ["plants", "sharing", "hyperlocal", "community"],
    },

    options: {
        showProgress: true,
        showFullScreen: true,
        allowKeyboard: true,
        allowScroll: false,
        showNotes: false,
    },

    defaults: {
        theme: "earth",
        alignVertically: "center",
        sizes: {
            texts: {
                md: "1.125rem",
                lg: "1.375rem",
                xl: "1.625rem",
                xxl: "2rem",
            },
        },
    },

    themes: [
        {
            name: "earth",
            colors: {
                primary: "#588157",
                background: "#344e41",
                text: "#f0f4ef",
                cardBackground: "#3d5a4a",
                cardText: "#f0f4ef",
            },
            fonts: {
                headline: "var(--font-geist-sans), system-ui, sans-serif",
                body: "var(--font-geist-sans), system-ui, sans-serif",
            },
        },
    ],

    slides: [
        // ─── 1. Hero ────────────────────────────────────────────────────────────────
        {
            layout: "full",
            alignVertically: "center",
            content: [
                {
                    type: "layered",
                    content: {
                        content: {
                            type: "image",
                            content: {
                                src: "/images/pitches/plottwist/logo.png",
                                alt: "Community greenhouse",
                            },
                            expand: true,
                        },
                        layer: {
                            type: "title",
                            content: {
                                title: "PLOT TWIST",
                                subtitle: "Propagate the Neighborhood.",
                                showDivider: true,
                            },
                        },
                        layerPosition: "bottom",
                        layerClassName:
                            "!w-full !max-w-none flex flex-col items-center pb-16 bg-gradient-to-t from-[#344e41]/95 via-[#344e41]/50 to-transparent text-[#f0f4ef] px-8",
                    },
                },
            ],
        },

        // ─── 2. Collage — big idea ──────────────────────────────────────────────────
        {
            layout: "full",
            alignVertically: "center",
            content: [
                {
                    type: "collage",
                    content: {
                        images: [
                            { src: "/images/pitches/plottwist/1.png", alt: "Plants" },
                            { src: "/images/pitches/plottwist/2.png", alt: "Cuttings" },
                            { src: "/images/pitches/plottwist/3.png", alt: "Windowsill" },
                            { src: "/images/pitches/plottwist/4.png", alt: "Propagation" },
                        ],
                        layout: "grid",
                        overflow: true,
                        layer: {
                            type: "title",
                            content: {
                                title: "Forget the Big Box Store",
                                subtitle: "Your neighbors already have what you need.",
                                showDivider: false,
                            },
                        },
                        layerPosition: "center",
                        layerClassName:
                            "!w-full !max-w-2xl text-center bg-[#344e41]/85 text-[#f0f4ef] px-10 py-8 rounded-xl backdrop-blur-sm",
                    },
                },
            ],
        },

        // ─── 3. Design System — palette ─────────────────────────────────────────────
        {
            title: "The Earth Palette",
            subtitle: "Grounded in nature. Designed to feel like a walk outside.",
            showDivider: true,
            layout: "full",
            alignVertically: "center",
            content: [
                {
                    type: "styleGuide",
                    content: {
                        title: "Style Guide",
                        colors: PLOT_TWIST_PALETTE,
                        typography: {
                            headline: "Serif titles",
                            body: "16px radius, Sans buttons — clean and earthy.",
                        },
                    },
                },
            ],
        },

        // ─── 4. Map View — split (image left) ───────────────────────────────────────
        {
            title: "The Map View",
            subtitle: "Frontend Focus",
            showDivider: true,
            layout: "full",
            content: [
                {
                    type: "columns",
                    className: "slideskit-columns-centered",
                    content: {
                        left: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/plottwist/5.png",
                                    alt: "Map pins",
                                    caption: "Plant pins on the map",
                                    standing: true,
                                },
                            },
                        ],
                        right: [
                            {
                                type: "text",
                                content: "No boring lists. Just a living map of your street.",
                                size: "lg",
                            },
                            {
                                type: "list",
                                className: "text-xl",
                                content: {
                                    style: "bullet",
                                    items: [
                                        "Leaflet.js for lightweight, interactive plant pins on a neighborhood map.",
                                        "Quick View — tap a pin to see a photo and hit Request Trade in one step.",
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 5. Simple Swap — split (content left, image right) ──────────────────────
        {
            title: "The Simple Swap",
            subtitle: "Backend Focus — No Chat, Just a Handshake",
            showDivider: true,
            layout: "full",
            content: [
                {
                    type: "columns",
                    className: "slideskit-columns-centered",
                    content: {
                        left: [
                            {
                                type: "list",
                                className: "text-xl",
                                content: {
                                    style: "bullet",
                                    items: [
                                        "A lightweight Trades collection in MongoDB. No chat system needed.",
                                        "Request, notify, approve. User B gets a notification and confirms with one click.",
                                        "Meeting instructions appear on approval. That is the whole flow.",
                                    ],
                                },
                            },
                        ],
                        right: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/plottwist/6.png",
                                    alt: "Handshake trade",
                                    caption: "Request. Approve. Meet.",
                                    standing: true,
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 6. Plant Profile — split (image left) ───────────────────────────────────
        {
            title: "The Plant Profile",
            subtitle: "Data Focus — Keep the Schema Light",
            showDivider: true,
            layout: "full",
            content: [
                {
                    type: "columns",
                    className: "slideskit-columns-centered",
                    content: {
                        left: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/plottwist/3.png",
                                    alt: "Plant profile",
                                    caption: "Name, image, light, location",
                                    standing: true,
                                },
                            },
                        ],
                        right: [
                            {
                                type: "list",
                                className: "text-xl",
                                content: {
                                    style: "bullet",
                                    items: [
                                        "Four fields: Name, Image URL, Light Level (1 to 3), Location as coordinates.",
                                        "A clean upload form is all it takes to put a cutting on the neighborhood map.",
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 7. Three Pillars — table ──────────────────────────────────────────────
        {
            title: "The Scope",
            subtitle: "Three pillars. One MEN-stack timeframe.",
            showDivider: true,
            layout: "full",
            content: [
                {
                    type: "table",
                    className: "text-xl",
                    content: {
                        headers: ["Pillar", "Focus", "Goal"],
                        rows: [
                            ["Map View", "Frontend", "Leaflet, plant pins, and a quick-view card"],
                            ["Simple Swap", "Backend", "Trades collection with a request and approve handshake"],
                            ["Plant Profile", "Data", "Light schema and an upload form to the neighborhood map"],
                        ],
                    },
                },
            ],
        },

        // ─── 8. Close ──────────────────────────────────────────────────────────────
        {
            title: "PLOT TWIST",
            subtitle: "Propagate the Neighborhood.",
            showDivider: true,
            layout: "full",
            alignVertically: "center",
            content: [
                {
                    type: "text",
                    content: "Every street. A community greenhouse.",
                    size: "xxl",
                    className: "text-center",
                },
            ],
        },
    ],
};

export default plotTwistPitch;