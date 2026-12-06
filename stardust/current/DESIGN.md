---
name: Maruti Suzuki NEXA (current site)
description: Dark, cinematic premium automotive retail; near-black surfaces, white type, square corners, Fira Sans.
colors:
  ink-black: "#18171A"
  white: "#FFFFFF"
  mist: "#F2F2F2"
  silver: "#B2B2B2"
  slate: "#7B7777"
  graphite: "#515151"
  pure-black: "#000000"
typography:
  display:
    fontFamily: "Fira Sans, Fira Sans Fallback, sans-serif"
    fontSize: "58px"
    fontWeight: 500
    letterSpacing: "1.28px"
  headline:
    fontFamily: "Fira Sans, Fira Sans Fallback, sans-serif"
    fontSize: "48px"
    fontWeight: 500
    letterSpacing: "0.64px"
  title:
    fontFamily: "Fira Sans, Fira Sans Fallback, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    letterSpacing: "0.36px"
  body:
    fontFamily: "Fira Sans, Fira Sans Fallback, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  label:
    fontFamily: "Fira Sans, Fira Sans Fallback, sans-serif"
    fontSize: "18px"
    fontWeight: 400
rounded:
  none: "0px"
  dot: "50%"
spacing:
  header-height: "64px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
  button-dark:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
---

# Design (current state, descriptive)

Captured from 5 pages of https://www.nexaexperience.com on the capture date in `_crawl-log.json`. This describes what the site is; it does not propose a direction.

## Overview
A dark, cinematic retail experience. Pages sit on near-black (#18171A) with white type, full-bleed vehicle video and photography, and square-cornered buttons. Colour comes from the cars, not the UI.

## Colors
Neutral only on the pages captured: #18171A (background, header, footer), #FFFFFF (text, primary button fill), #F2F2F2 and #B2B2B2 (secondary text and surfaces), #7B7777, #515151, #000000. The stylesheet also defines accents (--primary-blue #19458B, --anchor-nexa-color #00B2FF, --link-color #035FE6, --primary-red #C2220A, --tat-green-color #6B997E) that were not observed in use on these pages.

## Typography
Fira Sans only (300, 400, 500; self-hosted woff2, saved in `assets/fonts/`). Headings 500 weight with positive letter-spacing: 58px (home h1 and large h2), 48px, 40px, 28px. Buttons and body 14-18px, 400, no text-transform. Kepler Std and roboto are declared but did not load on any captured page. No modular scale; named token steps (--heading-font-size-*, --body-font-size-*).

## Layout
64px header: NEXA wordmark left, Maruti Suzuki logo right, nav (Cars, Search, Compare, Buy, Owners, NEXA World, Profile) plus a city selector. Model pages add a sticky sub-nav. Sections are full-bleed bands; feature areas use numbered carousels and tabbed or paged cards.

## Elevation & Depth
Almost flat. One soft shadow (rgba(0,0,0,0.1) 0 2px 4px 0) and an inset focus ring were observed.

## Shapes
Square: 0px radius on buttons, cards and inputs. 50% only on carousel dots; one 70px pill element.

## Components
- Primary button: white fill, #18171A text (Explore Now, Help Me Select, Test Drive).
- Outline button: transparent, white text (Build Your Own, Book Test Drive, Download Brochure).
- Dark button: #18171A fill, white text (Show Interest, Locate Now).
- Text link: light text (Know More, Read more).
- Hero: full-bleed video or photo with two CTAs.
- Variant cards with "starting at" price, FAQ accordion, multi-step register-interest modal, showroom locator.

## Do's and Don'ts
- Do keep square corners, near-black surfaces and Fira Sans.
- Do use the real NEXA logo SVG (`assets/logo.svg`) and real vehicle imagery.
- Don't introduce rounded buttons, gradients, or accent colours the site does not use on screen.
- Don't use placeholder images or emoji.
