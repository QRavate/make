# Changelog

## 0.2.0

Breaking: the app connects with OAuth instead of an API key, and adds the QRavate Products space, from the Free plan. Same operations as the n8n node and the Zapier integration.

- Connection: OAuth 2.0 (authorization code, refresh token), scopes `products:sync qr:read qr:write`. Client ID and secret in the app's Common data.
- QR codes (Essential, Pro and Max plans): the modules of 0.1.0, unchanged, on the REST API with the OAuth token.
- Product and e-label triggers read `/triggers/{name}` (Essential, Pro and Max plans).
- Triggers: Watch New GS1 Products, Watch New Wine E-labels, Watch Published Wine E-labels.
- GS1 products: Create or Update a GS1 Product, Set a GS1 Product Link (digital product passport and the other GS1 link types), Get a GS1 Product, Search GS1 Products.
- Wine e-labels: Create, Update, Publish and Get a Wine E-label, Search Wine E-labels.
- Contract test: reads the public OpenAPI specification, no secret needed.

## 0.1.0

- Connection with a QRavate API key.
- Instant trigger: Watch QR Code Events (QR code created, destination changed, paused or resumed, scan threshold reached).
- Actions: Create, Update, Pause or Resume, Get a QR Code; Get QR Code Stats.
- Search: Search QR Codes.
