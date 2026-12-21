---
name: design-tokens
description: Use this guide to map the light palette to semantic roles, adjust typography by language, or decide when to promote a local exception to a shared token.
---

# Build and maintain design tokens

**Input** is a specific need, such as the background and label of a selected project badge. Look up the role in [DESIGN.md](../DESIGN.md#color). **Output** is a reusable role in `src/styles/tokens.css` or an exception scoped to one component.

## Choose the layer that owns the value

| What needs to change                             | Layer     | How to handle it                                                                                                                           |
| ------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A parameter that shapes the whole system         | Seed      | Define an input such as the spacing unit or an approved brand color. Keep only parameters you need to control.                             |
| A value on a scale that has no assigned role yet | Primitive | Name it for its place in the scale, such as `--space-6` or `--neutral-charcoal`. Derive it from a formula or use the exact approved value. |
| A purpose, state, or locale-specific adjustment  | Semantic  | Use names such as `--bg-page`, `--text-on-selection`, or `--card-padding`. Keep color roles consistent across locales.                     |
| A geometric adjustment for one component         | Local     | Scope the variable to that component. Derive it from an existing token where possible.                                                     |

Values flow from Seed to Primitive to Semantic. Keep formulas easy to trace in DevTools, usually with at most two nested `calc()` expressions. Brand color anchors, icon sizes, border widths, and easing curves can be set directly as primitives to preserve their specified values.

## Build the initial token set

1. **Identify the roles.** Start with the first screen and list the roles it needs across five groups (color, typography, spacing and radius, motion, and layout). Use `--layout-text-max` for the [maximum text width](../DESIGN.md#spatial-guardrails-shape-and-depth) of `1680px`. Keep image widths independent so each section can use the space it needs.
2. **Build the underlying scales.** Choose the relevant group in the [seed-to-primitive formulas](seed-to-primitive.md). Use the worked examples to calculate values and check them at narrow, intermediate, and wide viewports before assigning roles.
3. **Name tokens by purpose.** Map surface/text pairs, secondary text, borders, font families, size and line height, card padding, section spacing, and motion. Give text on a CTA and text on a selected item distinct roles. Choose names that work across pages.
4. **Define one light palette.** Set `color-scheme: light` and the color roles on `:root`. Let sections choose a surface by role. Keep typography line heights unified across both English and Vietnamese so switching languages never shifts vertical rhythm.
5. **Test a real component.** Inspect the same card on the canvas and inside a panel. Select it, move keyboard focus, switch languages, and change the system appearance. The colors should stay tied to their roles. Expose the roles needed in JSX through the [Tailwind workflow](tailwind-v4.md).

The example traces card padding from the base unit to its semantic role. The multiplier `6` identifies a step on the spacing scale.

```css
:root {
    --seed-space-unit: 0.25rem;
    --space-6: calc(var(--seed-space-unit) * 6);
    --card-padding: var(--space-6);
}
```

## Map the light palette

Use the [color primitives](seed-to-primitive.md#3-color) below the semantic layer. Apply the [60-30-10 rule](../DESIGN.md#color) when composing pages. The percentages describe visual balance and never set token opacity.

```css
:root {
    color-scheme: light;

    --bg-page: var(--neutral-off-white);
    --bg-container: var(--neutral-100);
    --bg-container-high: var(--neutral-white);
    --text-primary: var(--neutral-charcoal);
    --text-secondary: var(--neutral-500);
    --border-strong: var(--neutral-400);
    --border-subtle: var(--neutral-200);

    --bg-accent: var(--violet-500);
    --bg-accent-pressed: var(--violet-600);
    --text-on-accent: var(--neutral-white);
    --text-accent: var(--violet-600);

    --bg-selection: var(--lime-500);
    --bg-selection-pressed: var(--lime-600);
    --text-on-selection: var(--neutral-charcoal);

    --bg-error: var(--red-600);
    --text-on-error: var(--neutral-white);
}
```

Pair `--bg-accent` with `--text-on-accent` for actions and `--bg-selection` with `--text-on-selection` for a selected badge. Keep the foreground when the fill changes on press. Use `--text-accent` for links and keyboard outlines on a light background. Only error messages use the error pair.

When migrating a component, replace any section-specific palette with a canvas, panel, or raised surface and its matching text. Map additional CTA colors to the primary action or to a neutral secondary control. Remove obsolete mappings and primitives after migrating their consumers.

For geometry that varies between cards, calculate `max(0px, calc(var(--card-radius) - var(--card-padding)))` on the card so its inner radius follows the actual inset.

## Handle a new value

1. Look for an existing role with the same purpose. Keep local exceptions within the approved palette. A new interaction state uses the corresponding accent family.
2. Keep the first occurrence of an exception local to the component. At the second occurrence, note both locations and compare their purpose. At the third independent use for the same purpose, promote the value to a shared token. You can declare a core state already defined in the design guidelines as soon as it is needed.
3. When promoting a value, use the table above to choose its layer, name it, and add a mapping if JSX needs a utility. Find **all** previous uses by value and purpose, then migrate them to the new name. One existing primitive can serve several semantic roles.
4. Test the affected scope. Temporarily change a semantic variable in DevTools and verify which elements respond. Restore the approved value, then check contrast in each affected state.

**Done when** you can trace the component to the correct role and design value, each context produces the expected result, and all uses serving the same purpose have migrated to the shared token.
