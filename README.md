# QRavate for Make

[![CI](https://github.com/QRavate/make/actions/workflows/ci.yml/badge.svg)](https://github.com/QRavate/make/actions/workflows/ci.yml)
[![Contract test](https://github.com/QRavate/make/actions/workflows/contract.yml/badge.svg)](https://github.com/QRavate/make/actions/workflows/contract.yml)

The [Make](https://www.make.com) app of [QRavate](https://www.qravate.com/en/integrations/make): dynamic QR codes, GS1 QR codes for products with a barcode with their digital product passport and other GS1 links, and wine e-labels. The same operations as the [n8n node](https://github.com/QRavate/n8n-nodes-qravate) and the [Zapier integration](https://github.com/QRavate/zapier).

Built on the [QRavate integrations API](https://www.qravate.com/en/docs).

## Modules

| Module | Type | What it does |
|---|---|---|
| Watch QR Code Events | Instant trigger | QR code created, destination changed, paused or resumed, or scan threshold reached (Essential, Pro and Max plans) |
| Create, Update, Pause or Resume, Get a QR Code | Action | Dynamic QR codes; the printed QR code never changes (Essential, Pro and Max plans) |
| Search QR Codes | Search | By name, destination or state (Essential, Pro and Max plans) |
| Get QR Code Stats | Action | Scans over a period: total, unique visitors, per day (Essential, Pro and Max plans) |
| Watch New GS1 Products | Trigger | A product is added to your QRavate catalogue (Essential, Pro and Max plans) |
| Watch New Wine E-labels | Trigger | A wine e-label is created (Essential, Pro and Max plans) |
| Watch Published Wine E-labels | Trigger | An e-label is published, and again for each new version (Essential, Pro and Max plans) |
| Create or Update a GS1 Product | Action | Adds a product by its GTIN (EAN) and creates its [GS1 Digital Link](https://www.qravate.com/en/gs1-digital-link) QR code, within your plan |
| Set a GS1 Product Link | Action | Adds, replaces or removes one link of a product: [digital product passport](https://www.qravate.com/en/digital-product-passport) (`gs1:dpp`), instructions, recall… |
| Get a GS1 Product | Action | A product by its GTIN, with its QR code as PNG and SVG |
| Search GS1 Products | Search | The products of your catalogue |
| Create a Wine E-label | Action | A [wine e-label](https://www.qravate.com/en/wine-e-label) with its regulatory QR code, published if you ask |
| Update a Wine E-label | Action | Changes the draft: only the fields you fill in |
| Publish a Wine E-label | Action | Publishes the draft as a new version, hosted for 10 years |
| Get a Wine E-label | Action | An e-label, its publication state and what blocks publication |
| Search Wine E-labels | Search | Your e-labels, most recently modified first |

## Connecting your account

Add a QRavate connection in Make and approve the access in QRavate: you choose the workspace, and Make gets your QR codes (from the Essential plan) and the Products space (catalogue, GS1 links, e-labels, from the **Free** plan), never your settings, billing or team. Your plan's limits apply, including automated creations and updates per month: 200 on Free, 2,000 on Essential, 20,000 on Pro, unlimited on Max ([pricing](https://www.qravate.com/en/pricing)). Deleting the connection in Make also removes the access in QRavate.

## OAuth client

The app uses a confidential OAuth client registered once on QRavate, with Make's redirect URI:

```bash
curl -s https://www.qravate.com/oauth/register -H 'Content-Type: application/json' -d '{
  "client_name": "Make",
  "redirect_uris": ["https://www.integromat.com/oauth/cb/app", "https://www.make.com/oauth/cb/app"],
  "token_endpoint_auth_method": "client_secret_post",
  "grant_types": ["authorization_code", "refresh_token"]
}'
```

Put the returned `client_id` and `client_secret` in the app's **Common data** in the Make editor (template: `app/common.example.json`). They are never committed.

## How this repository is organised

Make apps are edited in the Make app editor (or synced with the [Make Apps Editor](https://marketplace.visualstudio.com/items?itemName=Integromat.apps-sdk) extension for VS Code). This repository is the reference copy of every block, one file per editor tab:

| Editor | File |
|---|---|
| Base | `app/base.iml.json` |
| Connection → Communication / Parameters | `app/connection/*.iml.json` |
| Common data | `app/common.example.json` (template, the real values stay in Make) |
| Webhook `qrEvents` → Communication / Parameters / Attach / Detach | `app/webhooks/qrEvents/*.iml.json` |
| Remote procedures `listQrCodes`, `listElabels` | `app/rpcs/<name>/communication.iml.json` |
| Module → Communication / Static parameters / Mappable parameters / Interface / Samples | `app/modules/<module>/*.iml.json` |

The base URL is `https://www.qravate.com/api`: QR code modules call `/v1/…` (REST API), product and e-label modules `/integrations/v1/…`. `app.json` lists each component with its name, label, type and connection, and the module groups. `assets/icon.png` is the app icon (512 × 512).

`node scripts/check.mjs` checks that every block is valid JSON and that every component has its files. It runs in CI on every pull request. `node scripts/contract-test.mjs` checks every module's route against the public OpenAPI specification (weekly in CI; `QRAVATE_SPEC_FILE` points it to a local copy).

**Changing the app:** edit the files here in a pull request, then copy the changed blocks into the Make editor once merged, and test the modules in a scenario.

## Support

[Help center](https://www.qravate.com/en/help), [open an issue](https://github.com/QRavate/make/issues) or write to support@qravate.com.
