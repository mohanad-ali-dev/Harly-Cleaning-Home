# Harly Cleaning Home

A premium-style, responsive landing page for **Harly Cleaning Home**, a fictional residential cleaning company serving Austin, Texas, USA. Built with semantic HTML, CSS and vanilla JavaScript for static hosting on GitHub Pages.

## Features

- Editorial-inspired premium visual design with a blue and navy identity
- Responsive desktop and mobile navigation
- Four residential cleaning service cards
- Accessible FAQ accordion
- Quote request form with validation and Formspree integration
- Optional phone, SMS, email and WhatsApp contact actions
- Mobile sticky quote CTA
- Locally stored WebP visual assets

## Run locally

Open `index.html` in a browser or run a local static server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configure the quote form

1. Create a Formspree account and a new form.
2. Copy the endpoint provided by Formspree.
3. Open `js/config.js`.
4. Replace `https://formspree.io/f/YOUR_FORM_ID` with the real endpoint.
5. Submit a test request and confirm that the configured inbox receives it.

The endpoint in this repository is a placeholder. Real email delivery has not been verified.

## Configure contact details

Update `js/config.js` with authorized details:

- `companyEmail`: the public contact email
- `displayPhone`: international phone number, e.g. `+15125550123`
- `whatsappNumber`: digits only, e.g. `15125550123`
- `serviceArea`: public service area text

Unconfigured contact actions remain hidden.

## Images and asset provenance

The five WebP images are AI-generated portfolio visuals created for this fictional project. They are not documentary photographs of a real business, employees, customers or completed cleaning jobs. See `ASSET-SOURCES.md`.

## Project structure

```text
harly-cleaning-home/
├── assets/images/
├── css/styles.css
├── js/config.js
├── js/main.js
├── docs/
├── index.html
├── ASSET-SOURCES.md
└── README.md
```

## Deployment

The project is static and suitable for GitHub Pages. No build step or backend is required. Add the repository URL after publishing.

## Author

Add your name and portfolio links here.
