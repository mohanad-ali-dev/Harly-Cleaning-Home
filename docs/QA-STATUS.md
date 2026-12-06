# V4 QA Status

## Static checks completed
- JavaScript syntax: PASS (`node --check` for `js/main.js` and `js/config.js`).
- HTML ID uniqueness: PASS.
- Local CSS, JavaScript, favicon and WebP references: PASS.
- Five local WebP files: PASS (RIFF/WEBP signatures and image decoding verified).
- Service cards: four approved services retained.
- Formspree placeholder guard and optional contact configuration are present in source.

## Browser verification limitation
A Playwright run was attempted with the available system Chromium, but browser navigation was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`) for both local-file and local-server URLs. Therefore no browser interaction, screenshot, viewport-overflow, or visual rendering test is claimed for V4.

## External configuration
- Formspree uses a placeholder endpoint. Real email delivery is NOT verified.
- Phone, email and WhatsApp remain placeholders and their actions stay hidden.
- Google Fonts are loaded remotely with system fallbacks.

## Before production use
1. Review the visual design in a normal browser.
2. Test mobile and desktop layouts on the target device.
3. Configure a real Formspree endpoint and confirm receipt of a real test email.
4. Replace contact placeholders only with authorized details.
