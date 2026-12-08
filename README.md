# Phone Input UI Upgrade

A complete responsive reconstruction of the **PHONE INPUT UI UPGRADE** shown in the supplied 11.4-second video.

## Visible video design
- Heading: **PHONE INPUT UI UPGRADE**
- Subtitle: **HTML | CSS | JS**
- **Basic Phone Input**: white rounded input with fixed `+91` country code and “Enter phone number” placeholder.
- **Premium Phone Input**: blue outlined rounded field, floating “Phone Number” label, India flag, dropdown arrow, `+91` dial code, separator, input placeholder and live validation icon.
- At an incomplete number, the premium field displays a red error indicator.
- At a complete 10-digit number, it displays a green check indicator.
- Dark HTML, CSS and JavaScript code preview panels.

## Working interactions
- Both fields accept numeric phone input and limit it to 10 digits.
- Basic field displays a live digit count and a 10-digit completion message.
- Premium field validates as the user types: empty = neutral, 1–9 digits = red invalid state, 10 digits = green valid state.
- Premium country selector offers India (+91), United States (+1) and United Kingdom (+44); changing country clears the current input.
- Country menu closes on outside click or Escape.
- Responsive mobile and desktop layout.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
phone-input-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video visibly shows the +91 country code, India flag, floating label, validation error icon for an incomplete entry and green check for a complete 10-digit entry. Small source-code panels are not legible enough to transcribe every original line reliably. This is a working reconstruction of the visible UI and interactions, not a byte-for-byte extraction. Validation is client-side demonstration only; it does not verify that a phone number exists or can receive calls/SMS.
