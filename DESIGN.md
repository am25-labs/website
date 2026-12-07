---
version: "alpha"
name: AM25 Website
description: "Public AM25 marketing, work, notes, contact, and Content Hub landing pages"
colors:
  primary: "#ffffff"
  primary-foreground: "#0000f2"
  background: "#ffffff"
  foreground: "#0000f2"
  accent: "#0000f2"
  muted: "oklch(0.96 0 0)"
  muted-foreground: "#0000f2"
  border: "#0000f2"
  destructive: "oklch(0.396 0.141 25.723)"
typography:
  ui:
    fontFamily: "Martian Mono, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5"
  navigation:
    fontFamily: "Martian Mono, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
  hero:
    fontFamily: "Martian Mono, monospace"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: "1.07"
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 48px
rounded:
  none: 0px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.none}"
    height: 36px
  header:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.none}"
  content-card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.none}"
---

## Overview

The public AM25 website is a typographic, high-contrast editorial and portfolio surface. It uses a white canvas with oversized uppercase Martian Mono, generous empty space, and Plot blue text and icons.

## Colors

The light theme uses a white canvas with Plot blue (`#0000f2`, `plot`) text, logos, icons, borders, and separators. Use the shared theme tokens for surfaces and controls. Use icons and subtle surface changes for interaction states.

| Role            | Token              | Use                                                            |
| --------------- | ------------------ | -------------------------------------------------------------- |
| Default canvas  | `background`       | White marketing and editorial pages                            |
| Default ink     | `foreground`       | Primary text and imagery framing                               |
| Plot blue       | `plot`             | Light theme content and structure, external-link/icon emphasis |
| Quiet surface   | `muted`            | Secondary control state and restrained contrast                |
| Supporting text | `muted-foreground` | Descriptions and metadata                                      |
| Structure       | `border`           | Minimal form, card, and control separation                     |
| Danger          | `destructive`      | Form errors and destructive feedback only                      |

## Typography

Martian Mono is the sole visual voice. Navigation is 20 px and uppercase. Hero headings use bold uppercase type at 60 px on small screens, 128 px from the medium breakpoint, and 160 px at very large sizes, with a tight 1.07 line height. Section copy is much calmer: 20 px body text, rising to 30 px for centered hero descriptions. Keep the contrast between monumental headlines and straightforward reading copy.

## Layout

Use the 4 px rhythm and allow generous sectional space. The fixed header has 16 px padding and a maximum content width of `104rem`; reuse `PageContainer` and the existing grid helpers. The desktop hero can occupy the viewport and centers its title from the medium breakpoint. Keep the header fixed and reserve its existing top spacing. On small screens, stack grids and retain large type at an appropriate 60 px scale instead of shrinking the site into a desktop layout. Do not exceed the `max-w-8xl` content system unless the existing `9xl` pattern is appropriate.

## Elevation & Depth

The public site is intentionally flat: custom CSS disables box, drop, and text shadows. Use spacing, typography, and contrast for hierarchy. Scroll-reveal motion may use its existing filter exception, but no new floating-card or glass treatment should be introduced.

## Shapes

Keep interface geometry square (`0px`) whenever feature code controls it. Existing shadcn primitives may retain their established radius only where already provided by the system. Circular forms belong only to semantic elements such as avatars, badges, spinners, and tooltip markers.

## Components

Use the existing radix-vega shadcn components, header, mobile menu, grid helpers, hero, work cards, content blocks, and contact components. The header is fixed and white with Plot blue navigation. Navigation items are uppercase and underlined on hover. External links use the existing arrow treatment. Buttons and controls should be compact, flat, and subordinate to page content. Content cards, galleries, and CMS-rendered blocks need clear structure without shadow or decorative chrome.

## Do's and Don'ts

Do make the typography, work, and editorial content the dominant experience. Use the shared light layout for public pages. Keep copy concise, high-contrast, and plainspoken.

Do not add gradients, shadows, glass, rounded feature UI, generic SaaS hero cards, or secondary brand colors. Do not dilute the headline scale with several competing display styles.
