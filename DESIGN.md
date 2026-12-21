# Portfolio design guidelines

A portfolio page should tell readers what problem a project solves, show the result, and give them a clear next step. Open a project entry with a clear heading and an outcome visual. Give each section one focal point and one primary action.

## Color

Portfolio uses **one light palette** throughout the site, including the hero, navigation, footer, menus, and transitions. Keep it consistent across languages and system appearance settings. Separate sections with space and changes in surface tone.

### The 60-30-10 rule

Judge the balance across a page at each viewport size. The percentages describe the approximate area of the interface. Exclude photographs and project screenshots. A small component can use just the colors it needs.

| Share         | Role                | Where it belongs                                                                                                                                                               |
| ------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **60%**       | Base                | Use the off-white canvas for the page, reading areas, and open space.                                                                                                          |
| **30%**       | Supporting neutrals | Use pale gray panels and white cards to group content. Neutral text, icons, and borders give these groups structure.                                                           |
| **10% total** | Two accents         | Use electric violet for actions and keyboard focus. Use lime for a selected item or a single key highlight. Both accents share this allowance, including their state variants. |

For example, on Projects, leave the introduction on the canvas, set the preview in a gray panel, and use white for the cards. Give the main action a violet fill and the selected project a small lime badge with a charcoal check. Keep secondary actions neutral. A page without a selection can use less lime.

### Palette and contrast

| Role                                     | Color                 | Use                                                                                |
| ---------------------------------------- | --------------------- | ---------------------------------------------------------------------------------- |
| `surface`                                | `#F4F4F4`             | Page canvas                                                                        |
| `surface-container`                      | `#EAEAEA`             | Panels and image frames                                                            |
| `surface-container-high`                 | `#FFFFFF`             | Cards, menus, and overlays                                                         |
| `surface-inverse`                        | `#1F1E1C`             | Flat inverted charcoal containers (navigation and splash screen)                   |
| `surface-inverse-hover` / `pressed`      | `#3A3937` / `#474745` | Interactive hover and pressed states on inverted charcoal containers               |
| `on-surface` / `on-surface-variant`      | `#1F1E1C` / `#605E5B` | Primary text and supporting text                                                   |
| `on-surface-inverse` / `inverse-variant` | `#F4F4F4` / `#D8D6D2` | Primary icons/labels and inactive labels on inverted charcoal containers           |
| `outline` / `outline-variant`            | `#797774` / `#D8D6D2` | Essential boundaries and decorative dividers, respectively                         |
| `primary` / `on-primary`                 | `#6840FF` / `#FFFFFF` | Violet action with a white label                                                   |
| `primary-pressed` / `primary-ink`        | `#5E32F5`             | Pressed action, links, icons, and focus outlines on light surfaces                 |
| `secondary` / `on-secondary`             | `#A1FF61` / `#1F1E1C` | Lime selection with a charcoal label or check                                      |
| `secondary-pressed`                      | `#9CFA5D`             | Pressed selection with the same charcoal foreground                                |
| `error` / `on-error`                     | `#BA1A1A` / `#FFFFFF` | Reserve red for actual errors with a message. It has no decorative or action role. |

- Keep text at **4.5:1** contrast or higher. White on violet measures **5.58:1** and charcoal on lime **13.48:1**. Recheck hover, pressed, and focus states on the actual surface.
- Keep essential icons, control boundaries, and focus indicators at **3:1** or higher against adjacent colors. Lime against the canvas is only **1.12:1**. Use a charcoal check or label and a strong boundary where needed. Keep lime out of text and outline roles.
- Give keyboard focus its own violet outer outline with a light gap so it stays visible on a selected control or a filled button. Underline links in body copy. Preserve system accessibility overrides.

## Typography

- Use **Inter** with full Vietnamese glyph support for headings, body text, and UI labels. Use **JetBrains Mono** for index numbers, code, and technical metadata. Reserve **Patrick Hand** for short handwritten notes beside visuals.
- **Scale (`base × ratioⁿ`):** Mobile below `48rem` uses a `1rem` (`16px`) base with Major Third (`1.250`); from `48rem` up uses a `1.25rem` (`20px`) base with Augmented Fourth (`1.414`). Step directly at the breakpoint without fluid interpolation, keeping the root `html` font size untouched.

