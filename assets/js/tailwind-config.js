try {
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                colors: {
                    "background": "#07090e",
                    "surface": "#0d111a",
                    "surface-container": "#111724",
                    "surface-container-high": "#182032",
                    "surface-container-highest": "#1f2940",
                    "on-surface": "#f1f5f9",
                    "on-surface-variant": "#94a3b8",
                    "primary": "#38bdf8",
                    "primary-container": "#00f0ff",
                    "on-primary": "#00363a",
                    "on-primary-container": "#001a1d",
                    "accent-cyan": "#00f5ff",
                    "accent-indigo": "#6366f1",
                    "accent-violet": "#8b5cf6",
                    "accent-emerald": "#10b981",
                    "outline": "#334155",
                    "outline-variant": "#1e293b",
                },
                borderRadius: {
                    "DEFAULT": "0.75rem",
                    "lg": "1.25rem",
                    "xl": "1.5rem",
                    "full": "9999px",
                    "4xl": "32px",
                    "5xl": "40px"
                },
                spacing: {
                    "component-gap": "1rem",
                    "section-padding": "4rem",
                    "gutter": "1.5rem",
                    "container-margin": "2rem",
                    "glass-padding": "1.5rem"
                },
                fontFamily: {
                    "headline-lg-mobile": ["Outfit", "sans-serif"],
                    "label-md": ["Outfit", "sans-serif"],
                    "headline-lg": ["Outfit", "sans-serif"],
                    "headline-xl": ["Outfit", "sans-serif"],
                    "body-md": ["Outfit", "sans-serif"],
                    "body-sm": ["Outfit", "sans-serif"]
                },
                fontSize: {
                    "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                    "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                    "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                    "headline-xl": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                    "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                    "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
                },
                animation: {
                    "marquee": "marquee 35s linear infinite",
                    "float": "float 6s ease-in-out infinite",
                    "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                },
                keyframes: {
                    "marquee": {
                        "0%": { transform: "translateX(0)" },
                        "100%": { transform: "translateX(-50%)" },
                    },
                    "float": {
                        "0%, 100%": { transform: "translateY(0)" },
                        "50%": { transform: "translateY(-10px)" },
                    }
                }
            },
        },
    }
} catch (_e) {}
