// Weekly contract test: checks that the QRavate integrations API still documents every call this app makes
// (the route of each module and RPC, the OAuth scope and endpoints). It reads the public OpenAPI specification:
// no account or token needed.
//
//   node scripts/contract-test.mjs
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const site = (process.env.QRAVATE_SITE_URL ?? 'https://www.qravate.com').replace(/\/$/, '');
// QRAVATE_SPEC_FILE: check against a local copy of the specification (e.g. before a QRavate deployment).
const spec = process.env.QRAVATE_SPEC_FILE
	? JSON.parse(readFileSync(process.env.QRAVATE_SPEC_FILE, 'utf8'))
	: await (await fetch(`${site}/en/docs/openapi.json`, { headers: { 'User-Agent': 'qravate-make-contract-test' } })).json();
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

const files = [
	...readdirSync('app/modules').map((m) => `app/modules/${m}/communication.iml.json`),
	...readdirSync('app/rpcs').map((r) => `app/rpcs/${r}/communication.iml.json`),
];
for (const file of files) {
	const call = read(file);
	const method = (call.method ?? 'GET').toLowerCase();
	const path = call.url.replace(/\{\{encodeURL\(parameters\.(\w+)\)\}\}/g, '{$1}');
	const item = spec.paths[path];
	assert.ok(item?.[method], `${file}: ${method.toUpperCase()} ${path} is no longer documented`);
	assert.equal(item.servers?.[0]?.url, `${site}/api/integrations/v1`, `${path}: base URL changed`);
	assert.deepEqual(item[method].security, [{ shopOAuth: ['products:sync'] }], `${method.toUpperCase()} ${path}: scope changed`);
	for (const name of Object.keys(call.qs ?? {})) {
		assert.ok((item[method].parameters ?? []).some((p) => p.name === name), `${method.toUpperCase()} ${path}: query parameter ${name} is no longer documented`);
	}
	console.log(`ok - ${method.toUpperCase()} ${path}`);
}
const elabel = spec.components.schemas.ElabelInput.properties;
for (const p of read('app/modules/createElabel/mappable-parameters.iml.json')) assert.ok(elabel[p.name], `ElabelInput.${p.name} is no longer documented`);
const types = spec.components.schemas.Gs1Link.properties.type.enum;
for (const o of read('app/modules/setProductLink/mappable-parameters.iml.json').find((p) => p.name === 'type').options) assert.ok(types.includes(o.value), `link type ${o.value} is no longer accepted`);
const oauth = spec.components.securitySchemes.shopOAuth.flows.authorizationCode;
const connection = read('app/connection/communication.iml.json');
const pathOf = (url) => new URL(url).pathname;
assert.equal(pathOf(connection.authorize.url), pathOf(oauth.authorizationUrl));
assert.equal(pathOf(connection.token.url), pathOf(oauth.tokenUrl));
assert.ok(Object.keys(oauth.scopes).includes(connection.authorize.qs.scope));
console.log('ok - e-label fields, link types and OAuth endpoints');