| Role            | Step | Mobile / Desktop (approx. px) | Line height | Weight | Letter spacing | Use                                   |
| --------------- | ---- | ----------------------------- | ----------- | ------ | -------------- | ------------------------------------- |
| `display-lg`    | 5    | 48.83 / 113.05                | 1.6         | 500    | −0.025em       | Page heading                          |
| `headline-lg`   | 4    | 39.06 / 79.95                 | 1.6         | 500    | −0.02em        | Section heading                       |
| `headline-md`   | 3    | 31.25 / 56.54                 | 1.6         | 500    | −0.046875rem   | Major group heading                   |
| `title-lg`      | 2    | 25 / 39.99                    | 1.6         | 500    | −0.01875rem    | Card title                            |
| `body-lg`       | 1    | 20 / 28.28                    | 1.5         | 400    | 0              | Lead paragraph                        |
| `label-lg`      | 1    | 20 / 28.28                    | 1.4         | 500    | 0              | Oversize navigation language tabs     |
| `body-md`       | 0    | 16 / 20                       | 1.5         | 400    | 0              | Body copy                             |
| `label-md`      | 0    | 16 / 20                       | 1.4         | 500    | 0              | Buttons and labels                    |
| `label-sm`      | 0    | 16 / 20                       | 1.4         | 500    | 0.2px          | Secondary label                       |
| `mono-sm`       | 0    | 16 / 20                       | 1.4         | 500    | 0.5px          | Technical index                       |
| `annotation`    | 1    | 20 / 28.28                    | 1.3         | 400    | 0              | Handwritten note                      |
| `body-sm`       | −1   | 12.8 / 14.14                  | 1.5         | 400    | 0              | Compact captions and mobile hero copy |
| `label-compact` | −1   | 12.8 / 14.14                  | 1.4         | 500    | 0              | Menu items and pill actions           |

The compact Home hero uses the `headline-md` step on mobile and `headline-lg` from 48rem, with compact display leading (`1.4`). Use the compact label size with mono tracking for its eyebrow. For step −1, divide the current base by the current ratio.

**Unified line-height rule (EN & VI):** Both English and Vietnamese share the exact same unitless line heights (`1.6` for headings and titles, `1.4` for compact hero display titles, `1.5` for body copy) so upper and lower diacritics on characters like “Ấ”, “Ồ”, “Ử”, and “ự” never clip at rest or inside animation containers, and switching languages never shifts vertical rhythm.

## Spatial guardrails, shape, and depth

Layout compositions may evolve freely across sketches and iterations as long as they stay within these structural boundaries:

