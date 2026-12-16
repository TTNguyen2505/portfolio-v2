---
name: ui-review
description: Use this guide to review layout, light surfaces, accent roles, contrast, and interactions across supported viewports, languages, and input methods.
---

# Review the UI before handoff

**Inputs** are the implemented page or component, the scope of the change, and an action the reader needs to complete. Compare the result with [DESIGN.md](../DESIGN.md). **Outputs** are the results for each scenario, reproducible defects, and the place to fix each one.

## Choose test cases

Open a real URL in Vietnamese and English. Choose a short piece of content and a long one with diacritics. For a shared token change, include another place that uses the same role. For LanguageSwitcher, start on a project anchor such as `/projects#wordsprint`.

For a color change, capture a narrow and a wide view, then open the mobile menu and a selected project. Compare the canvas, panel, and raised surface with the [light palette](../DESIGN.md#color). Change the system appearance and reload. Check that the hero, footer, page transitions, and native controls retain the same light scheme under ordinary display settings.

For layout changes, compare a text group and a wide image at a `1920px` viewport. Check the [text width and gutters](../DESIGN.md#spatial-guardrails-shape-and-depth), then narrow the viewport to `320px` and inspect the crop and caption.

## Run the checks

| Check                             | Action                                                                                                                                                       | Pass criteria                                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hierarchy and content             | Scan the heading, image, and CTA, then perform the action named on the button.                                                                               | The subject and next step are clear. Relevant terms appear beside the action. Feedback describes what actually happened.                            |
| In-page links                     | Use the primary link on Home, then try Contact on each page. Switch languages at the footer.                                                                 | The hero reaches `#foundations`. Contact reaches `#contact` and the language switch keeps the same page and section.                                |
| Text width and wide images        | Measure the text group and check the parents of a gallery or preview intended to span the viewport.                                                          | The text area stays within `1440px`. Images can extend beyond it without stretching or causing page overflow.                                       |
| Layout and images                 | Resize from a wide to a narrow viewport. Inspect comparisons, image crops, and card strips.                                                                  | Columns stack in reading order, labels align, and the image subject remains in frame. Horizontal scrolling is confined to regions designed for it.  |
| Vietnamese and English typography | Switch languages with a two-line heading and a long button label visible. Watch animated headings during the transition as well.                             | Upper and lower marks are visible, lines stay clear of each other, and labels fit. Font and line-height values match their design roles.            |
| 60-30-10 balance                  | Review the full page without counting photos or project images. Compare the area of the canvas, supporting neutrals, and both accents together.              | About 60% canvas, 30% supporting neutrals, and 10% shared by violet and lime. Judge the page as a whole, with no per-component quotas.              |
| Accent roles                      | Find the main action, select a project, then tab to the next control. Check the same view in grayscale.                                                      | Violet identifies the action and focus. A charcoal check or label identifies the lime selection even when focus moves. Red appears only for errors. |
| Contrast                          | Measure text, links, icons, control edges, and focus indicators on the rendered surface at rest, on hover, and while pressed or focused.                     | Text reaches 4.5:1. Essential icons, boundaries, and focus indicators reach 3:1 against adjacent colors.                                            |
| Keyboard and accessible names     | Use Tab, Shift+Tab, Enter, and Space as appropriate. Try the arrow keys in a tab group. Inspect names and states in the accessibility tree.                  | The primary action is reachable, focus order is logical, icon buttons have names, and expanded or selected states match the content.                |
| FAQ, filters, and carousel        | Activate the entire FAQ row, reselect a filter, try previous/next, and swipe the strip.                                                                      | The correct panel toggles, filter selection and results update together, and all cards are reachable by keyboard and touch.                         |
| Reduced motion                    | Enable reduced motion, reload, then open a panel or navigate.                                                                                                | Readers can see the content and new state and complete navigation with the effects disabled.                                                        |
| Routes and SEO                    | Open a project anchor directly (such as `/projects#wordsprint`), switch VI → EN → VI, reload each URL, and inspect the document head and language attribute. | Both switches stay on the same project. The title, description, canonical URL, hreflang links, and document language identify the correct version.  |

Run the rows that apply to the change. For a card with incorrect colors, retest it on the canvas and in a panel, inspect its badge and focus outline, then repeat with another card of the same type. For a new portfolio, run every row on pages that contain the corresponding components.

## Record and route defects

Record the **location · test conditions · action · expected result · actual result · result after the fix**. For example, on a narrow Vietnamese project page, a two-line heading clips the mark above “Ấ” when its animation finishes. Record which line clips and the computed `line-height` on that heading. This helps locate the cause in either the shared type token or the component's clipping container.

| Observation                                                               | Workflow                                                                                         |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| The same role is wrong in several components                              | [Build design tokens](design-tokens.md)                                                          |
| The semantic variable is correct but the class produces a different value | [Map tokens to Tailwind](tailwind-v4.md)                                                         |
| A single component clips text, loses focus, or lacks a translated label   | [Build the Next.js UI](nextjs-ui.md)                                                             |
| Switching locale loses the page, anchor, or metadata                      | See “Stay on the same page when switching languages” in [Build the Next.js UI](nextjs-ui.md).    |
| A color, type role, or behavior still needs a design decision             | Consult the [design guidelines](../DESIGN.md), then follow the [project workflow](../AGENTS.md). |

**Done when** you have recorded the scenarios you actually tested, compared observations with the expected results, and retested the fixes. Note any untested scope so the person receiving the handoff knows what remains.
