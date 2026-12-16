---
name: nextjs-ui
description: Use this guide to set up Portfolio with the Next.js App Router, add a page or component, or update routing, data, and SEO for Vietnamese and English.
---

# Build the Vietnamese–English UI for Portfolio in Next.js

**Inputs** include the page type, the question the reader wants answered, real data or imagery, and the next action. For a project entry, gather the project name in both languages, an image of the outcome, a description of the work, and links to inspect the project. **Output** is a page that readers can reach through the site's usual entry points, with a route and content for each locale.

## Where the implementation belongs

| Project location                                                                         | Responsibility                                                                        |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `src/app/[locale]/layout.tsx`                                                            | Shared layout, fonts, document language, navigation, and footer with `#contact`       |
| `page.tsx`, `projects/page.tsx`, `about/page.tsx` (relative to `src/app/[locale]/`)      | Home, Projects (Sticky List), and About                                               |
| `src/i18n/config.ts`, `src/i18n/request.ts`, `src/i18n/messages/{vi,en}.json`            | Supported locales, request handling, and translated labels for links and controls     |
| `src/content/profile.ts`, `src/content/projects.ts`, `src/content/roadmap.ts`            | Centralized TypeScript data for profile metadata, project entries, and career roadmap |
| `src/components/ui/`, `composite/`, `sections/`, `layout/` (all under `src/components/`) | Base elements, composite components, sections, and layout components                  |
| `src/styles/tokens.css`, `src/app/globals.css`                                           | Token values and Tailwind mappings                                                    |

## Seven steps from app shell to pages

1. **Set up locales and fonts.** Configure `vi` and `en` for next-intl and the `[locale]` route. Set `<html lang={locale}>` to the current locale in the layout that owns the `html` element. Use `next/font` to load the fonts specified in [DESIGN.md](../DESIGN.md), including Vietnamese glyphs. Assign the font to the source variable for its type role. Give both dictionaries matching keys for navigation and footer labels.
2. **Create the first tokens.** Use the [60-30-10 light palette](../DESIGN.md#color). Follow [Build design tokens](design-tokens.md), then [Map tokens to Tailwind](tailwind-v4.md). Apply `bg-canvas text-ink` to the shared page shell. Use `bg-panel` and `bg-raised` for grouping, including navigation, menus, and the footer. Keep one root color scheme for all routes and locales.
3. **Build the shell and navigation.** Place Navbar, LanguageSwitcher, and Footer in the shared layout. Point Contact to [the shared footer](contents/footer-contact-content.md) at `#contact` on every page. Link the [Home hero](contents/home-page-content.md) to `#foundations`. Preserve keyboard focus and reduced-motion behavior when following these links.
4. **Build the base elements.** Start with Button, Badge or Tag, Divider, Icon, and headings as the page needs them. Use violet for the primary action, keep secondary buttons neutral, and give a selected item a lime badge with a charcoal check or label. Keep focus visible independently of selection. A button takes its label through children or props and grows to fit. If the repository has samples in `components/button.html`, `card.html`, `accordion.html`, `tabs.html`, or `typography.html`, use the `COMPONENT` comments to find the matching variants. Follow [DESIGN.md](../DESIGN.md) for appearance and behavior.
5. **Assemble composite components.** Build ProjectCard from an image, title, and link. Use the same approach for BentoCard, InteractivePreview, or FaqAccordion when the content calls for them. Test the longest name in each language at the narrowest supported width.
6. **Connect data to sections.** Give each project a stable ID (`wordsprint`, `bmp24-processor`, `personal-portfolio`). Store shared UI labels in dictionaries and keep project-specific titles, descriptions, image alt text, and content with the project in `src/content/projects.ts`. Share contact details between the hero and footer.
7. **Assemble pages and metadata.** Compose Home, Projects, and About from sections. Apply the [text width limit](../DESIGN.md#spatial-guardrails-shape-and-depth) only to groups of text. Give galleries and project images their own layout so they can span the viewport. Use `generateMetadata` with the current locale and data to generate the title, description, canonical URL, and language alternates. Run the relevant checks in [Review the UI](ui-review.md).

## Stay on the same page when switching languages

| Starting point               | Action            | Expected result                                                                   |
| ---------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| `/en/projects`               | Choose Vietnamese | Open `/vi/projects` with the list and labels in Vietnamese.                       |
| `/en/projects#wordsprint`    | Choose Vietnamese | Open `/vi/projects#wordsprint` and keep `wordsprint` selected in the Sticky List. |
| `/en/about?ref=home#contact` | Choose Vietnamese | Open `/vi/about?ref=home#contact` at the same contact section.                    |

Read the pathname from the project's routing configuration. On a locale switch, build the equivalent destination route and carry over any active URL hash (`#<project-id>`) and query parameters that still apply. Test the reverse direction and reload the destination URL directly. Publish a language alternate only when the corresponding content exists.

**Done when** readers can enter from Home, open `/projects#<project-id>`, switch languages without losing context, and complete the same task. Both versions have the necessary labels, headings, metadata, and interaction states.
