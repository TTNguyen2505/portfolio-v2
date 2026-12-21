---
name: seed-to-primitive
description: Use this guide to derive primitives for typography, grids, color, radius, shadows, and motion, and to check their values before assigning semantic roles.
---

# Derive Portfolio design primitives from seeds

**Inputs** are the role and visual targets in [DESIGN.md](../DESIGN.md). **Outputs** are CSS variables whose values you can measure. For example, the page heading is type step 5, approximately 48.83 px on mobile and 113.05 px on tablet and desktop at a 16 px root size.

Choose the group you need below. You can combine the CSS blocks in order in `src/styles/tokens.css`. Each block progresses from seeds to primitives and shows the semantic names that callers use. If a token already exists, update its declaration. Use the [token workflow](design-tokens.md) to decide where a new value belongs.

## 1. Typography — derive modular steps

Calculate each step as `base × ratioⁿ`. Below 48rem, use `1rem` as step 0 and a ratio of `1.250`; from 48rem, use `1.25rem` and `1.414`. Keep the line height unitless so it remains relative to the element's font size. Assign steps to semantic roles according to [DESIGN.md](../DESIGN.md).

```css
:root {
    --seed-type-base: 1rem;
    --seed-type-ratio: 1.25;
    --size-step-0: var(--seed-type-base);
    --size-step-1: calc(var(--size-step-0) * var(--seed-type-ratio));
    --size-step-2: calc(var(--size-step-1) * var(--seed-type-ratio));
    --size-step-3: calc(var(--size-step-2) * var(--seed-type-ratio));
    --type-headline-md: var(--size-step-3);
    --leading-headline-md: 1.6;
}

@media (width >= 48rem) {
    :root {
        --seed-type-base: 1.25rem;
        --seed-type-ratio: 1.414;
    }
}
```

| Step | Mobile (px) | Tablet and desktop (px) |
| ---- | ----------- | ----------------------- |
| 0    | 16          | 20                      |
| 1    | 20          | 28.28                   |
| 2    | 25          | 39.99                   |
| 3    | 31.25       | 56.54                   |
| 4    | 39.06       | 79.95                   |
| 5    | 48.83       | 113.05                  |

Values in the table are rounded for display; CSS calculates from the exact ratios. Both English and Vietnamese share the same unitless heading line heights (`1.6`, or `1.4` for compact hero display titles), tested with “Ấ”, “Ử”, and “ự” on both lines.

## 2. Spacing and grids — change column counts at breakpoints

Calculate spacing as `unit × k`. With a unit of 0.25rem, the multipliers 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, and 40 reproduce the full project scale. Choose a larger step for gaps between sections. A geometric scale such as `unit × rⁿ` or a Fibonacci sequence produces different steps and is suitable when exploring a new layout rhythm.

```css
:root {
    --seed-space-unit: 0.25rem;
    --seed-grid-cols: 1;
    --seed-grid-gap-units: 4;
    --space-6: calc(var(--seed-space-unit) * 6);
    --grid-track-count: var(--seed-grid-cols);
    --grid-gap: calc(var(--seed-space-unit) * var(--seed-grid-gap-units));
    --card-padding: var(--space-6);
    --comparison-gap: var(--grid-gap);
    --comparison-columns: var(--grid-track-count);
}

@media (min-width: 48rem) {
    :root {
        --seed-grid-cols: 2;
        --seed-grid-gap-units: 6;
    }
}

@media (min-width: 75rem) {
    :root {
        --seed-grid-cols: 3;
        --seed-grid-gap-units: 8;
    }
}

.comparison {
    display: grid;
    gap: var(--comparison-gap);
    grid-template-columns: repeat(min(var(--comparison-columns), var(--item-count, 3)), minmax(0, 1fr));
}
```

For two cards, set `--item-count: 2` on the grid. Each column's width is `(W − (N − 1) × G) / N`, where `W` is the **width of the grid's content box**, `N` is the actual column count, and `G` is the column gap. At a wide viewport, a 1024 px content box with three columns and two 32 px gaps gives three 320 px columns. Use `@media` for the discrete column and type-scale changes.

## 3. Color