- **Text width and gutters.** Center headings, paragraphs, and captions within a text area up to `1680px` wide (`--layout-text-max`). Scale the content frame (`--layout-frame-max`) from `28rem` (`448px`) on mobile to `60rem` (`960px`) from `48rem`, `80rem` (`1280px`) from `64rem`, and `90rem` (`1440px`) from `90rem`. Keep minimum horizontal gutters of `16px` on mobile, `24px` on tablet, and `48px` from `75rem`. Apply the text-area limit only to text.
- **Home hero and navigation.** Keep the sticky header bar containerless (`transparent`, click-through in open space) and align the flat floating oversize language switcher pill, circular menu toggle, and dropdown menu (`56px` height on mobile, `64px` from `48rem`, inverted charcoal `surface-inverse` `#1F1E1C` with zero drop shadow or outer border) with the gallery edges. Use `on-surface-inverse` (`#F4F4F4`) for the menu icon and active hover text, `on-surface-inverse-variant` (`#D8D6D2`) for inactive tab and menu labels, and `secondary` lime (`#A1FF61`) with charcoal text (`#1F1E1C`) for the active language thumb and current menu item. Use `label-lg` on language tabs and `28px` / `32px` icons on the menu toggle. Center the intro above the gallery and let the two actions wrap together when space runs out. Stack the university and quote cards below the photo on mobile. From 48rem, place them over opposite corners of the gallery and center the contact links on its bottom edge.
- **Home foundations.** Align the panel with the hero gallery. Center the introduction and the full systems diagram. Keep the caption at the lower left with the description above its heading. Let the panel grow to fit translated text.
- **About story.** Align the badge, balanced heading and story with the gallery frame. Use compact leading and `headline-lg`, stepping up to `display-lg` between 22rem and 48rem. Stack the story, signed avatar and slightly tilted workspace image on mobile. Use equal columns from 48rem and a 5/7 split from 64rem, with the signature below the avatar on desktop. Keep the dashed circles behind the photo.
- **How I work.** Place the italic workflow label and curved arrow above the heading. From 64rem, give the label two columns on the left and align the heading, introduction and three principle cards in the other ten. Stack each principle’s title and description on mobile, then split them across five and seven columns from 48rem. Use the compact `label-md` size with title leading for principle headings.
- **My plan.** Place the introduction and primary contact link above a numbered timeline on mobile. Give the introduction five of twelve columns from 48rem and four from 64rem. Keep it visible below the navigation when the viewport is tall enough. Center each number over the timeline and pair each period with a small diagram, a title and a description. Use the same title style as the team principles.
- **About call to action.** Align the section with the gallery frame and keep it on the light canvas. Pair a neutral diagonal-arrow circle on the left with the right-aligned section heading (`headline-lg`, stepping up to `display-lg` between 22rem and 48rem), circular avatar, and prompt below. Place the arrow beside the heading on mobile and align it with the bottom of the intro across two columns from 48rem. Set the circular violet primary action (`#contact`) over a full-width subtle divider offset toward the left (`8px` / `24px` / `48px`, diameter `112px` / `144px` / `160px`), and align the neutral secondary pills (“Explore my projects” and direct email) to the right below—stacked on mobile and side by side from 48rem.
- **Projects header.** Align the full-height hero section with the gallery frame on the light canvas. Center a decorative crosshair and double dashed radial tick ring (`256px` / `336px` / `384px`) behind the `display-lg` title paired with a zero-padded monospace project count and the balanced subtitle (`label-md` on mobile, `body-lg` medium from 48rem), backed by the canvas tone so lines pause cleanly behind text. Place the centered intro paragraph at the bottom of the header frame.
- **Project details modal.** Open a native modal dialog from each project thumbnail. Dim the page with a neutral overlay and use a raised, scrollable panel (`max-w-3xl` desktop, `max-w-2xl` tablet, `max-w-md` mobile) with a concise mobile category label, title, preview frame, tags, summary, architecture and role details, and only the available project actions. Stack details and full-width actions below tablet widths; keep tablet details stacked with inline actions, then switch to two detail columns at desktop widths (`64rem`). Support Escape, backdrop and close-button dismissal, restore focus to the selected thumbnail, and reduce the spring entrance to an immediate state when reduced motion is requested.
- **Shared footer.** Align the contact section with the hero gallery. Center a pale dashed circle behind the content. Pair the contact badge with the back-to-top control, then set the closing prompt in `title-lg` above compact copy. On mobile, place the identity above two side-by-side link lists. From 48rem, use three columns and split each link list into two columns. Center the lowercase wordmark (`headline-md` on mobile, `headline-lg` from 48rem) above a rounded bar with both names and the time zone.
- **Images and backgrounds.** Size each visual to suit its subject. A portrait can extend past one edge of the text area, a gallery can span both edges, and a project screenshot can fill the viewport width. Preserve proportions and important details. On small screens, scale or reframe images to avoid horizontal page scrolling.
- **Readable measure:** Cap long-form prose columns at `46rem` on narrow screens and `60rem` on wide screens.
- **Spacing scale:** Derive all gaps and padding from `4, 8, 16, 24, 32, 48, 64, 80, 96, 128, 160 px`. Keep more space between distinct groups than within them.
- **Section rhythm.** Leave `80px` between adjacent sections on mobile, `128px` from `48rem`, and `160px` from `64rem`. Each section contributes half of the gap. Use `32px` between content groups within a section on mobile, `48px` from `48rem`, and `64px` from `64rem`. Give compact cards `16px` of padding and standard cards `24px`.
- **Radius & surface separation:** Use `4px` (`sm`), `8px` (default), `12px` (`md`), `16px` (`lg`), `24px` (`xl`), `48px` (`arch`), and `9999px` (`full`). Separate surfaces with tonal shifts rather than heavy container borders; for nested rounded elements, compute inner radius as `max(0px, outer-radius - inset)`.
- **Elevation & icons:** Keep content cards flat on their surface. Overlays needing separation may use a two-layer charcoal shadow (`0 2px 4px` at 6% and `0 4px 8px` at 3%). Use consistent stroke icons (`14, 16, 20, 24, 28, 32 px`) with accessible names on icon-only controls.
- **Responsive layout and landmarks.** Stack columns in reading order on narrow screens and confine horizontal scrolling to intentional strips. Keep navigation, language switching, and the footer keyboard-accessible. Home, Projects, and About link to pages. Contact jumps to `#contact` in the current page’s footer.

