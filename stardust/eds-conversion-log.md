# EDS conversion log: www.nexaexperience.com (repo anoopr07/msil-nexa-of1)

One prototype section = one block; sections repeated across pages are one shared block.
Blocks: home-hero, home-bento, discover, locator, nexa-world (home); hms-hero, quiz (help-me-select);
model-hero, model-subnav, model-customise, model-band, model-features, model-cards, model-faq, cta-pair, more-nexa (model pages);
header, footer (chrome, boilerplate-structured: /nav has 3 sections brand / sections / tools); of1 (OF1 search, assets from of1-snowflake).
Images: DA strips <img>, so every image is a plain-text URL in a cell; blocks create the <img> (scripts/nexa.js imgFrom). Deviation from the skill snippet: blocks read the URL text directly instead of calling convertTextToImages first.
Logos: icons/logo.svg and icons/maruti-suzuki.svg are fetched by header.js.
Fonts: Fira Sans 300/400/500 self-hosted in styles/fonts, fallback 'Fira Sans Fallback'.
Buttons: EDS convention (strong = primary white, em = secondary outline); chamfered corners via clip-path.
Content pages (content/*.html, uploaded to DA through /mnt/da): index, help-me-select, e-vitara, grand-vitara, jimny, nav, footer, block-catalog, of1.
Not reproduced: carousels/tabs beyond first item, videos (posters instead), popups, 360 configurator, section edge notches.
