# Harly Cleaning Home

A premium-style, responsive landing page for **Harly Cleaning Home**, a fictional residential cleaning brand serving Austin, Texas, USA. Built with semantic HTML, CSS and vanilla JavaScript for static hosting on GitHub Pages.

## Features

- Responsive, accessible navigation and mobile layout
- Four residential cleaning service cards
- Accessible FAQ accordion
- Validated quote request form that prepares a message in WhatsApp
- Phone, SMS, email, WhatsApp and owner-provided social links
- Locally stored WebP images and SVG favicon
- No backend, build step, Formspree account or runtime API required

## Quote request flow

1. A visitor completes the quote form.
2. The page validates the required name, email, phone and service fields.
3. WhatsApp opens with the supplied details prefilled for **+249933087778**.
4. The visitor reviews the message and taps **Send** in WhatsApp.

The website does not transmit the form data by itself. The visitor explicitly sends the prepared message from WhatsApp. If WhatsApp cannot open automatically, the page provides a direct link to continue.

## Contact configuration

All public contact details and social profile URLs are stored in `js/config.js`. They were supplied by the project owner. Update that file only when the owner changes their contact information.

## Run locally

Open `index.html` in a browser or run a local static server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`. After this workflow is merged into `main`, GitHub Actions will configure GitHub Pages and deploy the static site whenever changes are pushed to `main`.

To check deployment:
1. Open the repository's **Actions** tab and wait for **Deploy to GitHub Pages** to complete successfully.
2. Open **Settings → Pages** to find the published site URL.
3. Test the published URL on desktop and mobile, including the WhatsApp form handoff.

No build command or environment secrets are required.

## Images and project disclosure

The WebP images are AI-generated portfolio visuals created for this fictional project. They are not documentary photographs of a real business, employees, customers or completed cleaning jobs. See `ASSET-SOURCES.md`.

## Project structure

```text
harly-cleaning-home/
├── .github/workflows/deploy-pages.yml
├── assets/images/
├── css/styles.css
├── js/config.js
├── js/main.js
├── docs/
├── index.html
├── ASSET-SOURCES.md
└── README.md
```

## Author

GitHub: https://github.com/mohanad-ali-dev