### Shared links and actions

- Use the same pill for links and buttons across Home, Projects, About and the footer. Use violet for the primary action and a neutral surface for secondary actions. Keep the circular About contact action described above.
- Use `label-compact` with a minimum height of 32px and a 14px icon in a 20px circle. From 48rem, use a minimum height of 44px and a 16px icon in a 24px circle. Allow labels to wrap and let each layout set the available width.
- Show the Home CV action as disabled while its URL is missing. Omit unconfigured profile and project links from lists. In the project dialog and on the detail page, show available actions in this order — live site, source code, release, then the full page link in the dialog. The first available action is primary.
- Keep page links and section jumps in the current tab. Open external websites in a new tab and leave email links to the configured mail app. Use the same localized destinations in the menu and footer, with the current page or contact section identified in the menu.

## Motion and interaction guardrails

Choreography, timing curves, spring physics, and scroll-linked effects are intentionally open for bespoke motion direction, governed only by these technical guardrails:

- **Compositor-friendly & non-blocking:** Favor GPU-composited properties (`transform`, `opacity`, `clip-path`) for smooth playback, and ensure interactive controls remain responsive without locking user input during transitions.
- **Vietnamese text safety:** When using masked line reveals or `overflow: hidden` text wrappers, reserve enough vertical headroom for Vietnamese diacritics (`line-height: 1.6`) so marks never clip mid-animation.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, bypass spatial movement, smooth scrolling, and decorative choreography so content and final states are usable immediately.
- **Smooth scrolling and scrollbars.** Disable native browser smooth scrolling (`scroll-behavior: auto`) and hide native scrollbars globally while keeping wheel, trackpad, touch, and keyboard scrolling active. Route all in-page and programmatic scrolling exclusively through Lenis (`anchors: false`, `autoRaf: true`, `allowNestedScroll: true`, ignoring native `<dialog>` overlays) using buttons with `data-scroll-target` instead of `#hash` URLs, stripping any incoming URL hash on load. Pause Lenis whenever the splash screen or page transition curtain locks scrolling. Under `prefers-reduced-motion: reduce`, keep Lenis active with `smoothWheel: false`, `lerp: 1`, and `immediate: true` so jumps happen immediately without smooth motion.
- **Splash screen.** On initial document load, cover the viewport immediately with the flat inverted charcoal surface (`surface-inverse`, `#1F1E1C`) with no entrance animation and lock page scrolling until completion. Split the centered welcome message (`on-surface-inverse`, `#F4F4F4`, localized in `Splash.message`, `headline-md` stepping up to `headline-lg` from `64rem`) into individual words, each inside its own `overflow: hidden` mask with proportional vertical padding headroom (`0.15em`), and reveal them in a left-to-right stagger from bottom to top (`y: 135%` → `0%`, `cubic-bezier(0.16, 1, 0.3, 1)`, `60ms` stagger). Hold briefly for legibility, then exit each word downward from top to bottom in a stagger (`0%` → `135%`, `cubic-bezier(0.65, 0, 0.35, 1)`, `40ms` stagger). Once the words clear, sweep the background away as a skewed parallelogram `scaleX` curtain (`skewX(-24deg)`, `originX: 1`, `scaleX: 1` → `0`, `cubic-bezier(0.65, 0, 0.35, 1)`) from left to right, then unlock scrolling and unmount. Track completion in memory so client-side navigation and locale switches do not replay it. Hide immediately without locking scroll under `prefers-reduced-motion: reduce`.
- **Page transitions.** When activating any internal link to a different page (leaving anchors, external links, modifier clicks, and locale switches untouched), lock page scrolling and sweep the same flat charcoal parallelogram curtain (`surface-inverse`, `skewX(-24deg)`) in from left to right (`originX: 0`, `scaleX: 0` → `1`, `cubic-bezier(0.65, 0, 0.35, 1)`). Show the destination page's localized navigation segment label (`Navigation.home`, `projects`, or `about`) using the same word-by-word bottom-to-top reveal and top-to-bottom exit while navigating and resetting scroll behind the opaque curtain, then flip `originX` to `1` and sweep the curtain out from left to right (`scaleX: 1` → `0`) before unlocking scrolling. Close any open native modal dialog before starting the curtain. Navigate immediately without animation under `prefers-reduced-motion: reduce`.
- **Floating navigation.** Mount and unmount the floating language switcher and menu toggle with `AnimatePresence` using pure zoom (`scale` `0` ↔ `1`, no opacity fade): zoom out when scrolling down with a custom CSS `cubic-bezier(0.36, 0, 0.66, -0.22)` curve (`240ms`) and zoom back in with inertial overshoot using `cubic-bezier(0.34, 1.38, 0.64, 1)` (`360ms`) when scrolling up. On non-touch hover over the menu toggle, sweep a skewed parallelogram violet curtain (`scaleX`, `primary`) smoothly left-to-right on enter (`origin-left`) and continuing left-to-right on exit (`origin-right`, `cubic-bezier(0.65, 0, 0.35, 1)`, `520ms`) while keeping icon contrast crisp. Expand the dropdown menu from its top-right corner toward bottom-left (`origin-top-right`, `scale` `0` → `1`) on open and collapse it in reverse back to top-right (`1` → `0`) on close with the same `AnimatePresence` curves. Keep all dropdown menu segments visually neutral at rest (retain `aria-current` for assistive tech without a visual active highlight), and on non-touch hover sweep a skewed parallelogram violet curtain (`scaleX`, `primary`) smoothly left-to-right on enter (`originX: 0`) and continuing left-to-right on exit (`originX: 1`) using `cubic-bezier(0.65, 0, 0.35, 1)` (`520ms`). Keep inactive language tab hover flat (text color shift and pointer cursor without a hover fill or shadow), and slide the active lime language thumb horizontally with the same `cubic-bezier(0.34, 1.38, 0.64, 1)` (`360ms`) across locale switches, avoiding spring physics. Snap immediately without spatial zoom, wipe, or slide under reduced motion.
- **About story.** Show one paragraph at a time as readers scroll through the story. Keep both paragraphs in reading order and show them together on short or very tall screens, with reduced motion or without scroll timeline support.
- **Adaptive labels & ARIA:** Let buttons grow naturally to fit both Vietnamese and English labels. Keep ARIA states (`aria-expanded`, `aria-selected`) and keyboard focus management accurate throughout animated transitions.

## Voice and copy

Write directly and specifically in sentence case. Label actions with a **verb + object** (e.g., “View project”, “Book a consultation”) and place key context beside the trigger. Reflect system states accurately (e.g., show “Booking request sent” while pending, and “Booking confirmed” only after confirmation).

## Where to go next

| Need                                                    | Reference                                                 |
| ------------------------------------------------------- | --------------------------------------------------------- |
| Turn these values into CSS variables and utilities      | [Build and maintain design tokens](docs/design-tokens.md) |
| Implement pages, routing, and localized data in Next.js | [Build the Next.js UI](docs/nextjs-ui.md)                 |
| Verify typography, contrast, keyboard focus, and routes | [Review the UI](docs/ui-review.md)                        |
| Follow a specific page sketch or motion choreography    | Provide the brief/sketch directly or check `docs/design/` |
