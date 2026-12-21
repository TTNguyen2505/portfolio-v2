---
name: tailwind-v4
description: Use this guide to expose light surfaces, action and selection colors, and other tokens as Tailwind CSS v4 utilities or trace an incorrect value.
---

# Map design tokens to Tailwind CSS v4

**Inputs** are the CSS variables declared using the [token workflow](design-tokens.md) and a component that needs them. **Outputs** are utilities the component can use in JSX across all its supported contexts.

## Define the mappings

1. Import Tailwind and `src/styles/tokens.css` in `src/app/globals.css`. Load the global stylesheet once from the active root layout.
2. When a theme variable references a project CSS variable, declare it in a top-level `@theme inline` block. The generated utility uses the reference directly, so the browser resolves the semantic token where the class is applied. Use different names on the two sides of the mapping to avoid a circular reference.
3. Map the [light palette](../DESIGN.md#color) once. Use surface utilities to group content and separate utility pairs for the two accents. Apply the 60-30-10 rule to the page composition. Use the base spacing unit for numeric utilities and role names for card padding and section spacing.

| Purpose                            | Tailwind variable                                     | Example source variable                          | Resulting class                         |
| ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------ | --------------------------------------- |
| Page surface, primary text, border | `--color-canvas`, `--color-ink`, `--color-line`       | `--bg-page`, `--text-primary`, `--border-subtle` | `bg-canvas`, `text-ink`, `border-line`  |
| Supporting surfaces                | `--color-panel`, `--color-raised`                     | `--bg-container`, `--bg-container-high`          | `bg-panel`, `bg-raised`                 |
| Supporting text and strong border  | `--color-muted`, `--color-outline`                    | `--text-secondary`, `--border-strong`            | `text-muted`, `border-outline`          |
| Violet action                      | `--color-accent`, `--color-on-accent`                 | `--bg-accent`, `--text-on-accent`                | `bg-accent text-on-accent`              |
| Links and focus outlines           | `--color-accent-ink`                                  | `--text-accent`                                  | `text-accent-ink`, `outline-accent-ink` |
| Lime selection                     | `--color-selection`, `--color-on-selection`           | `--bg-selection`, `--text-on-selection`          | `bg-selection text-on-selection`        |
| Pressed action                     | `--color-accent-pressed`                              | `--bg-accent-pressed`                            | `active:bg-accent-pressed`              |
| Pressed selection                  | `--color-selection-pressed`                           | `--bg-selection-pressed`                         | `active:bg-selection-pressed`           |
| Error message                      | `--color-error`, `--color-on-error`                   | `--bg-error`, `--text-on-error`                  | `bg-error text-on-error`                |
| Primary font                       | `--font-sans`                                         | `--type-family-sans`                             | `font-sans`                             |
| Font size with line height         | `--text-display-lg`, `--text-display-lg--line-height` | `--type-display-lg`, `--leading-display`         | `text-display-lg`                       |
| Spacing scale                      | `--spacing`                                           | `--seed-space-unit`                              | `gap-4`, `p-6`                          |
| Semantic spacing                   | `--spacing-card`, `--spacing-section`                 | `--card-padding`, `--section-gap-y`              | `p-card`, `py-section`                  |
| Outer and inner radii              | `--radius-card`, `--radius-card-inner`                | `--card-radius`, `--card-inner-radius`           | `rounded-card`, `rounded-card-inner`    |
| Maximum text width                 | `--container-text`                                    | `--layout-text-max`                              | `max-w-text`                            |
| Easing                             | `--ease-state`                                        | `--motion-ease-state`                            | `ease-state`                            |

Apply `mx-auto w-full max-w-text` to the text group inside its gutters. Keep the page and section free to span the viewport. Place a wide image alongside the text group or in a separate row so it can extend beyond the text edges. Keep captions aligned with the text.

The example shows the mappings for a selected project. Put the preview inside a page with `bg-canvas text-ink`. Pass the translated selection label and action through props.

```css
@import 'tailwindcss';
@import '../styles/tokens.css';

@theme inline {
    --container-text: var(--layout-text-max);
    --color-canvas: var(--bg-page);
    --color-panel: var(--bg-container);
    --color-raised: var(--bg-container-high);
    --color-ink: var(--text-primary);
    --color-accent: var(--bg-accent);
    --color-on-accent: var(--text-on-accent);
    --color-accent-pressed: var(--bg-accent-pressed);
    --color-accent-ink: var(--text-accent);
    --color-selection: var(--bg-selection);
    --color-on-selection: var(--text-on-selection);
    --spacing-card: var(--card-padding);
}
```

```tsx
type PreviewProps = {
    title: string
    selectedLabel: string
    sourceUrl: string
    action: string
}

export function SelectedProject({title, selectedLabel, sourceUrl, action}: PreviewProps) {
    return (
        <section className="flex flex-col items-start gap-4 bg-panel p-card text-ink">
            <h2>{title}</h2>
            <span className="bg-selection px-2 py-1 text-on-selection">
                <span aria-hidden="true">✓</span> {selectedLabel}
            </span>
            <a
                href={sourceUrl}
                className="bg-accent px-4 py-2 text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink active:bg-accent-pressed">
                {action}
            </a>
        </section>
    )
}
```

Keep the selected badge visible when focus moves to the link. Give each control the usual padding and spacing from its shared component.

4. To use a named duration, apply `duration-(--motion-state-duration)` together with `transition-opacity` or `transition-transform` on the element that moves. Choose the effect and its reduced-motion behavior according to [DESIGN.md](../DESIGN.md).
5. When a group of properties recurs, encapsulate it in a shared component or with `@utility`. If the project deliberately restricts the default color utilities, inventory the classes in use, then place `--color-*: initial;` before the theme's color mappings.

Type utilities map to semantic sizes derived from the mobile or tablet/desktop modular ratio. Their line-height mappings use unitless multipliers so they scale with the element's font size. See [DESIGN.md](../DESIGN.md) for role assignments and the breakpoint.

## Compose text and images

Use `page-section` for adjacent sections. It combines the page grid, the anchor offset below the navigation and half the section gap on each edge. Use `content-frame` inside the grid to align with the gallery and navigation, and `gap-content` to separate groups within that frame. Use `p-card-compact` or `p-card` for card padding. For a nested preview, pair `inset-frame` on the parent with `rounded-frame-inner` on the child so the inner radius follows the actual inset.

Use `grid-page` on a full-width section. Place text in `col-text` and constrain long paragraphs with `max-w-prose`. The grid supplies the gutters. On a split layout, pair `col-text lg:col-intro` with `col-span-full lg:col-portrait` to let the visual extend to the right edge. The two items stack in reading order on smaller screens.

Map `max-w-prose` through `--max-width-prose` in `@theme inline`. Tailwind's built-in `65ch` value in that namespace takes precedence over `--container-prose`.

For a gallery or a project screenshot, use `col-span-full` at every width. Apply `media-fit` to the image itself to preserve its intrinsic proportions. With a static import and `Image` from `next/image`, a full-width figure can use the following markup.

```tsx
<figure className="grid-page gap-y-4">
    <Image src={preview} alt={alt} sizes="100vw" className="col-span-full media-fit" />
    <figcaption className="col-text text-body-md text-muted">{caption}</figcaption>
</figure>
```

Use `text-display-lg` for a page heading. The [compact Home hero](../DESIGN.md#typography) uses `text-headline-md md:text-headline-lg leading-compact`. Pair `font-mono text-mono-sm` for technical labels and `font-hand text-annotation` for short notes. The shared document sets the language and loads all three font families.

## Trace an incorrect utility value

| Symptom                                                  | What to inspect on the affected element                                                                                                      | Where to fix it                                                                                    |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| A class appears in JSX but is missing from the built CSS | Check the full class name in a source file Tailwind scans, its namespace, and the stylesheet import.                                         | Class declaration, import path, or theme mapping                                                   |
| A panel changes color with system appearance             | Inspect `color-scheme` and `--bg-container` at the root, then check for section overrides and conditional color utilities.                   | Set the light palette once in `tokens.css` and map `bg-panel` to that role in `@theme inline`.     |
| A selection looks like a primary action                  | Check the fill and foreground pair together. Inspect the badge and keyboard outline separately.                                              | Use `bg-selection text-on-selection` on the badge. Keep `bg-accent text-on-accent` for the action. |
| Font size is correct but heading line height is wrong    | Compare `--leading-display` and the computed `line-height`. Look for an overriding `leading-*` utility or local style.                       | Ensure both languages share the unified line-height token, or remove the override where applied.   |
| A value is empty or falls back to its default            | Trace `var()` back to its declaration. Check for an undefined variable, a reference cycle, or a derived value calculated in the wrong scope. | Correct the name or move the calculation into the scope where all its inputs are available.        |

**Done when** the build contains the utilities in use, all surfaces keep their light colors across system settings, selection remains distinct from keyboard focus, and the heading's computed style matches the locale. Follow the [token workflow](design-tokens.md) before opening a new namespace.
