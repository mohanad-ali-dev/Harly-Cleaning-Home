# Release QA Status

## Source review

- Quote form uses client-side validation and prepares a WhatsApp message for the owner-provided number.
- The visitor must review and explicitly send the message in WhatsApp; the page does not claim that a request was received automatically.
- Formspree integration and its placeholder endpoint have been removed.
- Owner-provided phone, email, WhatsApp and social links are configured in `js/config.js`.
- Service-card images are absolutely positioned within their clipped image frames so they fill the frame consistently; the previous last-card-only sizing override has been removed.
- The project remains a static HTML/CSS/JavaScript site with no backend or build step.
- GitHub Pages deployment workflow is included.

## Validation still required

The repository source was reviewed, but an actual browser session and a real WhatsApp handoff have not been executed from this environment. Do not describe those runtime checks as passed.

Before announcing the public site:
1. Confirm the GitHub Actions Pages deployment completes successfully.
2. Open the published URL on a desktop browser and a mobile browser.
3. Submit a test form using non-sensitive test data and confirm WhatsApp opens with all entered fields correctly encoded.
4. Confirm the last service image fills its card without a visible gap or white strip at mobile widths.
5. Test the phone, email, WhatsApp and social links.

## Known behavior and limitations

- WhatsApp must be installed or accessible in the visitor's browser; the visitor must tap Send to transmit the request.
- The website cannot confirm delivery or read WhatsApp replies.
- Google Fonts are loaded remotely with local system fallbacks.
- This is a fictional portfolio demonstration, not evidence of a registered cleaning company or real service availability.