Use the exact [light palette](../DESIGN.md#color) for the neutral scale, the two accent families, and the error state. Violet and lime have independent seeds. The `500` steps take the base values and the `600` steps supply approved pressed colors. Their numbers identify scale positions. The [60-30-10 rule](../DESIGN.md#color) applies to visible area on the page.

```css
:root {
    --seed-charcoal: #1f1e1c;
    --seed-violet: #6840ff;
    --seed-lime: #a1ff61;

    --neutral-white: #ffffff;
    --neutral-off-white: #f4f4f4;
    --neutral-100: #eaeaea;
    --neutral-200: #d8d6d2;
    --neutral-400: #797774;
    --neutral-500: #605e5b;
    --neutral-charcoal: var(--seed-charcoal);

    --violet-500: var(--seed-violet);
    --violet-600: #5e32f5;
    --lime-500: var(--seed-lime);
    --lime-600: #9cfa5d;
    --red-600: #ba1a1a;
}
```

Assign [semantic color roles](design-tokens.md#map-the-light-palette) before using these values in components. For each pair, measure relative luminance after compositing any transparency over the actual background. Compute contrast as `(L_lighter + 0.05) / (L_darker + 0.05)`. For example, the lime fill and white card measure only 1.24:1. The charcoal check inside the badge supplies the visible selection cue.

## 4. Corner radii — scale the radius and subtract the inset

Start with a base radius of 0.5rem. Multipliers of 0.5, 1, 1.5, 2, 3, and 6 produce 4, 8, 12, 16, 24, and 48 px at the default root font size. The pill radius is 9999 px. For concentric rounded shapes, measure the inset between the two edges in question, including the border width if present.

```css
:root {
    --seed-radius-base: 0.5rem;
    --shape-lg: calc(var(--seed-radius-base) * 2);
    --shape-pill: 9999px;
    --card-radius: var(--shape-lg);
}

.project-card {
    --card-inset: 0.5rem;
    --card-inner-radius: max(0px, calc(var(--card-radius) - var(--card-inset)));
    border-radius: var(--card-radius);
    padding: var(--card-inset);
}

.project-card > .preview {
    border-radius: var(--card-inner-radius);
    overflow: hidden;
}
```

In this borderless card, a 16 px outer radius and an 8 px inset give the image an 8 px radius. Increasing the inset to 20 px brings the inner radius to 0. Calculate the variable on the card so each variant can set its own inset.

## 5. Elevation — two shadow layers for an overlay

Cards get their default separation from surfaces and borders. Where [DESIGN.md](../DESIGN.md) calls for an overlay shadow, calculate the vertical offset and blur of layer `n` as `Y₀ × 2ⁿ` and `blur₀ × 2ⁿ`. Use two layers, `n = 0, 1`, with opacity weights of 1 and 0.5. Use the project's charcoal as the shadow color.

```css
:root {
    --seed-shadow-y: 2px;
    --seed-shadow-blur: 4px;
    --seed-shadow-alpha: 0.06;
    --shadow-layer-near: 0 var(--seed-shadow-y) var(--seed-shadow-blur)
        oklch(from var(--neutral-charcoal) l c h / var(--seed-shadow-alpha));
    --shadow-layer-far: 0 calc(var(--seed-shadow-y) * 2) calc(var(--seed-shadow-blur) * 2)
        oklch(from var(--neutral-charcoal) l c h / calc(var(--seed-shadow-alpha) * 0.5));
    --shadow-overlay: var(--shadow-layer-near), var(--shadow-layer-far);
    --elevation-card: none;
    --elevation-overlay: var(--shadow-overlay);
}
```

Compare the white overlay against both the canvas and the gray panel. When its edge is essential to understanding the control, use a strong boundary that stays visible without the shadow.

## 6. Motion — derive the four specified durations

Use a 20 ms unit so each approved duration has a whole-number multiplier. The duration is `T = 20 ms × m`. Choose the easing curve for the interaction from the [motion table](../DESIGN.md). For an ordered image sequence, calculate the delay on each image so the expression reads that image's index.

```css
:root {
    --seed-duration-unit: 20ms;
    --seed-stagger-unit: 40ms;
    --time-6: calc(var(--seed-duration-unit) * 6);
    --time-10: calc(var(--seed-duration-unit) * 10);
    --time-11: calc(var(--seed-duration-unit) * 11);
    --time-15: calc(var(--seed-duration-unit) * 15);
    --motion-state-duration: var(--time-6);
    --motion-accordion-duration: var(--time-10);
    --motion-lift-duration: var(--time-11);
    --motion-enter-duration: var(--time-15);
    --time-stagger: var(--seed-stagger-unit);
    --motion-sequence-step: var(--time-stagger);
    --motion-ease-state: cubic-bezier(0.2, 0, 0, 1);
    --motion-ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
}

.showcase[data-sequence] .preview {
    transition-property: opacity;
    transition-duration: var(--motion-enter-duration);
    transition-timing-function: var(--motion-ease-enter);
    transition-delay: calc(clamp(0, var(--item-index, 0), 3) * var(--motion-sequence-step));
}

@media (prefers-reduced-motion: reduce) {
    :root {
        --seed-duration-unit: 0ms;
        --seed-stagger-unit: 0ms;
    }
}
```

Multipliers of 6, 10, 11, and 15 give 120, 200, 220, and 300 ms. Image indices start at 0. The first five images have delays of 0, 40, 80, 120, and 120 ms. Use this sequence only when the order of a showcase matters. With reduced motion enabled, all durations and delays in this example resolve to 0. Opening a panel and showing its content must work independently of an animation-end event.

**Done when** measurements on both sides of 48rem match the type table and line-height multipliers, the grid switches to the correct number of columns at each breakpoint, and all four durations resolve to 0 with reduced motion enabled. For color and elevation changes, check the canvas, panels, and raised surfaces using the [UI review workflow](ui-review.md).
