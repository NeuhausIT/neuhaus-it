import { test } from "node:test";
import { strict as assert } from "node:assert";
import { dnsSettings, fritzboxFaq, howToSteps, serviceOffer, fritzboxDnsMeta } from "./fritzbox-dns";

test("UncensoredDNS-Auflösungsnamen", () => {
  assert.deepEqual(dnsSettings.resolverNames, ["anycast.uncensoreddns.org", "unicast.uncensoreddns.org"]);
});
test("Zertifikatsprüfung erzwungen, kein Rückfall", () => {
  assert.equal(dnsSettings.enforceCertificateCheck, true);
  assert.equal(dnsSettings.unencryptedFallback, false);
  assert.equal(dnsSettings.publicFallback, false);
});
test("Quad9-Starthilfe-Adressen", () => {
  assert.deepEqual(dnsSettings.bootstrapV4, ["9.9.9.9", "149.112.112.112"]);
  assert.deepEqual(dnsSettings.bootstrapV6, ["2620:fe::fe", "2620:fe::9"]);
});
test("Zehn Anleitungsschritte und sieben FAQ", () => {
  assert.equal(howToSteps.length, 10);
  assert.equal(fritzboxFaq.length, 7);
});
test("Kein eigener Preis für die DNS-Härtung, Filter ab 49 € inkl. USt.", () => {
  assert.equal(serviceOffer.ownPrice, null);
  assert.equal(serviceOffer.filterAddonFromPriceGross, 49);
});
test("Stand 2026-11-27", () => {
  assert.equal(fritzboxDnsMeta.datePublished, "2026-11-27");
  assert.equal(fritzboxDnsMeta.dateModified, "2026-11-27");
});
