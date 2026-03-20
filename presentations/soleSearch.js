/**
 * SOLE_SEARCH — High-velocity sneaker marketplace pitch
 * Ported to SlidesKit schema with improved copy & engagement
 */

const soleSearchPitch = {
    meta: {
        title: "SOLE_SEARCH",
        slug: "sole-search-pitch",
        description:
            "High-velocity sneaker marketplace — from static store to live event. Built for the hype.",
        tags: ["marketplace", "sneakers", "fullstack", "real-time"],
    },

    options: {
        showProgress: true,
        showFullScreen: true,
        allowKeyboard: true,
        allowScroll: false,
        showNotes: false,
    },

    defaults: {
        theme: "cyber",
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
            name: "cyber",
            colors: {
                primary: "#22d3ee",
                background: "#08080b",
                text: "#e4e4e7",
                cardBackground: "#111114",
                cardText: "#e4e4e7",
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
                                src: "/images/pitches/sole_search/logo.png",
                                alt: "SOLE_SEARCH hero",
                            },
                            expand: true,
                        },
                        layer: {
                            type: "title",
                            content: {
                                title: "SOLE_SEARCH",
                                subtitle: "Catch the Drop. Own the Culture.",
                                showDivider: true,
                            },
                        },
                        layerPosition: "bottom",
                        layerClassName:
                            "!w-full !max-w-none flex flex-col items-center pb-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white px-8",
                    },
                },
            ],
        },

        // ─── 2. The Scene ──────────────────────────────────────────────────────────
        {
            layout: "full",
            content: [
                {
                    type: "layered",
                    content: {
                        content: {
                            type: "collage",
                            content: {
                                images: [
                                    { src: "/images/pitches/sole_search/1.png", alt: "Sneaker culture" },
                                    { src: "/images/pitches/sole_search/2.png", alt: "Drop culture" },
                                    { src: "/images/pitches/sole_search/8.png", alt: "Retail frenzy" },
                                    { src: "/images/pitches/sole_search/4.png", alt: "Hype cycle" },
                                    { src: "/images/pitches/sole_search/7.png", alt: "Limited pairs" },
                                    { src: "/images/pitches/sole_search/6.png", alt: "Street style" },
                                ],
                                layout: "moodBoard",
                            },
                        },
                        layer: {
                            type: "title",
                            content: {
                                title: "The Hype Surge",
                                subtitle: "1,000 people. 10 items. You have seconds.",
                                showDivider: false,
                            },
                        },
                        layerPosition: "center",
                        layerClassName:
                            "!w-full !max-w-2xl text-center bg-black/75 text-white px-10 py-8 rounded-xl backdrop-blur-sm",
                    },
                },
            ],
        },

        // ─── 3. The Problem ────────────────────────────────────────────────────────
        {
            title: "What Happens When 1,000 People Want 10 Items?",
            subtitle: "Two problems that will break your backend",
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
                                    src: "/images/pitches/sole_search/3.png",
                                    alt: "Sell-out rush",
                                    caption: "Items vanish in seconds — your system has to keep up.",
                                    standing: true,
                                },
                            },
                        ],
                        right: [
                            {
                                type: "text",
                                content:
                                    "In Hakim Livs, stock was never a problem. Here, everything changes the moment you go live.",
                                size: "lg",
                            },
                            {
                                type: "list",
                                className: "text-xl",
                                content: {
                                    style: "bullet",
                                    items: [
                                        "The Backend as Referee — Your server has one job: decide exactly who got the shoes first, then immediately tell everyone else \"Too Late.\"",
                                        "The Double-Sell Disaster — Sloppy code sells 12 pairs you don't own. We build for 100% accuracy, every single time.",
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 4. The Data Model ─────────────────────────────────────────────────────
        {
            title: "Designing for Complexity",
            subtitle: "The data model that makes it all work",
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
                                        "Model vs. Variant — One Air Jordan (Product) has many sizes (Variants). Each size owns its own stock count and price.",
                                        "The Transaction — Every Order links a User, a Product, and a `sizeId`. Nothing is ambiguous.",
                                        "The Status Field — A product travels: `Upcoming → Live → Sold Out`. The UI follows that state exactly.",
                                    ],
                                },
                            },
                        ],
                        right: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/sole_search/5.png",
                                    alt: "MEN data schema diagram",
                                    caption: "Product vs. Variant — the schema that prevents chaos.",
                                    standing: true,
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 5. Frontend Feel ──────────────────────────────────────────────────────
        {
            title: "Real-Time Feel. Zero Framework.",
            subtitle: "Vanilla JS doing serious work",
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
                                    src: "/images/pitches/sole_search/6.png",
                                    alt: "Live timer and dynamic UI states",
                                    caption: "Live timers, dynamic states — all in vanilla JS.",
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
                                        "Countdown Engine — `setInterval` ticking down to the Drop. Every second counts, literally.",
                                        "Dynamic States — \"Sold Out\" grays and disables Add to Cart the instant stock hits zero.",
                                        "Toast Notifications — \"Someone in Stockholm just grabbed these!\" — engineered urgency, not theatre.",
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 6. The Flow ───────────────────────────────────────────────────────────
        {
            title: "From Request to Receipt",
            subtitle: "Every step is intentional",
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
                                    style: "number",
                                    items: [
                                        "Validation First — Backend confirms `stock > 0` before writing a single byte to the database.",
                                        "Atomic Update — MongoDB `$inc: { stock: -1 }` makes the subtraction race-safe by design.",
                                        "Feedback Loop — A `fetch()` on every Product Detail load means users never see \"In Stock\" when it isn't.",
                                    ],
                                },
                            },
                        ],
                        right: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/sole_search/7.png",
                                    alt: "Data flow diagram",
                                    caption: "Validate → Update atomically → Confirm instantly.",
                                    standing: true,
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 7. Simulated WebSockets ───────────────────────────────────────────────
        {
            title: "Simulated WebSockets",
            subtitle: "Live atmosphere without the infrastructure",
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
                                    src: "/images/pitches/sole_search/8.png",
                                    alt: "Live viewer ticker and stock alerts",
                                    caption: "Live Viewers + low-stock alerts — tension is a feature.",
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
                                        "Live Ticker — Long polling every 10 seconds updates the \"Live Viewers\" count. No WebSocket needed.",
                                        "Visual Urgency — Size buttons turn red when stock drops below 3. Scarcity made visible.",
                                        "The Drop Moment — The teacher triggers a Drop; every student's site updates in real-time. A classroom-scale stress test.",
                                    ],
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 8. Success Metrics ────────────────────────────────────────────────────
        {
            title: "What Done Looks Like",
            subtitle: "Three non-negotiables for a successful MVP",
            showDivider: true,
            layout: "full",
            content: [
                {
                    type: "columns",
                    className: "slideskit-columns-centered",
                    content: {
                        left: [
                            {
                                type: "table",
                                className: "text-xl",
                                content: {
                                    headers: ["Metric", "Target"],
                                    rows: [
                                        ["Inventory Lockdown", "Zero overselling — ever"],
                                        ["Size-Specific Logic", "Can't add Size 44 if only 42 is in stock"],
                                        ["Rush UX", "A checkout that feels fast and high-stakes"],
                                    ],
                                },
                            },
                        ],
                        right: [
                            {
                                type: "image",
                                content: {
                                    src: "/images/pitches/sole_search/9.png",
                                    alt: "Checkout flow screenshot",
                                    caption: "Fast, sleek, and just a little nerve-wracking.",
                                    standing: true,
                                },
                            },
                        ],
                    },
                },
            ],
        },

        // ─── 9. Closing ────────────────────────────────────────────────────────────
        {
            title: "SOLE_SEARCH",
            subtitle: "Catch the Drop. Own the Culture.",
            showDivider: true,
            layout: "full",
            alignVertically: "center",
            content: [
                {
                    type: "image",
                    content: {
                        src: "/images/pitches/sole_search/logo.png",
                        alt: "SOLE_SEARCH logo",
                        slanted: true,
                    },
                },
                {
                    type: "quote",
                    className: "text-xl",
                    content: {
                        text: "We didn't build a sneaker store. We built a live event with a checkout at the end.",
                        attribution: "Group 4",
                        role: "SOLE_SEARCH",
                    },
                },
            ],
        },
    ],
};

export default soleSearchPitch;