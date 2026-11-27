/// <reference types="node" />
import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { canonicalUrl, contentRoutes, redirects, externalRedirects, noindexRoutes, indexableRoutes } from "./routes";

describe("Statische Routen und Suchmaschinenregeln", () => {
  test("Alle 18 Inhaltsrouten sind eindeutig registriert", () => {
    assert.deepEqual([...contentRoutes].sort(), ["/", "/terminbuchungen", "/preise", "/datensicherung", "/kontakt-und-impressum", "/managed-nodes", "/fernwartung", "/leitbild", "/geschaeftsmodell-und-differenzierung", "/managed-it-services-msp-monitoring", "/signal", "/tresor", "/notepadplusplus", "/kunden/zahnarzt-am-markt", "/upload", "/souveraenitaets-check", "/digital-souveraen", "/fritzbox-dns-over-tls"].sort());
    assert.equal(new Set(contentRoutes).size, 18);
  });
  test("Beide Termin-Aliase leiten auf Terminbuchungen", () => {
    assert.equal(redirects["/termine"], "/terminbuchungen");
    assert.equal(redirects["/termin"], "/terminbuchungen");
  });
  test("Legacy-Serveradministration leitet auf Managed Nodes", () => {
    assert.equal(redirects["/serveradministration"], "/managed-nodes");
  });
  test("Canonical der Startseite endet mit Slash", () => {
    assert.equal(canonicalUrl("/"), "https://neuhaus-it.de/");
  });
  test("Canonical von Unterseiten hat keinen abschließenden Slash", () => {
    assert.equal(canonicalUrl("/preise/"), "https://neuhaus-it.de/preise");
    assert.equal(canonicalUrl("/kunden/zahnarzt-am-markt"), "https://neuhaus-it.de/kunden/zahnarzt-am-markt");
  });
  test("Genau die fünf vorgegebenen Inhaltsseiten sind noindex", () => {
    assert.deepEqual([...noindexRoutes].sort(), ["/geschaeftsmodell-und-differenzierung", "/tresor", "/kunden/zahnarzt-am-markt", "/upload", "/souveraenitaets-check"].sort());
  });
  test("Roll-up-Kurzlink /check leitet mit UTM-Parametern auf den Souveränitäts-Check", () => {
    assert.equal(redirects["/check"], "/souveraenitaets-check?utm_source=rollup&utm_campaign=digital-sicher-nrw");
    assert.equal(canonicalUrl(redirects["/check"]), "https://neuhaus-it.de/souveraenitaets-check");
  });
  test("Uploads leitet extern auf die vorgegebene Nextcloud-Freigabe", () => {
    assert.equal(externalRedirects["/uploads"], "https://cloud.neuhaus-it.de/s/4cqZBMrHDXwGKSj");
    assert.ok(!Object.prototype.hasOwnProperty.call(redirects, "/uploads"));
    assert.ok(!indexableRoutes.some(route => String(route) === "/uploads"));
  });
  test("Sitemap enthält genau dreizehn öffentliche Inhaltsseiten", () => {
    const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.deepEqual(urls.sort(), indexableRoutes.map(canonicalUrl).sort());
    assert.equal(urls.length, 13);
  });
  test("Sitemap behält das vorgegebene Änderungsdatum und nutzt für die neue Seite den Stand des Handouts", () => {
    const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
    const dates = new Map([...sitemap.matchAll(/<url>[\s\S]*?<\/url>/g)].map(match => {
      const loc = match[0].match(/<loc>(.*?)<\/loc>/)?.[1];
      const lastmod = match[0].match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
      return [loc, lastmod];
    }));
    assert.equal(dates.get("https://neuhaus-it.de/digital-souveraen"), "2026-11-24");
    assert.equal(dates.get("https://neuhaus-it.de/fritzbox-dns-over-tls"), "2026-11-27");
    assert.deepEqual(
      [...dates].filter(([loc]) => !["https://neuhaus-it.de/digital-souveraen", "https://neuhaus-it.de/fritzbox-dns-over-tls"].includes(String(loc))).map(([, lastmod]) => lastmod),
      Array(11).fill("2026-11-16"),
    );
  });
  test("KI-Seitenliste enthält weder noindex-Seiten noch Weiterleitungen", () => {
    const llms = readFileSync(new URL("../../public/llms.txt", import.meta.url), "utf8");
    const links = [...llms.matchAll(/\]\((\/[^)]*)\)/g)].map(match => match[1]);
    assert.deepEqual(links.sort(), [...indexableRoutes].sort());
  });
});
