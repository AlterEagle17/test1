# Nyaya Saarathi — Static HTML Prototype

Static HTML, CSS, and vanilla JavaScript prototype for the Nyaya Saarathi legal-assistance platform.

## Folder Structure

```text
nyaya-saarathi/
│
├── index.html
├── login.html
├── customer-register.html
├── lawyer-register.html
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── tailwind-config.js
│   │   └── main.js
│   ├── images/
│   └── fonts/
│
└── README.md
```

## Pages & Connected Navigation

- **`index.html`** (Landing Page)
  - Brand / Home → `index.html`
  - Login → `login.html`
  - Get Started → `customer-register.html`
  - Continue as Customer → `customer-register.html`
  - Create Customer Account → `customer-register.html`
  - Register as Lawyer → `lawyer-register.html`
- **`login.html`** (Common Login)
  - Brand / Home → `index.html`
  - Create an Account → `customer-register.html`
  - Register as Lawyer → `lawyer-register.html`
- **`customer-register.html`** (Customer Registration)
  - Brand / Home → `index.html`
  - Sign In / Login → `login.html`
  - Register as Lawyer → `lawyer-register.html`
- **`lawyer-register.html`** (Lawyer Registration)
  - Brand / Home → `index.html`
  - Sign In / Login → `login.html`
  - Create Customer Account → `customer-register.html`

## Running Locally

Open `index.html` directly in any modern web browser. Internet access is used for Tailwind CSS Play CDN and Google Fonts (`Inter`, `Noto Sans`, `Material Symbols Outlined`).
