# Changelog

## 0.2.0

Breaking: the app now covers the QRavate Products space and connects with OAuth, from the Free plan. The QR code modules of 0.1.0 (which needed an API key and the Pro plan) are removed; they were never published.

- Connection: OAuth 2.0 (authorization code, refresh token), scope `products:sync`. Client ID and secret in the app's Common data.
- Triggers: Watch New GS1 Products, Watch New Wine E-labels, Watch Published Wine E-labels.
- GS1 products: Create or Update a GS1 Product, Set a GS1 Product Link (digital product passport and the other GS1 link types), Get a GS1 Product, Search GS1 Products.
- Wine e-labels: Create, Update, Publish and Get a Wine E-label, Search Wine E-labels.
- Contract test: reads the public OpenAPI specification, no secret needed.

## 0.1.0

- Connection with a QRavate API key.
- Instant trigger: Watch QR Code Events (QR code created, destination changed, paused or resumed, scan threshold reached).
- Actions: Create, Update, Pause or Resume, Get a QR Code; Get QR Code Stats.
- Search: Search QR Codes.
