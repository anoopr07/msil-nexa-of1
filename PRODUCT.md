# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Prospective car buyers in India comparing Maruti Suzuki NEXA models and powertrains (hybrid, electric, petrol, CNG), and existing owners booking service or buying accessories. Demo persona (fictional, confirmed in step 3): Rohan, 36, Delhi NCR, family of four, city commute plus a monthly long drive, has home parking; drawn to the new e VITARA but unsure versus a hybrid SUV (Grand Vitara); hears about Jimny from friends.

## Product Purpose
www.nexaexperience.com is the premium retail site of Maruti Suzuki NEXA: model discovery, configurator, test-drive booking, dealer locator, service, accessories and the NEXA World editorial section. This repository (anoopr07/msil-nexa-of1) is an OF1 personalization demo that reproduces the site faithfully on AEM Edge Delivery and layers generated, persona-driven content on top. It is not a redesign.

## Positioning
Chosen demo scenario (step 3): "SUV vs Electric". Lead with the e VITARA (latest model released by Maruti Suzuki) against the Grand Vitara Strong Hybrid, with Jimny as a capability callout.

## Operating Context
Pages in scope: /, /help-me-select, /e-vitara, /grand-vitara, /jimny (+ /price pages as data sources). City defaults to Delhi; prices are "starting at" and city-dependent. Site already runs on AEM Edge Delivery.

## Capabilities and Constraints
- Reproduce the existing look; no direction change.
- Use only facts found on the pages. Unverified (never state): ground clearance and off-road angles, e VITARA real-world range, kWh/100 km, boot capacity, price basis, battery warranty, running cost per km, fuel and electricity prices.
- Running-cost calculator is out of scope.
- Keep legal footnotes and asterisks (ARAI range, ownership and buyback plan, warranty, "prices prevailing at invoice").
- Configurator, service and dealer locator are app-driven: reproduce the look only.

## Brand Commitments
Name: Maruti Suzuki NEXA. Logo: NEXA wordmark (white on dark), Maruti Suzuki logo in the header right. Voice: premium, aspirational, concise. Details in stardust/current/_brand-extraction.json.

## Evidence on Hand
Verified specs and prices for e VITARA, Grand Vitara and Jimny are in /shared/of1-demo/step-3-decisions.md. Page captures in stardust/current/pages/. Do not fabricate testimonials, customer counts or benchmarks.

## Product Principles
1. Fidelity first: the demo is credible only if it looks like the real site.
2. Only verified facts; flag the rest.
3. Lead with the e VITARA, compare honestly against the hybrid SUV.
4. Keep asterisked claims asterisked.
